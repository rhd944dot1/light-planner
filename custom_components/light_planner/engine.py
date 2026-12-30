"""Connects the flow logic to Home Assistant: timers, presence, targets, lights."""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterable, Mapping
from dataclasses import asdict, dataclass, replace
from datetime import UTC, date, datetime, time, timedelta
import logging
from typing import Any

from astral import SunDirection
from astral.sun import elevation as sun_elevation, noon, time_at_elevation
from homeassistant.const import (
    EVENT_HOMEASSISTANT_STOP,
    EVENT_STATE_CHANGED,
    STATE_ON,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
)
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    State,
    callback,
    split_entity_id,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.sun import get_astral_event_date, get_astral_observer
from homeassistant.helpers.target import TargetSelection, async_extract_referenced_entity_ids
from homeassistant.util import dt as dt_util

from .const import EVENT_APPLIED, SIGNAL_FLOWS
from .schedule import (
    OFF,
    UNCHANGED,
    Action,
    Bar,
    Decision,
    Env,
    Event as PlanEvent,
    Flow,
    Row,
    active_bar,
    day_events,
    day_segments,
    decide,
    events_between,
    left_alone,
    manual_counts,
    missed_events,
    next_moment,
    run_start,
)
from .store import PlannerStore

_LOGGER = logging.getLogger(__name__)
_GONE = (STATE_UNKNOWN, STATE_UNAVAILABLE)
# Lamps report late and round values: what changes less than this, or right after our own
# command without a user behind it, isn't somebody changing the light.
_ECHO_TIME = timedelta(seconds=15)
_OWN_CONTEXT_TIME = timedelta(minutes=1)
_BRIGHTNESS_TOLERANCE = 8
_KELVIN_TOLERANCE = 150
_RGB_TOLERANCE = 25
_MANUAL_KEPT = timedelta(hours=24)
# Plain on/off entities. They join only when picked themselves or through their device:
# an area or label would otherwise pull in pumps and heaters along with the lamps.
SWITCH_DOMAINS = ("switch", "input_boolean")
_SWITCHABLE = tuple(f"{domain}." for domain in ("light", *SWITCH_DOMAINS))


@dataclass(eq=False)
class Why:
    """One decision of a flow. Its commands share one context, so the logbook shows
    their state changes as caused by Light Planner, like an automation's."""

    flow: Flow
    reason: str  # start, end, arrival or apply
    late: bool = False  # caught up after Home Assistant wasn't running
    after: Flow | None = None  # the flow whose end handed the light over
    context: Context | None = None


class HaSun:
    """Sun moments at the configured home location."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._cache: dict[tuple[Any, ...], datetime | None] = {}

    def event(self, kind: str, day: date) -> datetime | None:
        key = (kind, day)
        if key not in self._cache:
            self._cache[key] = get_astral_event_date(self._hass, kind, day)
        return self._cache[key]

    def below(self, elevation: float, day: date) -> datetime | None:
        key = (elevation, day)
        if key not in self._cache:
            self._cache[key] = self._below(elevation, day)
        return self._cache[key]

    def _below(self, elevation: float, day: date) -> datetime | None:
        observer = get_astral_observer(self._hass)
        try:
            return time_at_elevation(observer, elevation, day, SunDirection.SETTING, tzinfo=UTC)
        except ValueError:
            # Never crossed: at noon the sun is either below all day or above all day.
            highest = noon(observer, day, tzinfo=UTC)
            below = sun_elevation(observer, highest) < elevation
            return highest if below else None


def _snapshot(hass: HomeAssistant, entity_id: str) -> dict[str, Any] | None:
    state = hass.states.get(entity_id)
    if state is None or state.state in _GONE:
        return None
    data: dict[str, Any] = {}
    if state.state == STATE_ON and state.domain == "light":
        attributes = state.attributes
        if attributes.get("brightness") is not None:
            data["brightness"] = attributes["brightness"]
        if attributes.get("color_mode") == "color_temp":
            data["color_temp_kelvin"] = attributes.get("color_temp_kelvin")
        elif attributes.get("rgb_color") is not None:
            data["rgb_color"] = list(attributes["rgb_color"])
    return {"state": state.state, "data": data, "at": dt_util.utcnow().isoformat()}


def _of_domain(*domains: str) -> Callable[[Mapping[str, Any]], bool]:
    prefix = tuple(f"{domain}." for domain in domains)

    @callback
    def matches(event_data: Mapping[str, Any]) -> bool:
        return event_data["entity_id"].startswith(prefix)

    return matches


def _usable(*states: State | None) -> bool:
    return all(state is not None and state.state not in _GONE for state in states)


def _differs(old: Any, new: Any, tolerance: int) -> bool:
    return old is not None and new is not None and abs(old - new) >= tolerance


def _really_changed(old: State, new: State) -> bool:
    """Switched, or visibly different; a value appearing or vanishing alone doesn't count."""
    if old.state != new.state:
        return True
    if new.state != STATE_ON:
        return False
    before, after = old.attributes, new.attributes
    if _differs(before.get("brightness"), after.get("brightness"), _BRIGHTNESS_TOLERANCE):
        return True
    if before.get("color_mode") == after.get("color_mode") == "color_temp":
        return _differs(
            before.get("color_temp_kelvin"), after.get("color_temp_kelvin"), _KELVIN_TOLERANCE
        )
    old_rgb, new_rgb = before.get("rgb_color"), after.get("rgb_color")
    if old_rgb is None or new_rgb is None:
        return False
    return any(_differs(a, b, _RGB_TOLERANCE) for a, b in zip(old_rgb, new_rgb, strict=True))


