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
5. Under **By target** (see [Targets](#targets)), select your thermostat.
6. Under **Matter**, select **Get thermostat schedules**.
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

- `active_schedule_handle`: The handle of the active schedule, or `null` if no schedule is active. Match this value to a schedule's `handle` to find its name and transitions.
- `schedules`: A list of schedules stored on the thermostat. Each schedule includes:
  - `handle`: The schedule's identifier, encoded in Base64.
  - `name`: The schedule's name, if it has one.
  - `system_mode`: The operating mode, such as `heat`, `cool`, or `heat_cool`.
  - `preset_handle`: The identifier of the schedule's default preset, if set.
  - `built_in`: Whether the schedule comes with the thermostat, or `null` if the thermostat doesn't report this.
  - `transitions`: A list of scheduled changes. Each change specifies the `days` (such as `mon` and `tue`) and `time` (such as `06:30`). The fields `system_mode`, `preset_handle`, `heating_setpoint`, and `cooling_setpoint` are `null` when the change doesn't specify them. Temperatures are in degrees Celsius.
- `limits`: The maximum number of schedules (`max_schedules`), scheduled changes (`max_transitions`), and changes per day (`max_transitions_per_day`), if reported. The `schedule_types` list shows which features each operating mode supports, such as names, presets, and target temperatures.

For example, to read the active schedule handle from the response above, use `thermostat_schedules['climate.living_room'].active_schedule_handle` in a template.

{% include actions/stuck.md %}

{% include actions/related.md %}
