---
title: "Set thermostat active schedule"
action: matter.set_thermostat_active_schedule
domain: matter
description: "Activates a schedule stored on a Matter thermostat by name or handle."
related_actions:
  - matter.get_thermostat_schedules
---

Use this action to switch between schedules stored on your Matter thermostat. For example, you can switch from your usual workweek schedule to a weekend schedule on a day off.

Your thermostat must support Matter schedules. Use [Get thermostat schedules](/actions/matter.get_thermostat_schedules/) to find the available names and handles. A handle identifies a schedule even if it has no name or shares its name with another schedule.

{% include actions/ui_header.md %}

To activate a thermostat schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your thermostat.
6. From the actions shown for that target, under **Matter**, select **Set thermostat active schedule**.
7. Enter either the **Schedule name** or the **Schedule handle**, not both.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Schedule name:
  description: The exact name of the schedule, including capitalization. The name must be unique among schedules with a handle.
  required: false
Schedule handle:
  description: The identifier of the schedule. Use this instead of the name if the schedule is unnamed or its name matches more than one schedule with a handle.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.set_thermostat_active_schedule`. To activate a schedule by name:

{% example %}
action: |
  action: matter.set_thermostat_active_schedule
  target:
    entity_id: climate.living_room
  data:
    schedule_name: "Weekend"
{% endexample %}

To activate a schedule by handle instead, replace `AQ==` with the `handle` of the schedule on your thermostat:

{% example %}
action: |
  action: matter.set_thermostat_active_schedule
  target:
    entity_id: climate.living_room
  data:
    schedule_handle: "AQ=="
{% endexample %}

### Options in YAML

Specify exactly one of `schedule_name` and `schedule_handle`.

{% options_yaml %}
schedule_name:
  description: The exact, case-sensitive name of the schedule. The name must be unique among schedules with a handle.
  required: false
  type: string
schedule_handle:
  description: The Base64-encoded `handle` returned by [Get thermostat schedules](/actions/matter.get_thermostat_schedules/).
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter thermostat" example="climate.living_room" %}

{% include actions/more_examples.md %}

### Automation: switch to your away schedule when you leave

If your thermostat has a schedule named `Away`, activate it when you leave your home zone. Replace `Away` with the exact name used on your thermostat.

- **Trigger**: Zone left
  - **Target**: Alex (`person.alex`)
  - **Zone**: Home (`zone.home`)
- **Action**: Set thermostat active schedule
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Schedule name**: `Away`

{% details "YAML example for switching to your away schedule" %}

{% example %}
automation: |
  alias: "Switch the living room thermostat to the away schedule"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: matter.set_thermostat_active_schedule
      target:
        entity_id: climate.living_room
      data:
        schedule_name: "Away"
{% endexample %}

{% enddetails %}

### Automation: switch to an unnamed schedule at bedtime

If your thermostat has an unnamed schedule you use at night, select it by its handle. Replace `AQ==` with the handle from [Get thermostat schedules](/actions/matter.get_thermostat_schedules/).

- **Trigger**: Time
  - **At time**: 22:00
- **Action**: Set thermostat active schedule
  - **Target**: Living room thermostat (`climate.living_room`)
  - **Schedule handle**: `AQ==`

{% details "YAML example for selecting an unnamed schedule" %}

{% example %}
automation: |
  alias: "Switch the living room thermostat to the night schedule"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: matter.set_thermostat_active_schedule
      target:
        entity_id: climate.living_room
      data:
        schedule_handle: "AQ=="
{% endexample %}

{% enddetails %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
