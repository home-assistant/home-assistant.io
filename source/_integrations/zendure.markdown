---
title: Zendure
description: Instructions on how to integrate Zendure energy storage devices into Home Assistant.
ha_categories:
  - energy.solar_batteries
ha_release: 2027.1
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@shinecodes-lala'
ha_domain: zendure
ha_platforms:
  - binary_sensor
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
---

The **Zendure** {% term integration %} lets you monitor [Zendure](https://zendure.com/) home energy storage systems, such as the SolarFlow 5 Max, directly over your local network.
It reads the battery level and the solar, grid, battery, and home power flows of the device.
You can use it to track your battery in the [energy dashboard](/home-energy-management/), or to start automations based on the battery level.

All communication stays on your local network. The integration does not use the Zendure cloud and does not need a Zendure account or app token.

## Supported devices

The following devices are known to be supported by the integration:

- SolarFlow 5 Max

Other Zendure models are not supported yet. Adding an unsupported model fails with an "unsupported device" error.

## Prerequisites

- The device is on your Wi-Fi network.
- Home Assistant can reach the device over your network (HTTP, port 80 on the device).
- We recommend reserving a fixed IP address for the device in your router (DHCP reservation). See [Troubleshooting](#troubleshooting).

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address or hostname of your Zendure device on your home network, for example `192.168.1.50`. You can find it in your router's list of connected devices."
{% endconfiguration_basic %}

## Data updates

The integration polls the device over the local network every 15 seconds. Each poll is a single small HTTP request that returns the full device state.

## Supported functionality

The integration provides the following sensors for the device. A sensor is only added when the device reports the value.

- **Battery**: the battery level of the device.
- **Solar input power**, and **Solar power 1** to **Solar power 4** for each solar input.
- **Grid input power**: power the device takes from the grid.
- **Output to home power**: power the device delivers to your home.
- **Off-grid power**: power on the off-grid socket.
- **Battery charge power** and **Battery discharge power**.
- **Battery state**: **Charging**, **Discharging**, or **Standby**.
- **Remaining discharge time**.

The integration also provides the following binary sensors. A binary sensor is only added when the device reports the value.

- **Battery heating**: whether the device is heating the battery to keep it within its working temperature range.
- **Bypass**: whether the device is in bypass mode and passes input power straight through instead of routing it through the battery.
- **Reverse flow**: whether the device detects power flowing in the reverse direction.
- **Battery calibration**: whether the device is calibrating the battery level (state of charge).

The following diagnostic sensors are also available:

- **Temperature**: the device temperature.
- **Battery packs**: the number of connected battery packs.
- **Maximum output power** and **Maximum charge power**: the current upper limits of the device.
- **Signal strength**: the Wi-Fi signal strength (disabled by default).

## Known limitations

- **No authentication on the local interface**: any device on your network can read the Zendure device's data, not only Home Assistant. Keep the device on a trusted network, or on a separate network (VLAN) that only Home Assistant can reach.
- **Read-only**: the integration does not change settings on the device yet. Use the Zendure app for that.
- **No automatic discovery**: you add the device with its IP address or hostname.
- **No firmware updates**: the integration does not update the device firmware. Use the Zendure app.

## Troubleshooting

{% details "Can't set up the device" %}

### Symptom: "This Zendure model is not supported yet"

When you try to set up the integration, the form shows "This Zendure model is not supported yet".

#### Description

Your model is not on the [supported devices](#supported-devices) list.

#### Resolution

You can't add this model yet. Support for more models will be added later.

{% enddetails %}

{% details "Failed to connect" %}

### Symptom: "Failed to connect"

When you try to set up the integration, the form shows "Failed to connect".

#### Description

Home Assistant can't reach the device on your network.

#### Resolution

1. Make sure the device is powered on and connected to your Wi-Fi network.
2. In a browser on the same network, open `http://<device-ip>/properties/report`.
   - If the page shows device data, check that Home Assistant is on the same network as the device.
   - If the page doesn't load, check the IP address in your router's list of connected devices.

{% enddetails %}

{% details "The device becomes unavailable after its IP address changed" %}

### Symptom

All entities of the device show as unavailable, and the device has a new IP address in your router.

#### Description

The integration connects to the IP address or hostname you entered during setup. If the router gives the device a new IP address, Home Assistant can no longer reach it.

#### Resolution

1. Reserve a fixed IP address for the device in your router.
2. [Remove the device](#removing-the-integration) from Home Assistant.
3. Add it again with its new IP address.

{% enddetails %}

{% details "Entities briefly become unavailable" %}

### Symptom

All entities of the device show as unavailable for a short time, then recover.

#### Description

If the device does not answer a poll within 5 seconds, its entities show as unavailable until the next successful poll. This usually comes from a weak or busy Wi-Fi connection.

#### Resolution

1. Enable the **Signal strength** sensor of the device. It is disabled by default.
2. If the signal is weak, move the device or your Wi-Fi access point closer together.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service_steps.md %}

Removing the integration does not reset the device. It stays connected to your Wi-Fi and keeps its current settings.
