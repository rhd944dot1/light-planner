"""Name Light Planner as the cause of what it switches, as an automation is named."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

from homeassistant.components.logbook import (
    LOGBOOK_ENTRY_CONTEXT_ID,
    LOGBOOK_ENTRY_MESSAGE,
    LOGBOOK_ENTRY_NAME,
    LazyEventPartialState,
)
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, EVENT_APPLIED

# The logbook has no translations for integrations' messages, so they follow the
# language set for Home Assistant.
_TEXTS: dict[str, dict[str, str]] = {
    "en": {
        "start": "{flow} started",
        "end": "{flow} ended",
        "arrival": "{flow}, somebody came home",
        "apply": "{flow}, Apply now",
        "handover": "{after} ended, {flow} takes over",
        "late": " (caught up after a restart)",
    },
    "de": {
        "start": "{flow} beginnt",
        "end": "{flow} endet",
        "arrival": "{flow}, jemand ist heimgekommen",
        "apply": "{flow}, Jetzt anwenden",
        "handover": "{after} endet, {flow} übernimmt",
        "late": " (nach Neustart nachgeholt)",
    },
}


def describe(data: dict[str, Any], language: str) -> str:
    """For example: "Evening ended"."""
    texts = _TEXTS.get(language.split("-")[0], _TEXTS["en"])
    reason = "handover" if data.get("after") else data.get("reason", "start")
    what = texts.get(reason, texts["start"]).format(flow=data.get("flow"), after=data.get("after"))
    return what + texts["late"] if data.get("late") else what


@callback
def async_describe_events(
    hass: HomeAssistant,
    async_describe_event: Callable[
        [str, str, Callable[[LazyEventPartialState], dict[str, Any]]], None
    ],
) -> None:
    """Describe logbook events."""

    @callback
    def async_describe_applied(event: LazyEventPartialState) -> dict[str, Any]:
        return {
            LOGBOOK_ENTRY_NAME: "Light Planner",
            LOGBOOK_ENTRY_MESSAGE: describe(event.data, hass.config.language),
            LOGBOOK_ENTRY_CONTEXT_ID: event.context_id,
        }

    async_describe_event(DOMAIN, EVENT_APPLIED, async_describe_applied)
