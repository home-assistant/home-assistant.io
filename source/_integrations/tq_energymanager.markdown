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

The **TQ-Automation Energy Manager** {% term integration %} reads the energy meter values of the [TQ-Automation Energy Manager 300](https://www.tq-group.com/) through its local JSON API.
The same device is also sold as B-control Energy Manager EM-300 and as Kostal EM300LR.
Use it to see how much power you draw from and feed into the grid, and to add your grid energy to the Energy dashboard.

## Supported devices

The following devices are known to be supported by the integration:

- TQ-Automation Energy Manager 300 (EM 300)
- B-control Energy Manager EM-300
- Kostal EM300LR

## Prerequisites

1. Make sure your Energy Manager is connected to your network and reachable from Home Assistant.
2. Find the IP address or hostname of your Energy Manager, for example in your router.
3. Have the serial number and the password of your Energy Manager ready. The integration uses the serial number as the login name.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address or hostname of your Energy Manager. For example, `192.168.1.100`."
Serial number:
  description: "The serial number of your Energy Manager. It is used as the login name."
Password:
  description: "The password of your Energy Manager."
{% endconfiguration_basic %}

Home Assistant can discover Energy Managers on your network using SSDP.
For a discovered device, you only need to enter the host and the password.

## Supported functionality

The **TQ-Automation Energy Manager** integration provides the following entities.
All entities belong to one device.

### Sensors

- **Purchase active power**
  - **Description**: The power you currently draw from the grid, in W.
- **Purchase active energy**
  - **Description**: The total energy you have drawn from the grid, in Wh.
  - **Remarks**: This sensor can be used in the Energy dashboard.
- **Feed-in active power**
  - **Description**: The power you currently feed into the grid, in W.
- **Feed-in active energy**
  - **Description**: The total energy you have fed into the grid, in Wh.
  - **Remarks**: This sensor can be used in the Energy dashboard.
- **Supply frequency**
  - **Description**: The frequency of the grid, in Hz.

## TQ-Automation Energy Manager automation examples

The integration provides measured values, which you can use to react to your power consumption.
Here is an idea to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Get notified about high power consumption

If you draw a lot of power from the grid for a longer time, you can get a notification.

- **Trigger**: Numeric state
  - **Entity**: **Purchase active power**
  - **Above**: 5000
  - **For**: 10 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for getting notified about high power consumption" %}

{% example %}
automation: |
  alias: "Notify about high power consumption"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.energy_manager_300_purchase_active_power
      above: 5000
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          You have been drawing more than 5 kW from the grid for 10 minutes.
{% endexample %}

{% enddetails %}

## Data updates

The **TQ-Automation Energy Manager** integration {% term polling polls %} data from the device every 60 seconds.
If a request fails, the integration logs in again and tries once more before the entities become unavailable.

## Known limitations

- The integration only reads values from the device. It does not change any settings of your Energy Manager.
- The integration provides the five sensors listed in the supported functionality section.

## Troubleshooting

{% details "Can't set up the device" %}

### Symptom: "Failed to connect"

When trying to set up the integration, the form shows the message "Failed to connect".

#### Description

This means Home Assistant cannot reach the Energy Manager under the host you entered.

#### Resolution

1. Make sure your Energy Manager is powered on and connected to your network.
2. Check that the host is correct and that Home Assistant can reach the device on your network.

{% enddetails %}

{% details "Invalid authentication" %}

### Symptom: "Invalid authentication"

The setup form, or a notification in Home Assistant, shows the message "Invalid authentication".

#### Description

This means the Energy Manager did not accept the serial number or the password.

#### Resolution

1. Check that you entered the correct serial number and password.
2. If you changed the password on the device, Home Assistant asks you to sign in again. Enter the new password to continue.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
