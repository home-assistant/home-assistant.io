---
title: "Set hot water schedule"
action: vicare.set_hot_water_schedule
domain: vicare
description: "Sets the domestic hot water heating schedule."
related_actions:
  - vicare.get_hot_water_schedule
---

Use this action to configure the weekly schedule that controls when your Viessmann device heats the domestic hot water (<abbr title="domestic hot water">DHW</abbr>). Outside of the slots, the schedule does not heat the hot water. A one-time charge, started with the **Activate one-time charge** button, heats it once outside of the schedule.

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
        The hot water mode for this slot. Most devices only offer `on`, which
        heats the hot water to its target temperature. Some heat pumps, for
        example those with the Vitotronic 200 type WO1C control unit, offer
        `top`, `normal`, and `temp_2` instead. `top` heats only the top
        section of the DHW cylinder to the DHW target temperature. `normal`
        heats the whole cylinder to that temperature, or only its top section
        if the cylinder has a single temperature sensor. `temp_2` works like
        `normal`, but heats to the second, higher DHW temperature set on the
        device. In the UI, these are shown as **On**, **Top section**,
        **Normal**, and **Temp. 2**.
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

{% include actions/more_examples.md %}

### Automation: Heat the hot water at midday in summer

This automation moves hot water heating to the middle of the day once it stays warm outside, so that a solar system can cover it. It uses the same trigger as the summer mode example on the [integration page](/integrations/vicare/). Set your winter schedule again with a second automation, for example when it gets cold outside.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: The **Outside temperature** sensor of your device
  - **Above**: `18`
  - **For**: 24 hours
- **Action**: Viessmann ViCare: Set hot water schedule
  - **Target**: Main water heater
  - **Monday** to **Sunday**: one slot from 11:00 AM to 3:00 PM in mode `on`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Heat the hot water at midday in summer"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.vitocal_outside_temperature
      above: 18
      for: "24:00:00"
  actions:
    - action: vicare.set_hot_water_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        monday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        tuesday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        wednesday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        thursday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        friday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        saturday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
        sunday:
          - from: "11:00"
            to: "15:00"
            mode: "on"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
