---
title: E27 Fan Light Infrared
description: Integration to control the fan of an E27 screw-in fan light using an infrared emitter.
ha_categories:
  - climate.fans_ventilation
ha_release: 2026.12
ha_iot_class: Assumed State
ha_codeowners:
  - '@marcoacarvalho'
ha_domain: ceiling_fan_infrared
ha_config_flow: true
ha_integration_type: device
ha_platforms:
  - fan
---

The **E27 Fan Light Infrared** {% term integration %} lets you control the fan of an E27 screw-in fan light using its 14-key infrared remote and any infrared emitter that has been previously configured in Home Assistant.

Infrared only sends commands in one direction. The fan can't report its current state back to Home Assistant, so the integration assumes the state based on the last command it sent.

## How you can use the integration

After setup, you can control the fan from Home Assistant with the created fan entity. Use it to turn the fan on or off and to select one of the three speeds.

## Supported devices

This integration supports E27 screw-in fan lights and similar ceiling fans that ship with the widespread 14-key generic infrared remote. They are sold as unbranded products and under many different brand names, mostly through marketplaces such as AliExpress, Amazon and eBay, and they all share the same remote, so the same codes work across them.

### Identifying a supported remote

The remote has 14 keys. This integration currently uses the 4 keys that control the fan: a fan toggle and three fan speeds. The remote's light keys (a light toggle, brightness up and down, and color warmer and cooler) and its timer, natural wind, and M keys are not supported yet.

Remotes for the models with an RGB light use a different code set and are not supported.

If your remote has this key layout, the integration works with it. If your remote has different keys, your fan uses a different code set, which this integration does not support yet.

## Prerequisites

{% include integrations/infrared_controlled.md %}

For example, you can use an ESPHome device with an IR LED pointed at your E27 fan light.

{% include integrations/config_flow.md %}

Select the infrared emitter that points at your E27 fan light.

{% configuration_basic %}
Infrared emitter:
  description: The infrared emitter entity to use for sending commands to your E27 fan light. This must be an entity provided by a hardware integration (such as ESPHome) that has already been set up with an IR emitter.
{% endconfiguration_basic %}

## Reconfiguring the integration

If you replace the infrared emitter, or want a different emitter to control the E27 fan light, you can update the integration without removing and re-adding it.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the **E27 Fan Light Infrared** integration and select it.
3. Next to the ceiling fan you want to change, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
4. Select the new infrared emitter and select **Submit**.

The integration stores the infrared emitter by its entity ID. Changing the emitter's friendly name does not affect the integration, but changing its entity ID does. Reconfiguring keeps the fan entity and its entity ID, so dashboards and automations keep working. Each infrared emitter can control only one E27 fan light in Home Assistant.

## Supported functionality

The **E27 Fan Light Infrared** integration provides the following entity.

### Fan

- **Fan**
  - **Description**: Represents the fan of the E27 fan light and allows it to be controlled using infrared (IR) commands.
  - **Supported features**: Turn on, turn off, and set the fan speed.
  - **Remarks**: The 14-key remote has a single key to toggle the fan on and off, and one key for each of the three speeds (33 %, 66 %, and 100 %). Turning the fan on or off always sends the toggle key because the assumed state can be stale if the fan was controlled with the original remote. Until you send the first command, the on or off state is unknown. After that, the assumed state and the last known speed are remembered across restarts and reloads. Setting the speed to 0 % turns the fan off.

## E27 Fan Light Infrared automation examples

The following example demonstrates how to automate an E27 fan light. For additional automation examples, refer to the fan platform [actions reference](/integrations/fan/#list-of-actions).

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the ceiling fan when it gets warm

- **Trigger**: The office temperature rises above 26 °C
- **Action**: Set the fan speed to 66 %

{% details "YAML example for turning on the fan when it gets warm" %}

{% example %}
automation: |
  alias: "Turn on the ceiling fan when it gets warm"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.office_temperature
      above: 26
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.office_ceiling_fan
      data:
        percentage: 66
{% endexample %}

{% enddetails %}

## Known limitations

The integration uses assumed state, meaning Home Assistant cannot read the actual state of the fan (for example, whether it is on or off, or what the current speed is). If the fan is also controlled with the original remote, Home Assistant is not aware of those changes.

Each infrared emitter can control only one ceiling fan in Home Assistant.

The light of the ceiling fan is not supported yet.

## Troubleshooting

{% details "The fan does not respond to commands" %}

### Symptom: The ceiling fan does not react when Home Assistant sends a command

#### Description

The infrared signal does not reach the fan, or the emitter is not available to Home Assistant.

#### Resolution

1. Make sure the infrared emitter entity exists and is not shown as unavailable in Home Assistant.
2. Make sure the IR LED is pointed at the fan and within range.
3. Remove obstructions between the emitter and the fan, and avoid bright sunlight, as both reduce the range of the infrared signal.

{% enddetails %}

{% details "The fan reacts unexpectedly" %}

### Symptom: The fan changes state on its own, or a command triggers a different function

#### Description

Some remotes use overlapping infrared codes with other devices, so the same code can be interpreted as different functions. Another infrared device nearby may also be sending commands to the same fan.

#### Resolution

1. Make sure no other infrared emitter or remote in the room is sending commands to the fan.
2. Test the fan with its original remote to check which functions it actually supports.
3. Point the emitter directly at the fan and keep other emitters out of its line of sight.

{% enddetails %}

{% details "The fan is unavailable after the infrared emitter changed" %}

### Symptom: The fan is unavailable, or sending commands fails, after the infrared emitter was removed

#### Description

The integration stores the infrared emitter by its entity ID. If the emitter entity is deleted, or if its entity ID changes, the integration can no longer find it. Changing the emitter's friendly name does not affect the integration.

#### Resolution

Use the integration's **Reconfigure** option to select the current infrared emitter. Set up the new emitter first if the old one no longer exists. Reconfiguring keeps the fan entity ID, so dashboards and automations keep working.

{% enddetails %}

For additional troubleshooting steps and guidance, see the [infrared troubleshooting](/integrations/infrared/#troubleshooting) section.

If you need to report an issue, enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), then reload the integration. Reproduce the issue, disable debug logging, and attach the automatically downloaded debug log to your report.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
