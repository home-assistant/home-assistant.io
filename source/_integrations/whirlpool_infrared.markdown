---
title: Whirlpool Infrared
description: Integration to control Whirlpool air conditioners using an infrared emitter and to receive commands from a Whirlpool remote using an infrared receiver.
ha_release: '2027.1'
ha_iot_class: Assumed State
ha_config_flow: true
ha_codeowners:
  - '@rishabmehta7'
ha_domain: whirlpool_infrared
ha_platforms:
  - climate
ha_integration_type: device
ha_quality_scale: bronze
---

The **Whirlpool Infrared** {% term integration %} lets you control a compatible Whirlpool air conditioner using any infrared emitter previously configured in Home Assistant. It can also keep the climate entity in sync when you have an infrared receiver set up, so it follows along when you use the physical Whirlpool remote.

Because the integration communicates over infrared, it operates in a one-way, fire-and-forget fashion: commands are sent to the air conditioner, but there is no feedback channel to confirm the current state. The integration therefore uses assumed states. It remembers the last known state and restores it after a restart.

## How you can use the integration

After setup, you can control your Whirlpool air conditioner from Home Assistant the same way you would with its remote, and make it part of your automations. For example, you can:

- Cool the bedroom before you go to bed.
- Turn the air conditioner off when everyone leaves home, so it does not cool an empty house.
- Turn the air conditioner off when a window opens.
- Keep using the physical remote. With an infrared receiver, the climate entity follows the changes you make with it.

## Supported devices

The integration supports Whirlpool inverter split air conditioners that use the 112-bit WLP infrared protocol (for example, models such as the Whirlpool SAI12B33SED0).

## Prerequisites

{% include integrations/infrared_controlled.md %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Infrared emitter:
  description: "The infrared emitter entity to use for sending commands to your air conditioner. This must be an entity provided by a hardware integration (such as ESPHome) that has already been set up with an IR emitter. It is required."
Infrared receiver:
  description: "The infrared receiver entity to use for receiving commands from your Whirlpool remote. This must be an entity provided by a hardware integration (such as ESPHome) that has already been set up with an IR receiver. It is optional and keeps the climate entity in sync with the physical remote."
Supported modes:
  description: "The operating modes your air conditioner supports. Select at least one of **6th Sense (Auto)**, **Cool**, **Dry**, and **Fan only**. Selecting a mode your unit does not have breaks nothing; your air conditioner simply does not respond to it."
{% endconfiguration_basic %}

## Reconfiguring the integration

If you replace your infrared emitter, add a receiver later, or want to change the supported modes of your air conditioner, you can update the device without removing and re-adding the integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the **Whirlpool Infrared** integration and select it.
3. Next to the device you want to change, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
4. Change the options and select **Submit**.

The same rules as during setup apply: an infrared emitter and at least one supported mode are required. If you remove the receiver, the entity stops following the physical remote. If you remove the mode your air conditioner is currently in, the climate entity reports **Off** until you select another mode.

## Supported functionality

A **Whirlpool AC** `climate` entity is created for each Whirlpool air conditioner device you set up.

- **Whirlpool AC**
  - **Description**: Represents the Whirlpool air conditioner and allows you to control it using infrared commands.
  - **Supported features**: Turn on, turn off, set HVAC mode, set target temperature, set fan mode, set vertical swing mode, and set preset mode.

### Supported modes

The climate entity offers the modes you selected during setup, in addition to **Off**. Turning the air conditioner on resumes the mode it was last in.

- **6th Sense (Auto)**: The unit adjusts operation automatically (`heat_cool`).
- **Cool**: Cools to a set temperature.
- **Dry**: Dehumidify mode.
- **Fan only**: Fan circulation without cooling.

### Fan speeds

- **Auto**: The unit selects the speed automatically.
- **Quiet**: Low-noise quiet fan operation.
- **Low**: Low fan speed.
- **Medium**: Medium fan speed.
- **High**: High fan speed.

### Presets

- **None**: Normal operation with no active preset.
- **Boost**: Runs the unit at maximum cooling boost.
- **Eco**: Energy-saving Eco mode.
- **Sleep**: Sleep comfort mode.

### Swing modes

- **Off**: Vertical louver swing disabled.
- **Vertical**: Vertical louver swing enabled.

### Temperature range

Supported range: 16 °C to 30 °C in 1 °C steps.

### Physical remote state tracking

If you also select an infrared receiver entity during setup, the integration decodes 112-bit WLP frames from the physical Whirlpool remote and updates the climate entity's power state, mode, target temperature, fan speed, swing mode, and active preset to match.

## Whirlpool Infrared automation examples

The following examples show how to automate a Whirlpool air conditioner. For more ideas, refer to the climate platform [actions reference](/integrations/climate/#list-of-actions).

{% include docs/paste_yaml_tip.md %}

### Automation: Cooling the bedroom before bedtime

- **Trigger**: Time: 21:30
- **Condition**: Numeric state: **Home** zone is above 0
- **Action**: Set thermostat target temperature
  - **Target**: Whirlpool AC (`climate.whirlpool_ac`)
  - **Temperature**: 24
  - **HVAC mode**: Cool

{% details "YAML example for cooling the bedroom before bedtime" %}

{% example %}
automation: |
  alias: "Cool the bedroom before bedtime"
  triggers:
    - trigger: time
      at: "21:30:00"
  conditions:
    - condition: numeric_state
      entity_id: zone.home
      above: 0
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.whirlpool_ac
      data:
        temperature: 24
        hvac_mode: cool
{% endexample %}

{% enddetails %}

### Automation: Turning off the air conditioner when a window opens

- **Trigger**: Window opened
  - **Target**: Bedroom window (`binary_sensor.bedroom_window`)
- **Action**: Set thermostat HVAC mode
  - **Target**: Whirlpool AC (`climate.whirlpool_ac`)
  - **HVAC mode**: Off

{% details "YAML example for turning off the air conditioner when a window opens" %}

{% example %}
automation: |
  alias: "Turn off the air conditioner when the window opens"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.bedroom_window
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.whirlpool_ac
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

## Known limitations

- The climate entity uses assumed state. Home Assistant cannot verify the actual state of the unit and instead tracks the last known state.
- Even with physical remote state tracking enabled, the receiver reports what the remote sent, not what the unit is actually doing, so the two can drift apart if something blocks the line of sight.
- Changing target temperature, fan mode, swing mode, or preset while the air conditioner is off updates the remembered state and takes effect when the unit is next turned on.
- With physical remote state tracking, commands from the remote for a mode you did not select during setup are ignored so the entity does not switch to an unconfigured mode.

## Troubleshooting

### The air conditioner does not respond to commands

If the climate entity changes in Home Assistant but your air conditioner does not react, the infrared signal is probably not reaching the unit. Make sure the infrared emitter points at the receiver window of the unit and that nothing blocks the path between them. For more steps, refer to [The device does not respond to commands](/connectivity/infrared/#the-device-does-not-respond-to-commands).

If the unit reacts to most commands but not to a specific mode or preset, your model probably does not support that feature. Check your remote or the manual of your unit.

### Reporting an issue

If you need to report an issue, enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), then reload the integration. Reproduce the issue, disable debug logging, and attach the automatically downloaded debug log to your report.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
