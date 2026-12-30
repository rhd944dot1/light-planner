<p align="center">
  <img src="https://raw.githubusercontent.com/rhd944dot1/light-planner/main/custom_components/light_planner/brand/icon@2x.png" alt="" width="128">
</p>

# Light Planner

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=rhd944dot1&repository=light-planner&category=integration)

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub release](https://img.shields.io/github/v/release/rhd944dot1/light-planner)](https://github.com/rhd944dot1/light-planner/releases)
[![Validate](https://github.com/rhd944dot1/light-planner/actions/workflows/validate.yml/badge.svg)](https://github.com/rhd944dot1/light-planner/actions/workflows/validate.yml)
[![Tests](https://github.com/rhd944dot1/light-planner/actions/workflows/tests.yml/badge.svg)](https://github.com/rhd944dot1/light-planner/actions/workflows/tests.yml)
[![Screenshots](https://github.com/rhd944dot1/light-planner/actions/workflows/screenshots.yml/badge.svg)](https://github.com/rhd944dot1/light-planner/actions/workflows/screenshots.yml)
[![License: MIT](https://img.shields.io/github/license/rhd944dot1/light-planner)](LICENSE)

Schedule your Home Assistant lights on a visual timeline in the sidebar, without writing automations.

Say your evening lights start at sunset, two more lamps join at 17:30, one goes off at 19:00, and the bedroom turns dim red at 22:00. Light Planner keeps that schedule in one named flow you can see and drag, and when you come home at 20:00 it sets every lamp to what it should be at that moment.

![Dragging bars on the timeline of a flow](https://raw.githubusercontent.com/rhd944dot1/light-planner/main/docs/images/timeline.gif)

## Features

- **Named flows**: a light schedule such as "Evening light". Each row on the timeline is a target, each bar a time window for it. Lights can join and leave one after another.
- **Drag to edit**: move a bar, drag its edges, click an empty spot to add a time window. On a phone, tap a bar first, then drag its arrows.
- **Home Assistant's own target picker**: lights, switches, devices, areas, floors, labels and scenes, several in one row. A newly labeled light joins on its own. From Home Assistant 2026.11 you can exclude things from a target, such as a device's status LED.
- **Start** at a time, at sunset or sunrise with an offset, or when the sun drops below an elevation, optionally "not before" a time.
- **End** at a time or at sunset or sunrise with an offset, then turn off, restore the previous state, or do nothing.
- **Start and end shown like an automation's triggers**: each is a card that folds up to say when, with Home Assistant's own time, offset and elevation fields inside.
- **Scene-style light per time window**: on with a brightness, a color temperature or a color; off; or do nothing. The time window shows its light as a tile card. Tap it, and the light's own dialog opens, as for any light in Home Assistant: the brightness slider, the color wheel and color temperature, and the lights' favorite colors, offered only for what the row's lights support. Keep as is, under the brightness slider, color wheel or color temperature, keeps that part of the lights as it is, and Do nothing beside the power button leaves the lights alone. Done keeps the light; Cancel puts it back. No real light changes while editing.
- **Weekdays** and **conditions**, shown like the conditions of an automation: anyone, everyone, or nobody home, or a specific person.
- **Arriving home** applies whatever is scheduled at that moment, even if you missed the start.
- **Manual changes**: an optional condition per flow leaves lights alone that someone or something else changed.
- **A switch per flow**: turn a flow on and off from a dashboard or your own automations, for example the garden lights while you're on vacation.
- **One overview for the day**: every flow on a shared timeline, a schedule listing what happens at what time, and the state of every light at the moment under the red line. Scroll the day to move through it, or play it to watch the whole day go by.
- **Plain-language summary** of what each flow does.
- **English and German**, following your Home Assistant language.

![Picking a target and leaving something out](https://raw.githubusercontent.com/rhd944dot1/light-planner/main/docs/images/target-picker.png)

![Scrolling the day under the red line while the lights and the schedule follow](https://raw.githubusercontent.com/rhd944dot1/light-planner/main/docs/images/simulation.gif)

<img src="https://raw.githubusercontent.com/rhd944dot1/light-planner/main/docs/images/editor.png" alt="Setting a time window's light in the light's own dialog, with Keep as is under the color wheel" width="60%">

## Requirements

Home Assistant 2026.10 or newer. Excluding things from a target needs 2026.11, where the picker offers it.

## Installation

### HACS

1. Select the button above, or search for **Light Planner** in HACS. From Home Assistant 2026.11, HACS is built in as the Marketplace.
2. Download **Light Planner** and restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and add **Light Planner**.
4. Open **Light Planner** in the sidebar. It's visible to administrators.

### Manually

Copy `custom_components/light_planner` into the `custom_components` folder of your configuration, then continue with step 2 above.

## Removing

Remove **Light Planner** under **Settings > Devices & services**. This also deletes your flows, so make a Home Assistant backup first if you might want them back. Then remove it from HACS and restart Home Assistant.

## Getting started

1. Select **New flow** and give it a name.
2. Under **Add row**, select a light, device, area, label, or scene.
3. Select an empty spot on the row's timeline to add a time window, then drag it into place.
4. Select the bar to set its start, end, and light.
5. Under **And if**, add conditions if the flow should only run sometimes. Read **In plain words** to check it does what you mean, and select **Save**.

## How overlapping time windows work

A row naming a light wins wherever it has a bar. Outside that bar, the light follows the rows reaching it through a device, area, floor or label. Among several such rows, and between flows, the time window that started last wins. When it ends, the light goes back to the one still running. A bar's end action only runs for lights nothing else covers.

When you arrive home, every running flow set to *Apply* sets its lights, whatever the time, so lights differ correctly even if you missed the moment a time window started. Time windows set to *Only adjust lights that are on* leave lights alone at their start, but still switch them on when you arrive.

## Manually changed lights

With the *Manual changes* condition, a flow leaves a light alone if it was changed in the last few hours (1 to 24, set per flow) or while the flow runs. That covers the start of a time window, the change between time windows and arriving home. The end action still runs, so a light you changed still turns off or goes back at the end. The condition lists the lights left alone right now, and you can hand each one back to the flow. *Apply now* always applies and hands the lights back. When the flow's run ends, the lights count as untouched again.

Home Assistant can't reliably tell a person from an automation or a wall switch, so everything that doesn't come from Light Planner counts as a manual change. Lights in a Home Assistant light group can occasionally report a late update that counts too. A scene waits if any of its lights was changed. Scenes run only when picked themselves, not through an area or label.

## Good to know

- After a restart, Light Planner catches up on starts and ends it missed while Home Assistant was off. A time window that began and ended during that time is skipped. A light that isn't available yet right after the restart misses the catch-up.
- In the logbook, what Light Planner switches shows *by Light Planner*, like an automation's changes. A separate entry names the flow and why, for example "Evening ended" or "Short ended, Long takes over", in the language set for Home Assistant (English or German).
- Every flow has a switch, such as `switch.light_planner_garden`, listed under the Light Planner device. It does the same as *Enabled* in the flow and changes no light by itself: turned off while a time window runs, the lights stay as they are and the end action is skipped; turned on, the flow continues with its next start, end or arrival. The switch isn't added to dashboards or exposed to voice assistants on its own, and turning off a whole area leaves it alone.
- *Apply now* applies what the flow schedules for this moment. If no time window is running, nothing happens.
- Leaving home doesn't end a flow. Use a bar's end action or a *Nobody is home* flow.
- Sun moments come from the home location set in Home Assistant. The timeline shows them for the day chosen in the overview.
- Switches and input booleans, such as a relay for garden lights, only turn on and off. They join a row when picked themselves or through their device, never through an area, floor or label, so a pump in the garden area isn't switched along with the lamps.

  > [!WARNING]
  > A switch you pick is turned on and off on schedule, no matter what it powers. Switching a pump or a heater can have other consequences than switching a lamp, so check what a switch runs before you pick it. If a switch only powers a light, the preferred way is to show it as a light in Home Assistant (the entity's settings, *Show as* → *Light*) and schedule it like any light.

- Light Planner schedules lights, switches and scenes only. For locks, garage doors and heating, use automations or a general scheduler.

## Development

```bash
uv venv && uv pip install -r requirements_test.txt
.venv/bin/python -m pytest tests
```

The panel is a plain web component in `custom_components/light_planner/frontend`, without a build step. The logic in `schedule.py` runs without Home Assistant.

The pictures on this page are rendered from that panel:

```bash
uv pip install -r requirements_screenshots.txt
.venv/bin/python -m playwright install chromium
.venv/bin/python script/screenshots.py
```

That writes `docs/images`. The lights and the flow in those pictures are [script/screenshots.yaml](script/screenshots.yaml). CI runs the same script and uploads the images. Sunset and sunrise follow the day the job runs.

## License

[MIT](LICENSE)

---

*Developed with the help of [Claude Code](https://claude.com/claude-code).*
