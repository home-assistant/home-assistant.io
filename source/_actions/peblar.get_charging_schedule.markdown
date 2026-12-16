---
title: "Get charging schedule"
action: peblar.get_charging_schedule
domain: peblar
response: required
description: "Returns the local charging schedule of the Peblar charger."
related:
  - docs: /integrations/peblar/
    title: Peblar
  - action: peblar.set_charging_schedule
---

The **Peblar: Get charging schedule** action retrieves the local charging schedule of the Peblar charger. It returns the schedule for every weekday as response data, which you can use in an automation or script to inspect the schedule, send it to yourself, or save it before changing it.

{% note %}
This action is only available on Peblar chargers that allow scheduled charging.
{% endnote %}

{% include actions/try_it.md %}

{% include actions/ui_header.md %}

To retrieve the charging schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create** to start a new one.
3. In the **Then do** section, select **Add action**.
4. From the search box, search for and select **Peblar: Get charging schedule**.
5. Under **Peblar EV charger**, select the Peblar charger to retrieve the schedule from.
6. In the **Response variable** field, enter a name to store the schedule in, such as `schedule`.
7. Select **Save**.

### Options in the UI

{% options_ui %}
Peblar EV charger:
  description: The Peblar EV charger to get the charging schedule for.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `peblar.get_charging_schedule`. A basic example looks like this:

{% example %}
action: |
  action: peblar.get_charging_schedule
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
  response_variable: schedule
{% endexample %}

This retrieves the charging schedule and stores it in the `schedule` response variable.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: >
    The ID of the Peblar charger config entry to get the charging schedule for.
  required: true
  type: string
{% endoptions_yaml %}

### Response data

{% include actions/response.md %}

The response is an object with one member per weekday, `monday` through `sunday`. Each day contains a list of charging slots in chronological order. Each slot has the following fields:

- `start_time`: The time the slot starts, in `HH:MM` format.
- `current_limit`: The charge current limit for the slot, in amperes. A limit of `0` means no charging.

An example of the response looks like this:

```yaml
monday:
  - start_time: "00:00"
    current_limit: 0
  - start_time: "23:00"
    current_limit: 10
tuesday:
  - start_time: "01:00"
    current_limit: 16
wednesday: []
# ... and so on until sunday
```

The schedule uses the same format as the [Set charging schedule](/actions/peblar.set_charging_schedule/) action, so you can pass the weekday lists back unchanged. The set action still needs its own `config_entry_id` field.

## Good to know

- Only administrators can run this action.
- The action reads the schedule directly from the charger each time it runs, so changes made in the charger's local web interface are returned immediately.
- The **Charging schedule** sensor entity also shows the weekly schedule in its attributes and updates automatically.
- If the charger does not allow scheduled charging, the action fails with an error.

{% include actions/more_examples.md %}

### Automation: Send today's charging slots to your phone

This automation sends you a notification every morning with the charging slots configured for that day.

- **Trigger**: Time
  - **At time**: `07:00:00`
- **Action**: Peblar: Get charging schedule
  - **Peblar EV charger**: Your charger
  - **Response variable**: `schedule`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for sending today's charging slots" %}

{% example %}
automation: |
  alias: "Send today's charging slots"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: peblar.get_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
      response_variable: schedule
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set day = now().strftime('%A') | lower %}
          {% set slots = schedule[day] %}
          {% set ns = namespace(parts=[]) %}
          {% for slot in slots %}
          {% set ns.parts = ns.parts + [slot.start_time ~ ' at ' ~
            slot.current_limit ~ ' A'] %}
          {% endfor %}
          {{ ns.parts | join(', ') if ns.parts else 'No charging today' }}
{% endexample %}

{% enddetails %}

### Automation: Pause scheduled charging for one hour and restore it

This automation saves the current schedule, clears it for one hour, and then restores it. Use it as a starting point for temporarily pausing scheduled charging, for example during maintenance.

- **Trigger**: Time
  - **At time**: `12:00:00`
- **Action**: Peblar: Get charging schedule
  - **Peblar EV charger**: Your charger
  - **Response variable**: `saved_schedule`
- **Action**: Peblar: Set charging schedule
  - **Peblar EV charger**: Your charger
  - **Monday** through **Sunday**: selected, with no slots
- **Action**: Wait for a time
  - **Wait for**: `1` hour
- **Action**: Peblar: Set charging schedule
  - **Peblar EV charger**: Your charger
  - **Data** (in YAML mode): the saved schedule, as shown in the example YAML

{% details "YAML example for pausing scheduled charging temporarily" %}

{% example %}
automation: |
  alias: "Pause scheduled charging for one hour"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: peblar.get_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
      response_variable: saved_schedule
    - action: peblar.set_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        monday: []
        tuesday: []
        wednesday: []
        thursday: []
        friday: []
        saturday: []
        sunday: []
    - delay:
        hours: 1
    - action: peblar.set_charging_schedule
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        monday: "{{ saved_schedule.monday }}"
        tuesday: "{{ saved_schedule.tuesday }}"
        wednesday: "{{ saved_schedule.wednesday }}"
        thursday: "{{ saved_schedule.thursday }}"
        friday: "{{ saved_schedule.friday }}"
        saturday: "{{ saved_schedule.saturday }}"
        sunday: "{{ saved_schedule.sunday }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
