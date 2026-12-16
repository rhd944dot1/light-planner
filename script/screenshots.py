"""Render the README pictures from the panel running in Home Assistant.

Starts a temporary Home Assistant, fills it with a few lights and one flow,
and writes the four images in docs/images. The sun markers follow the day
the script runs.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import signal
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path

import aiohttp
from PIL import Image
from playwright.sync_api import Page, sync_playwright
import yaml

REPO = Path(__file__).resolve().parents[1]
DEFAULT_SCENE = Path(__file__).resolve().parent / "screenshots.yaml"
ORIGIN_HOST = "127.0.0.1"
# What a light in the scene supports, as the template light action that gives it.
ACTIONS = {"brightness": "set_level", "color_temp": "set_temperature", "hs": "set_hs"}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--config",
        type=Path,
        default=DEFAULT_SCENE,
        help="YAML scene: home, lights, flow, and which pictures to take",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=REPO / "docs" / "images",
        help="Directory for the pictures named in the config",
    )
    args = parser.parse_args()
    scene = load_scene(args.config.resolve())
    output = args.output.resolve()
    output.mkdir(parents=True, exist_ok=True)

    config_dir = Path(tempfile.mkdtemp(prefix="light-planner-shots-"))
    port = free_port()
    origin = f"http://{ORIGIN_HOST}:{port}"
    print(f"Home Assistant config: {config_dir}", flush=True)
    print(f"Serving {origin}", flush=True)
    log_file = open(config_dir / "stdout.log", "w", encoding="utf-8")
    process = None
    try:
        write_config(config_dir, port, scene)
        process = start_hass(config_dir, log_file)
        wait_ready(origin, process, config_dir)
        token = onboard(origin)
        prepare(origin, token, scene)
        capture(origin, token, output, scene)
    except Exception:
        print_logs(config_dir)
        raise
    else:
        shutil.rmtree(config_dir, ignore_errors=True)
    finally:
        if process is not None:
            stop_hass(process)
        log_file.close()
    print(f"Wrote {output}", flush=True)
    return 0


def free_port() -> int:
    """Prefer 8123 so Home Assistant does not ask to confirm a port change."""
    with socket.socket() as sock:
        try:
            sock.bind((ORIGIN_HOST, 8123))
        except OSError:
            sock.bind((ORIGIN_HOST, 0))
        return sock.getsockname()[1]


def load_scene(path: Path) -> dict:
    """Home, lights, one flow, and the pictures to take."""
    try:
        scene = yaml.safe_load(path.read_text(encoding="utf-8"))
    except OSError as err:
        raise SystemExit(f"Could not read {path}: {err}") from err
    if not isinstance(scene, dict):
        raise SystemExit(f"{path} must be a mapping")
    missing = [key for key in ("home", "lights", "flow", "pictures") if key not in scene]
    if missing:
        raise SystemExit(f"{path} is missing {', '.join(missing)}")
    return scene


def write_config(config_dir: Path, port: int, scene: dict) -> None:
    components = config_dir / "custom_components"
    components.mkdir()
    (components / "light_planner").symlink_to(REPO / "custom_components" / "light_planner")
    home = scene["home"]
    lights = "\n".join(
        f"""      - name: {json.dumps(light["name"])}
        default_entity_id: {light["entity_id"]}
        unique_id: {light["unique_id"]}
        optimistic: true
        state: "on"
        turn_on: []
        turn_off: []"""
        + "".join(f"\n        {ACTIONS[ability]}: []" for ability in light.get("supports", []))
        for light in scene["lights"]
    )
    (config_dir / "configuration.yaml").write_text(
        f"""
homeassistant:
  name: {json.dumps(home["name"])}
  latitude: {home["latitude"]}
  longitude: {home["longitude"]}
  elevation: {home["elevation"]}
  unit_system: {home["unit_system"]}
  time_zone: {home["time_zone"]}
  currency: {home["currency"]}
  country: {home["country"]}
  language: {home["language"]}

frontend:
recorder:
person:
scene:
sun:

http:
  server_host: {ORIGIN_HOST}
  server_port: {port}

logger:
  default: warning

