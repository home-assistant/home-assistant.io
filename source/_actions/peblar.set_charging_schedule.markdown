---
title: "Set charging schedule"
action: peblar.set_charging_schedule
domain: peblar
description: "Sets the local charging schedule of the Peblar charger."
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.get_charging_schedule
---

The **Peblar: Set charging schedule** action changes the local charging schedule of the Peblar charger. Use it to plan charging around off-peak electricity rates or solar production, or to switch a charging window on and off from an automation.

{% note %}
This action is only available on Peblar chargers that allow scheduled charging.
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

To change the charging schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create** to start a new one.
3. In the **Then do** section, select **Add action**.
4. From the search box, search for and select **Peblar: Set charging schedule**.
5. Under **Peblar EV charger**, select the Peblar charger to change the schedule for.
6. For each day you want to change, add the charging slots for that day. Each slot has a **Start time** and a **Current limit**. Days you leave out keep their current schedule.
7. Select **Save**.

### Options in the UI

{% options_ui %}
Peblar EV charger:
  description: The Peblar EV charger to set the charging schedule for.
  required: true
Monday:
  description: The charging slots for Monday. Each slot has a start time and a current limit in amperes. If left out, Monday keeps its current schedule.
  required: false
Tuesday:
  description: The charging slots for Tuesday. If left out, Tuesday keeps its current schedule.
  required: false
Wednesday:
  description: The charging slots for Wednesday. If left out, Wednesday keeps its current schedule.
  required: false
Thursday:
  description: The charging slots for Thursday. If left out, Thursday keeps its current schedule.
  required: false
Friday:
  description: The charging slots for Friday. If left out, Friday keeps its current schedule.
  required: false
Saturday:
  description: The charging slots for Saturday. If left out, Saturday keeps its current schedule.
  required: false
Sunday:
  description: The charging slots for Sunday. If left out, Sunday keeps its current schedule.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `peblar.set_charging_schedule`. Each weekday field is a list of charging slots for that day. A basic example looks like this:

{% example %}
action: |
  action: peblar.set_charging_schedule
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    monday:
      - start_time: "00:00"
        current_limit: 16
      - start_time: "06:00"
        current_limit: 0
{% endexample %}

This sets Monday to charge at 16 A from midnight to 6:00 AM and stops charging from 6:00 AM onward. All other days keep their current schedule.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: >
    The ID of the Peblar charger config entry to set the charging schedule for.
  required: true
  type: string
monday:
  description: >
    The charging slots for Monday. See [Good to know](#good-to-know) for the fields each slot needs. If left out, Monday keeps its current schedule.
  required: false
  type: list
tuesday:
  description: >
    The charging slots for Tuesday. If left out, Tuesday keeps its current schedule.
  required: false
  type: list
wednesday:
  description: >
    The charging slots for Wednesday. If left out, Wednesday keeps its current schedule.
  required: false
  type: list
thursday:
  description: >
    The charging slots for Thursday. If left out, Thursday keeps its current schedule.
  required: false
  type: list
friday:
  description: >
    The charging slots for Friday. If left out, Friday keeps its current schedule.
  required: false
  type: list
saturday:
  description: >
    The charging slots for Saturday. If left out, Saturday keeps its current schedule.
  required: false
  type: list
sunday:
  description: >
    The charging slots for Sunday. If left out, Sunday keeps its current schedule.
  required: false
  type: list
{% endoptions_yaml %}

## Good to know

Each charging slot in a day's list has the following fields:

- `start_time`: Required. The time the slot starts, in `HH:MM` format. Seconds are not supported.
- `current_limit`: Required. The charge current limit for the slot, in amperes, as a whole number from `0` to `32`. A limit of `0` means no charging.

Each slot applies from its start time until the next slot starts. The last slot of the day applies until the end of the day. Slots are sorted by start time before they are written to the charger.

To clear the schedule for a day, pass an empty list for that day, for example `sunday: []`. To clear the schedule for every day, pass an empty list for each weekday.

Days you leave out keep their current schedule. The schedule only affects charging when the **Smart charging** select entity is set to **Scheduled**.

Use the [Get charging schedule](/actions/peblar.get_charging_schedule/) action to read the current schedule. Its response uses the same format as this action, so you can pass the saved weekday values to `data` together with the required `config_entry_id` field.

{% include actions/more_examples.md %}

### Automation: Set the weekday charging schedule every Sunday evening

This automation sets the Monday to Friday schedule to charge from midnight to 6:00 AM at 16 A, then stops charging for the rest of the day. The weekend schedule stays as it is.

- **Trigger**: Time
  - **At time**: `20:00:00`
  - **Weekdays**: Sunday
- **Action**: Peblar: Set charging schedule
  - **Peblar EV charger**: Your charger
  - **Monday** through **Friday**: one slot starting at `00:00` with a current limit of `16` A, and one slot starting at `06:00` with a current limit of `0` A

{% details "YAML example for setting the weekday charging schedule" %}

{% example %}
automation: |
  alias: "Set the weekday charging schedule"
  triggers:
    - trigger: time
      at: "20:00:00"
      weekday: sun
  actions:
    - action: peblar.set_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        monday:
          - start_time: "00:00"
            current_limit: 16
          - start_time: "06:00"
            current_limit: 0
        tuesday:
          - start_time: "00:00"
            current_limit: 16
          - start_time: "06:00"
            current_limit: 0
        wednesday:
          - start_time: "00:00"
            current_limit: 16
          - start_time: "06:00"
            current_limit: 0
        thursday:
          - start_time: "00:00"
            current_limit: 16
          - start_time: "06:00"
            current_limit: 0
        friday:
          - start_time: "00:00"
            current_limit: 16
          - start_time: "06:00"
            current_limit: 0
{% endexample %}

{% enddetails %}

### Automation: Turn off scheduled charging on weekends

This automation clears the Saturday and Sunday schedules every Friday evening, for example if you are usually away on weekends. The weekday schedule stays as it is.

- **Trigger**: Time
  - **At time**: `20:00:00`
  - **Weekdays**: Friday
- **Action**: Peblar: Set charging schedule
  - **Peblar EV charger**: Your charger
  - **Saturday** and **Sunday**: selected, with no slots

{% details "YAML example for turning off weekend scheduled charging" %}

{% example %}
automation: |
  alias: "Turn off scheduled charging on weekends"
  triggers:
    - trigger: time
      at: "20:00:00"
      weekday: fri
  actions:
    - action: peblar.set_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        saturday: []
        sunday: []
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