class Engine:
    """Runs all flows. Everything that switches lights holds the lock."""

    def __init__(self, hass: HomeAssistant, store: PlannerStore) -> None:
        self.hass = hass
        self.store = store
        self.env = Env(dt_util.get_default_time_zone(), HaSun(hass))
        self.flows: list[Flow] = []
        self._lock = asyncio.Lock()
        self._cancel_timer: CALLBACK_TYPE | None = None
        self._cancel: list[CALLBACK_TYPE] = []
        self._last = dt_util.utcnow()
        self._home: dict[str, bool] = {}
        self._running = False
        self._own_contexts: dict[str, datetime] = {}
        self._commanded: dict[str, datetime] = {}
        self._rebuild()

    @callback
    def async_start(self) -> None:
        """Wait for startup, or restored persons would look like people arriving."""
        self._cancel.append(async_at_started(self.hass, self._arm))
        self._cancel.append(self.hass.bus.async_listen(EVENT_HOMEASSISTANT_STOP, self._on_stop))

    @callback
    def async_stop(self) -> None:
        self._running = False
        if self._cancel_timer:
            self._cancel_timer()
            self._cancel_timer = None
        while self._cancel:
            self._cancel.pop()()

    @callback
    def _on_stop(self, _event: Event) -> None:
        self.async_stop()

    @callback
    def _arm(self, _hass: HomeAssistant) -> None:
        self._running = True
        self._home = self._current_home()
        for domains, handler in (
            (("person",), self._person_changed),
            (("light", *SWITCH_DOMAINS), self._light_changed),
        ):
            self._cancel.append(
                self.hass.bus.async_listen(
                    EVENT_STATE_CHANGED, handler, event_filter=_of_domain(*domains)
                )
            )
        since = dt_util.parse_datetime(self.store.handled) if self.store.handled else None
        self._handled_until(dt_util.utcnow())
        self._plan()
        if since is not None:
            self.hass.async_create_task(self._catch_up(since))

    def _handled_until(self, moment: datetime) -> None:
        self._last = moment
        self.store.handled = moment.isoformat()
        self.store.save()

    async def _catch_up(self, since: datetime) -> None:
        """Starts and ends that fell into the time Home Assistant wasn't running."""
        async with self._lock:
            if not self._running:
                return
            now = dt_util.utcnow()
            await self._handle(missed_events(self.flows, since, now, self.env), now, late=True)

    def _rebuild(self) -> None:
        self.flows = [Flow.from_dict(raw) for raw in self.store.flows]

    # Configuration

    async def async_save(self, raw: dict[str, Any]) -> None:
        async with self._lock:
            for index, existing in enumerate(self.store.flows):
                if existing["id"] == raw["id"]:
                    if raw["enabled"] and not existing["enabled"]:
                        self._drop_old_snapshots(Flow.from_dict(raw))
                    self.store.flows[index] = raw
                    break
            else:
                self.store.flows.append(raw)
            bars = {bar["id"] for row in raw["rows"] for bar in row["bars"]}
            saved = self.store.snapshots.get(raw["id"], {})
            for bar_id in set(saved) - bars:
                del saved[bar_id]
            self._changed()

    async def async_delete(self, flow_id: str) -> None:
        async with self._lock:
            self.store.flows = [f for f in self.store.flows if f["id"] != flow_id]
            self.store.snapshots.pop(flow_id, None)
            self._changed()

    @callback
    def set_enabled(self, flow_id: str, enabled: bool) -> None:
        """Without the lock: a scene or script run by a flow may switch flows, and would wait forever."""
        flow = next((flow for flow in self.flows if flow.id == flow_id), None)
        if flow is None or flow.enabled == enabled:
            return
        if enabled:
            self._drop_old_snapshots(flow)
        self.store.flows = [
            {**raw, "enabled": enabled} if raw["id"] == flow_id else raw for raw in self.store.flows
        ]
        self._changed()

    def _drop_old_snapshots(self, flow: Flow) -> None:
        """Turned off while running, a flow never got to restore; by now those states are outdated."""
        now = dt_util.utcnow()
        running = {found[0].id for row in flow.rows if (found := active_bar(flow, row, now, self.env))}
        saved = self.store.snapshots.get(flow.id, {})
        for bar_id, lights in list(saved.items()):
            # A running bar's own are at most a day old, or they're from an earlier run.
            fresh = {
                light: snapshot
                for light, snapshot in lights.items()
                if now - dt_util.parse_datetime(snapshot["at"], raise_on_error=True) < timedelta(days=1)
            }
            if bar_id in running and fresh:
                saved[bar_id] = fresh
            else:
                del saved[bar_id]

    def _changed(self) -> None:
        now = dt_util.utcnow()
        # An automation switching a flow at 18:00 must not swallow what else starts at 18:00.
        due = events_between(self.flows, self._last, now, self.env) if self._running else []
        self.store.save()
        self._rebuild()
        if self._running:
            self._handled_until(now)
            self._plan()
        if due:
            self.hass.async_create_task(self._run_due(due, now))
        async_dispatcher_send(self.hass, SIGNAL_FLOWS)

    async def _run_due(self, events: list[PlanEvent], now: datetime) -> None:
        async with self._lock:
            if self._running:
                await self._handle(events, now)

    # Targets

    def lights_of(self, row: Row) -> list[str]:
        """Resolved by Home Assistant, fresh every time: a newly labeled light joins by itself.

        Switches count only when picked themselves or through a picked device.
        """
        target = {key: value for key, value in row.target.items() if key != "exclude"}
        picked = {key: value for key, value in target.items() if key in ("entity_id", "device_id")}
        excluded = self._resolve(row.target.get("exclude", {}))
        lights = {e for e in self._resolve(target) if e.startswith("light.")}
        switches = {
            e for e in self._resolve(picked) if e.split(".")[0] in SWITCH_DOMAINS
        }
        return sorted((lights | switches) - excluded)

    def _resolve(self, target: Mapping[str, Any]) -> set[str]:
        selected = async_extract_referenced_entity_ids(self.hass, TargetSelection(target))
        return selected.referenced | selected.indirectly_referenced

    def _scene_entities(self, row: Row) -> list[str]:
        """Lights a scene names. End actions must not turn other domains on or off."""
        result: dict[str, None] = {}
        for scene in row.scenes:
            if (state := self.hass.states.get(scene)) is None:
                continue
            listed = state.attributes.get("entity_id") or []
            if isinstance(listed, str):
                listed = (listed,)
            result.update(
                dict.fromkeys(
                    entity_id
                    for entity_id in listed
                    if isinstance(entity_id, str) and entity_id.startswith("light.")
                )
            )
        return list(result)

    def _entities_of(self, row: Row) -> tuple[str, ...]:
        """Everything a row switches: its lights and what its scenes contain."""
        return (*self.lights_of(row), *self._scene_entities(row))

    # Manual changes

    @callback
    def _light_changed(self, event: Event[EventStateChangedData]) -> None:
        old, new = event.data["old_state"], event.data["new_state"]
        if not _usable(old, new) or not _really_changed(old, new):
            return
        if not self._is_watched(new.entity_id):
            return
        context = new.context
        now = dt_util.utcnow()
        if context.id in self._own_contexts or context.parent_id in self._own_contexts:
            return
        commanded = self._commanded.get(new.entity_id)
        if context.user_id is None and commanded is not None and now - commanded < _ECHO_TIME:
            return
        self.store.manual[new.entity_id] = now.isoformat()
        self._drop_old_marks(now)
        self.store.save()

    def _is_watched(self, entity_id: str) -> bool:
        """Only flows with the setting need this; other lights may change as often as they like."""
        return any(
            entity_id in self._entities_of(row)
            for flow in self.flows
            if flow.enabled and flow.respect_manual
            for row in flow.rows
        )

    def _drop_old_marks(self, now: datetime) -> None:
        for entity_id, changed in list(self.store.manual.items()):
            if now - dt_util.parse_datetime(changed, raise_on_error=True) > _MANUAL_KEPT:
                del self.store.manual[entity_id]

    def _is_manual(self, flow: Flow, entity_id: str, moment: datetime) -> bool:
        changed = self.store.manual.get(entity_id)
        if changed is None:
            return False
        moment_changed = dt_util.parse_datetime(changed, raise_on_error=True)
        return manual_counts(flow, moment_changed, moment, self.env)

    def _scene_is_manual(self, flow: Flow, row: Row, moment: datetime) -> bool:
        """A scene can't skip single lights, so one changed light holds it back."""
        return any(self._is_manual(flow, e, moment) for e in self._scene_entities(row))

    def _forget_marks(self, flow: Flow, now: datetime) -> None:
        """A flow's run is over: its lights count as untouched again, unless another run needs them."""
        if not flow.respect_manual or run_start(flow, now, self.env) is not None:
            return
        for row in flow.rows:
            for entity_id in self._entities_of(row):
                if entity_id in self.store.manual and not self._kept_by_other_flow(flow, entity_id, now):
                    del self.store.manual[entity_id]

    def _kept_by_other_flow(self, ended: Flow, entity_id: str, now: datetime) -> bool:
        for flow in self.flows:
            if flow.id == ended.id or not flow.enabled or not flow.respect_manual:
                continue
            for row in flow.rows:
                if entity_id in self._entities_of(row) and active_bar(flow, row, now, self.env):
                    return True
        return False

    async def async_clear_manual(self, entity_id: str) -> None:
        async with self._lock:
            self.store.manual.pop(entity_id, None)
            self.store.save()

    # Presence

    def _current_home(self) -> dict[str, bool]:
        return {
            state.entity_id: state.state == "home" for state in self.hass.states.async_all("person")
        }

    def _condition_met(self, flow: Flow) -> bool:
        return flow.present(self._current_home())

    async def _person_changed(self, event: Event[EventStateChangedData]) -> None:
        before, self._home = self._home, self._current_home()
        if not _usable(event.data["old_state"], event.data["new_state"]) or before == self._home:
            return
        async with self._lock:
            now = dt_util.utcnow()
            triggered = {
                flow.id
                for flow in self.flows
                if flow.reacts_to_presence and flow.arrival(before, self._home)
            }
            decisions = decide(
                self.flows,
                now,
                self.env,
                self.lights_of,
                lambda flow: flow.reacts_to_presence and self._condition_met(flow),
            )
            arrivals: dict[str, Why] = {}
            for light, decision in decisions.items():
                if decision.flow.id not in triggered:
                    continue
                if self._is_manual(decision.flow, light, now):
                    continue
                why = arrivals.setdefault(decision.flow.id, Why(decision.flow, "arrival"))
                self._remember(decision.flow, decision.bar, [light])
                await self._set(light, decision.action, why=why)
            for flow in self.flows:
                if flow.id in triggered and flow.enabled:
                    await self._start_scenes(flow, now, arrivals.get(flow.id, Why(flow, "arrival")))
            self.store.save()

    async def _start_scenes(
        self, flow: Flow, now: datetime, why: Why, respect_manual: bool = True
    ) -> None:
        for row in flow.rows:
            if not row.scenes:
                continue
            if (running := active_bar(flow, row, now, self.env)) is None:
                continue
            if respect_manual and self._scene_is_manual(flow, row, now):
                continue
            self._remember(flow, running[0], self._scene_entities(row))
            await self._activate_scene(row, why)

    # Timer

    def _plan(self) -> None:
        if self._cancel_timer:
            self._cancel_timer()
        tomorrow = dt_util.start_of_local_day() + timedelta(days=1)
        moment = next_moment(self.flows, self._last, self.env)
        point = min(moment, tomorrow) if moment else tomorrow
        self._cancel_timer = async_track_point_in_utc_time(self.hass, self._tick, point)

    async def _tick(self, _now: datetime) -> None:
        self._cancel_timer = None
        async with self._lock:
            now = dt_util.utcnow()
            events = events_between(self.flows, self._last, now, self.env)
            # First, or a flow switched in the meantime would take up the same events again.
            self._handled_until(now)
            await self._handle(events, now)
            self._plan()

    async def _handle(self, events: list[PlanEvent], now: datetime, late: bool = False) -> None:
        for event in events:
            if event.kind == "start":
                await self._on_start(event.flow, event.row, event.bar, now, late)
            else:
                await self._on_end(event, now, late)

    async def _on_start(
        self, flow: Flow, row: Row, bar: Bar, now: datetime, late: bool = False
    ) -> None:
        # It may have been turned off or deleted since this start came due.
        if not any(known.id == flow.id and known.enabled for known in self.flows):
            return
        if not self._condition_met(flow):
            return
        why = Why(flow, "start", late)
        if row.scenes and not self._scene_is_manual(flow, row, now):
            self._remember(flow, bar, self._scene_entities(row))
            await self._activate_scene(row, why)
        decisions = decide(self.flows, now, self.env, self.lights_of, self._condition_met)
        lights = [
            light
            for light, decision in decisions.items()
            if decision.flow.id == flow.id
            and decision.bar.id == bar.id
            and not self._is_manual(flow, light, now)
        ]
        self._remember(flow, bar, lights)
        for light in lights:
            action = decisions[light].action
            await self._set(light, action, only_if_on=bar.at_start == "adjust", why=why)

    async def _on_end(self, event: PlanEvent, now: datetime, late: bool = False) -> None:
        flow, row, bar = event.flow, event.row, event.bar
        why = Why(flow, "end", late)
        taken: dict[str, Why] = {}
        # Looked at just before the end: an own row ending at this moment still counts.
        before = event.moment - timedelta(microseconds=1)
        decisions = decide(self.flows, now, self.env, self.lights_of, self._condition_met)
        snapshots = self.store.snapshots.get(flow.id, {}).pop(bar.id, {})
        for light in self._entities_of(row):
            if bar.action != UNCHANGED and left_alone(flow, light, before, self.env):
                continue
            decision = decisions.get(light)
            if decision is not None:
                self._hand_over_snapshot(decision, light, snapshots.get(light))
                if self._is_manual(decision.flow, light, now):
                    continue
                over = decision.flow
                by = taken.setdefault(over.id, Why(over, "end", late, after=flow))
                adjust = decision.bar.at_start == "adjust"
                await self._set(light, decision.action, only_if_on=adjust, why=by)
            elif bar.action == UNCHANGED:
                continue
            elif bar.at_end == "turn_off":
                await self._set(light, OFF, why=why)
            elif bar.at_end == "restore" and light in snapshots and light.startswith(_SWITCHABLE):
                snapshot = snapshots[light]
                on = snapshot["state"] == STATE_ON
                await self._switch(
                    light, "turn_on" if on else "turn_off", snapshot["data"] if on else {}, why
                )
        self._forget_marks(flow, now)

    # Restoring

    def _snapshots(self, flow_id: str, bar_id: str) -> dict[str, dict[str, Any]]:
        return self.store.snapshots.setdefault(flow_id, {}).setdefault(bar_id, {})

    def _remember(self, flow: Flow, bar: Bar, entities: Iterable[str]) -> None:
        if bar.at_end != "restore":
            return
        saved = self._snapshots(flow.id, bar.id)
        for entity_id in entities:
            if entity_id not in saved and (snapshot := _snapshot(self.hass, entity_id)):
                saved[entity_id] = snapshot

    def _hand_over_snapshot(
        self, decision: Decision, light: str, snapshot: dict[str, Any] | None
    ) -> None:
        """Whoever restores next must restore the oldest state, not a bar's look."""
        if snapshot is None or decision.bar.at_end != "restore":
            return
        saved = self._snapshots(decision.flow.id, decision.bar.id)
        if light not in saved or snapshot["at"] < saved[light]["at"]:
            saved[light] = snapshot

    # Switching

    async def _set(
        self, entity_id: str, action: Action, only_if_on: bool = False, why: Why | None = None
    ) -> None:
        if not entity_id.startswith(_SWITCHABLE):
            return
        if action == OFF:
            await self._switch(entity_id, "turn_off", why=why)
        elif not only_if_on or self.hass.states.is_state(entity_id, STATE_ON):
            look = action.service_data() if entity_id.startswith("light.") else {}
            await self._switch(entity_id, "turn_on", look, why)

    async def _activate_scene(self, row: Row, why: Why | None = None) -> None:
        self._note_command(self._scene_entities(row))
        for scene in row.scenes:
            await self._switch(scene, "turn_on", why=why)

    def _context(self, why: Why | None) -> Context:
        """The first command of a decision fires the event the logbook names as its cause."""
        if why is None:
            return self._own_context()
        if why.context is None:
            why.context = self._own_context()
            self.hass.bus.async_fire(
                EVENT_APPLIED,
                {
                    "flow": why.flow.name,
                    "flow_id": why.flow.id,
                    "reason": why.reason,
                    "late": why.late,
                    "after": why.after.name if why.after else None,
                },
                context=why.context,
            )
        else:
            # Still ours, however long the decision takes.
            self._own_contexts[why.context.id] = dt_util.utcnow()
        return why.context

    def _note_command(self, entities: Iterable[str]) -> None:
        now = dt_util.utcnow()
        for entity_id in entities:
            self._commanded[entity_id] = now

    def _own_context(self) -> Context:
        """Marks what we switch, so it can be told apart from everybody else's changes."""
        now = dt_util.utcnow()
        for known, created in list(self._own_contexts.items()):
            if now - created > _OWN_CONTEXT_TIME:
                del self._own_contexts[known]
        context = Context()
        self._own_contexts[context.id] = now
        return context

    async def _switch(
        self,
        entity_id: str,
        service: str,
        data: Mapping[str, Any] | None = None,
        why: Why | None = None,
    ) -> None:
        """One broken light must not stop the others."""
        domain = split_entity_id(entity_id)[0]
        self._note_command([entity_id])
        try:
            await self.hass.services.async_call(
                domain,
                service,
                {"entity_id": entity_id, **(data or {})},
                blocking=True,
                context=self._context(why),
            )
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.warning("%s.%s failed for %s: %s", domain, service, entity_id, err)

    # Panel

    async def async_apply_now(self, flow: Flow) -> None:
        """Apply what the flow schedules for this moment, whatever its condition or manual changes say."""
        flow = replace(flow, enabled=True)
        async with self._lock:
            now = dt_util.utcnow()
            why = Why(flow, "apply")
            for light, decision in decide([flow], now, self.env, self.lights_of).items():
                self.store.manual.pop(light, None)
                await self._set(light, decision.action, why=why)
            await self._start_scenes(flow, now, why, respect_manual=False)
            for row in flow.rows:
                if active_bar(flow, row, now, self.env) is not None:
                    for entity_id in self._scene_entities(row):
                        self.store.manual.pop(entity_id, None)
            self.store.save()

    def preview(self, flows: list[Flow], weekday: int, clock: time) -> dict[str, Any]:
        """Arriving home on the next such weekday, with everyone counted as home."""
        today = dt_util.now().date()
        day = today + timedelta(days=(weekday - today.weekday()) % 7)
        now = self.env.at(day, clock)

        def counts(flow: Flow) -> bool:
            return flow.on_arrival == "apply" and flow.condition != "nobody_home"

        decisions = decide(flows, now, self.env, self.lights_of, counts)

        lights: dict[str, None] = {}
        details: dict[str, Any] = {}
        for flow in flows:
            rows: dict[str, Any] = {}
            bars: dict[str, Any] = {}
            for row in flow.rows:
                members = self.lights_of(row)
                lights.update(dict.fromkeys(members))
                rows[row.id] = [self._named(light) for light in members]
                for bar in row.bars:
                    bars[bar.id] = day_segments(flow, bar, day, self.env)
            details[flow.id] = {"rows": rows, "bars": bars, "manual": self._manual_lights(flow)}

        scenes = [
            self._named(scene)
            for flow in flows
            if flow.enabled and counts(flow)
            for row in flow.rows
            if active_bar(flow, row, now, self.env) is not None
            for scene in row.scenes
        ]
        return {
            "date": day.isoformat(),
            "sun": self._sun_day(day),
            "flows": details,
            "scenes": scenes,
            "lights": [
                {**self._named(light), **self._describe(decisions.get(light))} for light in lights
            ],
            "agenda": self._agenda(flows, day),
        }

    def _agenda(self, flows: list[Flow], day: date) -> list[dict[str, Any]]:
        """Every start and end of the day, whatever presence says; an end handed straight
        to another time window says so, since its end action is skipped then."""
        items = []
        for event in day_events(flows, day, self.env):
            item = {
                "at": dt_util.as_local(event.moment).strftime("%H:%M"),
                "kind": event.kind,
                "flow": event.flow.id,
                "row": event.row.id,
                "bar": event.bar.id,
            }
            if event.kind == "end":
                following = decide(flows, event.moment, self.env, self.lights_of)
                item["handover"] = any(light in following for light in self.lights_of(event.row))
            items.append(item)
        return items

    def _manual_lights(self, flow: Flow) -> list[dict[str, str]]:
        """What this flow leaves alone right now, whatever day the preview shows."""
        now = dt_util.utcnow()
        entities = dict.fromkeys(entity_id for row in flow.rows for entity_id in self._entities_of(row))
        return [
            {**self._named(entity_id), "at": self.store.manual[entity_id]}
            for entity_id in entities
            if self._is_manual(flow, entity_id, now)
        ]

    def _sun_day(self, day: date) -> dict[str, Any]:
        """Sun moments in local hours; the panel places sun-bound bars with them while dragging."""

        def hours(moment: datetime | None) -> float | None:
            if moment is None:
                return None
            local = dt_util.as_local(moment)
            return round(local.hour + local.minute / 60 + local.second / 3600, 3)

        sun = self.env.sun
        below = ((degrees, hours(sun.below(degrees, day))) for degrees in range(-12, 62, 2))
        return {
            "sunset": hours(sun.event("sunset", day)),
            "sunrise": hours(sun.event("sunrise", day)),
            "below": [[degrees, at] for degrees, at in below if at is not None],
        }

    def _named(self, entity_id: str) -> dict[str, str]:
        state = self.hass.states.get(entity_id)
        return {"id": entity_id, "name": state.name if state else entity_id}

    @staticmethod
    def _describe(decision: Decision | None) -> dict[str, Any]:
        if decision is None:
            return {"flow": None, "row": None, "action": None}
        action = decision.action
        if action == OFF:
            result: dict[str, Any] = {"kind": "off"}
        else:
            result = {"kind": "look", **asdict(action), "rgb": list(action.rgb)}
        return {"flow": decision.flow.name, "row": decision.row.id, "action": result}
