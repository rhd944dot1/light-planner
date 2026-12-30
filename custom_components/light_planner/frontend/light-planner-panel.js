// Light Planner panel. A plain web component without a build step, made of Home Assistant's own elements.

const I18N = {
  en: {
    title: "Light Planner",
    flows: "Flows",
    new_flow: "New flow",
    default_name: "New flow",
    unnamed: "Unnamed",
    empty_title: "Create your first flow",
    empty_body:
      "A flow is a timeline for your lights. Each row is a target, like a light, switch, device, area, label, or scene, and each bar is a time window for it.",
    back: "Back",
    more: "More options",
    enabled: "Enabled",
    disabled: "Disabled",
    disabled_alert: "This flow is disabled, so it doesn't change any lights.",
    enable: "Enable",
    disable: "Disable",
    days: "Days",
    name: "Name",
    on_arrival: "On arrival",
    on_arrival_helper: "What happens when someone comes home during a time window.",
    "on_arrival.apply": "Apply what's scheduled",
    "on_arrival.nothing": "Do nothing",
    time_windows: "Time windows",
    timeline_hint: "Select an empty spot to add a time window. Drag a bar to move it, or drag its edge to change the time.",
    timeline_hint_touch:
      "Tap an empty spot to add a time window. Tap a bar to select it, then drag the bar to move it or drag its arrows to change the time.",
    own_row_hint:
      "A row that names a light wins wherever it has a bar. Outside of that bar, the light follows the rows that reach it through a device, area, floor, or label.",
    no_rows: "Add a light, switch, device, area, label, or scene to get started.",
    add_row: "Add row",
    row: "Row",
    left_out: "{count} left out",
    light_one: "{count} light",
    light_other: "{count} lights",
    row_one: "{count} row",
    row_other: "{count} rows",
    not_this_day: "Doesn't run on {day}",
    select_bar: "Select a row or a bar to edit it.",
    window: "Time window",
    remove_window: "Remove time window",
    remove_bar_named: "Remove time window {time}",
    bars_of_row: "Time windows of this row",
    remove: "Remove {name}",
    starts: "Starts",
    ends: "Ends",
    time: "Time",
    not_before: "Not before",
    offset: "Offset",
    sun_below: "Sun elevation below",
    at_start: "At start",
    at_end: "At end",
    "start.time": "At a set time",
    "start.sunset": "At sunset",
    "start.sunrise": "At sunrise",
    "start.sun_elevation": "At a sun elevation",
    "end.time": "At a set time",
    "end.sunset": "At sunset",
    "end.sunrise": "At sunrise",
    "at_start.turn_on": "Turn on",
    "at_start.adjust": "Only adjust lights that are on",
    "at_end.turn_off": "Turn off",
    "at_end.restore": "Restore previous state",
    "at_end.nothing": "Do nothing",
    look: "Light",
    "look_mode.off": "Off",
    "look_mode.unchanged": "Do nothing",
    keep_brightness: "Keep brightness",
    unchanged_hint: "The lights stay as they are",
    light_dialog_failed: "The light's controls didn't load. Reload the page and try again.",
    "control.toggle": "Toggle",
    "control.brightness": "Brightness",
    "control.color": "Color",
    "control.color_temp": "Color temperature",
    look_nothing: "Do nothing",
    keep_color: "Keep color",
    keep_as_is: "Keep as is",
    "hue.red": "red",
    "hue.orange": "orange",
    "hue.yellow": "yellow",
    "hue.green": "green",
    "hue.cyan": "cyan",
    "hue.blue": "blue",
    "hue.purple": "purple",
    "hue.pink": "pink",
    "white.warm": "warm white",
    "white.neutral": "neutral white",
    "white.cool": "cool white",
    "days.all": "Every day",
    "days.weekdays": "Weekdays",
    "days.weekend": "Weekends",
    conditions: "And if",
    optional: "(optional)",
    add_condition: "Add condition",
    "ctype.presence": "Presence",
    "ctype.presence_desc": "Only run when certain people are home.",
    "ctype.manual": "Manual changes",
    "ctype.manual_desc": "Leave lights alone that were changed outside of Light Planner.",
    presence: "Who is home",
    "presence.anyone_home": "Anyone",
    "presence.everyone_home": "Everyone",
    "presence.nobody_home": "Nobody",
    "presence.person": "A specific person",
    person: "Person",
    "csum.anyone_home": "If anyone is home",
    "csum.everyone_home": "If everyone is home",
    "csum.nobody_home": "If nobody is home",
    "csum.person": "If {person} is home",
    "csum.manual": "If a light wasn't changed outside of Light Planner in the last {hours} hours or during this run",
    manual_hours: "Hours",
    manual_hint: "Any change that doesn't come from Light Planner counts, including changes from other automations.",
    manual_now: "Left alone right now",
    manual_since: "{name}, changed at {time}",
    remove_condition: "Remove condition",
    plain_words: "In plain words",
    help: "How the timeline works",
    icons: "What the icons mean",
    icons_when: "When",
    icons_what: "What",
    icons_after: "Afterwards",
    icons_row: "Row",
    save: "Save",
    saved: "Saved",
    unsaved: "Unsaved changes",
    discard: "Discard",
    leave_title: "Discard changes?",
    leave_body: "Your changes to {name} aren't saved yet.",
    keep_editing: "Keep editing",
    apply_now: "Apply now",
    applied: "Applied {name}",
    duplicate: "Duplicate",
    duplicated: "Created a copy. Change what should be different, like the days, and save it.",
    copy_name: "{name} (copy)",
    delete: "Delete",
    delete_confirm: "Delete {name}?",
    delete_body: "This removes the flow and all of its time windows.",
    cancel: "Cancel",
    done: "Done",
    deleted: "Deleted {name}",
    day: "Day",
    now: "Now",
    play: "Play the day",
    pause: "Pause",
    time_cursor: "Simulated time",
    lights_at: "Lights at {time}",
    sim_note: "What you'd see if you came home at this time.",
    schedule: "Schedule for {day}",
    nothing_scheduled: "Nothing is scheduled on {day}.",
    no_lights: "None of your flows include lights yet.",
    unchanged: "Not changed",
    off: "Off",
    also_activated: "Also activated: {scenes}",
    scene_bar: "Scene",
    "agenda.scene": "Scene activated",
    "agenda.off": "Turns off",
    "agenda.unchanged": "Left alone",
    "agenda.adjust": "{look}, only if on",
    "agenda.keep": "Stays as it is if on",
    "agenda.end": "Ends",
    "agenda.end_off": "Ends and turns off",
    "agenda.end_restore": "Ends and restores the previous state",
    "agenda.handover": "Ends, the next time window takes over",
    "type.light": "Light",
    "type.switch": "Switch",
    on: "On",
    switch_hint: "Switches only turn on and off. They join when picked themselves or through their device, not through an area, floor, or label.",
    "type.device": "Device",
    "type.area": "Area",
    "type.floor": "Floor",
    "type.label": "Label",
    "type.scene": "Scene",
    "type.several": "Several targets",
    "s.pick_day": "Select at least one day to see what this flow does.",
    "s.no_bars": "Add a time window to see what this flow does.",
    "s.intro": "{days}{condition}:",
    "s.cond.always": "",
    "s.cond.anyone_home": ", but only when someone is home",
    "s.cond.everyone_home": ", but only when everyone is home",
    "s.cond.nobody_home": ", but only when nobody is home",
    "s.cond.person": ", but only when {person} is home",
    "s.sun.sunset": "sunset",
    "s.sun.sunrise": "sunrise",
    "s.after": "{minutes} min after {sun}",
    "s.before": "{minutes} min before {sun}",
    "s.at": "{when} ({time})",
    "s.elevation": "the sun dropping below {deg}°",
    "s.not_before": "{start}, not before {time}",
    "s.area": "the area {name}",
    "s.floor": "the floor {name}",
    "s.label": "the label {name}",
    "s.without": "{names} without {excluded}",
    "s.bar_on": "{who}: {look} from {start} until {end}",
    "s.bar_adjust": "{who}: {look} if already on, from {start} until {end}",
    "s.bar_keep": "{who}: stays as it is if on, from {start} until {end}",
    "s.bar_off": "{who}: off from {start} until {end}",
    "s.bar_unchanged": "{who}: left alone from {start} until {end}",
    "s.bar_scene": "{who}: activated from {start} until {end}",
    "s.then_off": ", then off",
    "s.then_restore": ", then back to how it was",
    "s.arrival_apply": "If you come home during this time, what's scheduled at that moment is applied right away.",
    "s.arrival_nothing": "Coming home during this time doesn't change anything.",
    "s.manual":
      "Lights changed outside of Light Planner in the last {hours} hours, or while this flow runs, stay as they are until the end action.",
    "s.look_on": "on",
    "s.look_on_percent": "on at {percent}%",
    "s.look_named": "{look}",
    "s.look_named_percent": "{look} at {percent}%",
  },
  de: {
    title: "Light Planner",
    flows: "Flows",
    new_flow: "Neuer Flow",
    default_name: "Neuer Flow",
    unnamed: "Ohne Namen",
    empty_title: "Erstelle deinen ersten Flow",
    empty_body:
      "Ein Flow ist eine Zeitleiste für deine Lichter. Jede Zeile ist ein Ziel, etwa ein Licht, Schalter, Gerät, Bereich, Label oder eine Szene, und jeder Balken ist ein Zeitfenster dafür.",
    back: "Zurück",
    more: "Weitere Optionen",
    enabled: "Aktiv",
    disabled: "Deaktiviert",
    disabled_alert: "Dieser Flow ist deaktiviert und ändert keine Lichter.",
    enable: "Aktivieren",
    disable: "Deaktivieren",
    days: "Tage",
    name: "Name",
    on_arrival: "Beim Heimkommen",
    on_arrival_helper: "Was passiert, wenn jemand während eines Zeitfensters heimkommt.",
    "on_arrival.apply": "Geplantes anwenden",
    "on_arrival.nothing": "Nichts tun",
    time_windows: "Zeitfenster",
    timeline_hint:
      "Wähle eine freie Stelle für ein neues Zeitfenster. Ziehe einen Balken zum Verschieben oder seine Kante zum Ändern der Zeit.",
    timeline_hint_touch:
      "Tippe auf eine freie Stelle für ein neues Zeitfenster. Tippe auf einen Balken zum Auswählen, dann ziehe den Balken zum Verschieben oder seine Pfeile zum Ändern der Zeit.",
    own_row_hint:
      "Eine Zeile, die ein Licht direkt nennt, gewinnt überall dort, wo sie einen Balken hat. Außerhalb davon folgt das Licht den Zeilen, die es über ein Gerät, einen Bereich, eine Etage oder ein Label erreichen.",
    no_rows: "Füge ein Licht, einen Schalter, ein Gerät, einen Bereich, ein Label oder eine Szene hinzu.",
    add_row: "Zeile hinzufügen",
    row: "Zeile",
    left_out: "{count} ausgenommen",
    light_one: "{count} Licht",
    light_other: "{count} Lichter",
    row_one: "{count} Zeile",
    row_other: "{count} Zeilen",
    not_this_day: "Läuft nicht am {day}",
    select_bar: "Wähle eine Zeile oder einen Balken zum Bearbeiten aus.",
    window: "Zeitfenster",
    remove_window: "Zeitfenster entfernen",
    remove_bar_named: "Zeitfenster {time} entfernen",
    bars_of_row: "Zeitfenster dieser Zeile",
    remove: "{name} entfernen",
    starts: "Start",
    ends: "Ende",
    time: "Uhrzeit",
    not_before: "Nicht vor",
    offset: "Versatz",
    sun_below: "Sonnenhöhe unter",
    at_start: "Zum Start",
    at_end: "Zum Ende",
    "start.time": "Zu einer Uhrzeit",
    "start.sunset": "Bei Sonnenuntergang",
    "start.sunrise": "Bei Sonnenaufgang",
    "start.sun_elevation": "Bei einer Sonnenhöhe",
    "end.time": "Zu einer Uhrzeit",
    "end.sunset": "Bei Sonnenuntergang",
    "end.sunrise": "Bei Sonnenaufgang",
    "at_start.turn_on": "Einschalten",
    "at_start.adjust": "Nur eingeschaltete Lichter anpassen",
    "at_end.turn_off": "Ausschalten",
    "at_end.restore": "Vorherigen Zustand herstellen",
    "at_end.nothing": "Nichts tun",
    look: "Licht",
    "look_mode.off": "Aus",
    "look_mode.unchanged": "Nichts tun",
    keep_brightness: "Helligkeit beibehalten",
    unchanged_hint: "Die Lichter bleiben, wie sie sind",
    light_dialog_failed: "Die Lichtsteuerung wurde nicht geladen. Lade die Seite neu und versuche es noch einmal.",
    "control.toggle": "Umschalten",
    "control.brightness": "Helligkeit",
    "control.color": "Farbe",
    "control.color_temp": "Farbtemperatur",
    look_nothing: "Nichts tun",
    keep_color: "Farbe beibehalten",
    keep_as_is: "Beibehalten",
    "hue.red": "rot",
    "hue.orange": "orange",
    "hue.yellow": "gelb",
    "hue.green": "grün",
    "hue.cyan": "cyan",
    "hue.blue": "blau",
    "hue.purple": "lila",
    "hue.pink": "pink",
    "white.warm": "warmweiß",
    "white.neutral": "neutralweiß",
    "white.cool": "kaltweiß",
    "days.all": "Jeden Tag",
    "days.weekdays": "Montag bis Freitag",
    "days.weekend": "Am Wochenende",
    conditions: "Und wenn",
    optional: "(optional)",
    add_condition: "Bedingung hinzufügen",
    "ctype.presence": "Anwesenheit",
    "ctype.presence_desc": "Nur ausführen, wenn bestimmte Personen zu Hause sind.",
    "ctype.manual": "Manuelle Änderungen",
    "ctype.manual_desc": "Lichter nicht anfassen, die außerhalb von Light Planner geändert wurden.",
    presence: "Wer zu Hause ist",
    "presence.anyone_home": "Jemand",
    "presence.everyone_home": "Alle",
    "presence.nobody_home": "Niemand",
    "presence.person": "Eine bestimmte Person",
    person: "Person",
    "csum.anyone_home": "Wenn jemand zu Hause ist",
    "csum.everyone_home": "Wenn alle zu Hause sind",
    "csum.nobody_home": "Wenn niemand zu Hause ist",
    "csum.person": "Wenn {person} zu Hause ist",
    "csum.manual":
      "Wenn ein Licht in den letzten {hours} Stunden oder während dieses Laufs nicht außerhalb von Light Planner geändert wurde",
    manual_hours: "Stunden",
    manual_hint: "Jede Änderung, die nicht von Light Planner kommt, zählt, auch von anderen Automationen.",
    manual_now: "Gerade ausgelassen",
    manual_since: "{name}, geändert um {time}",
    remove_condition: "Bedingung entfernen",
    plain_words: "In einfachen Worten",
    help: "So funktioniert die Zeitleiste",
    icons: "Was die Symbole bedeuten",
    icons_when: "Wann",
    icons_what: "Was",
    icons_after: "Danach",
    icons_row: "Zeile",
    save: "Speichern",
    saved: "Gespeichert",
    unsaved: "Nicht gespeicherte Änderungen",
    discard: "Verwerfen",
    leave_title: "Änderungen verwerfen?",
    leave_body: "Deine Änderungen an {name} sind noch nicht gespeichert.",
    keep_editing: "Weiter bearbeiten",
    apply_now: "Jetzt anwenden",
    applied: "{name} angewendet",
    duplicate: "Duplizieren",
    duplicated: "Kopie erstellt. Ändere, was anders sein soll, etwa die Tage, und speichere sie.",
    copy_name: "{name} (Kopie)",
    delete: "Löschen",
    delete_confirm: "{name} löschen?",
    delete_body: "Damit werden der Flow und alle seine Zeitfenster entfernt.",
    cancel: "Abbrechen",
    done: "Fertig",
    deleted: "{name} gelöscht",
    day: "Tag",
    now: "Jetzt",
    play: "Tag abspielen",
    pause: "Anhalten",
    time_cursor: "Simulierte Uhrzeit",
    lights_at: "Lichter um {time}",
    sim_note: "Was du siehst, wenn du um diese Zeit heimkommst.",
    schedule: "Ablauf am {day}",
    nothing_scheduled: "Am {day} ist nichts geplant.",
    no_lights: "Noch keine Lichter in einem Flow.",
    unchanged: "Unverändert",
    off: "Aus",
    also_activated: "Außerdem aktiviert: {scenes}",
    scene_bar: "Szene",
    "agenda.scene": "Szene aktiviert",
    "agenda.off": "Schaltet aus",
    "agenda.unchanged": "Nicht angefasst",
    "agenda.adjust": "{look}, nur wenn an",
    "agenda.keep": "Bleibt wie es ist, wenn an",
    "agenda.end": "Endet",
    "agenda.end_off": "Endet und schaltet aus",
    "agenda.end_restore": "Endet und stellt den vorherigen Zustand her",
    "agenda.handover": "Endet, das nächste Zeitfenster übernimmt",
    "type.light": "Licht",
    "type.switch": "Schalter",
    on: "An",
    switch_hint: "Schalter werden nur ein- und ausgeschaltet. Sie gehören dazu, wenn sie selbst oder über ihr Gerät gewählt sind, nicht über einen Bereich, eine Etage oder ein Label.",
    "type.device": "Gerät",
    "type.area": "Bereich",
    "type.floor": "Etage",
    "type.label": "Label",
    "type.scene": "Szene",
    "type.several": "Mehrere Ziele",
    "s.pick_day": "Wähle mindestens einen Tag, um zu sehen, was dieser Flow tut.",
    "s.no_bars": "Füge ein Zeitfenster hinzu, um zu sehen, was dieser Flow tut.",
    "s.intro": "{days}{condition}:",
    "s.cond.always": "",
    "s.cond.anyone_home": ", aber nur wenn jemand zu Hause ist",
    "s.cond.everyone_home": ", aber nur wenn alle zu Hause sind",
    "s.cond.nobody_home": ", aber nur wenn niemand zu Hause ist",
    "s.cond.person": ", aber nur wenn {person} zu Hause ist",
    "s.sun.sunset": "Sonnenuntergang",
    "s.sun.sunrise": "Sonnenaufgang",
    "s.after": "{minutes} Min. nach {sun}",
    "s.before": "{minutes} Min. vor {sun}",
    "s.at": "{when} ({time})",
    "s.elevation": "Sonnenhöhe unter {deg}°",
    "s.not_before": "{start}, nicht vor {time}",
    "s.area": "Bereich {name}",
    "s.floor": "Etage {name}",
    "s.label": "Label {name}",
    "s.without": "{names} ohne {excluded}",
    "s.bar_on": "{who}: {look} von {start} bis {end}",
    "s.bar_adjust": "{who}: {look}, wenn schon an, von {start} bis {end}",
    "s.bar_keep": "{who}: bleibt wie es ist, wenn an, von {start} bis {end}",
    "s.bar_off": "{who}: aus von {start} bis {end}",
    "s.bar_unchanged": "{who}: wird nicht angefasst von {start} bis {end}",
    "s.bar_scene": "{who}: aktiviert von {start} bis {end}",
    "s.then_off": ", danach aus",
    "s.then_restore": ", danach wie vorher",
    "s.arrival_apply": "Kommst du in dieser Zeit heim, wird sofort angewendet, was in dem Moment geplant ist.",
    "s.arrival_nothing": "Heimkommen ändert in dieser Zeit nichts.",
    "s.manual":
      "Lichter, die in den letzten {hours} Stunden oder während dieser Flow läuft außerhalb von Light Planner geändert wurden, bleiben bis zur Endaktion, wie sie sind.",
    "s.look_on": "an",
    "s.look_on_percent": "an mit {percent} %",
    "s.look_named": "{look}",
    "s.look_named_percent": "{look} mit {percent} %",
    "err.Pick a start time.": "Wähle eine Startzeit.",
    "err.Enter a sun elevation.": "Gib eine Sonnenhöhe ein.",
    "err.Pick an end time.": "Wähle eine Endzeit.",
    "err.Start and end can't be the same time.": "Start und Ende dürfen nicht gleich sein.",
    "err.Give this flow a name.": "Gib diesem Flow einen Namen.",
    "err.Pick at least one day.": "Wähle mindestens einen Tag.",
    "err.Pick a person.": "Wähle eine Person.",
    "err.Each target can only be in one row.": "Jedes Ziel darf nur in einer Zeile stehen.",
    "err.Pick a target for every row.": "Wähle für jede Zeile ein Ziel.",
    "err.Add at least one time window.": "Füge mindestens ein Zeitfenster hinzu.",
    "err.Time windows in one row can't overlap.": "Zeitfenster einer Zeile dürfen sich nicht überschneiden.",
    "err.Pick a time.": "Wähle eine Uhrzeit.",
  },
};

