---
description: Instructions on how to integrate Motionblinds Bluetooth motors into Home Assistant.
ha_release: 2024.4
ha_domain: motionblinds_ble
---

This {% term integration %} adds support for [Motionblinds](https://motionblinds.com/) Bluetooth motors. Want to motorize your existing blinds? This can be done with Motionblinds motor CMD-03. Made-to-measure window coverings with Motionblinds are available through a worldwide reseller network.
Beware that this integration does not work with Eve Motionblinds motors. Eve Motionblinds can be added to Home Assistant using the [HomeKit Device](/integrations/homekit_controller/) integration or the [Matter](/integrations/matter/) integration.

{% include integrations/config_flow.md %}

## Setup

During the setup of a Motionblinds Bluetooth motor, you will be asked what kind of blind you have. There are 8 different blind types:

- **Roller blind**: can change position and speed.
- **Honeycomb blind**: can change position and speed.
- **Roman blind**: can change position and speed.
- **Venetian blind**: can change position, tilt, and speed.
- **Venetian blind (tilt-only)**: can change tilt and speed.
- **Double Roller blind**: can change position, tilt, and speed.
- **Curtain blind**: can change position. May need to be calibrated if the end positions are lost, which can be done by using the open/close cover button or the set cover position slider. This will trigger a calibration which will first make the curtain find the end positions after which it will run to the position as indicated by the command that was given.
- **Vertical blind**: can change position and tilt. May need to be calibrated if the end positions are lost, which must be done using the Motionblinds Bluetooth app.

## Entities

The following entities are available for a Motionblinds Bluetooth device:

- [Cover](/integrations/cover/) entity: depending on the blind that was chosen during the setup, this entity has a slider that makes it possible to change position and tilt, and buttons that allow you to open the blind, close the blind, tilt it open, tilt it closed and stop it.
- [Button](/integrations/button/) entities:
  -  Connect button: allows you to connect to the blind.
  -  Disconnect button: allows you to disconnect the blind.
  -  Favorite button: allows you to move the blind to the favorite position.
- [Select](/integrations/select/) entities:
  -  Speed select: allows you to change the speed of the motor to low, medium, or high. Available for all blinds except curtain blinds and vertical blinds.
- [Sensor](/integrations/sensor/) entities:
  -  Battery sensor: shows the battery percentage. The icon also reflects whether the motor is currently charging and/or whether the motor is wired and, therefore, does not have a battery.
  -  Calibration sensor: shows whether the blind is still calibrated. The motor can move to an uncalibrated state when it has been moved to a different position while not powered. This sensor is available for curtain blinds and vertical blinds, as these can be moved while not powered.
  -  Connection sensor: shows whether the blind is connected, disconnected, connecting, or disconnecting.
  -  Signal strength sensor: shows the signal strength in dBm.

## Actions

Since Motionblinds Bluetooth motors require a Bluetooth connection to control them, Home Assistant does not get automatic updates of the motor's state by default. Therefore, you can use the [homeassistant.update_entity](/actions/homeassistant.update_entity/) action on any entity belonging to a Motionblinds Bluetooth device, which will connect to your Motionblinds Bluetooth motor and update the state of all entities belonging to that device. However, be aware that doing so may impact battery life.

## Motionblinds Bluetooth automation examples

Use an automation to update the state of your motors on a schedule. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Updating the motor state once a day

Connect to your Motionblinds Bluetooth motor once a day, at midnight, to update its state in Home Assistant.

- **Trigger**: Time pattern
  - **Hours**: `/24`
- **Action**: Update entity
  - **Entities to update**: Your Motionblinds Bluetooth cover (`cover.motion_shade`)

{% details "YAML example for updating the motor state once a day" %}

Replace the entity ID with the one of your Motionblinds Bluetooth cover.

{% example %}
automation: |
  alias: "Motionblinds Bluetooth polling automation"
  triggers:
    - trigger: time_pattern
      hours: "/24"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: cover.motion_shade
{% endexample %}

{% enddetails %}
