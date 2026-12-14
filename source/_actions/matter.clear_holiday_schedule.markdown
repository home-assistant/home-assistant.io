---
title: "Clear holiday schedule"
action: matter.clear_holiday_schedule
domain: matter
description: "Deletes a holiday schedule from a Matter lock."
related_actions:
  - matter.set_holiday_schedule
  - matter.get_holiday_schedule
---

Use this action to delete a holiday schedule from a Matter lock. A common use is to cancel vacation mode when you come home earlier than planned.

To remove every holiday schedule at once, use holiday index `254`. This is a special value defined by the Matter specification (hex `0xFE`) that tells the lock to remove all holiday schedules.

{% include actions/ui_header.md %}

To clear a holiday schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Clear holiday schedule**.
7. Enter the **Holiday index** to remove.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Holiday index:
  description: The holiday schedule slot index (1-based) to clear. Use 254 to clear all holiday schedules.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.clear_holiday_schedule`. A basic example looks like this:

{% example %}
action: |
  action: matter.clear_holiday_schedule
  target:
    entity_id: lock.front_door
  data:
    holiday_index: 1
{% endexample %}

To remove every holiday schedule at once, use holiday index `254`:

{% example %}
action: |
  action: matter.clear_holiday_schedule
  target:
    entity_id: lock.front_door
  data:
    holiday_index: 254
{% endexample %}

### Options in YAML

{% options_yaml %}
holiday_index:
  description: The holiday schedule slot index (1-based) to clear, from `1` to `253`. Use `254` to clear all holiday schedules.
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

{% include actions/stuck.md %}

{% include actions/related.md %}
