# AI Agent Instructions

Light Planner is a Home Assistant custom integration in `custom_components/light_planner`. It schedules lights from a sidebar panel. This file is adapted from [Home Assistant Core's `AGENTS.md`](https://github.com/home-assistant/core/blob/dev/AGENTS.md). When the two disagree, follow this file.

The minimum Home Assistant version is 2026.10 (`hacs.json`). Tests and CI use Python 3.14. Flows already stored by older versions must keep loading.

There is no quality scale, no `strings.json`, and no separate library on PyPI. Do not add `quality_scale.yaml`, a scaffold, or a build step.

## Git Commit Guidelines

- **Do not amend, squash, or rebase commits that have already been pushed to the PR branch after the PR is opened.** Reviewers need the commit history, and the diff since their last review.

## Pull Requests

- This repository has no pull request template. Say what changed, why, and how it was tested.
- Give every pull request one label. The release notes (`.github/release.yml`) group by it: `feature` (something new), `enhancement` (something existing works better), `fix`, `documentation`. `ci` and `dependencies` stay out of the notes; Dependabot sets `dependencies` itself. Set it when opening the pull request: `gh pr create --label feature`, or on the web through the link `https://github.com/rhd944dot1/light-planner/compare/main...<branch>?expand=1&labels=feature`.
- A dependency bump (GitHub Actions or `requirements_test.txt`) contains only the changes that bump requires. Other work goes in its own pull request. Dependabot opens those bumps; leave its description as it is.
- Call out a change to stored flow documents, the storage key, or behavior the README already promises (overlap, arrival, manual changes, restart catch-up).
- Do not bump `version` in `manifest.json` by hand. The Release workflow (`.github/workflows/release.yml`, run by hand with a version) sets it in a commit that only the release tag points to, so `main` keeps the last version set before. The panel URL is cached with `?v=` set from that version and a hash of the panel code.

## Development Commands

```bash
uv venv && uv pip install -r requirements_test.txt
.venv/bin/python -m pytest tests
node --check custom_components/light_planner/frontend/light-planner-panel.js
```

CI on Python 3.14 installs `requirements_test.txt` and runs those same pytest and `node --check` commands. `.github/workflows/validate.yml` runs hassfest and the HACS action. There is no `script/setup`, pre-commit, or linter. Do not add a formatter, bundler, or npm package unless asked.

`manifest.json` has an empty `requirements` list. Astral and the frontend come with Home Assistant. Do not pin them on the integration.

## Python Syntax Notes

- Python 3.14 is the minimum, matching Home Assistant 2026.10. Do not flag syntax that requires 3.14, and do not suggest workarounds for older Python.
- Python 3.14 allows `except TypeA, TypeB:` without parentheses. Never flag this.
- Python 3.14 evaluates annotations lazily (PEP 649). Unquoted forward references are valid. Existing modules start with `from __future__ import annotations`. Keep that import in files that have it, and use it in a new Python module.

## Layout

| Module | Role |
| --- | --- |
| `schedule.py` | Flow logic and `FLOW_SCHEMA`. No Home Assistant imports. |
| `engine.py` | Timers, presence, targets, and light and scene calls. |
| `logbook.py` | Describes the `light_planner_applied` event, so the logbook names Light Planner as the cause of what it switches. |
| `switch.py` | One switch per flow for its `enabled` field. The only entity platform. |
| `store.py` | `Store` at `light_planner.flows`, version 1. |
| `websocket_api.py` | Admin WebSocket commands the panel calls. |
| `config_flow.py` | Empty form. One config entry. No options flow. |
| `__init__.py` | Sets up the entry, the static path, and the sidebar panel. |
| `frontend/light-planner-panel.js` | The panel. One file, no build. |
| `translations/en.json`, `translations/de.json` | Config-flow strings only. |

- Scheduling rules belong in `schedule.py`, with a test in `tests/test_schedule.py` that does not need Home Assistant. Applying a decision to lights, sun, or presence belongs in `engine.py`, with a test in `tests/test_integration.py`.
- Keep `schedule.py` inside this repository. Do not import `homeassistant` from it.
- Do not add an entity besides the flow switches, a `scan_interval`, an options flow, or a name field on the config flow. The flow takes no user input. `single_config_entry` is already set.

## Storage

- Flows live in `Store(hass, 1, "light_planner.flows")`. Removing the integration also deletes the pre-0.2 key `light_planner.schedules`.
- `upgrade_flow` turns a 0.3 row (`target.type` and `target.id`) into a Home Assistant target. Add a case to `tests/test_flow.py` when the stored shape changes. New fields need defaults so older documents still validate.
- Times are stored as `HH:MM` only.
- Do not bump the store version without a migration that reads the previous data.
- An invalid stored flow is skipped with a warning. It must not abort setup.

## WebSocket and lifecycle

- Commands are `light_planner/options`, `list`, `subscribe`, `save`, `delete`, `preview`, `apply_now`, and `clear_manual`. A new command uses the `light_planner/` prefix, `@websocket_api.require_admin`, and the same registration in `async_setup`.
- Static paths and WebSocket commands are registered once and cannot be removed. Unload removes the switches and the panel, stops the engine, and flushes the store. Do not unregister commands on unload.
- The panel is registered with `require_admin=True`. The custom element name is `light-planner-panel` (`const.py` and `customElements.define`).
- `Engine.set_enabled` must not wait for the engine's lock. The engine holds it during blocking calls, and a scene or script it runs may switch a flow.
- Every change to the stored flows sends `SIGNAL_FLOWS`. The switches and `subscribe` follow it, so an open panel never saves an outdated `enabled`.
- Save and apply validate with `FLOW_SCHEMA` and `flow_incomplete_reason`. Preview drops a draft that does not parse. Do not add a second validator.

## Panel

- Edit `custom_components/light_planner/frontend/light-planner-panel.js` in place. Check it with `node --check`. Do not add TypeScript, Lit, or a bundler.
- Build UI with `h`, `fill`, `icon`, `haButton`, `segmented`, and `iconButton`, and with Home Assistant elements (`ha-form`, `ha-selector`, `ha-card`, `ha-alert`, `ha-button`, `ha-icon`, `ha-control-select`). Use the Home Assistant CSS variables already used in `STYLE`.
- The element implements the `hass`, `narrow`, `route`, and `panel` setters. Pass `hass` through to `ha-form`, `ha-selector`, and `ha-menu-button`.
- User-visible panel strings are keys in both `I18N.en` and `I18N.de`. Add both in the same change. Placeholders are `{name}`. Plurals use `_one` and `_other` via `_plural`. A missing translation falls back to English. Do not add a language unless asked.
- Validation text is an English string in `schedule.py` or `websocket_api.py`. German looks that string up as `err.<english text>` in `I18N.de`. English shows the string itself. A new or reworded message updates the German key to the exact English text.
- Config-flow copy stays in `translations/en.json` and `translations/de.json`. Do not put panel strings there, and do not generate translations from `strings.json`.

## Testing

- Run `.venv/bin/python -m pytest tests`.
- `tests/test_schedule.py` covers windows, ranking, presence, and manual-change rules with no Home Assistant.
- `tests/test_flow.py` covers `FLOW_SCHEMA`, incomplete flows, and `upgrade_flow`.
- `tests/test_integration.py` drives the WebSocket API with `hass` and `hass_ws_client`. Sun is `FakeSun` (sunset 17:00, sunrise 07:00, the elevation is reached at 16:00) unless the test is marked `real_sun`.
- `enable_custom_integrations` is already autouse. Do not add it again.
- Match the test file you edit. These tests annotate the return as `-> None` and leave pytest fixtures untyped. Hardcoded entity ids such as `light.a` are fine.
- Prefer `pytest.mark.parametrize` over a copied test body or a branch inside a test.
- Patch `HaSun` where it is used, `custom_components.light_planner.engine.HaSun`, as `conftest.py` does.
- Do not add snapshot tests.
- For a bug, add a test that fails before the fix. For new behavior, add a test that locks it.

## Code review

- Start a review comment with one sentence that says what to change.
- Do not comment on formatting. CI does not format the code.
- Flag comments that narrate the next line or justify the edit.
- Do not ask for extra checks on fields `FLOW_SCHEMA` or `flow_incomplete_reason` already reject. After that validation, use `data["key"]`, not `.get("key")`.
- The README is the user-facing spec for overlap, arrival, manual changes, and restart catch-up. A review that proposes simplifying those needs a failing test that shows the current behavior is wrong.

## Good practices

- A comment says why, in one line, or it is absent. Do not restate the code, add section banners, or describe what the code used to do. A comment in a test that says why an assertion exists is fine.
- Keep a `try` around only the call that raises, and handle the result in `else`.
- Use `a if condition else b` when both branches only assign the same name.
- An assert that exists only to narrow a type goes behind `if TYPE_CHECKING:`.
- A constant used by more than one integration module goes in `const.py`. A constant used only in `schedule.py` stays there, so that module does not import the integration package.
- WebSocket commands and the panel stay admin-only.
- Do not stringify an exception into a message shown in the panel. Validation messages are the fixed English strings above, with a German `err.` key.

## Behavior the tests lock

The README sections "How overlapping time windows work", "Manually changed lights", and "Good to know" are the spec. These are the shortcuts that break it:

- A row that names a light wins where it has a bar. Outside that bar, device, area, floor, and label rows apply, and the window that started last wins. A later entry in the list wins a tie.
- A bar's end action runs only for lights nothing else still covers. A manually changed light still gets that end action.
- Arrival applies what is scheduled at that moment, including a window set to only adjust lights that are on. Leaving home does not end a flow.
- Restart catch-up runs missed starts and ends. A window that both started and ended while Home Assistant was down is skipped.
- Lights, switches, input booleans and scenes are scheduled. Switches join a row only when picked themselves or through their device.

## AI policy

Open a pull request when the user asks for one.

Do not post issue comments, pull request comments, reviews, or replies unless the user explicitly asks you to send that text. Write the proposed comment in the reply and leave sending it to the user.

Home Assistant Core's ban on autonomous pull requests applies to Core. A request in this repository to open a pull request is a request to open one.