template:
  - light:
{lights}
""",
        encoding="utf-8",
    )


def start_hass(config_dir: Path, log_file) -> subprocess.Popen:
    return subprocess.Popen(
        [
            sys.executable,
            "-m",
            "homeassistant",
            "--config",
            str(config_dir),
            "--skip-pip",
            "--ignore-os-check",
        ],
        stdout=log_file,
        stderr=subprocess.STDOUT,
        start_new_session=True,
    )


def stop_hass(process: subprocess.Popen) -> None:
    if process.poll() is not None:
        return
    os.killpg(process.pid, signal.SIGTERM)
    try:
        process.wait(timeout=20)
    except subprocess.TimeoutExpired:
        os.killpg(process.pid, signal.SIGKILL)
        process.wait(timeout=10)


def wait_ready(origin: str, process: subprocess.Popen, config_dir: Path) -> None:
    deadline = time.time() + 180
    while time.time() < deadline:
        if process.poll() is not None:
            print_logs(config_dir)
            raise RuntimeError(f"Home Assistant exited with {process.returncode}")
        try:
            status, _body = request("GET", f"{origin}/api/onboarding")
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            status = 0
        if status == 200:
            print("Home Assistant is up", flush=True)
            return
        time.sleep(0.5)
    print_logs(config_dir)
    raise TimeoutError("Home Assistant did not open the onboarding API")


def onboard(origin: str) -> str:
    client_id = f"{origin}/"
    _status, created = request(
        "POST",
        f"{origin}/api/onboarding/users",
        body={
            "name": "Screenshots",
            "username": "dev",
            "password": "screenshot-login",
            "client_id": client_id,
            "language": "en",
        },
    )
    if not isinstance(created, dict) or "auth_code" not in created:
        raise RuntimeError(f"Could not create the owner: {created}")
    _status, token = request(
        "POST",
        f"{origin}/auth/token",
        form={
            "grant_type": "authorization_code",
            "code": created["auth_code"],
            "client_id": client_id,
        },
    )
    if not isinstance(token, dict) or "access_token" not in token:
        raise RuntimeError(f"Could not exchange the auth code: {token}")
    access = token["access_token"]
    for step in ("core_config", "analytics", "integration"):
        body = {"client_id": client_id, "redirect_uri": client_id} if step == "integration" else {}
        status, result = request("POST", f"{origin}/api/onboarding/{step}", access, body)
        if status >= 400:
            raise RuntimeError(f"Onboarding step {step} failed: {result}")
    status, steps = request("GET", f"{origin}/api/onboarding")
    if status >= 400 or not isinstance(steps, list) or not all(item.get("done") for item in steps):
        raise RuntimeError(f"Onboarding is incomplete: {steps}")
    print("Onboarding finished", flush=True)
    return access


def prepare(origin: str, token: str, scene: dict) -> None:
    ws = origin.replace("http://", "ws://") + "/api/websocket"
    wait_for_lights(origin, token, scene)
    areas = ensure_areas(ws, token, scene)
    assign_areas(ws, token, areas, scene)
    status, flow = request(
        "POST",
        f"{origin}/api/config/config_entries/flow",
        token,
        {"handler": "light_planner"},
    )
    if status >= 400 or not isinstance(flow, dict):
        raise RuntimeError(f"Could not start Light Planner setup: {flow}")
    if flow.get("type") != "create_entry":
        status, flow = request(
            "POST",
            f"{origin}/api/config/config_entries/flow/{flow['flow_id']}",
            token,
            {},
        )
        if status >= 400 or not isinstance(flow, dict) or flow.get("type") != "create_entry":
            raise RuntimeError(f"Could not add Light Planner: {flow}")
    saved = call_retry(ws, token, {"type": "light_planner/save", "flow": build_flow(scene["flow"], areas)})
    print(f"Saved flow {saved['flow']['name']}", flush=True)


def wait_for_lights(origin: str, token: str, scene: dict) -> None:
    wanted = {light["entity_id"] for light in scene["lights"]}
    deadline = time.time() + 60
    while time.time() < deadline:
        status, body = request("GET", f"{origin}/api/states", token)
        if status == 200 and isinstance(body, list):
            present = {item["entity_id"] for item in body}
            if wanted <= present:
                print("Lights are ready", flush=True)
                return
        time.sleep(0.5)
    raise TimeoutError(f"Timed out waiting for {sorted(wanted)}")


def area_names(scene: dict) -> set[str]:
    names = {light["area"] for light in scene["lights"] if light.get("area")}
    names.update(row["area"] for row in scene["flow"]["rows"] if row.get("area"))
    return names


def ensure_areas(ws: str, token: str, scene: dict) -> dict[str, str]:
    areas = {item["name"]: item["area_id"] for item in call(ws, token, {"type": "config/area_registry/list"})}
    # Onboarding creates "Living Room"; the scene uses sentence case.
    wanted = area_names(scene)
    titled = {name.title(): name for name in wanted}
    for current, area_id in list(areas.items()):
        preferred = titled.get(current)
        if preferred and preferred != current and preferred not in areas:
            updated = call(
                ws,
                token,
                {"type": "config/area_registry/update", "area_id": area_id, "name": preferred},
            )
            areas.pop(current)
            areas[preferred] = updated["area_id"]
    for name in sorted(wanted):
        if name not in areas:
            created = call(ws, token, {"type": "config/area_registry/create", "name": name})
            areas[name] = created["area_id"]
    return areas


def assign_areas(ws: str, token: str, areas: dict[str, str], scene: dict) -> None:
    for light in scene["lights"]:
        if not light.get("area"):
            continue
        call_retry(
            ws,
            token,
            {
                "type": "config/entity_registry/update",
                "entity_id": light["entity_id"],
                "area_id": areas[light["area"]],
            },
        )
    print("Areas assigned", flush=True)


def build_flow(spec: dict, areas: dict[str, str]) -> dict:
    return {
        "id": spec["id"],
        "name": spec["name"],
        "enabled": spec.get("enabled", True),
        "days": spec.get("days", [0, 1, 2, 3, 4, 5, 6]),
        "condition": spec.get("condition", "always"),
        "on_arrival": spec.get("on_arrival", "apply"),
        "rows": [build_row(row, areas) for row in spec["rows"]],
    }


def build_row(row: dict, areas: dict[str, str]) -> dict:
    target: dict = {}
    if area := row.get("area"):
        target["area_id"] = [areas[area]]
    if entity_id := row.get("entity_id"):
        target["entity_id"] = entity_id if isinstance(entity_id, list) else [entity_id]
    if excluded := row.get("exclude"):
        target["exclude"] = {"entity_id": list(excluded)}
    return {
        "id": row["id"],
        "target": target,
        "bars": [build_bar(bar) for bar in row["bars"]],
    }


def build_bar(bar: dict) -> dict:
    return {
        "id": bar["id"],
        "start": anchor(bar["start"], with_elevation=True),
        "end": anchor(bar["end"], with_elevation=False),
        "at_start": bar.get("at_start", "turn_on"),
        "at_end": bar.get("at_end", "turn_off"),
        "look": {
            "mode": "white",
            "kelvin": 2200,
            "rgb": [255, 255, 255],
            "brightness": 80,
            **(bar.get("look") or {}),
        },
    }


def anchor(value: str | dict, with_elevation: bool) -> dict:
    """A clock time, or sunset / sunrise. A mapping passes its fields through."""
    if isinstance(value, str):
        kind = value if value in ("sunset", "sunrise") else "time"
        clock = None if kind != "time" else value
        parsed: dict = {"type": kind, "time": clock, "offset": 0}
    else:
        parsed = {
            "type": value["type"],
            "time": value.get("time"),
            "offset": value.get("offset", 0),
        }
        if with_elevation:
            parsed["elevation"] = value.get("elevation")
        return parsed
    if with_elevation:
        parsed["elevation"] = None
    return parsed


def capture(origin: str, token: str, output: Path, scene: dict) -> None:
    stored = json.dumps(
        {
            "access_token": token,
            "token_type": "Bearer",
            "expires_in": 1800,
            "expires": int(time.time() * 1000) + 30 * 60 * 1000,
            "hassUrl": origin,
            "clientId": f"{origin}/",
        }
    )
    window = scene.get("browser") or {}
    pictures = scene["pictures"]
    flow_name = scene["flow"]["name"]
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
        context = browser.new_context(
            color_scheme=window.get("color_scheme", "dark"),
            viewport={"width": window.get("width", 1280), "height": window.get("height", 1800)},
            locale=window.get("locale", "en-US"),
            timezone_id=scene["home"]["time_zone"],
            device_scale_factor=1,
            service_workers="block",
        )
        context.add_init_script(f"localStorage.setItem('hassTokens', {json.dumps(stored)});")
        page = context.new_page()
        page.set_default_timeout(30_000)
        problems: list[str] = []
        page.on("pageerror", lambda err: problems.append(str(err)))
        try:
            open_flow(page, origin, scene["flow"]["id"], flow_name)
            shoot_editor(page, output / pictures["editor"]["file"], pictures["editor"]["bar"])
            shoot_target_picker(page, output / pictures["target_picker"]["file"], pictures["target_picker"]["row"])
            shoot_timeline(page, output / pictures["timeline"]["file"], pictures["timeline"])
            shoot_simulation(page, origin, output / pictures["simulation"]["file"], pictures["simulation"])
        except Exception:
            failure = output / "failure.png"
            page.screenshot(path=str(failure), full_page=True)
            print(f"Saved {failure}", flush=True)
            if problems:
                print("\n".join(problems[-20:]), flush=True)
            raise
        finally:
            browser.close()


def open_flow(page: Page, origin: str, flow_id: str, flow_name: str) -> None:
    page.goto(f"{origin}/light-planner/flow/{flow_id}", wait_until="domcontentloaded")
    # The panel lives in Home Assistant's shadow tree, which locators pierce.
    panel = page.locator("light-planner-panel")
    panel.wait_for(timeout=90_000)
    panel.get_by_text(flow_name).first.wait_for()
    dismiss_dialogs(page)
    try:
        panel.locator(".tbar").first.wait_for(timeout=15_000)
    except Exception:
        panel.locator(".flow-name", has_text=flow_name).click()
        panel.locator(".tbar").first.wait_for()
    panel.locator("ha-icon svg").first.wait_for(timeout=20_000)
    print("Panel is open", flush=True)


def dismiss_dialogs(page: Page) -> None:
    """A non-default port asks for confirmation and covers the panel until answered."""
    confirm = page.get_by_role("button", name="Confirm")
    try:
        confirm.click(timeout=4_000)
        print("Confirmed HTTP settings", flush=True)
    except Exception:
        pass
    page.keyboard.press("Escape")


def shoot_editor(page: Page, path: Path, bar_label: str) -> None:
    dismiss_dialogs(page)
    panel = page.locator("light-planner-panel")
    panel.locator(f'.tbar.main[aria-label*="{bar_label}"]').click()
    detail = panel.locator(".detail")
    # The time window's light opens in the light's own dialog, shown here on its color wheel.
    detail.locator(".look-tile hui-tile-card").click()
    dialog = panel.locator("ha-adaptive-dialog")
    light = dialog.locator(".real-light")
    light.wait_for()
    light.get_by_role("button", name="Color", exact=True).click()
    light.locator("ha-hs-color-picker").wait_for()
    page.wait_for_timeout(600)
    dialog.locator("dialog").screenshot(path=str(path))
    dialog.get_by_role("button", name="Cancel").click()
    print(f"Wrote {path.name}", flush=True)


def shoot_target_picker(page: Page, path: Path, row_name: str) -> None:
    panel = page.locator("light-planner-panel")
    panel.locator(".clamp", has_text=row_name).click()
    panel.locator(".placeholder").wait_for()
    page.wait_for_timeout(500)
    crop_between(panel, ".frame", ".detail", path)
    print(f"Wrote {path.name}", flush=True)


def shoot_timeline(page: Page, path: Path, picture: dict) -> None:
    panel = page.locator("light-planner-panel")
    frame = panel.locator(".frame")
    frame.evaluate("el => el.scrollIntoView({block: 'center'})")
    page.wait_for_timeout(100)
    box = frame.bounding_box()
    if box is None:
        raise RuntimeError("The timeline is not visible")
    clip = clip_of(box, page.viewport_size)
    bar = panel.locator(f'.tbar.main[data-bar="{picture["bar"]}"]')
    frames = drag(page, bar, dx=picture.get("dx", 160), frames=8, pause=90, clip=clip)
    save_gif(frames, path, 120)
    print(f"Wrote {path.name}", flush=True)


def shoot_simulation(page: Page, origin: str, path: Path, picture: dict) -> None:
    page.goto(f"{origin}/light-planner", wait_until="domcontentloaded")
    panel = page.locator("light-planner-panel")
    panel.locator(".ov-head").wait_for()
    panel.locator(".tile").first.wait_for()
    card = panel.locator("ha-card")
    card.evaluate("el => el.scrollIntoView({block: 'start'})")
    page.wait_for_timeout(100)
    box = card.bounding_box()
    if box is None:
        raise RuntimeError("The overview is not visible")
    viewport = page.viewport_size
    clip = clip_of(box, viewport)
    clip["height"] = min(clip["height"], 900)
    frames = step_day(
        page,
        panel.locator(".knob"),
        start=picture.get("from", 0.62),
        end=picture.get("to", 0.97),
        frames=picture.get("frames", 36),
        pause=300,
        clip=clip,
    )
    # Short steps read as the day going by; the first and last pictures stay a moment.
    hold = picture.get("hold", 1200)
    save_gif(frames, path, [hold, *[picture.get("duration", 160)] * (len(frames) - 2), hold])
    print(f"Wrote {path.name}", flush=True)


def crop_between(panel, top_selector: str, bottom_selector: str, path: Path) -> None:
    main = panel.locator("main")
    top = panel.locator(top_selector)
    bottom = panel.locator(bottom_selector)
    top.scroll_into_view_if_needed()
    main_box = main.bounding_box()
    top_box = top.bounding_box()
    bottom_box = bottom.bounding_box()
    if not main_box or not top_box or not bottom_box:
        raise RuntimeError("Could not measure the target picker")
    image = Image.open(BytesIO(main.screenshot()))
    scale = image.width / main_box["width"]
    left = clamp_px((top_box["x"] - main_box["x"]) * scale, image.width)
    upper = clamp_px((top_box["y"] - main_box["y"]) * scale, image.height)
    right = clamp_px(
        (max(top_box["x"] + top_box["width"], bottom_box["x"] + bottom_box["width"]) - main_box["x"]) * scale,
        image.width,
    )
    lower = clamp_px((bottom_box["y"] + bottom_box["height"] - main_box["y"]) * scale, image.height)
    if right - left < 20 or lower - upper < 20:
        raise RuntimeError(f"Target picker crop is empty: {(left, upper, right, lower)}")
    image.crop((left, upper, right, lower)).save(path)


def step_day(page: Page, knob, start: float, end: float, frames: int, pause: int, clip: dict) -> list[Image.Image]:
    """Move the day under the red line with its time label's arrow keys, 5 minutes a step, from and to shares of the day."""
    steps_per_day = 24 * 12
    first = round(start * steps_per_day)
    last = round(end * steps_per_day)
    knob.focus()
    page.keyboard.press("Home")
    for _ in range(first):
        page.keyboard.press("ArrowRight")
    page.wait_for_timeout(pause)
    shots = []
    done = first
    for index in range(frames):
        target = first + (last - first) * index // (frames - 1)
        for _ in range(target - done):
            page.keyboard.press("ArrowRight")
        done = target
        page.wait_for_timeout(pause)
        shots.append(Image.open(BytesIO(page.screenshot(clip=clip))).convert("RGB"))
    if len({shot.tobytes() for shot in shots}) < 2:
        raise RuntimeError("The recording did not move")
    return shots