// Minutes of a day, the grid bars snap to, the shortest bar, and the width of a drag handle.
// Playing the day: an hour of it every second, so a whole day takes 24 seconds.
const PLAY_MINUTES_PER_SECOND = 60;
const DAY = 1440;
const SNAP = 5;
const SHORTEST = 15;
const HANDLE = 36;

const TARGET_KEYS = ["entity_id", "device_id", "area_id", "floor_id", "label_id"];
const PRESENCE = ["anyone_home", "everyone_home", "nobody_home", "person"];
const LIT = ["keep", "white", "color"];
// The colors Home Assistant offers as a light's favorites until some are saved.
const DEFAULT_FAVORITE_COLORS = [[127, 172, 255], [215, 150, 255], [255, 158, 243], [255, 110, 84]];
const START_TYPES = ["time", "sunset", "sunrise", "sun_elevation"];
const END_TYPES = ["time", "sunset", "sunrise"];
const CLOCK = { time: { no_second: true } };
// Before or after the sun, as Home Assistant's sun trigger asks it; older versions show a signed duration instead.
const SUN_OFFSET = { duration: { mode: "offset", allow_negative: true, enable_second: false } };

const ICONS = {
  start: {
    time: "mdi:clock-outline",
    sunset: "mdi:weather-sunset-down",
    sunrise: "mdi:weather-sunset-up",
    sun_elevation: "mdi:angle-acute",
  },
  at_start: { turn_on: "mdi:lightbulb-on-outline", adjust: "mdi:tune" },
  look: { off: "mdi:power", unchanged: "mdi:hand-back-right-off-outline" },
  at_end: { turn_off: "mdi:power", restore: "mdi:undo" },
  condition: {
    anyone_home: "mdi:home-account",
    everyone_home: "mdi:account-group",
    nobody_home: "mdi:home-export-outline",
    person: "mdi:account",
  },
  on_arrival: { apply: "mdi:home-import-outline", nothing: "mdi:cancel" },
  respect_manual: "mdi:hand-back-right",
  type: {
    light: "mdi:lightbulb-outline",
    switch: "mdi:toggle-switch-outline",
    device: "mdi:devices",
    area: "mdi:sofa-outline",
    floor: "mdi:floor-plan",
    label: "mdi:label-outline",
    scene: "mdi:palette-outline",
    several: "mdi:format-list-bulleted",
  },
};

const STYLE = `
:host {
  --lp-name-col: 184px;
  --lp-list-col: 232px;
  --lp-radius: var(--ha-card-border-radius, 12px);
  --lp-hover: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  --lp-fill: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
  --lp-tint: color-mix(in srgb, var(--primary-color) 16%, var(--card-background-color));
  --lp-night: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  --lp-sun: var(--warning-color, #e08a00);
  --lp-cursor: var(--error-color, #db4437);
  display: block; min-height: 100%; background: var(--primary-background-color); color: var(--primary-text-color);
  font-family: var(--ha-font-family-body, Roboto, sans-serif); font-size: 14px; line-height: 1.43; -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
h1, h2, h3, h4, p { margin: 0; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: inherit; }
button:focus-visible, [tabindex]:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
ha-icon { flex: none; }
.hint { font-size: 13px; color: var(--secondary-text-color); }
.label { display: block; margin-bottom: 8px; font-size: 12px; font-weight: 500; color: var(--secondary-text-color); }

/* Page */
.toolbar { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 4px; height: var(--header-height, 56px); padding: 0 4px 0 12px;
  background: var(--app-header-background-color, var(--primary-color)); color: var(--app-header-text-color, #fff); border-bottom: var(--app-header-border-bottom, none); }
.toolbar h1 { flex: 1; min-width: 0; margin-left: 4px; font-size: var(--ha-font-size-xl, 20px); font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.toolbar > ha-icon-button:first-child + h1 { margin-left: 20px; }
main { max-width: 1040px; margin: 0 auto; padding: 16px 16px 96px; display: flex; flex-direction: column; gap: 16px; }
.card-content { padding: 16px; }
.section { display: flex; align-items: baseline; gap: 6px; margin-top: 12px; font-size: var(--ha-font-size-2xl, 22px); font-weight: 400; }
.section small { font-size: 13px; color: var(--secondary-text-color); }
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; }
.tile { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 8px 12px; border: 1px solid var(--divider-color); border-radius: var(--lp-radius); }
.badge { flex: none; display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%;
  color: var(--tint); background: color-mix(in srgb, var(--tint) 20%, transparent); --mdc-icon-size: 20px; }
.two-line { min-width: 0; font-weight: 500; line-height: 1.35; }
.two-line > * { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.two-line small { font-size: 12px; font-weight: 400; color: var(--secondary-text-color); }

/* Overview: flows on a shared day, with the simulated moment */
.ov-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px 8px; }
.ov-head h2 { font-size: var(--ha-card-header-font-size, 24px); font-weight: 400; }
.ov-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 16px; padding: 0 16px 16px; }
.day-select { flex: 1 1 360px; max-width: 560px; height: 40px; --control-select-padding: 3px; --control-select-border-radius: 12px; }
/* The day scrolls sideways under a red line that stays in the middle; where it stands is the simulated time. */
.timeline { position: relative; --lp-side: 0px; --lp-day: 1000px; }
.tl-scroll { overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: thin; cursor: grab; }
.tl-scroll.panning { cursor: grabbing; }
.tl-content { width: max-content; user-select: none; -webkit-user-select: none; }
.ov-row { display: flex; border-top: 1px solid var(--divider-color); }
.ov-row.axis { border-top: 0; }
.ov-row > :first-child { position: sticky; left: 0; z-index: 2; flex: none; width: var(--lp-list-col); background: var(--ha-card-background, var(--card-background-color));
  border-right: 1px solid var(--divider-color); }
.tl-day { position: relative; flex: none; width: var(--lp-day); margin: 0 var(--lp-side); min-height: 56px; box-shadow: -1px 0 var(--divider-color), 1px 0 var(--divider-color);
  background-image: linear-gradient(to right, var(--divider-color) 1px, transparent 1px); background-size: calc(100% / 24) 100%; }
.axis .tl-day { min-height: 30px; }
.tl-day span { position: absolute; bottom: 6px; padding-left: 4px; font-size: 11px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.tl-day i { position: absolute; top: 0; bottom: 0; background: var(--lp-night); }
.playhead { position: absolute; top: 0; bottom: 0; left: calc(var(--lp-list-col) + var(--lp-side)); z-index: 3; width: 2px; margin-left: -1px; background: var(--lp-cursor); pointer-events: none; }
.knob { position: absolute; top: 4px; left: 50%; padding: 1px 8px; border-radius: 10px; transform: translateX(-50%); pointer-events: auto; cursor: default;
  font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; background: var(--lp-cursor); color: #fff; white-space: nowrap; }
.flow-name { display: flex; flex-direction: column; justify-content: center; gap: 2px; min-width: 0; padding: 8px 12px 8px 16px; transition: background-color .15s; }
.flow-name:hover { background: color-mix(in srgb, var(--primary-text-color) 6%, var(--ha-card-background, var(--card-background-color))); }
.flow-name:focus-visible { outline-offset: -2px; }
.flow-title { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 6px; font-weight: 500; line-height: 1.3; }
.flow-title > span:first-child { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; -webkit-hyphens: auto; hyphens: auto; }
.ov-row.off .flow-title > span:first-child { color: var(--secondary-text-color); }
.flow-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; font-size: 12px; color: var(--secondary-text-color); --mdc-icon-size: 14px; }
.dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--warning-color, #ffa600); }
.pill { flex: none; padding: 1px 6px; border-radius: 4px; font-size: 11px; font-weight: 500; color: var(--secondary-text-color); background: color-mix(in srgb, var(--secondary-text-color) 18%, transparent); }
.mark { position: absolute; border-radius: 3px; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .1); }
.ov-row.off .mark { opacity: .4; filter: grayscale(1); }
.ov-bottom { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; padding: 16px; border-top: 1px solid var(--divider-color); }
.ov-bottom h3 { font-size: 16px; font-weight: 500; }
.ov-bottom .hint { margin: 2px 0 12px; }
.agenda { display: flex; flex-direction: column; margin-top: 8px; }
.agenda-item { display: grid; grid-template-columns: 48px 36px minmax(0, 1fr); align-items: center; gap: 10px; padding: 6px 8px; margin: 0 -8px; border-radius: 10px; transition: background-color .15s; }
.agenda-item:hover { background: var(--lp-hover); }
.agenda-item.past { opacity: .55; }
.agenda-item time { font-weight: 500; font-variant-numeric: tabular-nums; }
.agenda-now { display: flex; align-items: center; gap: 8px; margin: 2px 0; font-size: 12px; font-weight: 500; color: var(--lp-cursor); font-variant-numeric: tabular-nums; }
.agenda-now::after { content: ""; flex: 1; height: 2px; background: var(--lp-cursor); border-radius: 1px; }
.empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 40px 16px; text-align: center; }
.empty .art { display: flex; align-items: center; justify-content: center; width: 64px; height: 64px; margin-bottom: 8px; border-radius: 50%;
  background: var(--lp-tint); color: var(--primary-color); --mdc-icon-size: 32px; }
.empty h2 { font-size: 18px; font-weight: 500; }
.empty p { max-width: 440px; margin-bottom: 12px; color: var(--secondary-text-color); }

/* Editor */
.settings-head { display: flex; flex-wrap: wrap-reverse; align-items: center; justify-content: flex-end; gap: 8px 16px; }
.settings-head ha-form { flex: 1 1 320px; min-width: 0; }
.switch-label { display: inline-flex; align-items: center; gap: 12px; cursor: pointer; white-space: nowrap; }
.days { margin: 16px 0; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.frame { border: 1px solid var(--divider-color); border-radius: var(--lp-radius); overflow: hidden; background: var(--card-background-color); }
.scroll { overflow-x: auto; }
.lines { position: relative; min-width: 760px; }
.line { display: grid; grid-template-columns: var(--lp-name-col) minmax(0, 1fr); border-top: 1px solid var(--divider-color); }
.line.axis { border-top: 0; }
.line.sel { background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
.line-name { position: sticky; left: 0; z-index: 4; display: flex; align-items: center; gap: 8px; min-width: 0; padding: 4px 0 4px 12px; cursor: pointer;
  background: var(--card-background-color); border-right: 1px solid var(--divider-color); font-size: 13px; font-weight: 500; line-height: 1.25; }
.line.axis .line-name { cursor: default; }
.line-name:hover { background: color-mix(in srgb, var(--primary-text-color) 4%, var(--card-background-color)); }
.line-name.sel { background: color-mix(in srgb, var(--primary-color) 14%, var(--card-background-color)); }
.line-name > ha-icon { color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.line-name.sel > ha-icon { color: var(--primary-color); }
.line-name > span { flex: 1; min-width: 0; }
.line-name small { display: block; margin-top: 1px; font-weight: 400; font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.line-name .clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: break-word; -webkit-hyphens: auto; hyphens: auto; }
.line-name ha-icon-button { --mdc-icon-button-size: 36px; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
@media (hover: hover) {
  .line-name ha-icon-button { opacity: 0; transition: opacity .15s; }
  .line-name:hover ha-icon-button, .line-name.sel ha-icon-button, .line-name ha-icon-button:focus-within { opacity: 1; }
}
.grid-track { position: relative; background-image: linear-gradient(to right, var(--divider-color) 1px, transparent 1px); background-size: calc(100% / 12) 100%; }
.track { height: 52px; cursor: copy; overflow: hidden; }
/* One red line for the simulated time, from the hour labels through every row; the sticky names stay above it. */
.cursor { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--lp-cursor); pointer-events: none; z-index: 3;
  left: calc(var(--lp-name-col) + (100% - var(--lp-name-col)) * var(--at, 0)); }
.night { position: absolute; top: 0; bottom: 0; background: var(--lp-night); pointer-events: none; }
.axis .grid-track { height: 44px; }
.tick { position: absolute; bottom: 6px; font-size: 11px; color: var(--secondary-text-color); transform: translateX(-50%); font-variant-numeric: tabular-nums; }
.tick:first-child { transform: none; padding-left: 4px; }
.sunmark { position: absolute; top: 4px; display: flex; align-items: center; gap: 2px; font-size: 11px; font-weight: 500; color: var(--lp-sun);
  transform: translateX(-50%); white-space: nowrap; font-variant-numeric: tabular-nums; --mdc-icon-size: 15px; }
.sunline { position: absolute; top: 0; bottom: 0; border-left: 1px dashed color-mix(in srgb, var(--lp-sun) 70%, transparent); pointer-events: none; }
.tbar { position: absolute; top: 10px; bottom: 10px; display: flex; align-items: center; gap: 4px; padding: 0 8px; border-radius: 8px; font-size: 12px; font-weight: 500;
  white-space: nowrap; overflow: hidden; cursor: grab; touch-action: pan-x pan-y; user-select: none; z-index: 2; --mdc-icon-size: 16px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .12); transition: box-shadow .15s, opacity .15s; }
.tbar:hover { box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .2), 0 1px 4px rgba(0, 0, 0, .25); }
.tbar:active { cursor: grabbing; }
.tbar .txt { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.tbar .spacer { flex: 1; }
.tbar.sel { outline: 2px solid var(--primary-text-color); outline-offset: 2px; touch-action: none; z-index: 3; }
.tbar.dim { opacity: .4; }
.tbar.wrapping { border-top-right-radius: 0; border-bottom-right-radius: 0; }
.tbar.wrapped { border-top-left-radius: 0; border-bottom-left-radius: 0; }
.tbar.wrapping .grip.r, .tbar.wrapped .grip.l { display: none; }
.paint-off { background: repeating-linear-gradient(135deg, var(--secondary-background-color) 0 5px, var(--divider-color) 5px 10px); color: var(--primary-text-color); }
.paint-unchanged { background: var(--card-background-color); color: var(--secondary-text-color); box-shadow: none; border: 1.5px dashed color-mix(in srgb, var(--secondary-text-color) 70%, transparent); }
.paint-scene { background: color-mix(in srgb, var(--primary-color) 30%, var(--card-background-color)); color: var(--primary-text-color); }
/* Above the bar's icons, which on a short bar reach its edges; never more than a quarter each, so its middle still moves it. */
.grip { position: absolute; top: 0; bottom: 0; z-index: 1; width: min(10px, 25%); cursor: ew-resize; }
.grip.l { left: 0; }
.grip.r { right: 0; }
.handle { position: absolute; top: 0; bottom: 0; width: ${HANDLE}px; display: flex; align-items: center; cursor: ew-resize; touch-action: none; user-select: none; z-index: 3; --mdc-icon-size: 18px; }
.handle.start { justify-content: flex-end; padding-right: 4px; }
.handle.end { padding-left: 4px; }
.handle ha-icon { display: flex; align-items: center; height: 32px; border-radius: 6px; background: var(--primary-color); color: var(--text-primary-color, #fff); box-shadow: 0 1px 3px rgba(0, 0, 0, .3); }
.bubble { position: fixed; z-index: 50; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; pointer-events: none;
  background: var(--primary-text-color); color: var(--card-background-color); box-shadow: 0 2px 8px rgba(0, 0, 0, .3); transform: translate(-50%, -150%); white-space: nowrap; }
.timeline-hint, .empty-rows { padding: 12px; }
.add-row ha-selector { display: block; }
.outlined { border: 1px solid var(--divider-color); border-radius: var(--lp-radius); background: var(--card-background-color); }
.detail { padding: 16px; display: flex; flex-direction: column; gap: 16px; }
.placeholder { display: flex; align-items: center; gap: 10px; color: var(--secondary-text-color); font-size: 13px; --mdc-icon-size: 20px; }
.detail-head { scroll-margin-top: calc(var(--header-height, 56px) + 16px); display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid var(--divider-color); --mdc-icon-size: 22px; }
.detail-head > ha-icon { color: var(--secondary-text-color); }
.detail-head h3 { flex: 1; min-width: 0; font-size: 15px; font-weight: 500; overflow-wrap: anywhere; }
.bar-list { display: flex; flex-direction: column; gap: 4px; }
.bar-item { display: flex; align-items: center; gap: 4px; }
.bar-item .bar-pick { flex: 1; display: flex; align-items: center; gap: 8px; min-width: 0; padding: 8px; border: 1px solid transparent; border-radius: 8px; text-align: left; }
.bar-item .bar-pick[aria-pressed=true] { border-color: var(--primary-color); background: color-mix(in srgb, var(--primary-color) 12%, transparent); }
.bar-item .swatch { width: 12px; height: 12px; border-radius: 50%; flex: none; border: 1px solid var(--divider-color); }
.triggers { display: flex; flex-direction: column; gap: 12px; }
.when-card { --expansion-panel-content-padding: 0 16px 16px; --expansion-panel-summary-padding: 0 8px; border-radius: var(--ha-card-border-radius, 12px);
  background: var(--card-background-color); }
.when-card ha-icon[slot=leading-icon] { margin-inline-end: 8px; color: var(--secondary-text-color); --mdc-icon-size: 22px; }
/* The window's light as a light's tile on a dashboard; tapping it opens the light's dialog. */
.look-tile { border: 1px solid var(--divider-color); border-radius: var(--ha-card-border-radius, 12px); background: var(--ha-card-background, var(--card-background-color)); overflow: hidden; }
.look-tile:empty { min-height: 56px; }
.look-tile hui-tile-card { display: block; --ha-card-border-width: 0; --ha-card-box-shadow: none; --ha-card-background: transparent; }
/* In the dialog, laid out as Home Assistant lays out a light's: the state, the slider or wheel with Keep under it,
   the buttons that pick between them, then the favorite colors. Doing nothing folds the light away around the buttons. */
.real-light { display: flex; flex-direction: column; align-items: center; gap: var(--ha-space-6, 24px); padding-top: var(--ha-space-2, 8px); }
.lp-state { margin: 0; font-size: 36px; line-height: var(--ha-line-height-condensed, 1.2); text-align: center; }
.real-light .hint { margin: calc(-1 * var(--ha-space-4, 16px)) 0 0; text-align: center; }
.real-light .hint:empty { display: none; }
.lp-fold { align-self: stretch; display: grid; grid-template-rows: 1fr; transition: grid-template-rows .25s ease, margin .25s ease; }
.lp-fold > div { min-height: 0; overflow: hidden; display: flex; flex-direction: column; align-items: center; }
.real-light.idle .lp-fold { grid-template-rows: 0fr; margin-top: calc(-1 * var(--ha-space-6, 24px)); }
@media (prefers-reduced-motion: reduce) { .lp-fold { transition: none; } }
.lp-main-box { gap: var(--ha-space-3, 12px); }
.real-light .wheel { display: block; flex: none; width: 28px; height: 28px; border-radius: 50%; }
.real-light .wheel.color { background: url(/static/images/color_wheel.png) center / cover; }
.real-light .wheel.color-temp { background: linear-gradient(#ffa000 0%, #fff 50%, #a6d1ff 100%); }
.real-light [disabled] .wheel { filter: grayscale(1) opacity(.5); }
.conditions { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
.cond { align-self: stretch; }
.cond-head { display: flex; align-items: center; min-height: 48px; padding-right: 4px; }
.cond-toggle { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 12px; border-radius: var(--lp-radius); --mdc-icon-size: 22px; }
.cond-toggle > ha-icon:first-child { color: var(--secondary-text-color); }
.cond-toggle > span { flex: 1; min-width: 0; }
.cond-body { display: flex; flex-direction: column; gap: 12px; padding: 16px; border-top: 1px solid var(--divider-color); }
.picker { align-self: stretch; display: flex; flex-direction: column; padding: 4px; }
.pick { display: flex; align-items: center; gap: 16px; padding: 10px 12px; border-radius: 8px; --mdc-icon-size: 24px; }
.pick:hover { background: var(--lp-hover); }
.pick > ha-icon { color: var(--secondary-text-color); }
.summary { padding: 16px; line-height: 1.6; }
.summary ul { margin: 6px 0; padding-left: 20px; }
.summary > div { margin-top: 6px; }
.help-body { display: flex; flex-direction: column; gap: 12px; }
.help-body h3 { margin-top: 8px; font-size: 16px; font-weight: 500; }
.legend { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 6px 16px; font-size: 13px; --mdc-icon-size: 18px; }
.legend h4 { grid-column: 1 / -1; margin-top: 8px; font-size: 12px; font-weight: 500; color: var(--secondary-text-color); }
.legend div { display: flex; align-items: center; gap: 8px; min-width: 0; }
.legend ha-icon { color: var(--secondary-text-color); }
.savebar { position: sticky; bottom: 16px; z-index: 6; align-self: flex-end; display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 16px; border-radius: 28px;
  background: var(--card-background-color); box-shadow: 0 2px 12px rgba(0, 0, 0, .3); }
.savebar > span { font-size: 13px; color: var(--secondary-text-color); }

@media (pointer: coarse) {
  .grip { display: none; }
  .track { height: 56px; }
}
@media (max-width: 600px) {
  :host { --lp-name-col: 144px; --lp-list-col: 132px; }
  main { padding: 8px 8px 96px; gap: 12px; }
  .lines { min-width: 640px; }
  .flow-name { padding-left: 12px; }
  .line-name:not(.sel) ha-icon-button, .line-name > ha-icon { display: none; }
  .savebar > span { display: none; }
}
`;

