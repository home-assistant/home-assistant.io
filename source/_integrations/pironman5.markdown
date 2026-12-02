---
title: Pironman 5
description: Monitor your SunFounder Pironman 5 Max in Home Assistant.
ha_category:
  - System monitor
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ChristophKomenda'
ha_domain: pironman5
ha_platforms:
  - sensor
ha_integration_type: device
---

The **Pironman 5** {% term integration %} monitors the
Pironman 5 Max Raspberry Pi enclosure from
[SunFounder](https://www.sunfounder.com/).

The integration retrieves system telemetry from the local
Pironman REST API. It provides read-only monitoring without
requiring a cloud account or an external cloud service.

## Prerequisites

- A Raspberry Pi equipped with a Pironman 5 Max enclosure.
- The Pironman software and its REST API must be installed
  and running on the Raspberry Pi.
- Home Assistant must be able to reach the REST API over
  your local network.
- The API must provide a stable Ethernet MAC address for
  device identification.

Before setting up the integration, identify the hostname
or IP address of your Raspberry Pi and the REST API port.
The default port is `34001`.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of the Raspberry Pi.
Port:
  description: The port of the Pironman REST API.
{% endconfiguration_basic %}

## Supported devices

- Pironman 5 Max

Other Pironman models are not supported by this initial
implementation.

## Sensors

The integration provides the following sensors:

| Sensor | Description |
| --- | --- |
| CPU temperature | Current processor temperature. |
| CPU usage | Current processor utilization in percent. |
| Memory usage | Current memory utilization in percent. |

## Data updates

The integration retrieves measurements from the local
REST API every 30 seconds.

If communication with the device fails, its entities
become unavailable. Updates resume automatically when
communication is restored.

If an individual measurement is missing or invalid,
the corresponding sensor reports an unknown state.

## Multiple devices

You can add multiple Pironman 5 Max devices by configuring
each device separately.

The integration uses the device identity to prevent
duplicate configurations.

## Known limitations

This integration is read-only. Fan control, lighting,
OLED configuration, and other hardware controls are
not supported.

The device must expose a usable Ethernet MAC address
through its REST API.

## Removing the integration

{% include integrations/remove_device_service.md %}

Removing the integration does not uninstall or modify
the Pironman software on your Raspberry Pi.

No additional device-side cleanup is required.
