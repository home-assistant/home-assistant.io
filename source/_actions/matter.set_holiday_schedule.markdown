---
title: "Set holiday schedule"
action: matter.set_holiday_schedule
domain: matter
description: "Adds or replaces a holiday schedule that changes the operating mode of a Matter lock."
related_actions:
  - matter.get_holiday_schedule
  - matter.clear_holiday_schedule
  - matter.get_lock_info
---

Use this action to change how a Matter lock operates during a date and time range. A holiday schedule applies to the whole lock, not to a single user. A common use is to put the lock in vacation mode while you are away.

The lock has a number of holiday schedule slots. Setting a schedule in a slot that is already in use replaces it.

Your lock must support holiday schedules for this action to work. Use the [Get lock info](/actions/matter.get_lock_info/) action to check whether it does, and how many holiday schedules it can hold.

{% include actions/ui_header.md %}

To set a holiday schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the lock you want to manage.
6. From the actions shown for that target, under **Matter**, select **Set holiday schedule**.
7. Fill in the schedule details.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Holiday index:
  description: The holiday schedule slot index (1-based).
Start date/time:
  description: The date and time the holiday schedule starts.
End date/time:
  description: The date and time the holiday schedule ends. Must be later than the start.
Operating mode:
  description: The operating mode of the lock while the schedule is active. See the list of operating modes below.
{% endoptions_ui %}

The available operating modes are:

- `normal`: The lock works as usual.
- `vacation`: Only remote operation is allowed. The keypad can only be used by a programming user.
- `privacy`: All external interaction with the lock is disabled. This mode only applies while the door is locked, and unlocking it manually returns the lock to normal mode.
- `no_remote_lock_unlock`: The lock can only be locked and unlocked at the door, not remotely.
- `passage`: The lock is open or can be opened and closed without a credential.

Your lock may not support every operating mode.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.set_holiday_schedule`. This example puts the lock in vacation mode for two weeks:

{% example %}
action: |
  action: matter.set_holiday_schedule
  target:
    entity_id: lock.front_door
  data:
    holiday_index: 1
    start_date_time: "2027-08-01 08:00:00"
    end_date_time: "2027-08-15 20:00:00"
    operating_mode: vacation
{% endexample %}

### Options in YAML

{% options_yaml %}
holiday_index:
  description: The holiday schedule slot index (1-based), from `1` to `253`.
  required: true
  type: integer
start_date_time:
  description: The date and time the holiday schedule starts, for example `"2027-08-01 08:00:00"`.
  required: true
  type: datetime
end_date_time:
  description: The date and time the holiday schedule ends. Must be later than `start_date_time`.
  required: true
  type: datetime
operating_mode:
  description: "The operating mode of the lock while the schedule is active: `normal`, `vacation`, `privacy`, `no_remote_lock_unlock`, or `passage`."
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## Good to know

- The lock stores local time, without a time zone. A date and time without a time zone is sent as is. A date and time with a time zone, such as the result of `now()`, is first converted to the time zone set in Home Assistant.
- The lock only stores whole seconds. The dates must be between 2000-01-01 00:00:00 and 2136-02-07 06:28:15.
- The lock checks schedules against its own clock.

{% include actions/stuck.md %}

{% include actions/related.md %}
