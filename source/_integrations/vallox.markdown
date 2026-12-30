---
description: Instructions on how to integrate Vallox ventilation units into Home Assistant.
ha_release: 0.96
ha_domain: vallox
---

The **Vallox** {% term integration %} connects Home Assistant to the residential ventilation units of [Vallox](https://www.vallox.com/en/), a manufacturer of ventilation systems. You can control the unit and its presets, and monitor values such as air temperatures, humidity, and the remaining filter life.

For a list of supported units, refer to the [vallox_websocket_api](https://github.com/yozik04/vallox_websocket_api#supported-units) library.

## Prerequisites

1. Connect your Vallox unit to your network with a cable.
2. Find the IP address of the unit, for example in the list of connected devices on your router.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Vallox unit. You can find it, for example, in the list of connected devices on your router."
{% endconfiguration_basic %}

## Platforms

### Fan

The fan platform of this integration allows you to control the entire unit. You can turn the unit on/off using the toggle switch, adjust the fan speed, and select a ventilation profile.

### Sensor

The sensor platform allows you to monitor various metrics such as fan speeds, air temperatures, humidity, remaining filter life, cell state, and more.

### Binary sensor

The binary sensor platform allows you to monitor the status of the post heater.

### Switch

The switch platform allows you to lock the heat recovery bypass.

### Number

The number platform lets you change settings that the unit stores for the **Home**, **Away**, and **Boost** presets.

- **Fan speed (Home)**, **Fan speed (Away)**, and **Fan speed (Boost)**: The fan speed of the preset, from 1 to 100%.
- **Supply air temperature (Home)**, **Supply air temperature (Away)**, and **Supply air temperature (Boost)**: The target temperature of the supply air, from 5 to 25 °C.

### Date

The date platform allows you to set the filter change date.


## Fan presets

The presets of the **Vallox** fan {% term entity %} are the ventilation modes of your unit. To switch them in the UI, select the fan and choose a preset. In automations and scripts, use the `fan.set_preset_mode` action with one of these values:

- **Home**: `home`
- **Away**: `away`
- **Boost**: `boost`
- **Fireplace / Custom**: `fireplace`. This mode was renamed to **Custom** in firmware 2.0.20.
- **Extra**: `extra`
- **Auto**: `auto`. Requires firmware 3.1.4 or newer.

The unit doesn't report which modes it supports, so the fan always lists all six presets.

To activate **Boost**, **Fireplace / Custom**, or **Extra** for a set time or without a time limit, use the [Set preset mode with duration](/actions/vallox.set_preset_mode_with_duration/) action.

{% include integrations/actions.md %}

## Data updates

The integration {% term polling polls %} the Vallox unit every 60 seconds.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
