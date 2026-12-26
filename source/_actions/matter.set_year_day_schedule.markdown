---
title: "Set year day schedule"
action: matter.set_year_day_schedule
domain: matter
description: "Adds or replaces a date range access schedule for a user on a Matter lock."
related_actions:
  - matter.get_year_day_schedule
  - matter.clear_year_day_schedule
  - matter.set_lock_user
---

Use this action to limit when a user can unlock a Matter lock to a date and time range. A common use is to give a houseguest or a rental guest access only for the length of their stay.

Each user has a number of year day schedule slots. Setting a schedule in a slot that is already in use replaces it.

Your lock must support year day access schedules for this action to work. Use the [Get lock info](/actions/matter.get_lock_info/) action to check whether it does, and how many schedules each user can have.

{% include actions/ui_header.md %}

To set a year day schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Set year day schedule**.
7. Fill in the schedule details.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Year day index:
  description: The year day schedule slot index (1-based).
User index:
  description: The user slot index (1-based) to set the schedule for.
Start date/time:
  description: The date and time the access window starts.
End date/time:
  description: The date and time the access window ends. Must be later than the start.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.set_year_day_schedule`. This example lets user 4 in from the afternoon of July 1 to the morning of July 8:

{% example %}
action: |
  action: matter.set_year_day_schedule
  target:
    entity_id: lock.front_door
  data:
    year_day_index: 1
    user_index: 4
    start_date_time: "2027-07-01 15:00:00"
    end_date_time: "2027-07-08 11:00:00"
{% endexample %}

You can also use a template, for example to give access for the next three days:

{% example %}
action: |
  action: matter.set_year_day_schedule
  target:
    entity_id: lock.front_door
  data:
    year_day_index: 1
    user_index: 4
    start_date_time: "{{ now() }}"
    end_date_time: "{{ now() + timedelta(days=3) }}"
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
start_date_time:
  description: The date and time the access window starts, for example `"2027-07-01 15:00:00"`.
  required: true
  type: datetime
end_date_time:
  description: The date and time the access window ends. Must be later than `start_date_time`.
  required: true
  type: datetime
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Good to know

- A schedule only restricts a user whose user type supports year day schedules, such as `year_day_schedule_user` or `schedule_restricted_user`. Some locks change the user's type when you add a schedule. Use the [Set lock user](/actions/matter.set_lock_user/) action to set the user type yourself.
- The lock stores local time, without a time zone. A date and time without a time zone is sent as is. A date and time with a time zone, such as the result of `now()`, is first converted to the time zone set in Home Assistant.
- The lock only stores whole seconds. The dates must be between 2000-01-01 00:00:00 and 2136-02-07 06:28:15.
- The lock checks schedules against its own clock.

{% include actions/stuck.md %}

{% include actions/related.md %}
