---
title: "Get holiday schedule"
action: matter.get_holiday_schedule
domain: matter
description: "Returns a holiday schedule from a Matter lock."
related_actions:
  - matter.set_holiday_schedule
  - matter.clear_holiday_schedule
  - matter.get_lock_info
---

Use this action to read a holiday schedule slot of a Matter lock. The response tells you whether the slot is in use and, if it is, its date range and the operating mode the lock uses during it. A common use is to check the vacation mode dates you set earlier.

This action returns its result in a response variable, which you can use in later steps of the same automation or script.

{% include actions/ui_header.md %}

To get a holiday schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to query.
6. From the actions shown for that target, under **Matter**, select **Get holiday schedule**.
7. Enter the **Holiday index** to read.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Holiday index:
  description: The holiday schedule slot index (1-based) to query.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.get_holiday_schedule`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: matter.get_holiday_schedule
  target:
    entity_id: lock.front_door
  data:
    holiday_index: 1
  response_variable: holiday
{% endexample %}

### Options in YAML

{% options_yaml %}
holiday_index:
  description: The holiday schedule slot index (1-based), from `1` to `253`.
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Response data

The response includes the following fields:

- `exists`: Whether a schedule is set in this slot.
- `start_date_time`: The date and time the schedule starts, in ISO 8601 format without a time zone, for example `2027-08-01T08:00:00`. Empty if the slot is not in use.
- `end_date_time`: The date and time the schedule ends, in the same format. Empty if the slot is not in use.
- `operating_mode`: The operating mode of the lock during the schedule, such as `vacation`. Empty if the slot is not in use.

## Good to know

- An empty slot is not an error: the action returns `exists: false`.
- The dates are the lock's local time, as stored on the lock.
- If the lock refuses the request, for example because the index is higher than the number of slots it supports, the action fails with the status the lock returned.

{% include actions/stuck.md %}

{% include actions/related.md %}
