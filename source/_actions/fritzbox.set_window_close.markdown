---
title: "Notify closed window"
action: fritzbox.set_window_close
domain: fritzbox
description: "Tells a FRITZ!SmartHome thermostat that the window is closed."
related_actions:
  - fritzbox.set_window_open
---

Use this action to tell your FRITZ!SmartHome thermostat that the window is closed. The thermostat stops acting as if a window is open and returns to its schedule right away.

It ends an open window that you set with the [Notify open window](/actions/fritzbox.set_window_open/) action, and one that the thermostat detected itself.

{% include actions/ui_header.md %}

To use this action in an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets-of-the-action)), select the thermostat.
6. From the actions shown for that target, select **Notify closed window**.
7. Select **Save**.

This action has no additional options.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `fritzbox.set_window_close`. A basic example looks like this:

{% example %}
action: |
  action: fritzbox.set_window_close
  target:
    entity_id: climate.living_room
{% endexample %}

This tells the living room thermostat that the window is closed.

This action has no additional options.

{% include actions/targets.md domain="climate" entity_type="FRITZ!SmartHome thermostat" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Resume heating when a window closes

When the living room window closes, let the thermostat return to its schedule right away.

- **Trigger**: Window closed
  - **Target**: Living room window (`binary_sensor.living_room_window`)
- **Action**: Notify closed window
  - **Target**: Living room (`climate.living_room`)

{% details "YAML example for resuming heating when a window closes" %}

{% example %}
automation: |
  alias: "Resume heating when the living room window closes"
  triggers:
    - trigger: window.closed
      target:
        entity_id: binary_sensor.living_room_window
  actions:
    - action: fritzbox.set_window_close
      target:
        entity_id: climate.living_room
{% endexample %}

{% enddetails %}

### Automation: Resume heating when the last window in a room closes

If a room has more than one window, wait until all of them are closed. This example uses two window sensors.

- **Trigger**: Window closed
  - **Target**: Left window (`binary_sensor.left_window`) and Right window (`binary_sensor.right_window`)
- **Condition**: State
  - **Entity**: Left window (`binary_sensor.left_window`) and Right window (`binary_sensor.right_window`)
  - **State**: Closed
- **Action**: Notify closed window
  - **Target**: Living room (`climate.living_room`)

{% details "YAML example for resuming heating when the last window closes" %}

{% example %}
automation: |
  alias: "Resume heating when the last window closes"
  triggers:
    - trigger: window.closed
      target:
        entity_id:
          - binary_sensor.left_window
          - binary_sensor.right_window
  conditions:
    - condition: state
      entity_id:
        - binary_sensor.left_window
        - binary_sensor.right_window
      state: "off"
  actions:
    - action: fritzbox.set_window_close
      target:
        entity_id: climate.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
