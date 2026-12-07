---
title: "Set hot water schedule"
action: vicare.set_hot_water_schedule
domain: vicare
description: "Sets the domestic hot water heating schedule."
related_actions:
  - vicare.get_hot_water_schedule
---

Use this action to configure the weekly schedule that controls when your Viessmann device heats the domestic hot water (<abbr title="domestic hot water">DHW</abbr>). Outside of the slots, the device only heats the hot water when you start a one-time charge with the **Activate one-time charge** button.

{% include actions/ui_header.md %}

To set the hot water schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the water heater entity of your Viessmann device.
6. From the actions shown for that target, select **Set hot water schedule**.
7. For each day you want to change, add the time slots for that day. Days you leave out keep their current schedule.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Monday:
  description: The hot water slots for Monday. Each slot has a **from** time, a **to** time, and a **mode**. See [Options in YAML](#options-in-yaml) for details. If left out, Monday keeps its current schedule.
  required: false
Tuesday:
  description: The hot water slots for Tuesday. If left out, Tuesday keeps its current schedule.
  required: false
Wednesday:
  description: The hot water slots for Wednesday. If left out, Wednesday keeps its current schedule.
  required: false
Thursday:
  description: The hot water slots for Thursday. If left out, Thursday keeps its current schedule.
  required: false
Friday:
  description: The hot water slots for Friday. If left out, Friday keeps its current schedule.
  required: false
Saturday:
  description: The hot water slots for Saturday. If left out, Saturday keeps its current schedule.
  required: false
Sunday:
  description: The hot water slots for Sunday. If left out, Sunday keeps its current schedule.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `vicare.set_hot_water_schedule`. Each weekday field is a list of time slots for that day. A basic example looks like this:

{% example %}
action: |
  action: vicare.set_hot_water_schedule
  target:
    entity_id: water_heater.main_water_heater
  data:
    monday:
      - from: "05:30"
        to: "08:00"
        mode: "on"
      - from: "17:00"
        to: "21:00"
        mode: "on"
    sunday: []
{% endexample %}

This heats the hot water on Monday from 5:30 AM to 8:00 AM and from 5:00 PM to 9:00 PM, and not at all on Sunday. All other days keep their current schedule.

### Options in YAML

{% options_yaml %}
monday:
  description: >
    The hot water slots for Monday. If left out, Monday keeps its current
    schedule. Times are in the local time of your heating device.
  required: false
  type: list
  keys:
    from:
      description: The time the slot starts, such as `06:00` or `06:10`.
      required: true
      type: time
    to:
      description: >
        The time the slot ends. Use `00:00` or `24:00` for the end of the
        day. It must be later than `from`.
      required: true
      type: time
    mode:
      description: >
        The hot water mode for this slot. Most devices only offer `on`,
        which heats the hot water to its target temperature. Some heat pumps
        offer `normal`, `top`, and `temp_2` instead, where `temp_2` heats to
        the **DHW secondary temperature**. In the UI, these are shown as
        **On**, **Normal**, **Top**, and **Secondary temperature**.
      required: true
      type: string
tuesday:
  description: >
    The hot water slots for Tuesday, in the same format as `monday`. If
    left out, Tuesday keeps its current schedule.
  required: false
  type: list
wednesday:
  description: >
    The hot water slots for Wednesday, in the same format as `monday`. If
    left out, Wednesday keeps its current schedule.
  required: false
  type: list
thursday:
  description: >
    The hot water slots for Thursday, in the same format as `monday`. If
    left out, Thursday keeps its current schedule.
  required: false
  type: list
friday:
  description: >
    The hot water slots for Friday, in the same format as `monday`. If
    left out, Friday keeps its current schedule.
  required: false
  type: list
saturday:
  description: >
    The hot water slots for Saturday, in the same format as `monday`. If
    left out, Saturday keeps its current schedule.
  required: false
  type: list
sunday:
  description: >
    The hot water slots for Sunday, in the same format as `monday`. If
    left out, Sunday keeps its current schedule.
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

## Good to know

To turn off hot water heating for a day, pass an empty list for that day, for example `sunday: []`.

The rules for the slots depend on your device: which modes it supports, how many slots it allows per day, whether slots may overlap, and the time grid, which is usually 10 minutes. If a slot breaks one of these rules, the action fails before anything is sent to the device, and the error message tells you which rule.

To see the current schedule, use the [Get hot water schedule](/actions/vicare.get_hot_water_schedule/) action. Its response is keyed by entity ID, and the value for each water heater uses the same format as this action. To restore a saved schedule, pass only that value as `data`, for example {% raw %}`data: "{{ saved['water_heater.main_water_heater'] }}"`{% endraw %}, not the whole response.

The hot water schedule belongs to the whole device. If your device has more than one heating circuit, it has one water heater entity per circuit. Target only one of them, because they all change the same schedule.

Not all devices have a hot water schedule. If yours doesn't, the action fails with an error saying the device does not support a domestic hot water schedule.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
