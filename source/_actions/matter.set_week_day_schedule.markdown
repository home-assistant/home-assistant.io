---
title: "Set week day schedule"
action: matter.set_week_day_schedule
domain: matter
description: "Adds or replaces a weekly access schedule for a user on a Matter lock."
related_actions:
  - matter.get_week_day_schedule
  - matter.clear_week_day_schedule
  - matter.set_lock_user
---

Use this action to limit when a user can unlock a Matter lock to certain days and times each week. A common use is to let a cleaner or a dog walker in only on weekdays during working hours.

Each user has a number of week day schedule slots. Setting a schedule in a slot that is already in use replaces it.

Your lock must support week day access schedules for this action to work. Use the [Get lock info](/actions/matter.get_lock_info/) action to check whether it does, and how many schedules each user can have.

{% include actions/ui_header.md %}

To set a week day schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Set week day schedule**.
7. Fill in the schedule details.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Week day index:
  description: The week day schedule slot index (1-based).
User index:
  description: The user slot index (1-based) to set the schedule for.
Days:
  description: The days of the week the schedule applies to.
Start time:
  description: The time of day the access window starts.
End time:
  description: The time of day the access window ends. Must be later than the start time.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.set_week_day_schedule`. This example lets user 3 in on weekdays from 08:00 to 17:30:

{% example %}
action: |
  action: matter.set_week_day_schedule
  target:
    entity_id: lock.front_door
  data:
    week_day_index: 1
    user_index: 3
    days:
      - monday
      - tuesday
      - wednesday
      - thursday
      - friday
    start_time: "08:00"
    end_time: "17:30"
{% endexample %}

### Options in YAML

{% options_yaml %}
week_day_index:
  description: The week day schedule slot index (1-based), from `1` to `253`.
  required: true
  type: integer
user_index:
  description: The user slot index (1-based), from `1` to `65533`.
  required: true
  type: integer
days:
  description: "A list of the days the schedule applies to: `monday`, `tuesday`, `wednesday`, `thursday`, `friday`, `saturday`, or `sunday`."
  required: true
  type: list
start_time:
  description: The time of day the access window starts, for example `"08:00"`.
  required: true
  type: time
end_time:
  description: The time of day the access window ends, for example `"17:30"`. Must be later than `start_time`.
  required: true
  type: time
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Good to know

- A schedule only restricts a user whose user type supports week day schedules, such as `week_day_schedule_user` or `schedule_restricted_user`. Some locks change the user's type when you add a schedule. Use the [Set lock user](/actions/matter.set_lock_user/) action to set the user type yourself.
- Times are in minutes. A time with seconds, such as `08:00:30`, is rejected.
- A schedule cannot span midnight. To allow access from 22:00 to 06:00, add two schedules: one from 22:00 to 23:59 and one from 00:00 to 06:00 on the following days.
- The lock checks schedules against its own clock.

{% include actions/stuck.md %}

{% include actions/related.md %}
