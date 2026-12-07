---
title: "Get hot water schedule"
action: vicare.get_hot_water_schedule
domain: vicare
description: "Gets the domestic hot water heating schedule."
related_actions:
  - vicare.set_hot_water_schedule
---

Use this action to read the weekly schedule that controls when your Viessmann device heats the domestic hot water (<abbr title="domestic hot water">DHW</abbr>).

This action returns its result in a response variable.

{% include actions/ui_header.md %}

To get the hot water schedule from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the water heater entity of your Viessmann device.
6. From the actions shown for that target, select **Get hot water schedule**.
7. In the **Response variable** field, enter a name to store the schedule in, such as `hot_water`. You'll use this name to read the schedule in later steps.
8. Select **Save**.

### Options in the UI

This action has no additional options beyond the target.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `vicare.get_hot_water_schedule`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: vicare.get_hot_water_schedule
  target:
    entity_id: water_heater.main_water_heater
  response_variable: hot_water
{% endexample %}

This reads the hot water schedule of the water heater and stores it in `hot_water`.

### Options in YAML

This action has no additional YAML options beyond the target.

{% include actions/targets.md domain="water_heater" %}

## Response data

The response is keyed by the entity ID of each targeted water heater. Each entry contains one list per weekday, `monday` through `sunday`, with the hot water slots of that day in order. Each slot has the following fields:

- `from`: The time the slot starts, such as `06:00:00`.
- `to`: The time the slot ends. `24:00:00` means the end of the day.
- `mode`: The hot water mode of the slot: `on`, `normal`, `top`, or `temp_2`.

Times are in the local time of your heating device, not in the time zone of Home Assistant.

A shortened example of the response looks like this:

```yaml
water_heater.main_water_heater:
  monday:
    - from: "05:30:00"
      to: "08:00:00"
      mode: "on"
    - from: "17:00:00"
      to: "21:00:00"
      mode: "on"
  tuesday: []
  # ... and so on until sunday
```

The schedule of each water heater uses the same format as the [Set hot water schedule](/actions/vicare.set_hot_water_schedule/) action, so you can pass it back unchanged.

## Good to know

The hot water schedule belongs to the whole device. If your device has more than one heating circuit, it has one water heater entity per circuit, and all of them return the same schedule.

Not all devices have a hot water schedule. If yours doesn't, the action fails with an error saying the device does not support a domestic hot water schedule.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Switch off hot water heating while you're away

This automation saves the hot water schedule when you turn on a vacation toggle, stops heating the hot water, and restores the saved schedule when you turn the toggle off again. Unlike the holiday program of your device, it leaves the space heating as it is. Create the toggle {% term helper %} separately, for example named **Vacation**. If Home Assistant restarts while you're away, the automation stops waiting, so restore the schedule yourself in that case.

- **Trigger**: State
  - **Entity**: Vacation
  - **To**: On
- **Action**: Viessmann ViCare: Get hot water schedule
  - **Target**: Main water heater
  - **Response variable**: `saved`
- **Action**: Viessmann ViCare: Set hot water schedule
  - **Target**: Main water heater
  - **Monday** to **Sunday**: selected, with no slots
- **Action**: Wait for a trigger
  - **Trigger**: State
    - **Entity**: Vacation
    - **To**: Off
- **Action**: Viessmann ViCare: Set hot water schedule
  - **Target**: Main water heater
  - **Data** (in YAML mode): the saved schedule of the water heater, as shown in the example YAML

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Switch off hot water heating while away"
  triggers:
    - trigger: state
      entity_id: input_boolean.vacation
      to: "on"
  actions:
    - action: vicare.get_hot_water_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: saved
    - action: vicare.set_hot_water_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        monday: []
        tuesday: []
        wednesday: []
        thursday: []
        friday: []
        saturday: []
        sunday: []
    - wait_for_trigger:
        - trigger: state
          entity_id: input_boolean.vacation
          to: "off"
    - action: vicare.set_hot_water_schedule
      target:
        entity_id: water_heater.main_water_heater
      data: "{{ saved['water_heater.main_water_heater'] }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
