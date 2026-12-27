---
title: "Get thermostat schedules"
action: matter.get_thermostat_schedules
domain: matter
response: required
description: "Returns a Matter thermostat's stored schedules, active schedule handle, and schedule limits."
related_actions:
  - matter.set_thermostat_active_schedule
  - matter.set_thermostat_setpoint_hold
---

Use this action to find out which schedule your Matter thermostat is following and when it changes the target temperature. You can also look up a schedule's handle, an identifier you can use to [activate the schedule](/actions/matter.set_thermostat_active_schedule/) even if it has no name.

Your thermostat must support Matter schedules.

{% include actions/ui_header.md %}

To get thermostat schedules from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your thermostat.
6. From the actions shown for that target, under **Matter**, select **Get thermostat schedules**.
7. In **Response variable**, enter a name for the result, such as `thermostat_schedules`.
8. Select **Save**.

### Options in the UI

This action has no options.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.get_thermostat_schedules`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: matter.get_thermostat_schedules
  target:
    entity_id: climate.living_room
  response_variable: thermostat_schedules
{% endexample %}

### Options in YAML

This action has no options.

{% include actions/targets.md entity_type="Matter thermostat" example="climate.living_room" %}

## Response data

{% include actions/response.md %}

The response groups schedules by entity ID. For each thermostat, it includes:

- `active_schedule_handle`: The handle of the active schedule, or `null` if no schedule is active. If this value isn't `null`, match it to a schedule's `handle` to find its name and transitions.
- `schedules`: A list of schedules stored on the thermostat. Each schedule includes:
  - `handle`: The schedule's identifier, encoded in Base64, or `null` if the thermostat doesn't provide one. A schedule without a handle can't be activated by name or handle.
  - `name`: The schedule's name, or `null` if it has none.
  - `system_mode`: The operating mode, such as `heat`, `cool`, or `heat_cool`.
  - `preset_handle`: The identifier of the schedule's default preset, or `null` if none is set.
  - `built_in`: Whether the schedule comes with the thermostat, or `null` if the thermostat doesn't report this.
  - `transitions`: A list of scheduled changes. Each change specifies the `days` (such as `mon` and `tue`, or `away` for when you're away) and `time` (such as `06:30`). The fields `system_mode`, `preset_handle`, `heating_setpoint`, and `cooling_setpoint` are `null` when the change doesn't specify them. Temperatures are in degrees Celsius.
- `limits`: The schedule limits of the thermostat:
  - `max_schedules`: The maximum number of schedules the thermostat can store.
  - `max_transitions`: The maximum number of scheduled changes in each schedule.
  - `max_transitions_per_day`: The maximum number of scheduled changes per day in each schedule, or `null` if there is no daily limit.
  - `schedule_types`: A list of the operating modes that schedules can use. Each entry includes:
    - `system_mode`: The operating mode, such as `heat`.
    - `max_schedules`: The maximum number of schedules for this mode.
    - `supports_presets`: Whether schedules can use presets.
    - `supports_setpoints`: Whether schedules can set target temperatures.
    - `supports_names`: Whether schedules can have names.
    - `supports_off`: Whether schedules can turn the thermostat off.

For example, to read the active schedule handle from the response above, use `thermostat_schedules['climate.living_room'].active_schedule_handle` in a template.

{% include actions/more_examples.md %}

### Automation: show which schedule is active

Every morning, check the living room thermostat's active schedule and show its name in a Home Assistant notification. If the schedule has no name, show its handle instead.

- **Trigger**: Time
  - **At time**: 07:00
- **Action**: Get thermostat schedules
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Response variable**: `thermostat_schedules`
- **Action**: Create persistent notification
  - **Message**: The active schedule's name or handle, using the template in the YAML example.
  - **Notification ID**: `living_room_thermostat_schedule`

{% details "YAML example for showing the active schedule" %}

{% example %}
automation: |
  alias: "Show the active living room thermostat schedule"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: matter.get_thermostat_schedules
      target:
        entity_id: climate.living_room
      response_variable: thermostat_schedules
    - action: persistent_notification.create
      data:
        notification_id: living_room_thermostat_schedule
        message: >
          {% set thermostat = thermostat_schedules['climate.living_room'] %}
          {% set active = thermostat.active_schedule_handle %}
          {% set name = thermostat.schedules
            | rejectattr('handle', 'none')
            | selectattr('handle', 'eq', active)
            | map(attribute='name') | first | default(none) %}
          Active living room thermostat schedule: {{ name or active or 'None' }}.
{% endexample %}

{% enddetails %}

### Automation: restore your usual schedule if it exists

When you arrive home, switch the thermostat to your usual schedule. Check the response first so the automation skips activation if the schedule was removed or if more than one selectable schedule has that name.

- **Trigger**: Zone entered
  - **Target**: Alex (`person.alex`)
  - **Zone**: Home (`zone.home`)
- **Action**: Get thermostat schedules
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Response variable**: `thermostat_schedules`
- **Condition**: Template (as an action step)
  - **Value template**: Exactly one schedule named `At home` has a handle, using the template in the YAML example.
- **Action**: Set thermostat active schedule
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Schedule name**: `At home`

{% details "YAML example for restoring your usual schedule" %}

{% example %}
automation: |
  alias: "Restore the living room thermostat schedule when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: matter.get_thermostat_schedules
      target:
        entity_id: climate.living_room
      response_variable: thermostat_schedules
    - condition: template
      value_template: >
        {{ thermostat_schedules['climate.living_room'].schedules
          | rejectattr('handle', 'none')
          | selectattr('name', 'eq', 'At home') | list | count == 1 }}
    - action: matter.set_thermostat_active_schedule
      target:
        entity_id: climate.living_room
      data:
        schedule_name: "At home"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
