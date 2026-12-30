"""One switch per flow, so dashboards and automations can turn a flow on and off."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, SIGNAL_FLOWS
from .engine import Engine


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    engine: Engine = hass.data[DOMAIN]
    registry = er.async_get(hass)
    known: set[str] = set()

    @callback
    def follow_flows() -> None:
        ids = {flow["id"] for flow in engine.store.flows}
        for entity in er.async_entries_for_config_entry(registry, entry.entry_id):
            if entity.unique_id not in ids:
                registry.async_remove(entity.entity_id)
        async_add_entities(
            FlowSwitch(engine, flow) for flow in engine.store.flows if flow["id"] not in known
        )
        known.clear()
        known.update(ids)

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_FLOWS, follow_flows))
    follow_flows()


class FlowSwitch(SwitchEntity):
    # Keeps it out of "turn off everything in this area" and of voice assistants by default.
    _attr_entity_category = EntityCategory.CONFIG
    _attr_has_entity_name = True
    _attr_icon = "mdi:lightbulb-auto-outline"
    _attr_should_poll = False

    def __init__(self, engine: Engine, flow: dict[str, Any]) -> None:
        self._engine = engine
        self._flow_id: str = flow["id"]
        self._attr_unique_id = self._flow_id
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, DOMAIN)}, name="Light Planner", entry_type=DeviceEntryType.SERVICE
        )
        self._read(flow)

    def _read(self, flow: dict[str, Any]) -> None:
        self._attr_name = flow["name"].strip()
        self._attr_is_on = flow["enabled"]

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_FLOWS, self._flows_changed))
        self._flows_changed()

    @callback
    def _flows_changed(self) -> None:
        for flow in self._engine.store.flows:
            if flow["id"] == self._flow_id:
                self._read(flow)
                self.async_write_ha_state()

    async def async_turn_on(self, **kwargs: Any) -> None:
        self._engine.set_enabled(self._flow_id, True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        self._engine.set_enabled(self._flow_id, False)
