---
title: "Set thermostat setpoint hold"
action: matter.set_thermostat_setpoint_hold
domain: matter
description: "Holds or releases the current target temperature on a Matter thermostat."
related_actions:
  - climate.set_temperature
---

Use this action to keep the current target temperature (the setpoint) when the next scheduled temperature change is due. For example, if you're staying up late, you can hold the daytime temperature for another hour without editing the schedule.

The hold applies to the thermostat's current operating mode. Your thermostat must support setpoint holds.

{% include actions/ui_header.md %}

To hold or release the target temperature from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your thermostat.
6. From the actions shown for that target, under **Matter**, select **Set thermostat setpoint hold**.
7. Turn **Enabled** on to hold the current target temperature or off to release it.
8. If you're starting a hold, you can set a **Duration** in minutes. Leave it empty for a hold without a time limit.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Enabled:
  description: Turn on to hold the current target temperature or off to release the hold.
Duration:
  description: How long to hold the temperature, from 1 to 1440 whole minutes. Only set this when starting a hold.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.set_thermostat_setpoint_hold`. To hold the current target temperature for one hour:

{% example %}
action: |
  action: matter.set_thermostat_setpoint_hold
  target:
    entity_id: climate.living_room
  data:
    enabled: true
    duration: 60
{% endexample %}

To release the hold, omit `duration` and set `enabled` to `false`:

{% example %}
action: |
  action: matter.set_thermostat_setpoint_hold
  target:
    entity_id: climate.living_room
  data:
    enabled: false
{% endexample %}

### Options in YAML

{% options_yaml %}
enabled:
  description: Set to `true` to hold the current target temperature or `false` to release the hold.
  required: true
  type: boolean
duration:
  description: How long to hold the temperature, from 1 to 1440 whole minutes. Only valid when `enabled` is `true`. Omit it to hold the temperature without a time limit.
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter thermostat" example="climate.living_room" %}

{% include actions/more_examples.md %}

### Automation: hold the temperature for an extra hour

If you're staying up late, press a button in Home Assistant to hold the living room's current target temperature for one hour. Create a [Button helper](/integrations/input_button/) named **Hold living room temperature** first. Your thermostat must support timed holds.

- **Trigger**: Button pressed
  - **Target**: Hold living room temperature (`input_button.hold_living_room_temperature`)
- **Action**: Set thermostat setpoint hold
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Enabled**: On
  - **Duration**: 60 minutes

{% details "YAML example for starting a one-hour hold" %}

{% example %}
automation: |
  alias: "Hold the living room temperature for one hour"
  triggers:
    - trigger: button.pressed
      target:
        entity_id: input_button.hold_living_room_temperature
  actions:
    - action: matter.set_thermostat_setpoint_hold
      target:
        entity_id: climate.living_room
      data:
        enabled: true
        duration: 60
{% endexample %}

{% enddetails %}

### Automation: release a hold when you get home

If you use a setpoint hold while you're out, release it when you enter your home zone so the thermostat can follow its schedule again.

- **Trigger**: Zone entered
  - **Target**: Alex (`person.alex`)
  - **Zone**: Home (`zone.home`)
- **Action**: Set thermostat setpoint hold
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Enabled**: Off

{% details "YAML example for releasing a hold when you get home" %}

{% example %}
automation: |
  alias: "Release the living room temperature hold when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: matter.set_thermostat_setpoint_hold
      target:
        entity_id: climate.living_room
      data:
        enabled: false
{% endexample %}

{% enddetails %}

## Good to know

- Some thermostats support holds without a time limit but don't let you set a duration. Leave **Duration** empty on those thermostats.
- The thermostat, not Home Assistant, handles when a timed hold ends.
- Repeating the action with the same duration might not extend the hold on every thermostat. To restart it, release the hold first, then start a new one.
- Some thermostats accept a hold but don't apply it. If the target temperature still follows the schedule during a hold, your thermostat might not support setpoint holds.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