def drag(page: Page, target, frames: int, pause: int, clip: dict, dx: int = 0, dx_ratio: tuple[float, float] | None = None) -> list[Image.Image]:
    box = target.bounding_box()
    if box is None:
        raise RuntimeError("Nothing to drag")
    if dx_ratio is None:
        start_x = box["x"] + box["width"] / 2
        end_x = start_x + dx
        y = box["y"] + min(box["height"] / 2, 24)
    else:
        start_x = box["x"] + box["width"] * dx_ratio[0]
        end_x = box["x"] + box["width"] * dx_ratio[1]
        y = box["y"] + box["height"] / 2
    page.mouse.move(start_x, y)
    page.mouse.down()
    shots = []
    steps = frames - 1
    try:
        for index in range(frames):
            x = start_x + (end_x - start_x) * index / steps
            page.mouse.move(x, y)
            page.wait_for_timeout(pause)
            shots.append(Image.open(BytesIO(page.screenshot(clip=clip))).convert("RGB"))
    finally:
        page.mouse.up()
    if len({shot.tobytes() for shot in shots}) < 2:
        raise RuntimeError("The recording did not move")
    return shots


def clip_of(box: dict, viewport: dict | None) -> dict:
    if viewport is None:
        raise RuntimeError("The page has no viewport")
    x = max(0, box["x"])
    y = max(0, box["y"])
    width = min(box["width"] - (x - box["x"]), viewport["width"] - x)
    height = min(box["height"] - (y - box["y"]), viewport["height"] - y)
    if width < 10 or height < 10:
        raise RuntimeError(f"Element is outside the viewport: {box}")
    return {"x": x, "y": y, "width": width, "height": height}


