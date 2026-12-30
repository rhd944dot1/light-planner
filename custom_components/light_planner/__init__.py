"""Light Planner: run lights, labels, areas and scenes through named flows from a panel."""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from . import websocket_api
from .const import DOMAIN, PANEL_COMPONENT, PANEL_PATH, STATIC_URL
from .engine import Engine
from .store import PlannerStore

_REGISTERED = f"{DOMAIN}_registered"
_FRONTEND = Path(__file__).parent / "frontend"
_PLATFORMS = [Platform.SWITCH]


def _fingerprint() -> str:
    """A short hash of the panel's code, so a browser never keeps an old copy after it changes."""
    code = (_FRONTEND / f"{PANEL_COMPONENT}.js").read_bytes()
    return hashlib.sha256(code).hexdigest()[:12]


async def _async_register_panel(hass: HomeAssistant) -> None:
    integration = await async_get_integration(hass, DOMAIN)
    if _REGISTERED not in hass.data:
        # Static routes and commands can't be removed, so they survive a reload.
        hass.data[_REGISTERED] = True
        websocket_api.async_setup(hass)
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(_FRONTEND), False)]
        )
    fingerprint = await hass.async_add_executor_job(_fingerprint)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name=PANEL_COMPONENT,
        sidebar_title="Light Planner",
        sidebar_icon="mdi:lightbulb-auto-outline",
        module_url=f"{STATIC_URL}/{PANEL_COMPONENT}.js?v={integration.version}-{fingerprint}",
        require_admin=True,
    )


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    store = PlannerStore(hass)
    await store.async_load()
    engine = Engine(hass, store)
    hass.data[DOMAIN] = engine
    await _async_register_panel(hass)
    await hass.config_entries.async_forward_entry_setups(entry, _PLATFORMS)
    engine.async_start()
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if not await hass.config_entries.async_unload_platforms(entry, _PLATFORMS):
        return False
    engine: Engine = hass.data.pop(DOMAIN)
    engine.async_stop()
    await engine.store.async_flush()
    frontend.async_remove_panel(hass, PANEL_PATH)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Removing the integration also removes the flows."""
    await PlannerStore(hass).async_remove()
