---
title: TQ-Automation Energy Manager
description: Instructions on how to integrate the TQ-Automation Energy Manager 300 into Home Assistant.
ha_categories:
  - energy.meters_monitoring
ha_domain: tq_energymanager
ha_ssdp: true
ha_integration_type: device
ha_release: '2027.1'
ha_codeowners:
  - '@stieler-it'
ha_config_flow: true
ha_platforms:
  - sensor
ha_iot_class: Local Polling
---

The **TQ-Automation Energy Manager** {% term integration %} reads the energy meter values of the TQ-Automation Energy Manager 300 through its local JSON API. This device is also sold as B-control Energy Manager EM-300 and Kostal EM300LR.

## Use cases

- Monitor the power drawn from and fed into the grid.
- Track purchased and fed-in energy for the Energy dashboard.
- Monitor the grid frequency.

## Supported devices

- TQ-Automation Energy Manager 300 (EM 300), including the variants sold as B-control EM-300 and Kostal EM300LR.

## Prerequisites

You need the following information from your Energy Manager:

- The IP address or hostname of the device.
- The serial number of the device. It is used as the login name.
- The password of the device.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address or hostname of your Energy Manager."
Serial number:
  description: "The serial number of your Energy Manager, used as login name."
Password:
  description: "The password of your Energy Manager."
{% endconfiguration_basic %}

The integration supports discovery through SSDP. For discovered devices, only the host and the password need to be entered.

## Supported functionality

### Sensors

The following sensors are provided:

- **Purchase active power**: power currently drawn from the grid (W).
- **Purchase active energy**: total energy drawn from the grid (Wh).
- **Feed-in active power**: power currently fed into the grid (W).
- **Feed-in active energy**: total energy fed into the grid (Wh).
- **Supply frequency**: frequency of the grid (Hz).

## Data updates

The integration polls the device every 60 seconds. If a request fails, the device is logged in again once and the request is retried before the entities become unavailable.

## Known limitations

- Only the values listed above are provided. The integration assumes the data fields documented in the [TQ EM JSON API specification](https://www.tq-group.com/filedownloads/files/products/automation/manuals/EM300_sensorbars/spezifikationen/TQ_EM_JSON-API.0104.pdf).

## Troubleshooting

### Cannot connect

Make sure the device is reachable from Home Assistant on the network and that the host is correct.

### Invalid authentication

Check that the serial number and password are correct. If the password changed, Home Assistant starts a reauthentication flow, where you can enter the new password.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
