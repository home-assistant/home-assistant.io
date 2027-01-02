---
title: "Clear year day schedule"
action: matter.clear_year_day_schedule
domain: matter
description: "Deletes a date range access schedule from a user on a Matter lock."
related_actions:
  - matter.set_year_day_schedule
  - matter.get_year_day_schedule
  - matter.clear_lock_user
---

Use this action to delete a year day schedule from a user on a Matter lock. A common use is to cancel a guest's planned access.

To remove every year day schedule of the user at once, use year day index `254`. This is a special value defined by the Matter specification (hex `0xFE`) that tells the lock to remove all of the user's year day schedules.

{% include actions/ui_header.md %}

To clear a year day schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Clear year day schedule**.
7. Enter the **Year day index** and the **User index**.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Year day index:
  description: The year day schedule slot index (1-based) to clear. Use 254 to clear all year day schedules of the user.
User index:
  description: The user slot index (1-based).
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.clear_year_day_schedule`. A basic example looks like this:

{% example %}
action: |
  action: matter.clear_year_day_schedule
  target:
    entity_id: lock.front_door
  data:
    year_day_index: 1
    user_index: 4
{% endexample %}

To remove every year day schedule of the user at once, use year day index `254`:

{% example %}
action: |
  action: matter.clear_year_day_schedule
  target:
    entity_id: lock.front_door
  data:
    year_day_index: 254
    user_index: 4
{% endexample %}

### Options in YAML

{% options_yaml %}
year_day_index:
  description: The year day schedule slot index (1-based) to clear, from `1` to `253`. Use `254` to clear all year day schedules of the user.
  required: true
  type: integer
user_index:
  description: The user slot index (1-based), from `1` to `65533`.
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Good to know

- Clearing a schedule does not remove the user or their credentials. To remove the user, use the [Clear lock user](/actions/matter.clear_lock_user/) action.

{% include actions/stuck.md %}

{% include actions/related.md %}
