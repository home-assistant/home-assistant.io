---
title: "Get year day schedule"
action: matter.get_year_day_schedule
domain: matter
description: "Returns a date range access schedule for a user on a Matter lock."
related_actions:
  - matter.set_year_day_schedule
  - matter.clear_year_day_schedule
  - matter.get_lock_users
---

Use this action to read a year day schedule slot of a user on a Matter lock. The response tells you whether the slot is in use and, if it is, the date range in which the user can unlock the lock. A common use is to check when a guest's access ends.

This action returns its result in a response variable, which you can use in later steps of the same automation or script.

{% include actions/ui_header.md %}

To get a year day schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to query.
6. From the actions shown for that target, under **Matter**, select **Get year day schedule**.
7. Enter the **Year day index** and the **User index** to read.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Year day index:
  description: The year day schedule slot index (1-based) to query.
User index:
  description: The user slot index (1-based) to query.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.get_year_day_schedule`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: matter.get_year_day_schedule
  target:
    entity_id: lock.front_door
  data:
    year_day_index: 1
    user_index: 4
  response_variable: schedule
{% endexample %}

### Options in YAML

{% options_yaml %}
year_day_index:
  description: The year day schedule slot index (1-based), from `1` to `253`.
  required: true
  type: integer
user_index:
  description: The user slot index (1-based), from `1` to `65533`.
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Response data

The response includes the following fields:

- `exists`: Whether a schedule is set in this slot.
- `start_date_time`: The date and time the access window starts, in ISO 8601 format without a time zone, for example `2027-07-01T15:00:00`. Empty if the slot is not in use.
- `end_date_time`: The date and time the access window ends, in the same format. Empty if the slot is not in use.

## Good to know

- An empty slot is not an error: the action returns `exists: false`.
- The dates are the lock's local time, as stored on the lock.
- If the lock refuses the request, for example because the index is higher than the number of slots it supports, the action fails with the status the lock returned.

{% include actions/stuck.md %}

{% include actions/related.md %}
