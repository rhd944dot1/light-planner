"""Constants of Light Planner."""

DOMAIN = "light_planner"
PANEL_PATH = "light-planner"
PANEL_COMPONENT = "light-planner-panel"
STATIC_URL = "/light_planner_static"
# Fired once per decision that switches something; its commands share the context.
EVENT_APPLIED = f"{DOMAIN}_applied"
# Sent whenever the stored flows change.
SIGNAL_FLOWS = f"{DOMAIN}_flows"
