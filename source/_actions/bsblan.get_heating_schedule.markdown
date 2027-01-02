---
title: "Get heating schedule"
action: bsblan.get_heating_schedule
domain: bsblan
description: "Reads the current schedule for a BSB-LAN heating circuit."
response: required
related_actions:
  - bsblan.get_hot_water_schedule
  - bsblan.set_heating_schedule
---

Use this action to read the current weekly schedule for a heating circuit from your BSB-LAN device.
The action returns its result in a response variable for use in later steps of an automation or script.
It does not change the schedule.

{% include actions/ui_header.md %}

To read the heating schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. For a new automation, add a trigger in the **When** section. Scripts do not need a trigger.
4. In the **Then do** section of an automation, or the **Sequence** section of a script, select **Add action**.
5. Search for **Get heating schedule** and select it under **BSB-LAN**.
6. Select the **Heating circuit** device.
7. Set a response variable to store the returned data.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Heating circuit:
  description: The heating circuit device to read.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, use `bsblan.get_heating_schedule` as the action and provide the heating circuit's device ID under `data`.
Store the result in a response variable to use it in later steps.
Replace `YOUR_DEVICE_ID` with the device ID of your heating circuit.

{% example %}
action: |
  action: bsblan.get_heating_schedule
  data:
    device_id: YOUR_DEVICE_ID
  response_variable: heating_schedule
{% endexample %}

Use the `heating_schedule` response variable in later steps.
For example, `{% raw %}{{ heating_schedule.day_status.monday }}{% endraw %}` returns Monday's read status, and `{% raw %}{{ heating_schedule.schedule.monday_slots }}{% endraw %}` returns its time slots.

### Options in YAML

{% options_yaml %}
device_id:
  description: The device ID of the BSB-LAN heating circuit.
  required: true
  type: string
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response contains the following fields:

- `schedule`: A mapping with `monday_slots` through `sunday_slots`. Each day contains a list of time slots. Each slot has a `start_time` and an `end_time` in `HH:MM:SS` format, using the controller's local time.
- `day_status`: A mapping from the lowercase English weekday names to the status of each day's reading: `readable`, `empty`, `unavailable`, or `unparsed`.
- `received_at`: The time the schedule was received, in ISO 8601 format with a time zone offset.

A day with status `empty` has an empty list in `schedule`.
A day with status `unavailable` or `unparsed` has a `null` value instead of a list.

## Good to know

- The action reads the schedule from the device each time it runs. If the read fails, it returns an error instead of an older schedule.
- The set schedule actions cannot clear a day. Although their schemas accept an empty list, python-bsblan rejects the write because a clear encoding is not verified for BSB-LAN devices. The response cannot be passed directly to a set action: it accepts weekday slot fields only, and days with `null` schedules must be omitted.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