def clamp_px(value: float, limit: int) -> int:
    return min(limit, max(0, round(value)))


def save_gif(frames: list[Image.Image], path: Path, duration: int | list[int]) -> None:
    width = min(frame.width for frame in frames)
    height = min(frame.height for frame in frames)
    trimmed = [frame.crop((0, 0, width, height)) for frame in frames]
    trimmed[0].save(
        path,
        format="GIF",
        save_all=True,
        append_images=trimmed[1:],
        duration=duration,
        loop=0,
        disposal=2,
    )


def call(ws_url: str, token: str, command: dict):
    return asyncio.run(ws_call(ws_url, token, command))


def call_retry(ws_url: str, token: str, command: dict, seconds: int = 40):
    deadline = time.time() + seconds
    last: Exception | None = None
    while True:
        try:
            return call(ws_url, token, command)
        except Exception as err:
            last = err
            if time.time() >= deadline:
                raise RuntimeError(f"{command['type']} failed: {last}") from last
            time.sleep(1)


async def ws_call(ws_url: str, token: str, command: dict):
    async with aiohttp.ClientSession() as session:
        async with session.ws_connect(ws_url, heartbeat=30) as ws:
            async with asyncio.timeout(30):
                hello = await ws.receive_json()
            if hello.get("type") != "auth_required":
                raise RuntimeError(hello)
            await ws.send_json({"type": "auth", "access_token": token})
            async with asyncio.timeout(30):
                auth = await ws.receive_json()
            if auth.get("type") != "auth_ok":
                raise RuntimeError(auth)
            await ws.send_json({"id": 1, **command})
            while True:
                async with asyncio.timeout(30):
                    message = await ws.receive_json()
                if message.get("id") != 1:
                    continue
                if not message.get("success"):
                    raise RuntimeError(message.get("error") or message)
                return message.get("result")


def request(method: str, url: str, token: str | None = None, body: dict | None = None, form: dict | None = None):
    headers = {"Accept": "application/json"}
    data = None
    if token:
        headers["Authorization"] = f"Bearer {token}"
    if body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    elif form is not None:
        data = urllib.parse.urlencode(form).encode()
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            raw = response.read()
            parsed = json.loads(raw) if raw else None
            return response.status, parsed
    except urllib.error.HTTPError as err:
        raw = err.read().decode(errors="replace")
        try:
            parsed = json.loads(raw) if raw else raw
        except json.JSONDecodeError:
            parsed = raw
        return err.code, parsed


def print_logs(config_dir: Path) -> None:
    for name in ("stdout.log", "home-assistant.log"):
        path = config_dir / name
        if not path.exists():
            continue
        lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
        print(f"----- {path.name} -----", flush=True)
        print("\n".join(lines[-80:]), flush=True)


if __name__ == "__main__":
    raise SystemExit(main())
