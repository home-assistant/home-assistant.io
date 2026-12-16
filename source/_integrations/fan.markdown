---
description: Instructions on how to set up Fan devices within Home Assistant.
ha_release: 0.27
ha_domain: fan
---

The **Fan** {% term integration %} allows you to control and monitor fan devices.

{% include integrations/building_block_integration.md %}

## Fan states

A fan entity can have the following states. Each item shows the label you see in the Home Assistant interface, followed by the state as Home Assistant stores it. If you write templates or edit automations in YAML, use the stored state.

- **On** (`on`): The fan is turned on.
- **Off** (`off`): The fan is turned off.

In addition, the entity can have the following states:

- **Unavailable** (`unavailable`): The entity is currently unavailable.
- **Unknown** (`unknown`): The state is not yet known.

## Supported functionality

The **Fan** integration provides fan entities with these common features:

- Turning a fan on and off.
- Setting the speed as a percentage.
- Setting a preset mode.
- Turning oscillation on or off.
- Changing the rotation direction.
- Increasing or decreasing the speed in steps.

Not every fan supports every action. The actions available for a specific fan depend on the features exposed by that device.

{% include integrations/triggers_conditions_actions.md %}

## Fan automation examples

Use your fans in automations, for example to start them on a schedule or to get a reminder when one is left on. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turn on the bedroom fan at bedtime

Start the bedroom fan automatically when you usually go to bed.

- **Trigger**: Time
  - **At time**: `22:00`
- **Action**: Turn on fan
  - **Target**: Bedroom (`fan.bedroom`)

{% details "YAML example for turning on the bedroom fan at bedtime" %}

Replace the entity ID with the one of your fan.

{% example %}
automation: |
  alias: "Turn on bedroom fan at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom
{% endexample %}

{% enddetails %}

### Automation: Notify when the bathroom fan has been left on

If the bathroom fan has been running for a while, send a reminder to turn it off after the room has cleared.

- **Trigger**: Fan turned on
  - **Target**: Bathroom (`fan.bathroom`)
  - **Trigger when**: Each
  - **For at least**: 20 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The bathroom fan has been on for 20 minutes.`

{% details "YAML example for a bathroom fan reminder" %}

Replace the entity IDs with the ones of your fan and notification device.

{% example %}
automation: |
  alias: "Bathroom fan reminder"
  triggers:
    - trigger: fan.turned_on
      target:
        entity_id: fan.bathroom
      options:
        behavior: each
        for: "00:20:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The bathroom fan has been on for 20 minutes."
{% endexample %}

{% enddetails %}
