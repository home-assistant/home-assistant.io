---
title: Pironman 5
description: Monitor your SunFounder Pironman 5 Max in Home Assistant.
ha_categories:
  - computers_network.monitoring
ha_release: '2027.1'
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ChristophKomenda'
ha_domain: pironman5
ha_platforms:
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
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
  description: The port of the Pironman REST API. Defaults to `34001`.
{% endconfiguration_basic %}

## Supported devices

- Pironman 5 Max

Other Pironman models are not supported by this initial
implementation.

## Supported functionality

### Sensors

The integration provides the following sensors:

| Sensor | Description |
| --- | --- |
| CPU temperature | Current processor temperature. |
| CPU usage | Current processor utilization in percent. |
| Memory usage | Current memory utilization in percent. |

## Pironman 5 automation examples

Use the Pironman 5 sensors in automations to monitor your
Raspberry Pi and receive notifications when measurements
remain outside your expected operating range.

### Receive a notification when the CPU temperature is high

Create an automation that notifies you when the CPU
temperature stays above a threshold for several minutes.

1. Add a numeric state trigger.
2. Select the CPU temperature sensor of your Pironman 5 device.
3. Set the temperature threshold and duration.
4. Add a notification action using your preferred
   notification service.

Choose a threshold appropriate for your hardware and
operating environment.

### Monitor sustained CPU usage

Use the CPU usage sensor with a numeric state trigger to
detect sustained high processor utilization.

For example, you can configure a notification when CPU usage
remains above 90% for 10 minutes.

A duration helps avoid notifications caused by short
workload spikes.

### Monitor sustained memory usage

Use the memory usage sensor with a numeric state trigger
to detect sustained high memory utilization.

For example, send a notification when memory usage remains
above 85% for 10 minutes.

Adjust these example thresholds to suit your workloads.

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

## Troubleshooting

### Unable to connect

If Home Assistant cannot connect to your Pironman 5 Max:

- Check that the Pironman software and REST API are running.
- Verify the hostname or IP address and configured port.
- Check that Home Assistant can reach the Raspberry Pi
  over your local network.

### Sensors are unavailable

Check the network connection and whether the Pironman REST
API is responding. The integration resumes polling
automatically when communication is restored.

If only one sensor reports an unknown state, the
corresponding API measurement may be missing or invalid.

## Removing the integration

{% include integrations/remove_device_service.md %}

Removing the integration does not uninstall or modify
the Pironman software on your Raspberry Pi.

No additional device-side cleanup is required.
