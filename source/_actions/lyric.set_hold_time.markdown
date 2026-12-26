---
title: "Set hold time"
action: lyric.set_hold_time
domain: lyric
description: "Keeps the current target temperature of a Honeywell Lyric thermostat for a length of time, instead of following its schedule."
related_actions:
  - climate.set_preset_mode
  - climate.set_temperature
---

The **Honeywell Lyric: Set hold time** action keeps your thermostat at its current target temperature for a length of time, such as 2 hours. When that time is up, the thermostat goes back to its schedule by itself.

This is useful when your day doesn't match the schedule. For example, you can keep the living room warm for longer when you stay up late, without changing the schedule itself.

{% include actions/ui_header.md %}

To set a hold time from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Honeywell Lyric: Set hold time**.
6. Select what you want to control. Under **By target** (see [Targets](#targets)), pick the area your thermostat is in. You can also select a device or a specific entity.
7. Under **Time period**, enter how long to keep the temperature.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Time period:
  description: "How long to keep the current target temperature, in hours, minutes, and seconds. For example, enter `02:00:00` for 2 hours. Defaults to `01:00:00`, which is 1 hour."
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `lyric.set_hold_time`. A basic example looks like this:

{% example %}
action: |
  action: lyric.set_hold_time
  target:
    entity_id: climate.living_room
  data:
    time_period: "02:00:00"
{% endexample %}

This keeps the living room thermostat at its current target temperature for 2 hours.

### Options in YAML

{% options_yaml %}
time_period:
  description: >
    How long to keep the current target temperature. For a list of all accepted
    formats, refer to
    [Durations in automations and scripts](/docs/automation/durations/).
  required: false
  type: [string, integer, map]
  default: "01:00:00"
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Honeywell Lyric thermostat" example="climate.living_room" %}

## Good to know

- Hold times are only for T-Series thermostats, such as the T5, T6, T9, and T10. Home Assistant doesn't check which thermostat you target, so leave a Lyric Round out of the target.
- The time period is a length of time, not a time of day. Home Assistant adds it to the current time, and sends the thermostat the time of day when the hold ends.
- Use a time period of less than 24 hours. Because only the time of day is sent, a longer hold ends earlier than you asked for.
- The thermostat works in steps, usually of 10 or 15 minutes, and can round the end time down to the previous step. The hold can then end a few minutes early.
- The action doesn't change the target temperature or the mode of the thermostat.
- To end the hold early, set the preset of the thermostat to `NoHold` with the `climate.set_preset_mode` action.
- If the hold can't be set, the action fails with the error "Failed to set hold time".

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Keep the living room warm when you stay up late

If your schedule lowers the temperature at 22:30, check shortly before that whether the living room light is still on. If it is, keep the current temperature for 2 more hours.

- **Trigger**: Time, 22:15
- **Condition**: Light is on
  - **Target**: Living room light
- **Action**: Set hold time
  - **Target**: Living room thermostat
  - **Time period**: `02:00:00`

{% details "YAML example for staying up late" %}

{% example %}
automation: |
  alias: "Keep the living room warm when staying up late"
  triggers:
    - trigger: time
      at: "22:15:00"
  conditions:
    - condition: light.is_on
      target:
        entity_id: light.living_room
  actions:
    - action: lyric.set_hold_time
      target:
        entity_id: climate.living_room
      data:
        time_period: "02:00:00"
{% endexample %}

{% enddetails %}

### Automation: Keep the temperature from a dashboard button

Give everyone at home a quick way to keep the current temperature for 3 hours, for example when guests are over. This example uses a button {% term helper %}, which you need to create separately and can add to your dashboard.

- **Trigger**: State changed
  - **Entity**: Keep temperature button
- **Action**: Set hold time
  - **Target**: Living room thermostat
  - **Time period**: `03:00:00`

{% details "YAML example for keeping the temperature from a button" %}

{% example %}
automation: |
  alias: "Keep the temperature from a button"
  triggers:
    - trigger: state
      entity_id: input_button.keep_temperature
  actions:
    - action: lyric.set_hold_time
      target:
        entity_id: climate.living_room
      data:
        time_period: "03:00:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