// Small helpers

function h(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (key.startsWith("on")) element.addEventListener(key.slice(2), value);
    else if (key === "class") element.className = value;
    else if (key === "style") element.style.cssText = value;
    else if (key in element && key !== "list") element[key] = value;
    else if (value === true) element.setAttribute(key, "");
    else if (value !== false) element.setAttribute(key, value);
  }
  for (const child of children.flat()) {
    if (child !== null && child !== undefined && child !== false) element.append(child);
  }
  return element;
}

// Replaces an element's content, skipping parts that are left out.
function fill(element, ...children) {
  element.replaceChildren(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
}

function icon(name, title) {
  return h("ha-icon", { icon: name, title });
}

// The label sits in its own span, so it can change without losing the icon.
function haButton(label, { icon: iconName, appearance = "filled", ...props } = {}) {
  return h("ha-button", { appearance, ...props }, iconName && h("ha-icon", { slot: "start", icon: iconName }), h("span", {}, label));
}

// One choice out of a few, as Home Assistant's segmented control.
function segmented(options, value, onchange, { label, className }) {
  const control = h("ha-control-select", { class: className, label });
  control.options = options;
  control.value = value;
  control.addEventListener("value-changed", (event) => {
    event.stopPropagation();
    onchange(event.detail.value);
  });
  return control;
}

function iconButton(iconName, label, onclick, props = {}) {
  return h("ha-icon-button", { label, title: label, onclick, ...props }, icon(iconName));
}

const pad = (number) => String(number).padStart(2, "0");
const mod = (value, base = DAY) => ((value % base) + base) % base;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const lerp = (from, to, share) => from + (to - from) * share;
const snap = (minutes) => Math.round(minutes / SNAP) * SNAP;
const snap50 = (kelvin) => Math.round(kelvin / 50) * 50;
const percent = (minutes) => `${(minutes / DAY) * 100}%`;
const placed = (from, length) => `left:${percent(from)};width:${percent(length)}`;
const weekdayOf = (date) => (date.getDay() + 6) % 7;
const minuteOf = (date) => date.getHours() * 60 + date.getMinutes();
const clone = (value) => JSON.parse(JSON.stringify(value));
const randomId = () => Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
const isTouch = () => matchMedia("(pointer: coarse)").matches;
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function toClock(minutes) {
  const value = mod(Math.round(minutes));
  return `${pad(Math.floor(value / 60))}:${pad(value % 60)}`;
}

// Minutes, as the duration Home Assistant's selector reads and writes: negative is before.
function toDuration(minutes) {
  return { hours: Math.trunc(minutes / 60), minutes: minutes % 60, seconds: 0 };
}

function fromDuration(value) {
  if (!value) return 0;
  if (typeof value === "string") {
    const sign = value.trim().startsWith("-") ? -1 : 1;
    const [hours = 0, minutes = 0] = value.replace("-", "").split(":").map(Number);
    return clamp(sign * (hours * 60 + minutes), -720, 720);
  }
  const { days = 0, hours = 0, minutes = 0, seconds = 0 } = value;
  return clamp(Math.round(days * 1440 + hours * 60 + minutes + seconds / 60), -720, 720);
}

function toMinutes(text) {
  const [hours, minutes] = text.split(":").map(Number);
  return hours * 60 + minutes;
}

// Home Assistant's time picker may add seconds; flows store HH:MM.
const clockValue = (value) => (value ? value.slice(0, 5) : null);

function ensureList(value) {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

function cleanTarget(value) {
  const clean = (source) =>
    Object.fromEntries(TARGET_KEYS.filter((key) => ensureList(source?.[key]).length).map((key) => [key, ensureList(source[key])]));
  const target = clean(value);
  const exclude = clean(value?.exclude);
  return Object.keys(exclude).length ? { ...target, exclude } : target;
}

// Colors

function hueOf([r, g, b]) {
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  if (!delta) return [0, 0];
  const sector = max === r ? (g - b) / delta : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return [mod(sector * 60, 360), delta / max];
}

function kelvinToRgb(kelvin) {
  const share = clamp((kelvin - 2000) / 4500, 0, 1);
  const cool = [215, 228, 255];
  return [255, 170, 90].map((warm, i) => Math.round(lerp(warm, cool[i], share)));
}

function hsToRgb(hue, saturation) {
  const channel = (n) => {
    const k = (n + hue / 60) % 6;
    return Math.round(255 * (1 - saturation * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return [channel(5), channel(3), channel(1)];
}

// Home Assistant's own formula, so a white light shows the color Home Assistant gives it.
function temperatureRgb(kelvin) {
  const t = kelvin / 100;
  const red = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -0.1332047592;
  const green = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * (t - 60) ** -0.0755148492;
  const blue = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [red, green, blue].map((channel) => clamp(Math.round(channel), 0, 255));
}

function hueName(rgb) {
  const [hue, saturation] = hueOf(rgb);
  if (saturation < 0.15) return "white.neutral";
  const names = [
    [15, "red"],
    [45, "orange"],
    [70, "yellow"],
    [165, "green"],
    [200, "cyan"],
    [260, "blue"],
    [300, "purple"],
    [345, "pink"],
  ];
  return `hue.${names.find(([limit]) => hue < limit)?.[1] ?? "red"}`;
}

function whiteName(kelvin) {
  if (kelvin < 3300) return "white.warm";
  return kelvin < 5000 ? "white.neutral" : "white.cool";
}

function lookColors(look) {
  // Keeping the color still means on: a soft version of Home Assistant's color for lights that are on.
  if (look.mode === "keep") {
    return ["color-mix(in srgb, var(--state-light-active-color, #ffc107) 45%, var(--card-background-color))", "var(--primary-text-color)"];
  }
  const rgb = look.mode === "white" ? kelvinToRgb(look.kelvin) : look.rgb;
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return [`rgb(${rgb.join(",")})`, luminance > 0.55 ? "#1a1a1a" : "#ffffff"];
}

// Plain on/off entities: no color or brightness, and the engine takes them only when picked
// themselves or through their device.
function isSwitch(entityId) {
  return entityId.startsWith("switch.") || entityId.startsWith("input_boolean.");
}

function isEntityType(type) {
  return type === "light" || type === "switch" || type === "scene";
}

function newLook() {
  return { mode: "white", kelvin: 2700, rgb: [255, 255, 255], brightness: 80 };
}

class LightPlannerPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._flows = [];
    this._saved = {};
    this._options = { light: [], area: [], label: [], scene: [], person: [] };
    this._selected = null;
    this._selectedRow = null;
    this._selectedBar = null;
    this._expanded = new Set();
    // How a time window's light was set before it went off, did nothing or kept a part, so switching back restores it.
    this._lastLit = new WeakMap();
    // Which of a time window's trigger cards, start and end, are open.
    this._openTriggers = new Set();
    this._preview = null;
    this._previewSeq = 0;
    const now = new Date();
    this._day = weekdayOf(now);
    this._minute = minuteOf(now);
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    // Names are in the user's language; browsers hyphenate them only when they know it.
    this.lang = hass.language ?? "";
    this.style.colorScheme = hass.themes?.darkMode ? "dark" : "light";
    if (first) this._init();
    for (const element of this.shadowRoot.querySelectorAll("ha-form, ha-selector, ha-menu-button")) element.hass = hass;
  }

  set narrow(narrow) {
    this._narrow = narrow;
    if (this._menuButton) this._menuButton.narrow = narrow;
  }

  set route(route) {
    this._route = route;
    if (this._loaded) this._followRoute();
  }

  set panel(_panel) {}

  // Home Assistant takes the page out after a while in a hidden tab, and puts it back later.
  connectedCallback() {
    if (this._loaded) this._subscribe();
  }

  disconnectedCallback() {
    this._subscription?.then((stop) => stop?.());
    this._subscription = null;
  }

  _subscribe() {
    if (!this.isConnected) return;
    this._subscription ??= this._hass.connection
      .subscribeMessage(({ enabled }) => this._enabledChanged(enabled), { type: "light_planner/subscribe" })
      .catch(() => null);
  }

  // A flow's switch works outside this page, and saving other changes here must not undo it.
  _enabledChanged(enabled) {
    let changed = false;
    for (const flow of this._flows) {
      if (!this._saved[flow.id] || !(flow.id in enabled)) continue;
      const saved = JSON.parse(this._saved[flow.id]);
      if (saved.enabled === enabled[flow.id]) continue;
      saved.enabled = flow.enabled = enabled[flow.id];
      this._saved[flow.id] = JSON.stringify(saved);
      changed = true;
    }
    if (!changed) return;
    this._refreshEditor();
    this._requestPreview();
  }

  // Texts

  get _language() {
    const language = this._hass?.language ?? "en";
    return [language, language.split("-")[0]].find((code) => I18N[code]) ?? "en";
  }

  _t(key, vars = {}) {
    const text = I18N[this._language][key] ?? I18N.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
  }

  _plural(prefix, count) {
    const rule = new Intl.PluralRules(this._language).select(count);
    return this._t(`${prefix}_${rule === "one" ? "one" : "other"}`, { count });
  }

  _list(items) {
    return new Intl.ListFormat(this._language, { style: "long", type: "conjunction" }).format(items);
  }

  _weekdays(style) {
    const format = new Intl.DateTimeFormat(this._language, { weekday: style });
    return [...Array(7).keys()].map((i) => format.format(new Date(2024, 0, 1 + i)));
  }

  get _dayNames() {
    return this._weekdays("short");
  }

  _daysText(days) {
    const sorted = [...days].sort();
    if (sorted.length === 7) return this._t("days.all");
    if (sorted.join() === "0,1,2,3,4") return this._t("days.weekdays");
    if (sorted.join() === "5,6") return this._t("days.weekend");
    return this._list(sorted.map((d) => this._dayNames[d]));
  }

  _choices(prefix, values, mode = "dropdown") {
    return { select: { mode, options: values.map((value) => ({ value, label: this._t(`${prefix}.${value}`) })) } };
  }

  _nameOf(type, id) {
    return this._options[type]?.find((item) => item.id === id)?.name ?? id;
  }

  _personName(id) {
    return id ? (this._hass.states[id]?.attributes.friendly_name ?? this._nameOf("person", id)) : "?";
  }

  // Names like Home Assistant's own pickers: the entity's name, then "Area ▸ Device".
  _entityParts(entityId) {
    const state = this._hass.states[entityId];
    const part = (type) => (state && this._hass.formatEntityName?.(state, { type })) || "";
    const entity = part("entity");
    const device = part("device");
    const area = part("area");
    // A light without its own name reports its device's name as the entity's name too.
    const ownDevice = entity && entity !== device ? device : "";
    const primary = entity || device || state?.attributes.friendly_name || entityId;
    // A light named like its room needs no "Hallway ▸ Hallway".
    const secondary = [area, part("parent_device"), ownDevice].filter((name) => name && name !== primary).join(" ▸ ");
    return { primary, secondary, area: area === primary ? "" : area, device };
  }

  _entityLabel(entityId) {
    const { primary, secondary } = this._entityParts(entityId);
    return secondary ? `${primary} (${secondary})` : primary;
  }

  _lookPhrase(look) {
    const percent = look.brightness;
    if (look.mode === "keep") return percent === null ? this._t("s.look_on") : this._t("s.look_on_percent", { percent });
    const name = this._t(look.mode === "white" ? whiteName(look.kelvin) : hueName(look.rgb));
    return this._t(percent === null ? "s.look_named" : "s.look_named_percent", { look: name, percent });
  }

  _lookLabel(look) {
    if (look.mode === "off") return this._t("off");
    if (look.mode === "unchanged") return this._t("look_mode.unchanged");
    return capitalize(this._lookPhrase(look));
  }

  // "15 min before sunset (16:12)": the sun's moment on the simulated day, so it reads as a time.
  _sunText(anchor) {
    const sun = this._t(`s.sun.${anchor.type}`);
    const when = anchor.offset ? this._t(anchor.offset > 0 ? "s.after" : "s.before", { minutes: Math.abs(anchor.offset), sun }) : sun;
    return this._t("s.at", { when, time: toClock(this._sunMinutes(anchor.type) + (anchor.offset ?? 0)) });
  }

  _startText(start) {
    if (start.type === "time") return start.time || "?";
    const text =
      start.type === "sun_elevation"
        ? this._t("s.at", {
            when: this._t("s.elevation", { deg: start.elevation ?? "?" }),
            time: toClock(this._belowMinutes(start.elevation ?? 12)),
          })
        : this._sunText(start);
    return start.time ? this._t("s.not_before", { start: text, time: start.time }) : text;
  }

  _endText(end) {
    return end.type === "time" ? end.time || "?" : this._sunText(end);
  }

  _targetItems(target) {
    const types = { device_id: "device", area_id: "area", floor_id: "floor", label_id: "label" };
    return TARGET_KEYS.flatMap((key) =>
      ensureList(target?.[key]).map((id) => ({
        type: key === "entity_id" ? (id.startsWith("scene.") ? "scene" : isSwitch(id) ? "switch" : "light") : types[key],
        id,
      })),
    );
  }

  _onlyScenes(row) {
    const items = this._targetItems(row.target);
    return items.length > 0 && items.every((item) => item.type === "scene");
  }

  // Every pick is a switch, or a device holding switches and no light: color makes no sense there.
  _onlySwitches(row) {
    const items = this._targetItems(row.target);
    const entities = Object.values(this._hass?.entities ?? {});
    const switchOnly = (item) => {
      if (item.type === "switch") return true;
      if (item.type !== "device") return false;
      const own = entities.filter((entity) => entity.device_id === item.id).map((entity) => entity.entity_id);
      return own.some(isSwitch) && !own.some((id) => id.startsWith("light."));
    };
    return items.length > 0 && items.every(switchOnly);
  }

  // A switch row's time window only turns things on, off, or leaves them alone.
  _switchedOn(row, look) {
    return this._onlySwitches(row) && look.mode !== "off" && look.mode !== "unchanged";
  }

  _deviceArea(id) {
    const device = this._hass.devices?.[id];
    return (device?.area_id && this._hass.areas?.[device.area_id]?.name) || "";
  }

  _itemName({ type, id }) {
    if (isEntityType(type)) return this._entityParts(id).primary;
    if (type === "device") {
      const device = this._hass.devices?.[id];
      return device?.name_by_user || device?.name || id;
    }
    if (type === "area") return this._hass.areas?.[id]?.name ?? this._nameOf("area", id);
    if (type === "floor") return this._hass.floors?.[id]?.name ?? id;
    return this._nameOf("label", id);
  }

  _itemText(item) {
    const name = this._itemName(item);
    if (isEntityType(item.type)) {
      const { area, device } = this._entityParts(item.id);
      const where = area || (device !== name ? device : "");
      return where ? `${name} (${where})` : name;
    }
    if (item.type === "device") {
      const area = this._deviceArea(item.id);
      return area ? `${name} (${area})` : name;
    }
    return this._t(`s.${item.type}`, { name });
  }

  _targetText(row) {
    const names = this._list(this._targetItems(row.target).map((item) => this._itemText(item)));
    const excluded = this._targetItems(row.target.exclude).map((item) => this._itemText(item));
    return excluded.length ? this._t("s.without", { names, excluded: this._list(excluded) }) : names;
  }

  _rowName(row) {
    return (
      this._targetItems(row.target)
        .map((item) => this._itemName(item))
        .join(", ") || "?"
    );
  }

  _barSentence(row, bar) {
    const { mode } = bar.look;
    const vars = {
      who: this._targetText(row),
      start: this._startText(bar.start),
      end: this._endText(bar.end),
      look: mode === "off" || mode === "unchanged" ? "" : this._lookPhrase(bar.look),
    };
    if (this._switchedOn(row, bar.look)) vars.look = this._t("s.look_on");
    let key = "s.bar_on";
    if (this._onlyScenes(row)) key = "s.bar_scene";
    else if (mode === "off" || mode === "unchanged") key = `s.bar_${mode}`;
    else if (bar.at_start === "adjust" && !this._onlySwitches(row)) key = mode === "keep" && bar.look.brightness === null ? "s.bar_keep" : "s.bar_adjust";
    let after = "";
    if (mode !== "unchanged") {
      if (bar.at_end === "restore") after = this._t("s.then_restore");
      else if (bar.at_end === "turn_off" && mode !== "off") after = this._t("s.then_off");
    }
    return capitalize(`${this._t(key, vars)}${after}.`);
  }

  _summary(flow) {
    if (!flow.days.length) return [this._t("s.pick_day")];
    const bars = flow.rows.flatMap((row) => row.bars.map((bar) => [this._span(bar)[0], row, bar]));
    if (!bars.length) return [this._t("s.no_bars")];
    const hour = this._axisHour(flow);
    bars.sort((a, b) => this._relative(a[0], hour) - this._relative(b[0], hour));
    const intro = this._t("s.intro", {
      days: this._daysText(flow.days),
      condition: this._t(`s.cond.${flow.condition}`, { person: this._personName(flow.person) }),
    });
    return [
      intro,
      h(
        "ul",
        {},
        bars.map(([, row, bar]) => h("li", {}, this._barSentence(row, bar))),
      ),
      flow.condition === "nobody_home" ? null : this._t(flow.on_arrival === "apply" ? "s.arrival_apply" : "s.arrival_nothing"),
      flow.respect_manual ? h("div", {}, this._t("s.manual", { hours: flow.manual_hours })) : null,
    ];
  }

  // Home Assistant's form: a schema of selectors, labeled from our texts.
  _form(schema, data, labels, onchange, helpers = {}) {
    const form = document.createElement("ha-form");
    form.hass = this._hass;
    form.schema = schema;
    form.data = data;
    form.computeLabel = (item) => labels[item.name] ?? "";
    form.computeHelper = (item) => helpers[item.name];
    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      onchange(event.detail.value, form);
    });
    return form;
  }

  _toast(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  // Data

  async _init() {
    this._menuButton = h("ha-menu-button");
    this._menuButton.hass = this._hass;
    this._menuButton.narrow = this._narrow;
    this._toolbar = h("header", { class: "toolbar" });
    this._main = h("main");
    this._pageError = h("ha-alert", { "alert-type": "error", hidden: true });
    this.shadowRoot.replaceChildren(h("style", {}, STYLE), this._toolbar, this._main);
    try {
      const [options, list] = await Promise.all([
        this._hass.callWS({ type: "light_planner/options" }),
        this._hass.callWS({ type: "light_planner/list" }),
      ]);
      this._options = options;
      this._flows = list.flows.map(clone);
      for (const flow of list.flows) this._saved[flow.id] = JSON.stringify(flow);
    } catch (err) {
      this._showPageError(err.message);
    }
    this._loaded = true;
    this._subscribe();
    this._followRoute(true);
    this._requestPreview();
  }

  _showPageError(text) {
    this._pageError.textContent = text;
    this._pageError.hidden = !text;
  }

  get _current() {
    return this._flows.find((flow) => flow.id === this._selected) ?? null;
  }

  _isDirty(flow) {
    return this._saved[flow.id] !== JSON.stringify(flow);
  }

  // The open flow lives in the URL, so the back button and links work like elsewhere in Home Assistant.
  async _followRoute(force = false) {
    if (!force) {
      if (this._leaving || this._routeFlow === this._selected) return;
      this._leaving = true;
      const leave = await this._mayLeave();
      this._leaving = false;
      if (!leave) {
        this._navigate(this._selected);
        return;
      }
    }
    this._open(this._routeFlow);
  }

  get _routeFlow() {
    const id = /^\/flow\/([^/]+)/.exec(this._route?.path ?? "")?.[1];
    return this._flows.some((flow) => flow.id === id) ? id : null;
  }

  // Unsaved changes don't outlive leaving their flow: they're discarded once confirmed, or the flow stays open.
  async _mayLeave() {
    await this._saving;
    const flow = this._current;
    if (!flow || !this._isDirty(flow)) return true;
    this._asking ??= this._confirmDiscard(flow).finally(() => (this._asking = null));
    if (!(await this._asking)) return false;
    this._revert(flow.id);
    return true;
  }

  _confirmDiscard(flow) {
    return new Promise((resolve) => {
      const close = (discard) => {
        resolve(discard);
        dialog.open = false;
      };
      const dialog = h(
        "ha-adaptive-dialog",
        {
          headerTitle: this._t("leave_title"),
          width: "small",
          onclosed: () => {
            dialog.remove();
            // Escape or its X.
            resolve(false);
          },
        },
        h("p", { style: "margin:0" }, this._t("leave_body", { name: flow.name.trim() || this._t("unnamed") })),
        h(
          "ha-dialog-footer",
          { slot: "footer" },
          haButton(this._t("keep_editing"), { slot: "secondaryAction", appearance: "plain", onclick: () => close(false) }),
          haButton(this._t("discard"), { slot: "primaryAction", appearance: "accent", variant: "danger", onclick: () => close(true) }),
        ),
      );
      this.shadowRoot.append(dialog);
      dialog.open = true;
    });
  }

  // Back to the saved flow; one that was never saved is gone.
  _revert(id) {
    const saved = this._saved[id];
    this._flows = this._flows.flatMap((flow) => (flow.id !== id ? [flow] : saved ? [JSON.parse(saved)] : []));
    this._requestPreview();
  }

  async _back() {
    if (await this._mayLeave()) this._navigate(null);
  }

  _navigate(id) {
    const prefix = this._route?.prefix ?? "/light-planner";
    history.pushState(null, "", id ? `${prefix}/flow/${id}` : prefix);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    // Outside of Home Assistant's router nobody hands the route back, so follow it here as well.
    this.route = { prefix, path: id ? `/flow/${id}` : "" };
  }

  _open(id) {
    this._selected = id;
    this._selectedRow = null;
    this._selectedBar = null;
    this._expanded.clear();
    this._pickingCondition = false;
    this._render();
    window.scrollTo?.({ top: 0 });
  }

  _render() {
    const flow = this._current;
    this._ov = null;
    this._ed = null;
    this._renderToolbar();
    fill(this._main, this._pageError, flow ? this._buildEditor(flow) : this._buildOverview());
  }

  _renderToolbar() {
    const flow = this._current;
    if (!flow) {
      fill(this._toolbar, this._menuButton, h("h1", {}, this._t("title")));
      return;
    }
    const actions = [
      ["duplicate", "mdi:content-copy"],
      flow.enabled ? ["disable", "mdi:toggle-switch-off-outline"] : ["enable", "mdi:toggle-switch-outline"],
      ["delete", "mdi:delete-outline", "danger"],
    ];
    const menu = h(
      "ha-dropdown",
      { placement: "bottom-end" },
      iconButton("mdi:dots-vertical", this._t("more"), null, { slot: "trigger" }),
      actions.map(([action, iconName, variant]) =>
        h("ha-dropdown-item", { value: action, variant }, h("ha-icon", { slot: "icon", icon: iconName }), this._t(action)),
      ),
    );
    menu.addEventListener("wa-select", (event) => this._menuAction(event.detail.item.value));
    this._toolbarEnabled = flow.enabled;
    this._titleEl = h("h1", {}, flow.name.trim() || this._t("unnamed"));
    fill(
      this._toolbar,
      iconButton("mdi:arrow-left", this._t("back"), () => this._back()),
      this._titleEl,
      iconButton("mdi:help-circle-outline", this._t("help"), () => this._showHelp()),
      iconButton("mdi:play", this._t("apply_now"), () => this._applyNow()),
      menu,
    );
  }

  _menuAction(action) {
    const flow = this._current;
    if (action === "duplicate") this._duplicate();
    else if (action === "delete") this._confirmDelete();
    else {
      flow.enabled = action === "enable";
      this._ed.enabled.checked = flow.enabled;
      this._changed();
    }
  }

  _addFlow() {
    const flow = {
      id: randomId(),
      name: this._t("default_name"),
      enabled: true,
      days: [0, 1, 2, 3, 4, 5, 6],
      condition: "always",
      person: null,
      on_arrival: "apply",
      respect_manual: false,
      manual_hours: 4,
      rows: [],
    };
    this._flows.push(flow);
    this._navigate(flow.id);
    this._requestPreview();
  }

  // The copy stays unsaved until you've changed what should differ, usually the days.
  async _duplicate() {
    const source = this._current;
    const flow = clone(source);
    const at = this._flows.indexOf(source) + 1;
    if (!(await this._mayLeave())) return;
    flow.id = randomId();
    flow.name = this._t("copy_name", { name: source.name });
    for (const row of flow.rows) {
      row.id = randomId();
      for (const bar of row.bars) bar.id = randomId();
    }
    this._flows.splice(at, 0, flow);
    this._navigate(flow.id);
    this._toast(this._t("duplicated"));
    this._requestPreview();
  }

  _changed() {
    if (this._ed) {
      this._renderTimeline();
      this._refreshEditor();
    }
    this._requestPreview();
  }

  // Merged, not restarted: while the cursor moves, every round trip shows the latest time.
  _requestPreview() {
    if (this._previewLoading) {
      this._previewAgain = true;
      return;
    }
    this._previewTimer ??= setTimeout(() => {
      this._previewTimer = null;
      this._loadPreview();
    }, 40);
  }

  async _loadPreview() {
    const seq = ++this._previewSeq;
    this._previewLoading = true;
    try {
      const result = await this._hass.callWS({
        type: "light_planner/preview",
        flows: this._flows,
        weekday: this._day,
        time: toClock(this._minute),
      });
      if (seq !== this._previewSeq) return;
      this._preview = result;
      this._showPageError("");
      this._previewArrived();
    } catch (err) {
      this._showPageError(err.message);
    } finally {
      this._previewLoading = false;
      if (this._previewAgain) {
        this._previewAgain = false;
        this._requestPreview();
      }
    }
  }

  _previewArrived() {
    if (this._ov) {
      this._renderRows();
      this._renderLights();
      this._renderAgenda();
    }
    if (this._ed) {
      if (!this._drag) this._renderTimeline();
      this._refreshEditor();
      // The light card offers sliders for what the row's lights support, which the preview has just told.
      const row = this._current?.rows.find((r) => r.id === this._selectedRow);
      if (row && this._selectedBar && this._shownAbilities && JSON.stringify(this._abilities(row)) !== this._shownAbilities) this._renderDetail();
      this._renderManualNow();
    }
  }

  async _call(message) {
    this._showError("");
    try {
      return await this._hass.callWS(message);
    } catch (err) {
      this._showError(err.message);
      throw err;
    }
  }

  _showError(text) {
    const translated = I18N[this._language][`err.${text}`] ?? text;
    const target = this._ed?.error ?? this._pageError;
    target.textContent = translated;
    target.hidden = !translated;
  }

  _save() {
    this._saving = this._saveCurrent();
    return this._saving;
  }

  async _saveCurrent() {
    const flow = this._current;
    // The flow object stays: the open fields hold on to its rows and windows, and it may change while saving.
    const sent = JSON.stringify(flow);
    if (!(await this._call({ type: "light_planner/save", flow }).catch(() => null))) return;
    this._saved[flow.id] = sent;
    this._toast(this._t("saved"));
    this._refreshEditor();
    this._requestPreview();
  }

  async _applyNow() {
    const flow = this._current;
    if ((await this._call({ type: "light_planner/apply_now", flow }).catch(() => false)) !== false) {
      this._toast(this._t("applied", { name: flow.name }));
    }
  }

  _confirmDelete() {
    const flow = this._current;
    const alert = h(
      "ha-alert",
      { "alert-type": "warning", title: this._t("delete_confirm", { name: flow.name.trim() || this._t("unnamed") }) },
      this._t("delete_body"),
      h(
        "div",
        { slot: "action", style: "display:flex;gap:4px" },
        haButton(this._t("cancel"), { appearance: "plain", onclick: () => alert.remove() }),
        haButton(this._t("delete"), { appearance: "accent", variant: "danger", onclick: () => this._delete() }),
      ),
    );
    fill(this._ed.alerts, alert);
    window.scrollTo?.({ top: 0, behavior: "smooth" });
  }

  async _delete() {
    const flow = this._current;
    if (this._saved[flow.id]) {
      if ((await this._call({ type: "light_planner/delete", flow_id: flow.id }).catch(() => false)) === false) return;
    }
    delete this._saved[flow.id];
    this._flows = this._flows.filter((item) => item !== flow);
    this._navigate(null);
    this._toast(this._t("deleted", { name: flow.name.trim() || this._t("unnamed") }));
    this._requestPreview();
  }

  _discard() {
    const flow = this._current;
    if (!this._saved[flow.id]) return;
    this._revert(flow.id);
    this._open(flow.id);
  }

  async _clearManual(entityId) {
    await this._call({ type: "light_planner/clear_manual", entity_id: entityId }).catch(() => null);
    this._requestPreview();
  }

  // Times on the timeline, all in minutes of the simulated day

  _sunMinutes(kind) {
    const hours = this._preview?.sun?.[kind];
    if (typeof hours === "number") return hours * 60;
    return kind === "sunset" ? 18 * 60 : 6 * 60;
  }

  // The sun's elevation is known in steps; between two of them the time is interpolated.
  _belowMinutes(degrees) {
    const points = this._preview?.sun?.below ?? [];
    if (!points.length) return this._sunMinutes("sunset");
    let lower = points[0];
    let upper = points[points.length - 1];
    for (const point of points) {
      if (point[0] <= degrees && point[0] >= lower[0]) lower = point;
      if (point[0] >= degrees && point[0] <= upper[0]) upper = point;
    }
    if (lower[0] === upper[0]) return lower[1] * 60;
    return lerp(lower[1], upper[1], (degrees - lower[0]) / (upper[0] - lower[0])) * 60;
  }

  _degreesAt(minutes) {
    const points = this._preview?.sun?.below ?? [];
    if (!points.length) return 12;
    const gap = ([, hours]) => hours * 60 - minutes;
    const closest = (list) => list.reduce((best, point) => (best && Math.abs(gap(best)) <= Math.abs(gap(point)) ? best : point), null);
    const best = closest(points);
    const next = closest(points.filter((point) => gap(point) * gap(best) < 0));
    if (!next) return best[0];
    const share = -gap(best) / (gap(next) - gap(best));
    return Math.round(lerp(best[0], next[0], share) * 2) / 2;
  }

  _startMinutes(start) {
    if (start.type === "time") return start.time ? toMinutes(start.time) : null;
    const base = start.type === "sun_elevation" ? this._belowMinutes(start.elevation ?? 12) : this._sunMinutes(start.type);
    const moment = base + (start.offset ?? 0);
    return start.time ? Math.max(moment, toMinutes(start.time)) : moment;
  }

  _endMinutes(end) {
    if (end.type === "time") return end.time ? toMinutes(end.time) : null;
    return this._sunMinutes(end.type) + (end.offset ?? 0);
  }

  _span(bar) {
    const start = mod(this._startMinutes(bar.start) ?? 18 * 60);
    let end = mod(this._endMinutes(bar.end) ?? start + 60);
    if (end <= start) end += DAY;
    return [start, end];
  }

  // The timeline starts at an hour no bar crosses, as close to noon as possible.
  _axisHour(flow) {
    const spans = flow.rows.flatMap((row) => row.bars.map((bar) => this._span(bar)));
    const crosses = (hour) => spans.some(([start, end]) => [hour * 60, hour * 60 + DAY].some((moment) => start < moment && moment < end));
    for (let distance = 0; distance < 12; distance++) {
      for (const hour of [mod(12 + distance, 24), mod(12 - distance, 24)]) {
        if (!crosses(hour)) return hour;
      }
    }
    return 12;
  }

  _relative(minutes, hour) {
    return mod(minutes - hour * 60);
  }

  _setAnchor(anchor, minutes, isStart) {
    if (anchor.type === "time") {
      anchor.time = toClock(snap(minutes));
    } else if (anchor.type === "sun_elevation") {
      anchor.elevation = this._degreesAt(mod(minutes));
    } else {
      let moment = mod(minutes);
      if (isStart && anchor.time) moment = Math.max(moment, toMinutes(anchor.time));
      const offset = mod(moment - this._sunMinutes(anchor.type) + 720) - 720;
      anchor.offset = clamp(snap(offset), -720, 720);
    }
  }

  _paint(row, bar) {
    if (this._onlyScenes(row) || this._switchedOn(row, bar.look)) return ["paint-scene", ""];
    if (bar.look.mode === "off" || bar.look.mode === "unchanged") return [`paint-${bar.look.mode}`, ""];
    const [background, color] = lookColors(bar.look);
    return ["", `background:${background};color:${color};`];
  }

  // What a time window does when it starts or ends, in a few words.
  _startEffect(row, bar) {
    const { look } = bar;
    if (this._onlyScenes(row)) return this._t("agenda.scene");
    if (look.mode === "off" || look.mode === "unchanged") return this._t(`agenda.${look.mode}`);
    if (this._onlySwitches(row)) return this._t("on");
    if (bar.at_start !== "adjust") return this._lookLabel(look);
    if (look.mode === "keep" && look.brightness === null) return this._t("agenda.keep");
    return this._t("agenda.adjust", { look: this._lookLabel(look) });
  }

  _endEffect(bar, handover) {
    if (bar.look.mode === "unchanged") return this._t("agenda.end");
    if (handover) return this._t("agenda.handover");
    if (bar.at_end === "restore") return this._t("agenda.end_restore");
    if (bar.at_end === "turn_off" && bar.look.mode !== "off") return this._t("agenda.end_off");
    return this._t("agenda.end");
  }

  // Overview: every flow on the simulated day, with a cursor for the simulated moment.

  _buildOverview() {
    if (!this._flows.length) {
      return h(
        "ha-card",
        {},
        h(
          "div",
          { class: "empty" },
          h("div", { class: "art" }, icon("mdi:chart-gantt")),
          h("h2", {}, this._t("empty_title")),
          h("p", {}, this._t("empty_body")),
          haButton(this._t("new_flow"), { icon: "mdi:plus", appearance: "accent", onclick: () => this._addFlow() }),
        ),
      );
    }
    const days = segmented(
      this._dayNames.map((label, index) => ({ value: String(index), label })),
      String(this._day),
      (value) => {
        this._stopPlaying();
        this._simulate(Number(value), this._minute);
      },
      { label: this._t("day"), className: "day-select" },
    );
    const play = haButton(this._t("play"), { icon: "mdi:play", appearance: "plain", onclick: () => this._togglePlaying() });
    const scroller = h("div", {
      class: "tl-scroll",
      onscroll: () => this._scrolled(),
      onscrollend: () => this._scrollEnded(),
      onpointerdown: (event) => this._panStart(event),
      onpointermove: (event) => this._panMove(event),
      onpointerup: () => this._panEnd(),
      onpointercancel: () => this._panEnd(),
    });
    // Someone scrolling the day themselves takes over from a scroll set here.
    scroller.addEventListener(
      "wheel",
      () => {
        this._stopPlaying();
        this._scrollEnded();
      },
      { passive: true },
    );
    const knob = h("div", {
      class: "knob",
      tabindex: 0,
      role: "slider",
      "aria-label": this._t("time_cursor"),
      "aria-valuemin": 0,
      "aria-valuemax": DAY - 1,
      onkeydown: (event) => this._knobKey(event),
    });
    this._ov = {
      days,
      play,
      scroller,
      knob,
      content: h("div", { class: "tl-content" }),
      timeline: h("div", { class: "timeline" }, scroller, h("div", { class: "playhead" }, knob)),
      lightsTitle: h("h3"),
      lights: h("div"),
      agendaTitle: h("h3"),
      agenda: h("div", { class: "agenda" }),
    };
    const card = h(
      "ha-card",
      {},
      h(
        "div",
        { class: "ov-head" },
        h("h2", {}, this._t("flows")),
        haButton(this._t("new_flow"), { icon: "mdi:plus", appearance: "accent", onclick: () => this._addFlow() }),
      ),
      h(
        "div",
        { class: "ov-controls" },
        days,
        haButton(this._t("now"), {
          icon: "mdi:clock-outline",
          appearance: "plain",
          onclick: () => {
            this._stopPlaying();
            this._simulate(weekdayOf(new Date()), minuteOf(new Date()));
          },
        }),
        play,
      ),
      this._ov.timeline,
      h(
        "div",
        { class: "ov-bottom" },
        h("section", {}, this._ov.lightsTitle, h("p", { class: "hint" }, this._t("sim_note")), this._ov.lights),
        h("section", {}, this._ov.agendaTitle, this._ov.agenda),
      ),
    );
    scroller.append(this._ov.content);
    // The width of a day follows the card: half a day fits on a wide screen, a quarter on a phone.
    new ResizeObserver(() => this._sizeTimeline()).observe(scroller);
    this._renderRows();
    this._renderLights();
    this._renderAgenda();
    return card;
  }

  _sizeTimeline() {
    const { scroller, timeline } = this._ov ?? {};
    if (!scroller?.isConnected) return;
    const visible = scroller.clientWidth - parseFloat(getComputedStyle(timeline).getPropertyValue("--lp-list-col"));
    if (visible <= 0) return;
    timeline.style.setProperty("--lp-side", `${visible / 2}px`);
    timeline.style.setProperty("--lp-day", `${visible * (visible < 480 ? 4 : 2)}px`);
    this._scrollTo(this._minute);
  }

  _dayWidth() {
    return this._ov.content.querySelector(".tl-day")?.getBoundingClientRect().width || 1;
  }

  // The red line stands in the middle, so scrolling by one day's width covers 00:00 to 24:00.
  // While the day scrolls to a time set here, the positions on the way aren't times anyone picked: they're ignored
  // until the scroll ends, or someone scrolls, swipes or drags the day themselves.
  _scrollTo(minute, smooth = false) {
    this._scrollTarget = minute;
    clearTimeout(this._scrollTimer);
    this._scrollTimer = setTimeout(() => this._scrollEnded(), smooth ? 1000 : 100);
    this._ov.scroller.scrollTo({ left: (minute / DAY) * this._dayWidth(), behavior: smooth ? "smooth" : "instant" });
  }

  _scrollEnded() {
    this._scrollTarget = undefined;
  }

  _scrolled() {
    if (this._scrollTarget !== undefined) return;
    const minute = clamp(Math.round((this._ov.scroller.scrollLeft / this._dayWidth()) * DAY), 0, DAY - 1);
    if (minute !== this._minute) this._simulate(this._day, minute, true);
  }

  // A mouse drags the day the way a finger does.
  _panStart(event) {
    this._stopPlaying();
    this._scrollEnded();
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest(".flow-name")) return;
    this._pan = { x: event.clientX, left: this._ov.scroller.scrollLeft };
    this._ov.scroller.setPointerCapture(event.pointerId);
    this._ov.scroller.classList.add("panning");
  }

  _panMove(event) {
    if (!this._pan) return;
    this._ov.scroller.scrollLeft = this._pan.left - (event.clientX - this._pan.x);
  }

  _panEnd() {
    this._pan = null;
    this._ov?.scroller.classList.remove("panning");
  }

  _renderRows() {
    const sun = this._preview?.sun;
    const nights =
      typeof sun?.sunset === "number" && typeof sun?.sunrise === "number"
        ? [
            [sun.sunset, 24],
            [0, sun.sunrise],
          ]
        : [];
    const axis = h(
      "div",
      { class: "ov-row axis" },
      h("div"),
      h(
        "div",
        { class: "tl-day" },
        [...Array(24).keys()].map((hour) => h("span", { style: `left:${(hour / 24) * 100}%` }, pad(hour))),
      ),
    );
    const rows = this._flows.map((flow) => {
      const bars = this._preview?.flows?.[flow.id]?.bars ?? {};
      const height = 40 / Math.max(1, flow.rows.length);
      const marks = flow.rows.flatMap((row, index) =>
        row.bars.flatMap((bar) =>
          (bars[bar.id] ?? []).map(([from, to]) => {
            const [paint, style] = this._paint(row, bar);
            return h("div", {
              class: `mark ${paint}`,
              title: `${toClock(from * 60)}–${toClock(to * 60)} · ${this._rowName(row)} · ${this._startEffect(row, bar)}`,
              style: `${style}${placed(from * 60, (to - from) * 60)};top:${8 + index * height}px;height:${Math.max(3, height - 2)}px`,
            });
          }),
        ),
      );
      const conditionIcon = ICONS.condition[flow.condition];
      return h(
        "div",
        { class: `ov-row${flow.enabled ? "" : " off"}` },
        h(
          "button",
          { type: "button", class: "flow-name", onclick: () => this._navigate(flow.id) },
          h(
            "span",
            { class: "flow-title" },
            h("span", {}, flow.name.trim() || this._t("unnamed")),
            this._isDirty(flow)
              ? h("span", { class: "dot", title: this._t("unsaved"), role: "img", "aria-label": this._t("unsaved") })
              : null,
            flow.enabled ? null : h("span", { class: "pill" }, this._t("disabled")),
          ),
          h(
            "span",
            { class: "flow-meta" },
            conditionIcon ? icon(conditionIcon, this._t(`csum.${flow.condition}`, { person: this._personName(flow.person) })) : null,
            flow.respect_manual ? icon(ICONS.respect_manual, this._t("ctype.manual")) : null,
            h("span", {}, `${this._plural("row", flow.rows.length)} · ${this._daysText(flow.days)}`),
          ),
        ),
        h(
          "div",
          { class: "tl-day" },
          nights.map(([from, to]) => h("i", { style: placed(from * 60, (to - from) * 60) })),
          marks,
        ),
      );
    });
    fill(this._ov.content, axis, ...rows);
    this._placeCursor();
  }

  _renderLights() {
    const result = this._preview;
    if (!result) return;
    if (!result.lights.length && !result.scenes.length) {
      fill(this._ov.lights, h("p", { class: "hint" }, this._t("no_lights")));
      return;
    }
    const tiles = result.lights.map((light) => {
      const { action } = light;
      const off = action?.kind === "off";
      const plain = isSwitch(light.id);
      let tint = "var(--secondary-text-color)";
      if (action && !off) tint = plain || action.mode === "keep" ? "var(--state-light-active-color, var(--primary-color))" : lookColors(action)[0];
      const { primary, secondary } = this._entityParts(light.id);
      const shown = off ? this._t("off") : plain ? this._t("on") : action && this._lookLabel(action);
      const state = action ? `${shown} · ${light.flow.trim() || this._t("unnamed")}` : this._t("unchanged");
      let badge = off ? "mdi:lightbulb-off-outline" : action ? "mdi:lightbulb-on" : "mdi:lightbulb-outline";
      if (plain) badge = off ? "mdi:toggle-switch-off-outline" : action ? "mdi:toggle-switch" : "mdi:toggle-switch-outline";
      return h(
        "div",
        { class: "tile" },
        h(
          "span",
          { class: "badge", style: `--tint:${tint}` },
          icon(badge),
        ),
        h("span", { class: "two-line" }, h("span", {}, primary), secondary ? h("small", {}, secondary) : null, h("small", {}, state)),
      );
    });
    const scenes = result.scenes.length
      ? h(
          "p",
          { class: "hint", style: "margin-top:12px" },
          this._t("also_activated", { scenes: this._list(result.scenes.map((s) => this._entityLabel(s.id))) }),
        )
      : null;
    fill(this._ov.lights, h("div", { class: "tiles" }, tiles), scenes);
  }

  // Every start and end of the simulated day; selecting one moves the cursor there.
  _renderAgenda() {
    const dayName = this._weekdays("long")[this._day];
    this._ov.agendaTitle.textContent = this._t("schedule", { day: dayName });
    const items = this._preview?.agenda;
    if (!items) return;
    if (!items.length) {
      fill(this._ov.agenda, h("p", { class: "hint" }, this._t("nothing_scheduled", { day: dayName })));
      return;
    }
    const now = h("div", { class: "agenda-now" }, toClock(this._minute));
    const entries = items.map((item) => this._agendaItem(item)).filter(Boolean);
    const next = entries.findIndex((entry) => Number(entry.dataset.minute) > this._minute);
    entries.splice(next === -1 ? entries.length : next, 0, now);
    fill(this._ov.agenda, ...entries);
  }

  _agendaItem(item) {
    const flow = this._flows.find((f) => f.id === item.flow);
    const row = flow?.rows.find((r) => r.id === item.row);
    const bar = row?.bars.find((b) => b.id === item.bar);
    if (!bar) return null;
    const minute = toMinutes(item.at);
    const start = item.kind === "start";
    const anchor = start ? bar.start : bar.end;
    let tint = "var(--secondary-text-color)";
    let badge = item.handover ? "mdi:swap-horizontal" : (ICONS.at_end[bar.at_end] ?? "mdi:ray-end");
    if (start) {
      const lit = !this._onlyScenes(row) && bar.look.mode !== "off" && bar.look.mode !== "unchanged";
      tint = lit ? (bar.look.mode === "keep" ? "var(--state-light-active-color, var(--primary-color))" : lookColors(bar.look)[0]) : tint;
      badge = this._onlyScenes(row) ? ICONS.type.scene : (ICONS.look[bar.look.mode] ?? "mdi:lightbulb-on");
      if (this._switchedOn(row, bar.look)) [tint, badge] = ["var(--state-light-active-color, var(--primary-color))", "mdi:toggle-switch"];
    }
    const effect = start ? this._startEffect(row, bar) : this._endEffect(bar, item.handover);
    const when = anchor.type === "time" ? null : start ? this._startText(anchor) : this._sunText(anchor);
    return h(
      "button",
      {
        type: "button",
        class: `agenda-item${minute <= this._minute ? " past" : ""}`,
        "data-minute": minute,
        onclick: () => this._simulate(this._day, minute),
      },
      h("time", {}, item.at),
      h("span", { class: "badge", style: `--tint:${tint}` }, icon(badge)),
      h(
        "span",
        { class: "two-line" },
        h("span", {}, `${this._rowName(row)} · ${effect}`),
        h(
          "small",
          {},
          [flow.name.trim() || this._t("unnamed"), when && capitalize(when.replace(/ \(\d\d:\d\d\)$/, ""))].filter(Boolean).join(" · "),
        ),
      ),
    );
  }

  _simulate(day, minute, fromScroll = false) {
    const dayChanged = day !== this._day;
    this._day = day;
    this._minute = clamp(minute, 0, DAY - 1);
    if (this._ov && !fromScroll) this._scrollTo(this._minute, true);
    this._placeCursor();
    if (this._ov && dayChanged) this._renderAgenda();
    this._requestPreview();
  }

  _placeCursor() {
    const minute = this._minute;
    if (this._ov) {
      const { days, knob } = this._ov;
      days.value = String(this._day);
      this._ov.lightsTitle.textContent = this._t("lights_at", { time: toClock(minute) });
      knob.textContent = toClock(minute);
      knob.setAttribute("aria-valuenow", minute);
      knob.setAttribute("aria-valuetext", toClock(minute));
      if (this._preview?.agenda) this._renderAgenda();
    }
    this._ed?.simLine.style.setProperty("--at", this._relative(minute, this._axis ?? 0) / DAY);
  }

  // The red line runs through the day, from where it stands, or from midnight once it reached the end. Scrolling,
  // dragging, picking a day or Now stops it, as does leaving the overview.
  _togglePlaying() {
    if (this._playing) {
      this._stopPlaying();
      return;
    }
    if (this._minute >= DAY - 1) this._simulate(this._day, 0);
    this._playing = { at: this._minute, last: performance.now() };
    this._showPlaying();
    const step = (time) => {
      const playing = this._playing;
      if (!playing) return;
      if (!this._ov?.scroller.isConnected || document.hidden) {
        this._stopPlaying();
        return;
      }
      playing.at = Math.min(DAY - 1, playing.at + ((time - playing.last) / 1000) * PLAY_MINUTES_PER_SECOND);
      playing.last = time;
      const minute = Math.floor(playing.at);
      if (minute !== this._minute) {
        this._simulate(this._day, minute, true);
        this._scrollTo(minute);
      }
      if (minute >= DAY - 1) this._stopPlaying();
      else playing.frame = requestAnimationFrame(step);
    };
    this._playing.frame = requestAnimationFrame(step);
  }

  _stopPlaying() {
    if (!this._playing) return;
    cancelAnimationFrame(this._playing.frame);
    this._playing = null;
    this._showPlaying();
  }

  _showPlaying() {
    const button = this._ov?.play;
    if (!button) return;
    button.querySelector("ha-icon").icon = this._playing ? "mdi:pause" : "mdi:play";
    button.querySelector("span").textContent = this._t(this._playing ? "pause" : "play");
  }

  _knobKey(event) {
    this._stopPlaying();
    const step = event.shiftKey ? 60 : SNAP;
    const moves = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step };
    if (event.key in moves) this._simulate(this._day, this._minute + moves[event.key]);
    else if (event.key === "Home") this._simulate(this._day, 0);
    else if (event.key === "End") this._simulate(this._day, DAY - 1);
    else return;
    event.preventDefault();
  }

  // Editor, laid out like Home Assistant's automation editor

  _buildEditor(flow) {
    const ed = (this._ed = {
      alerts: h("div"),
      enabled: h("ha-switch", {
        checked: flow.enabled,
        onchange: (event) => {
          flow.enabled = event.target.checked;
          this._changed();
        },
      }),
      days: h("div", { class: "chips" }),
      lines: h("div", { class: "lines" }),
      simLine: h("i", { class: "cursor" }),
      hint: h("p", { class: "hint timeline-hint" }, this._t(isTouch() ? "timeline_hint_touch" : "timeline_hint")),
      detail: h("div", { class: "detail outlined" }),
      conditions: h("div", { class: "conditions" }),
      summary: h("div", { class: "summary" }),
      error: h("ha-alert", { "alert-type": "error", hidden: true }),
      discard: haButton(this._t("discard"), { appearance: "plain", onclick: () => this._discard() }),
      save: haButton(this._t("save"), { icon: "mdi:content-save", appearance: "accent", onclick: () => this._save() }),
    });
    ed.settings = this._form(
      this._settingsSchema(flow),
      flow,
      { name: this._t("name"), on_arrival: this._t("on_arrival") },
      (value) => {
        flow.name = value.name ?? "";
        flow.on_arrival = value.on_arrival;
        ed.settings.data = flow;
        this._titleEl.textContent = flow.name.trim() || this._t("unnamed");
        this._changed();
      },
      { on_arrival: this._t("on_arrival_helper") },
    );
    ed.savebar = h("div", { class: "savebar" }, h("span", {}, this._t("unsaved")), ed.discard, ed.save);
    const view = h(
      "div",
      { style: "display:contents" },
      ed.alerts,
      h(
        "ha-card",
        {},
        h(
          "div",
          { class: "card-content" },
          h("div", { class: "settings-head" }, ed.settings, h("label", { class: "switch-label" }, this._t("enabled"), ed.enabled)),
          h("div", { class: "days" }, h("span", { class: "label" }, this._t("days")), ed.days),
        ),
      ),
      h("h2", { class: "section" }, this._t("time_windows")),
      h("div", { class: "frame" }, h("div", { class: "scroll" }, ed.lines), ed.hint),
      this._addRowPicker(),
      ed.detail,
      h("h2", { class: "section" }, this._t("conditions"), h("small", {}, this._t("optional"))),
      ed.conditions,
      h("h2", { class: "section" }, this._t("plain_words")),
      h("ha-card", {}, ed.summary),
      ed.error,
      ed.savebar,
    );
    this._renderDays();
    this._renderConditions();
    this._renderTimeline();
    this._renderDetail();
    this._refreshEditor();
    return view;
  }

  _settingsSchema(flow) {
    return [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", required: true, selector: { text: {} } },
          ...(flow.condition === "nobody_home"
            ? []
            : [{ name: "on_arrival", required: true, selector: this._choices("on_arrival", ["apply", "nothing"]) }]),
        ],
      },
    ];
  }

  _refreshEditor() {
    const flow = this._current;
    const ed = this._ed;
    if (!flow || !ed) return;
    fill(ed.summary, this._summary(flow));
    const dirty = this._isDirty(flow);
    ed.savebar.hidden = !dirty;
    ed.discard.hidden = !this._saved[flow.id];
    ed.enabled.checked = flow.enabled;
    // Built once while the flow is off, so the Enable button keeps focus through edits.
    if (!flow.enabled && !ed.alerts.querySelector("[alert-type=info]")) {
      const enable = haButton(this._t("enable"), { slot: "action", appearance: "plain", onclick: () => this._menuAction("enable") });
      fill(ed.alerts, h("ha-alert", { "alert-type": "info" }, this._t("disabled_alert"), enable));
    } else if (flow.enabled && ed.alerts.querySelector("[alert-type=info]")) {
      fill(ed.alerts);
    }
    if (this._toolbarEnabled !== flow.enabled) this._renderToolbar();
  }

  _renderDays() {
    const flow = this._current;
    fill(
      this._ed.days,
      ...this._weekdays("short").map((label, index) =>
        h("ha-filter-chip", {
          label,
          selected: flow.days.includes(index),
          onclick: () => {
            flow.days = flow.days.includes(index) ? flow.days.filter((d) => d !== index) : [...flow.days, index].sort();
            this._renderDays();
            this._changed();
          },
        }),
      ),
    );
  }

  // Conditions: presence and manual changes, shown like the conditions of an automation.

  _renderConditions() {
    const flow = this._current;
    const rows = [];
    if (flow.condition !== "always") {
      rows.push(
        this._conditionRow(
          "presence",
          ICONS.condition[flow.condition],
          () => this._presenceSummary(flow),
          (summary) => this._presenceForm(flow, summary),
          () => {
            flow.condition = "always";
            flow.person = null;
          },
        ),
      );
    }
    if (flow.respect_manual) {
      rows.push(
        this._conditionRow(
          "manual",
          ICONS.respect_manual,
          () => this._t("csum.manual", { hours: flow.manual_hours }),
          (summary) => this._manualBody(flow, summary),
          () => {
            flow.respect_manual = false;
          },
        ),
      );
    }
    const available = [flow.condition === "always" ? "presence" : null, flow.respect_manual ? null : "manual"].filter(Boolean);
    const add = (kind) => {
      if (kind === "presence") flow.condition = "anyone_home";
      else flow.respect_manual = true;
      this._pickingCondition = false;
      this._expanded.add(kind);
      this._conditionsChanged();
    };
    const picker = this._pickingCondition
      ? h(
          "div",
          { class: "picker outlined" },
          available.map((kind) =>
            h(
              "button",
              { type: "button", class: "pick", onclick: () => add(kind) },
              icon(kind === "presence" ? "mdi:home-account" : ICONS.respect_manual),
              h("span", { class: "two-line" }, h("span", {}, this._t(`ctype.${kind}`)), h("small", {}, this._t(`ctype.${kind}_desc`))),
            ),
          ),
        )
      : null;
    const addButton = available.length
      ? haButton(this._t("add_condition"), {
          icon: "mdi:plus",
          appearance: "accent",
          onclick: () => {
            this._pickingCondition = !this._pickingCondition;
            this._renderConditions();
          },
        })
      : null;
    fill(this._ed.conditions, rows, picker, addButton);
  }

  _conditionsChanged() {
    const flow = this._current;
    this._ed.settings.schema = this._settingsSchema(flow);
    this._renderConditions();
    this._changed();
  }

  _conditionRow(kind, iconName, summaryText, body, remove) {
    const open = this._expanded.has(kind);
    const summary = h("span", {}, summaryText());
    const refresh = () => (summary.textContent = summaryText());
    return h(
      "div",
      { class: "cond outlined" },
      h(
        "div",
        { class: "cond-head" },
        h(
          "button",
          {
            type: "button",
            class: "cond-toggle",
            "aria-expanded": String(open),
            onclick: () => {
              if (open) this._expanded.delete(kind);
              else this._expanded.add(kind);
              this._renderConditions();
            },
          },
          icon(iconName),
          summary,
          icon(open ? "mdi:chevron-up" : "mdi:chevron-down"),
        ),
        iconButton("mdi:delete-outline", this._t("remove_condition"), () => {
          remove();
          this._expanded.delete(kind);
          this._conditionsChanged();
        }),
      ),
      open ? h("div", { class: "cond-body" }, body(refresh)) : null,
    );
  }

  _presenceSummary(flow) {
    return this._t(`csum.${flow.condition}`, { person: this._personName(flow.person) });
  }

  _presenceForm(flow, refresh) {
    const schema = () => [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "condition", required: true, selector: this._choices("presence", PRESENCE) },
          ...(flow.condition === "person"
            ? [{ name: "person", required: true, selector: { entity: { filter: { domain: "person" } } } }]
            : []),
        ],
      },
    ];
    return this._form(schema(), flow, { condition: this._t("presence"), person: this._t("person") }, (value, form) => {
      const changed = value.condition !== flow.condition;
      flow.condition = value.condition;
      flow.person = flow.condition === "person" ? (value.person ?? this._options.person[0]?.id ?? null) : null;
      if (changed) {
        this._conditionsChanged();
        return;
      }
      form.data = flow;
      refresh();
      this._changed();
    });
  }

  _manualBody(flow, refresh) {
    const form = this._form(
      [{ name: "manual_hours", required: true, selector: { number: { min: 1, max: 24, mode: "box", unit_of_measurement: "h" } } }],
      flow,
      { manual_hours: this._t("manual_hours") },
      (value) => {
        flow.manual_hours = clamp(Math.round(Number(value.manual_hours) || 4), 1, 24);
        refresh();
        this._changed();
      },
      { manual_hours: this._t("manual_hint") },
    );
    this._ed.manualNow = h("div");
    this._renderManualNow();
    return [form, this._ed.manualNow];
  }

  _renderManualNow() {
    const target = this._ed?.manualNow;
    if (!target) return;
    const lights = this._preview?.flows?.[this._selected]?.manual ?? [];
    const format = new Intl.DateTimeFormat(this._language, { hour: "2-digit", minute: "2-digit" });
    fill(
      target,
      ...(lights.length
        ? [
            h("span", { class: "label" }, this._t("manual_now")),
            h(
              "div",
              { class: "chips" },
              lights.map((light) =>
                h("ha-input-chip", {
                  label: this._t("manual_since", { name: this._entityLabel(light.id), time: format.format(new Date(light.at)) }),
                  removable: true,
                  onremove: () => this._clearManual(light.id),
                }),
              ),
            ),
          ]
        : []),
    );
  }

  // How to drag, how rows combine and what the icons mean: behind the help button, like Home Assistant's own
  // pages, in a dialog that becomes a bottom sheet on a phone.
  _showHelp() {
    this._helpDialog ??= this.shadowRoot.appendChild(
      h(
        "ha-adaptive-dialog",
        // Closed by Escape or its X, the dialog says so; without noting it, the next open would change nothing.
        { headerTitle: this._t("help"), width: "medium", onclosed: (event) => (event.target.open = false) },
        this._helpBody(),
      ),
    );
    this._helpDialog.open = true;
  }

  _helpBody() {
    const item = (name, text) => h("div", {}, icon(name), h("span", {}, text));
    const group = (title, entries) => [h("h4", {}, title), ...entries.map(([name, key]) => item(name, this._t(key)))];
    const keyed = (prefix, icons) => Object.entries(icons).map(([key, name]) => [name, `${prefix}.${key}`]);
    return h(
      "div",
      { class: "help-body" },
      h("p", {}, this._t(isTouch() ? "timeline_hint_touch" : "timeline_hint")),
      h("p", {}, this._t("own_row_hint")),
      h("h3", {}, this._t("icons")),
      h(
        "div",
        { class: "legend" },
        group(this._t("icons_when"), keyed("start", ICONS.start)),
        group(this._t("icons_what"), [
          [ICONS.at_start.turn_on, "at_start.turn_on"],
          [ICONS.at_start.adjust, "at_start.adjust"],
          [ICONS.look.off, "look_mode.off"],
          [ICONS.look.unchanged, "look_mode.unchanged"],
        ]),
        group(this._t("icons_after"), keyed("at_end", ICONS.at_end)),
        group(this._t("ctype.presence"), keyed("presence", ICONS.condition)),
        group(this._t("on_arrival"), keyed("on_arrival", ICONS.on_arrival)),
        group(this._t("icons_row"), keyed("type", ICONS.type)),
      ),
    );
  }

  // Home Assistant's own target picker, like in automations. It only offers what can hold a light or scene.
  _targetPicker(value, onchange) {
    const picker = document.createElement("ha-selector");
    picker.hass = this._hass;
    picker.selector = { target: { entity: { domain: ["light", "switch", "input_boolean", "scene"] } } };
    picker.value = value;
    picker.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      onchange(cleanTarget(event.detail.value), picker);
    });
    return picker;
  }

  _addRowPicker() {
    return h(
      "div",
      { class: "add-row" },
      h("span", { class: "label" }, this._t("add_row")),
      this._targetPicker(undefined, (target, picker) => {
        picker.value = undefined;
        if (!this._targetItems(target).length) return;
        const row = { id: randomId(), target, bars: [] };
        this._current.rows.push(row);
        this._selectedRow = row.id;
        this._selectedBar = null;
        this._renderDetail();
        this._changed();
      }),
    );
  }

  _removeRow(row) {
    const flow = this._current;
    flow.rows.splice(flow.rows.indexOf(row), 1);
    if (this._selectedRow === row.id) this._selectedRow = null;
    if (this._selectedBar && !this._findBar(this._selectedBar)) this._selectedBar = null;
    this._renderDetail();
    this._changed();
  }

  _findBar(barId) {
    for (const row of this._current?.rows ?? []) {
      const bar = row.bars.find((b) => b.id === barId);
      if (bar) return { row, bar };
    }
    return null;
  }

  // Picked from the list or by keyboard, the settings come into view; tapped on the timeline, the page
  // stays put, so a bar can be picked and then dragged by its arrows.
  _select(rowId, barId, reveal = false) {
    this._selectedRow = rowId;
    this._selectedBar = barId;
    this._renderDetail();
    this._renderTimeline();
    if (barId && reveal) this._revealDetail();
  }

  // A picked time window's settings come into view, unless they're on screen already. Measured once the
  // row's target picker above them has drawn, since it moves them down.
  _revealDetail() {
    const bar = this._selectedBar;
    clearTimeout(this._revealTimer);
    this._revealTimer = setTimeout(() => {
      const head = this._ed?.detail.querySelector(".detail-head");
      if (!head || this._selectedBar !== bar) return;
      const top = head.getBoundingClientRect().top;
      const below = this._toolbar?.getBoundingClientRect().bottom ?? 0;
      if (top >= below && top <= innerHeight * 0.6) return;
      head.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }, 150);
  }

  // Timeline

  _renderTimeline() {
    const flow = this._current;
    const ed = this._ed;
    if (!flow || !ed || this._drag) return;
    const focused = this.shadowRoot.activeElement?.dataset?.bar;
    this._axis = this._axisHour(flow);
    this._barEls = new Map();
    const at = (minutes) => percent(this._relative(minutes, this._axis));
    const sunsets = ["sunset", "sunrise"].map((kind) => this._sunMinutes(kind));
    // Shades the time between sunset and sunrise, in two pieces when it crosses the edge.
    const [dusk, dawn] = sunsets.map((minutes) => this._relative(minutes, this._axis));
    const nightSpans =
      dusk < dawn
        ? [[dusk, dawn]]
        : [
            [dusk, DAY],
            [0, dawn],
          ];
    const decorations = () => [
      ...nightSpans.map(([from, to]) => h("i", { class: "night", style: placed(from, to - from) })),
      ...sunsets.map((minutes) => h("i", { class: "sunline", style: `left:${at(minutes)}` })),
    ];
    const ticks = [...Array(12).keys()].map((index) =>
      h("span", { class: "tick", style: `left:${(index / 12) * 100}%` }, pad(mod(this._axis + index * 2, 24))),
    );
    const sunMarks = ["sunset", "sunrise"].map((kind) =>
      h(
        "span",
        { class: "sunmark", style: `left:${at(this._sunMinutes(kind))}` },
        icon(ICONS.start[kind]),
        toClock(this._sunMinutes(kind)),
      ),
    );
    const axis = h("div", { class: "line axis" }, h("div", { class: "line-name" }), h("div", { class: "grid-track" }, ticks, sunMarks));
    const lines = flow.rows.map((row) => {
      const members = this._preview?.flows?.[flow.id]?.rows?.[row.id] ?? [];
      const items = this._targetItems(row.target);
      const single = items.length === 1 ? items[0] : null;
      const name = this._rowName(row);
      let where = this._plural("light", members.length);
      if (isEntityType(single?.type)) where = this._entityParts(single.id).secondary;
      else if (single?.type === "device") where = [this._deviceArea(single.id), where].filter(Boolean).join(" · ");
      const excluded = this._targetItems(row.target.exclude).length;
      if (excluded) where = [where, this._t("left_out", { count: excluded })].filter(Boolean).join(" · ");
      const rowType = single?.type ?? "several";
      const track = h("div", { class: "grid-track track", onclick: (event) => this._addBar(event, row, track) });
      track.append(...decorations());
      for (const bar of row.bars) this._buildBar(track, row, bar);
      const selected = this._selectedRow === row.id;
      return h(
        "div",
        { class: `line${selected ? " sel" : ""}` },
        h(
          "div",
          {
            class: `line-name${selected ? " sel" : ""}`,
            title: members.map((m) => this._entityLabel(m.id)).join(", "),
            onclick: () => this._select(row.id, null),
          },
          icon(ICONS.type[rowType], this._t(`type.${rowType}`)),
          h("span", {}, h("span", { class: "clamp" }, name), where ? h("small", {}, where) : null),
          iconButton("mdi:close", this._t("remove", { name }), (event) => {
            event.stopPropagation();
            this._removeRow(row);
          }),
        ),
        track,
      );
    });
    fill(ed.lines, axis, ...(lines.length ? lines : [h("p", { class: "hint empty-rows" }, this._t("no_rows"))]), ed.simLine);
    ed.simLine.hidden = !lines.length;
    // The drag hint only until the first time window exists; after that it lives under help.
    ed.hint.hidden = !flow.rows.length || flow.rows.some((row) => row.bars.length);
    this._placeCursor();
    // Without preventScroll every preview update would pull the page back up to the bar.
    if (focused) this._barEls.get(focused)?.main.focus({ preventScroll: true });
  }

  _buildBar(track, row, bar) {
    const [paint, style] = this._paint(row, bar);
    const dragging = (element, side) => ({
      onpointerdown: (event) => this._dragStart(event, row, bar, element ?? event.currentTarget, side),
      onpointermove: (event) => this._dragMove(event),
      onpointerup: () => this._dragEnd(),
      onpointercancel: () => this._dragEnd(),
    });
    const piece = (extra) => {
      const element = h("div", {
        class: `tbar ${paint} ${extra}`,
        tabindex: extra === "wrapped" ? -1 : 0,
        role: "button",
        onclick: () => this._selectedBar !== bar.id && this._select(row.id, bar.id),
        onkeydown: (event) => this._barKey(event, row, bar),
      });
      for (const [type, listener] of Object.entries(dragging(element))) element.addEventListener(type.slice(2), listener);
      element.dataset.bar = bar.id;
      element.dataset.paint = style;
      return element;
    };
    const handle = (side, name) => h("div", { class: `handle ${side}`, ...dragging(null, side) }, icon(name));
    const handles =
      this._selectedBar === bar.id ? { start: handle("start", "mdi:chevron-left"), end: handle("end", "mdi:chevron-right") } : null;
    const parts = { main: piece("main"), wrap: piece("wrapped"), row, bar, handles };
    this._barEls.set(bar.id, parts);
    track.append(parts.main, parts.wrap, ...(handles ? [handles.start, handles.end] : []));
    this._paintBar(bar);
    this._fillBar(bar);
  }

  _paintBar(bar) {
    const parts = this._barEls.get(bar.id);
    const [start, end] = this._span(bar);
    const from = this._relative(start, this._axis);
    const length = end - start;
    const fits = from + length <= DAY;
    const firstWidth = fits ? length : DAY - from;
    const details = this._preview?.flows?.[this._selected]?.bars?.[bar.id];
    const dim = Boolean(details && !details.length);
    const state = `${this._paint(parts.row, bar)[0]}${this._selectedBar === bar.id ? " sel" : ""}${dim ? " dim" : ""}`;
    parts.main.className = `tbar main ${state}${fits ? "" : " wrapping"}`;
    parts.main.style.cssText = `${parts.main.dataset.paint}${placed(from, firstWidth)}`;
    parts.wrap.className = `tbar wrapped ${state}`;
    parts.wrap.hidden = fits;
    parts.wrap.style.cssText = `${parts.wrap.dataset.paint}${placed(0, length - firstWidth)}`;
    if (parts.handles) {
      // Beside the bar, so even a short bar can still be grabbed in the middle.
      const place = (left) => `left:clamp(0px, ${left}, calc(100% - ${HANDLE}px))`;
      parts.handles.start.style.cssText = place(`calc(${percent(mod(from))} - ${HANDLE}px)`);
      parts.handles.end.style.cssText = place(percent(mod(from + length)));
    }
    const notToday = dim ? `. ${this._t("not_this_day", { day: this._dayNames[this._day] })}` : "";
    const title = `${this._startText(bar.start)} – ${this._endText(bar.end)}${notToday}`;
    parts.main.title = title;
    parts.wrap.title = title;
    parts.main.setAttribute("aria-label", `${this._targetText(parts.row)}: ${title}`);
  }

  _fillBar(bar) {
    const { main, wrap, row } = this._barEls.get(bar.id);
    const [start, end] = this._span(bar);
    const length = end - start;
    const scene = this._onlyScenes(row);
    const { mode } = bar.look;
    const switchedOn = this._switchedOn(row, bar.look);
    const action = mode === "off" || mode === "unchanged" ? ICONS.look[mode] : ICONS.at_start[bar.at_start];
    const content = [
      length >= 40 && icon(ICONS.start[bar.start.type]),
      length >= 90 && !scene && !switchedOn && icon(action),
      length >= 180 && h("span", { class: "txt" }, this._barLabel(row, bar)),
      h("span", { class: "spacer" }),
      length >= 150 && mode !== "unchanged" && ICONS.at_end[bar.at_end] && icon(ICONS.at_end[bar.at_end]),
      length >= 120 && bar.end.type !== "time" && icon(ICONS.start[bar.end.type]),
    ].filter(Boolean);
    const grips = () => [h("i", { class: "grip l" }), h("i", { class: "grip r" })];
    main.replaceChildren(...grips(), ...content);
    wrap.replaceChildren(...grips());
  }

  _addBar(event, row, track) {
    if (event.target.closest(".tbar, .handle")) return;
    if (this._selectedBar && isTouch()) {
      this._select(this._selectedRow, null);
      return;
    }
    const box = track.getBoundingClientRect();
    const start = snap(((event.clientX - box.left) / box.width) * DAY + this._axis * 60);
    let limit = start + 60;
    for (const [from] of this._others(row, null)) {
      for (const shifted of [from - DAY, from, from + DAY]) {
        if (shifted >= start && shifted < limit) limit = shifted;
      }
    }
    if (limit - start < SHORTEST) return;
    const bar = {
      id: randomId(),
      start: { type: "time", time: toClock(start), elevation: null, offset: 0 },
      end: { type: "time", time: toClock(limit), offset: 0 },
      at_start: "turn_on",
      at_end: "turn_off",
      look: this._onlyScenes(row) || this._onlySwitches(row) ? { ...newLook(), mode: "keep", brightness: null } : newLook(),
    };
    row.bars.push(bar);
    this._selectedRow = row.id;
    this._selectedBar = bar.id;
    this._renderDetail();
    this._changed();
  }

  _others(row, bar) {
    return row.bars.filter((other) => other !== bar).map((other) => this._span(other));
  }

  // Dragging: a bar stays between its neighbours; sun edges keep their sun and change the offset.

  _limits(row, bar, start, end) {
    let low = -Infinity;
    let high = Infinity;
    for (const [from, to] of this._others(row, bar)) {
      for (const shift of [-DAY, 0, DAY]) {
        if (to + shift <= start) low = Math.max(low, to + shift);
        if (from + shift >= end) high = Math.min(high, from + shift);
      }
    }
    return [low, high];
  }

  _dragStart(event, row, bar, element, side = null) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    // By touch the first tap only selects, so a swipe over a bar still scrolls the page.
    if (!side && event.pointerType !== "mouse" && this._selectedBar !== bar.id) return;
    event.preventDefault();
    event.stopPropagation();
    element.focus({ preventScroll: true });
    const grip = event.target.closest?.(".grip");
    const mode = side ?? (grip ? (grip.classList.contains("l") ? "start" : "end") : "move");
    const [start, end] = this._span(bar);
    this._drag = {
      row,
      bar,
      mode,
      x: event.clientX,
      width: element.parentElement.getBoundingClientRect().width,
      start,
      end,
      limits: this._limits(row, bar, start, end),
      moved: false,
    };
    element.setPointerCapture(event.pointerId);
  }

  _shift(drag, minutes) {
    const { bar, mode, start, end } = drag;
    const [low, high] = drag.limits;
    const length = end - start;
    if (mode === "move") {
      const moved = clamp(snap(start + minutes), low, high - length);
      this._setAnchor(bar.start, moved, true);
      this._setAnchor(bar.end, moved + length, false);
    } else if (mode === "start") {
      this._setAnchor(bar.start, clamp(snap(start + minutes), Math.max(low, end - DAY + SNAP), end - SHORTEST), true);
    } else {
      this._setAnchor(bar.end, clamp(snap(end + minutes), start + SHORTEST, Math.min(high, start + DAY - SNAP)), false);
    }
  }

  _dragMove(event) {
    const drag = this._drag;
    if (!drag) return;
    if (!drag.moved) {
      if (Math.abs(event.clientX - drag.x) < (event.pointerType === "mouse" ? 4 : 8)) return;
      drag.moved = true;
      drag.x = event.clientX;
    }
    this._shift(drag, ((event.clientX - drag.x) / drag.width) * DAY);
    this._paintBar(drag.bar);
    this._bubble ??= this.shadowRoot.appendChild(h("div", { class: "bubble" }));
    this._bubble.textContent = `${this._startText(drag.bar.start)} – ${this._endText(drag.bar.end)}`;
    this._bubble.style.left = `${event.clientX}px`;
    this._bubble.style.top = `${event.clientY}px`;
  }

  _dragEnd() {
    const drag = this._drag;
    if (!drag) return;
    this._drag = null;
    this._bubble?.remove();
    this._bubble = null;
    this._selectedRow = drag.row.id;
    this._selectedBar = drag.bar.id;
    this._renderDetail();
    if (drag.moved) this._changed();
    else this._renderTimeline();
  }

  _barKey(event, row, bar) {
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      this._removeBar(row, bar);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this._select(row.id, bar.id, true);
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const [start, end] = this._span(bar);
    const step = (event.key === "ArrowLeft" ? -1 : 1) * (event.shiftKey ? 30 : SNAP);
    this._shift({ bar, mode: "move", start, end, limits: this._limits(row, bar, start, end) }, step);
    this._selectedRow = row.id;
    this._selectedBar = bar.id;
    this._renderDetail();
    this._changed();
  }

  _barLabel(row, bar) {
    if (this._onlyScenes(row)) return this._t("scene_bar");
    if (this._switchedOn(row, bar.look)) return this._t("on");
    return this._lookLabel(bar.look);
  }

  _removeBar(row, bar) {
    const index = row.bars.indexOf(bar);
    if (index < 0) return;
    row.bars.splice(index, 1);
    if (this._selectedBar === bar.id) this._selectedBar = null;
    this._selectedRow = row.id;
    this._renderDetail();
    this._changed();
  }

  // Every time window of the row, in time order: pick one to edit it, or remove it.
  _barList(row) {
    if (!row.bars.length) return null;
    const sorted = [...row.bars].sort((a, b) => this._span(a)[0] - this._span(b)[0]);
    const items = sorted.map((bar) => {
      const time = `${this._startText(bar.start)} – ${this._endText(bar.end)}`;
      const [paint, style] = this._paint(row, bar);
      return h(
        "div",
        { class: "bar-item" },
        h(
          "button",
          {
            class: "bar-pick",
            type: "button",
            "aria-pressed": String(this._selectedBar === bar.id),
            onclick: () => this._select(row.id, bar.id, true),
          },
          h("span", { class: `swatch ${paint}`.trim(), style: style.replace(/color:[^;]*;/, "") }),
          h("span", {}, `${time} · ${this._barLabel(row, bar)}`),
        ),
        iconButton("mdi:delete-outline", this._t("remove_bar_named", { time }), () => this._removeBar(row, bar)),
      );
    });
    return h("div", { class: "bar-list" }, h("span", { class: "label" }, this._t("bars_of_row")), items);
  }

  // Selected row and time window

  _renderDetail() {
    const ed = this._ed;
    if (!ed) return;
    const found = this._selectedBar ? this._findBar(this._selectedBar) : null;
    const row = found?.row ?? this._current?.rows.find((r) => r.id === this._selectedRow);
    const placeholder = h(
      "p",
      { class: "placeholder" },
      icon(isTouch() ? "mdi:gesture-tap" : "mdi:cursor-default-click-outline"),
      this._t("select_bar"),
    );
    // Without rows there is nothing to select yet; the timeline says how to start.
    ed.detail.hidden = !this._current?.rows.length;
    if (!row) {
      fill(ed.detail, placeholder);
      return;
    }
    this._selectedRow = row.id;
    const target = h(
      "div",
      {},
      h("span", { class: "label" }, this._t("row")),
      this._targetPicker(row.target, (value, picker) => {
        row.target = value;
        picker.value = value;
        this._changed();
      }),
    );
    if (!found) {
      fill(ed.detail, target, this._barList(row), placeholder);
      return;
    }
    const { bar } = found;
    const scene = this._onlyScenes(row);
    const switches = this._onlySwitches(row);
    fill(
      ed.detail,
      target,
      this._barList(row),
      h(
        "div",
        { class: "detail-head" },
        icon(ICONS.start[bar.start.type]),
        h("h3", {}, `${this._t("window")}: ${this._startText(bar.start)} – ${this._endText(bar.end)}`),
        iconButton("mdi:delete-outline", this._t("remove_window"), () => this._removeBar(row, bar)),
      ),
      // Without a look to adjust (scenes, switches), a time window always turns on.
      this._triggerCards(bar, scene || switches),
      scene ? null : h("div", {}, h("span", { class: "label" }, this._t("look")), this._lookEditor(row, bar)),
      switches ? h("p", { class: "hint" }, this._t("switch_hint")) : null,
    );
  }

  // Start and end, each like a trigger in an automation: a card that folds up to say when, with Home Assistant's
  // form inside. Folded is how they first show; what's open stays open while the window is edited.
  _triggerCards(bar, scene) {
    const { mode } = bar.look;
    const atStart = !(scene || mode === "off" || mode === "unchanged");
    const atEnd = mode !== "unchanged";
    const startCard = this._triggerCard({
      key: "start",
      icon: () => ICONS.start[bar.start.type],
      summary: () => `${this._t("starts")}: ${this._startText(bar.start)}`,
      secondary: () => (atStart ? this._t(`at_start.${bar.at_start}`) : ""),
      schema: () => [
        { name: "type", required: true, selector: this._choices("start", START_TYPES, "list") },
        ...{
          time: [{ name: "time", required: true, selector: CLOCK }],
          sun_elevation: [
            { name: "elevation", required: true, selector: { number: { min: -20, max: 80, step: 0.5, mode: "box", unit_of_measurement: "°" } } },
            { name: "not_before", selector: CLOCK },
          ],
        }[bar.start.type] ?? [
          { name: "offset", selector: SUN_OFFSET },
          { name: "not_before", selector: CLOCK },
        ],
        ...(atStart ? [{ name: "at_start", required: true, selector: this._choices("at_start", ["turn_on", "adjust"], "list") }] : []),
      ],
      data: () => ({
        type: bar.start.type,
        time: bar.start.time,
        not_before: bar.start.time,
        elevation: bar.start.elevation,
        offset: toDuration(bar.start.offset ?? 0),
        at_start: bar.at_start,
      }),
      labels: {
        type: this._t("starts"),
        time: this._t("time"),
        not_before: this._t("not_before"),
        elevation: this._t("sun_below"),
        offset: this._t("offset"),
        at_start: this._t("at_start"),
      },
      apply: (value) => {
        const { start } = bar;
        if (value.type !== start.type) return this._retype(bar, start, value.type, this._span(bar)[0]);
        start.time = clockValue(start.type === "time" ? value.time : value.not_before);
        start.offset = fromDuration(value.offset);
        if (start.type === "sun_elevation") start.elevation = value.elevation ?? null;
        bar.at_start = value.at_start ?? bar.at_start;
        return false;
      },
    });
    const endCard = this._triggerCard({
      key: "end",
      icon: () => ICONS.start[bar.end.type],
      summary: () => `${this._t("ends")}: ${this._endText(bar.end)}`,
      secondary: () => (atEnd ? this._t(`at_end.${bar.at_end}`) : ""),
      schema: () => [
        { name: "type", required: true, selector: this._choices("end", END_TYPES, "list") },
        bar.end.type === "time" ? { name: "time", required: true, selector: CLOCK } : { name: "offset", selector: SUN_OFFSET },
        ...(atEnd ? [{ name: "at_end", required: true, selector: this._choices("at_end", ["turn_off", "restore", "nothing"], "list") }] : []),
      ],
      data: () => ({ type: bar.end.type, time: bar.end.time, offset: toDuration(bar.end.offset ?? 0), at_end: bar.at_end }),
      labels: { type: this._t("ends"), time: this._t("time"), offset: this._t("offset"), at_end: this._t("at_end") },
      apply: (value) => {
        const { end } = bar;
        if (value.type !== end.type) return this._retype(bar, end, value.type, this._span(bar)[1]);
        end.time = clockValue(value.time);
        end.offset = fromDuration(value.offset);
        bar.at_end = value.at_end ?? bar.at_end;
        return false;
      },
    });
    return h("div", { class: "triggers" }, startCard, endCard);
  }

  // A new kind of start or end begins where the window is now. Its fields change, so the card is built anew.
  _retype(bar, anchor, type, at) {
    anchor.type = type;
    anchor.offset = 0;
    anchor.time = type === "time" ? toClock(at) : null;
    if (type === "sun_elevation") anchor.elevation ??= 12;
    return true;
  }

  _triggerCard({ key, icon: iconOf, summary, secondary, schema, data, labels, apply }) {
    const leading = h("ha-icon", { slot: "leading-icon", icon: iconOf() });
    const card = h("ha-expansion-panel", { class: "when-card", outlined: true, leftChevron: true, expanded: this._openTriggers.has(key) }, leading);
    const describe = () => {
      card.header = summary();
      card.secondary = secondary();
      leading.icon = iconOf();
    };
    describe();
    card.addEventListener("expanded-changed", (event) => {
      if (event.target !== card) return;
      if (event.detail.expanded) this._openTriggers.add(key);
      else this._openTriggers.delete(key);
    });
    const form = this._form(schema(), data(), labels, (value) => {
      const retyped = apply(value);
      if (retyped) this._renderDetail();
      else {
        form.data = data();
        describe();
      }
      this._changed();
    });
    card.append(form);
    return card;
  }

  // Like a scene holds a light: on with a brightness, a color temperature or a color, off, or left alone. Shown as
  // Home Assistant's tile card for a pretend light, which opens the light's dialog to set it, as on a dashboard.
  _lookEditor(row, bar) {
    this._shownAbilities = JSON.stringify(this._abilities(row));
    // Loaded ahead, so the dialog opens at once.
    this._loadLightDialog();
    if (!customElements.get("hui-tile-card")) {
      // Home Assistant defines the tile card as it starts; until then, its place is kept.
      customElements.whenDefined("hui-tile-card").then(() => this._ed && this._renderDetail());
      return h("div", { class: "look-tile" });
    }
    return this._lookTile(row, bar.look, () => this._openLookDialog(row, bar));
  }

  // What the row's lights can do, from their states in Home Assistant: a control for what at least one of them supports.
  // Before the row's lights are known, every control is offered.
  _abilities(row) {
    // Switches only turn on and off, like a light that only switches.
    if (this._onlySwitches(row)) return { brightness: false, temperature: false, color: false };
    const members = this._preview?.flows?.[this._current?.id]?.rows?.[row.id] ?? [];
    const modes = new Set(members.flatMap((member) => this._hass.states[member.id]?.attributes?.supported_color_modes ?? []));
    if (!modes.size) return { brightness: true, temperature: true, color: true };
    const color = ["hs", "rgb", "rgbw", "rgbww", "xy"].some((mode) => modes.has(mode));
    const temperature = modes.has("color_temp");
    return { brightness: color || temperature || modes.has("brightness") || modes.has("white"), temperature, color };
  }

  // The tile card reads the light from Home Assistant's "states" context, answered here for a light that doesn't
  // exist. Tapping it asks for the light's dialog, which opens this window's instead.
  _lookTile(row, look, open) {
    const entityId = "light.light_planner_preview";
    const states = () => ({ ...this._hass.states, [entityId]: this._lookState(entityId, row, look) });
    const card = document.createElement("hui-tile-card");
    card.setConfig({
      type: "tile",
      entity: entityId,
      name: this._rowName(row),
      vertical: false,
      // The card says what the window does, the way the timeline does.
      state_content: "light_planner",
      tap_action: { action: "more-info" },
      icon_tap_action: { action: "more-info" },
      hold_action: { action: "none" },
    });
    const box = h("div", { class: "look-tile" }, card);
    box.addEventListener("context-request", (event) => {
      if (event.context !== "states") return;
      event.stopPropagation();
      event.callback(states());
    });
    box.addEventListener("hass-more-info", (event) => {
      event.stopPropagation();
      open();
    });
    card.hass = { ...this._hass, states: states() };
    return box;
  }

  // The color Home Assistant gives a light in this state.
  _lookColor(look) {
    if (look.mode === "white") return `rgb(${temperatureRgb(look.kelvin).join(",")})`;
    if (look.mode === "color") return `rgb(${look.rgb.join(",")})`;
    if (look.mode === "keep") return "var(--state-light-active-color, var(--amber-color, #ffc107))";
    return "var(--state-light-off-color, var(--state-icon-color))";
  }

  // The time window's light, as Home Assistant would show a light in that state.
  _lookState(entityId, row, look) {
    const [min, max] = [2000, 6500];
    const { brightness, temperature, color } = this._abilities(row);
    const modes = [temperature && "color_temp", color && "hs"].filter(Boolean);
    const attributes = {
      friendly_name: this._rowName(row),
      supported_color_modes: modes.length ? modes : [brightness ? "brightness" : "onoff"],
      light_planner: this._switchedOn(row, look) ? this._t("on") : this._lookLabel(look),
      min_color_temp_kelvin: min,
      max_color_temp_kelvin: max,
      supported_features: 0,
    };
    const on = look.mode !== "off" && look.mode !== "unchanged";
    if (this._onlySwitches(row)) attributes.icon = on ? "mdi:toggle-switch" : "mdi:toggle-switch-off-outline";
    if (on) {
      // Lights that only switch show no brightness.
      attributes.brightness = look.brightness === null || !brightness ? null : Math.round((look.brightness / 100) * 255);
      if (look.mode === "white") {
        const kelvin = clamp(look.kelvin, min, max);
        Object.assign(attributes, { color_mode: "color_temp", color_temp_kelvin: kelvin, rgb_color: temperatureRgb(kelvin), hs_color: null });
      } else if (look.mode === "color") {
        Object.assign(attributes, { color_mode: "hs", rgb_color: look.rgb, hs_color: this._hs(look.rgb) });
      } else {
        // Keeping the color: on, with no color of its own to show.
        Object.assign(attributes, { color_mode: "brightness", color_temp_kelvin: null, rgb_color: null, hs_color: null });
      }
    }
    const now = new Date().toISOString();
    return { entity_id: entityId, state: on ? "on" : "off", attributes, context: { id: "", parent_id: null, user_id: null }, last_changed: now, last_updated: now };
  }

  _hs(rgb) {
    const [hue, saturation] = hueOf(rgb);
    return [Math.round(hue), Math.round(saturation * 100)];
  }

  // The window's light, set in Home Assistant's own dialog for a light, as if it were one, with buttons for what a
  // light can't do: leave the lights alone, or keep their brightness or color. It works on a copy; Done puts it in
  // the window, Cancel or closing drops it.
  async _openLookDialog(row, bar) {
    const abilities = this._abilities(row);
    const draft = clone(bar.look);
    // Turned back on, the light comes back as it was set before.
    const plainOn = this._onlySwitches(row) ? { mode: "keep", brightness: null } : { mode: "white", brightness: 80 };
    const lit = { ...plainOn, ...this._lastLit.get(bar) };
    const remember = () => {
      if (LIT.includes(draft.mode)) lit.mode = draft.mode;
      if (draft.brightness !== null) lit.brightness = draft.brightness;
    };
    remember();
    let touched = false;
    const [loaded, favorites] = await Promise.all([this._loadLightDialog(), this._favoriteColors(row, abilities)]);

    this._lookDialog ??= this.shadowRoot.appendChild(h("ha-adaptive-dialog", { width: "medium", onclosed: () => this._lookDialogClosed?.() }));
    const dialog = this._lookDialog;
    dialog.headerTitle = this._rowName(row);
    dialog.headerSubtitle = `${this._startText(bar.start)} – ${this._endText(bar.end)}`;
    dialog.preventScrimClose = false;
    const changed = () => {
      touched = true;
      // A changed light isn't dropped by a stray click beside the dialog.
      dialog.preventScrimClose = true;
      remember();
    };
    const content = loaded
      ? this._realLight(row, draft, lit, abilities, favorites, changed)
      : h("ha-alert", { alertType: "error" }, this._t("light_dialog_failed"));

    let kept = false;
    const close = (keep) => {
      kept = keep;
      dialog.open = false;
    };
    this._lookDialogClosed = () => {
      this._lookDialogClosed = null;
      fill(dialog);
      if (!kept || !touched) return;
      Object.assign(bar.look, draft);
      this._lastLit.set(bar, lit);
      this._renderDetail();
      this._changed();
    };
    fill(
      dialog,
      content,
      h(
        "ha-dialog-footer",
        { slot: "footer" },
        haButton(this._t("cancel"), { slot: "secondaryAction", appearance: "plain", onclick: () => close(false) }),
        haButton(this._t("done"), { slot: "primaryAction", onclick: () => close(true) }),
      ),
    );
    dialog.open = true;
  }

  // Home Assistant's dialog for a light, put together from its own parts for a light that doesn't exist: the state,
  // the brightness slider, color wheel or color temperature, the row of buttons that picks between them, and the
  // favorite colors. Under the slider or wheel, Keep leaves that part of the lights as it is, and in the row of
  // buttons, Do nothing leaves the lights alone. The parts act through the "hassApi" context, answered here: what they would do to the
  // light changes the copy of the window's light instead.
  _realLight(row, look, lit, abilities, favorites, changed) {
    const entityId = "light.light_planner_preview";
    // Doing nothing still holds the light as it was set, for when it's undone.
    const stateObj = () => this._lookState(entityId, row, look.mode === "unchanged" ? { ...look, mode: lit.mode } : look);
    const localize = (key) => this._hass.localize?.(`ui.dialogs.more_info_control.light.${key}`) || this._t(`control.${key}`);
    const act = async (domain, service, data = {}) => {
      if (domain !== "light" && domain !== "homeassistant") return {};
      const on = look.mode !== "off";
      if (service === "turn_off" || (service === "toggle" && on)) look.mode = "off";
      else if (service === "turn_on" || service === "toggle") {
        if (!on || look.mode === "unchanged") look.mode = lit.mode;
        if (data.brightness_pct != null) look.brightness = clamp(Math.round(data.brightness_pct), 1, 100);
        if (data.brightness != null) look.brightness = clamp(Math.round((data.brightness / 255) * 100), 1, 100);
        if (data.color_temp_kelvin != null) Object.assign(look, { mode: "white", kelvin: snap50(data.color_temp_kelvin) });
        if (data.hs_color) Object.assign(look, { mode: "color", rgb: hsToRgb(data.hs_color[0], data.hs_color[1] / 100) });
        // A favorite may be saved with a white channel, which a time window doesn't set.
        const rgb = data.rgb_color ?? data.rgbw_color?.slice(0, 3) ?? data.rgbww_color?.slice(0, 3);
        if (rgb) Object.assign(look, { mode: "color", rgb: rgb.map((channel) => clamp(Math.round(channel), 0, 255)) });
      }
      changed();
      update();
      return {};
    };
    const hassApi = {
      callService: act,
      callWS: (message) => this._hass.callWS(message),
      sendWS: (message) => this._hass.sendWS?.(message),
      callApi: (...args) => this._hass.callApi(...args),
      callApiRaw: (...args) => this._hass.callApiRaw?.(...args),
      fetchWithAuth: (...args) => this._hass.fetchWithAuth?.(...args),
    };

    // As in a light's dialog: the brightness first, and a light that only switches gets a switch.
    const controls = [abilities.brightness && "brightness", abilities.color && "color", abilities.temperature && "color_temp"].filter(Boolean);
    let control = controls[0];
    const mains = {
      brightness: "ha-state-control-light-brightness",
      color: "light-color-rgb-picker",
      color_temp: "light-color-temp-picker",
      toggle: "ha-state-control-toggle",
    };
    const main = h("div", { class: "lp-main" });
    const state = h("p", { class: "lp-state" });
    const hint = h("p", { class: "hint" });

    const toggles = new Map();
    const select = (value) => {
      control = value;
      draw();
      update();
    };
    const toggle = (value, label, content) => {
      const button = h("ha-icon-button-toggle", { label, title: label, onclick: () => select(value) }, content);
      if (value !== "brightness") button.setAttribute("border-only", "");
      toggles.set(value, button);
      return button;
    };
    const power = abilities.brightness && h("ha-icon-button", { label: localize("toggle"), onclick: () => act("light", "toggle") }, icon("mdi:power"));
    const idle = h(
      "ha-icon-button-toggle",
      {
        label: this._t("look_nothing"),
        title: this._t("look_nothing"),
        onclick: () => {
          look.mode = look.mode === "unchanged" ? lit.mode : "unchanged";
          changed();
          update();
        },
      },
      icon(ICONS.look.unchanged),
    );
    const buttons = h(
      "ha-icon-button-group",
      {},
      power,
      idle,
      controls.length > 1 && h("div", { class: "separator" }),
      ...(controls.length > 1
        ? [
            abilities.brightness && toggle("brightness", this._hass.formatEntityAttributeName?.(stateObj(), "brightness") ?? this._t("control.brightness"), icon("mdi:brightness-6")),
            abilities.color && toggle("color", localize("color"), h("span", { class: "wheel color" })),
            abilities.temperature && toggle("color_temp", localize("color_temp"), h("span", { class: "wheel color-temp" })),
          ]
        : []),
    );

    // Keep, for the part of the light the slider or wheel above it sets.
    const keep = h("ha-filter-chip", {
      onclick: () => {
        if (control === "brightness") look.brightness = look.brightness === null ? lit.brightness : null;
        else look.mode = look.mode !== "keep" ? "keep" : control === "color" ? "color" : "white";
        changed();
        update();
      },
    });
    const favorite = (abilities.color || abilities.temperature) && favorites.length && h("ha-more-info-light-favorite-colors");
    if (favorite) favorite.entry = { entity_id: entityId, options: { light: { favorite_colors: favorites } } };
    const box = h(
      "div",
      { class: "real-light" },
      state,
      hint,
      h("div", { class: "lp-fold" }, h("div", { class: "lp-main-box" }, main, controls.length ? keep : null)),
      buttons,
      favorite && h("div", { class: "lp-fold" }, h("div", {}, favorite)),
    );
    box.addEventListener("context-request", (event) => {
      if (event.context !== "hassApi") return;
      event.stopPropagation();
      event.callback(hassApi);
    });
    // Favorites belong to real lights, so they can't be edited here.
    box.addEventListener("toggle-edit-mode", (event) => event.stopPropagation());

    const draw = () => {
      const element = document.createElement(mains[control ?? "toggle"]);
      element.stateObj = stateObj();
      fill(main, element);
    };
    const update = () => {
      const nothing = look.mode === "unchanged";
      const off = look.mode === "off";
      const current = stateObj();
      main.firstChild.stateObj = current;
      if (favorite) favorite.stateObj = current;
      if (off) fill(state, this._hass.formatEntityState?.(current) ?? this._t("off"));
      else if (nothing) fill(state, this._t("look_nothing"));
      else if (current.attributes.brightness != null) fill(state, this._hass.formatEntityAttributeValue?.(current, "brightness") ?? `${look.brightness} %`);
      else fill(state, this._hass.formatEntityState?.(current) ?? "");
      fill(hint, nothing ? this._t("unchanged_hint") : null);
      box.classList.toggle("idle", nothing);
      for (const fold of box.querySelectorAll(".lp-fold > div")) fold.inert = nothing;
      idle.selected = nothing;
      for (const [value, button] of toggles) {
        button.selected = value === control;
        button.disabled = off || nothing;
      }
      const kept = control === "brightness" ? look.brightness === null : look.mode === "keep";
      // Right under the slider or wheel, so it says only what it does; what it keeps is in its tooltip.
      keep.label = this._t("keep_as_is");
      keep.title = this._t(control === "brightness" ? "keep_brightness" : "keep_color");
      keep.selected = kept && !off;
      keep.disabled = off || nothing;
    };
    draw();
    update();
    return box;
  }

  // The favorite colors saved on the row's lights, as their dialogs show them; without any, Home Assistant's own
  // choice for a light that can do what the row's lights can.
  async _favoriteColors(row, abilities) {
    const members = this._preview?.flows?.[this._current?.id]?.rows?.[row.id] ?? [];
    const entries = await Promise.all(
      members
        .filter((member) => member.id.startsWith("light."))
        .slice(0, 10)
        .map((member) => this._hass.callWS({ type: "config/entity_registry/get", entity_id: member.id }).catch(() => null)),
    );
    const saved = new Map();
    for (const color of entries.flatMap((entry) => entry?.options?.light?.favorite_colors ?? [])) saved.set(JSON.stringify(color), color);
    if (saved.size) return [...saved.values()].slice(0, 12);
    const whites = abilities.temperature ? [2000, 3500, 5000, 6500].map((kelvin) => ({ color_temp_kelvin: kelvin })) : [];
    const colors = abilities.color ? DEFAULT_FAVORITE_COLORS.map((rgb) => ({ rgb_color: rgb })) : [];
    return [...whites, ...colors];
  }

  // Home Assistant loads its dialog content for lights, and the color wheel with it, when that dialog first opens.
  // Showing that content once, out of sight, for a light that doesn't exist, loads it.
  _loadLightDialog() {
    if (customElements.get("more-info-light")) return Promise.resolve(true);
    this._lightDialogLoad ??= (async () => {
      if (!customElements.get("more-info-content")) return false;
      const content = document.createElement("more-info-content");
      const holder = h("div", { hidden: true, "aria-hidden": "true" }, content);
      this.shadowRoot.append(holder);
      content.hass = this._hass;
      content.stateObj = {
        entity_id: "light.light_planner_preview",
        state: "off",
        attributes: { supported_color_modes: ["hs"], friendly_name: "" },
        context: { id: "", parent_id: null, user_id: null },
        last_changed: "",
        last_updated: "",
      };
      const timeout = new Promise((resolve) => setTimeout(() => resolve(false), 10000));
      const loaded = await Promise.race([customElements.whenDefined("more-info-light").then(() => true), timeout]);
      holder.remove();
      return loaded;
    })();
    return this._lightDialogLoad;
  }
}

if (!customElements.get("light-planner-panel")) {
  customElements.define("light-planner-panel", LightPlannerPanel);
}
