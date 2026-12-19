---
title: "Clear week day schedule"
action: matter.clear_week_day_schedule
domain: matter
description: "Deletes a weekly access schedule from a user on a Matter lock."
related_actions:
  - matter.set_week_day_schedule
  - matter.get_week_day_schedule
  - matter.clear_lock_user
---

Use this action to delete a week day schedule from a user on a Matter lock. A common use is to remove a schedule that no longer applies, for example when a cleaner changes their working days.

To remove every week day schedule of the user at once, use week day index `254`. This is a special value defined by the Matter specification (hex `0xFE`) that tells the lock to remove all of the user's week day schedules.

{% include actions/ui_header.md %}

To clear a week day schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Clear week day schedule**.
7. Enter the **Week day index** and the **User index**.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Week day index:
  description: The week day schedule slot index (1-based) to clear. Use 254 to clear all week day schedules of the user.
User index:
  description: The user slot index (1-based).
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.clear_week_day_schedule`. A basic example looks like this:

{% example %}
action: |
  action: matter.clear_week_day_schedule
  target:
    entity_id: lock.front_door
  data:
    week_day_index: 1
    user_index: 3
{% endexample %}

To remove every week day schedule of the user at once, use week day index `254`:

{% example %}
action: |
  action: matter.clear_week_day_schedule
  target:
    entity_id: lock.front_door
  data:
    week_day_index: 254
    user_index: 3
{% endexample %}

### Options in YAML

{% options_yaml %}
week_day_index:
  description: The week day schedule slot index (1-based) to clear, from `1` to `253`. Use `254` to clear all week day schedules of the user.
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
