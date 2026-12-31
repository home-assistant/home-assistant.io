---
title: "Notify open window"
action: fritzbox.set_window_open
domain: fritzbox
description: "Tells a FRITZ!SmartHome thermostat that a window is open."
related_actions:
  - fritzbox.set_window_close
---

Use this action to tell your FRITZ!SmartHome thermostat that a window is open. The thermostat then acts as if it detected the open window itself, and overrides its schedule for the duration you set. After that, it returns to its normal schedule.

This is useful if you have a separate window sensor, because you don't have to rely on the thermostat noticing the open window.

{% include actions/ui_header.md %}

To use this action in an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets-of-the-action)), select the thermostat.
6. From the actions shown for that target, select **Notify open window**.
7. Set the **Window open duration**.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Window open duration:
  description: How long the thermostat assumes that the window is open, in seconds, up to 24 hours (86400 seconds). Defaults to 600.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `fritzbox.set_window_open`. A basic example looks like this:

{% example %}
action: |
  action: fritzbox.set_window_open
  target:
    entity_id: climate.living_room
  data:
    duration: 600
{% endexample %}

This tells the living room thermostat that a window is open for the next 10 minutes.

### Options in YAML

{% options_yaml %}
duration:
  description: >
    How long the thermostat assumes that the window is open, in seconds,
    from 1 to 86400 (24 hours).
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" entity_type="FRITZ!SmartHome thermostat" %}

## Good to know

- The thermostat returns to its schedule when the duration ends, even if the window is still open. If you use a window sensor, set a duration that is longer than you usually keep the window open.
- To end it earlier, use the [Notify closed window](/actions/fritzbox.set_window_close/) action.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Pause heating when a window opens

When the living room window opens, tell the thermostat about it for up to 2 hours.

- **Trigger**: Window opened
  - **Target**: Living room window (`binary_sensor.living_room_window`)
- **Action**: Notify open window
  - **Target**: Living room (`climate.living_room`)
  - **Window open duration**: `7200`

{% details "YAML example for pausing heating when a window opens" %}

{% example %}
automation: |
  alias: "Pause heating when the living room window opens"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.living_room_window
  actions:
    - action: fritzbox.set_window_open
      target:
        entity_id: climate.living_room
      data:
        duration: 7200
{% endexample %}

{% enddetails %}

### Automation: Pause heating while you air out the bedroom

If you open the bedroom window at the same time every morning, you don't need a window sensor. This automation tells the thermostat that the window is open for 15 minutes.

- **Trigger**: Time
  - **At time**: `07:00`
- **Action**: Notify open window
  - **Target**: Bedroom (`climate.bedroom`)
  - **Window open duration**: `900`

{% details "YAML example for pausing heating while you air out the bedroom" %}

{% example %}
automation: |
  alias: "Pause heating while airing out the bedroom"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: fritzbox.set_window_open
      target:
        entity_id: climate.bedroom
      data:
        duration: 900
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
