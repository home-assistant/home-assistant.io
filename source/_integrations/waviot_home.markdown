---
title: WAVIoT HOME
description: Instructions on how to integrate WAVIoT HOME devices into Home Assistant.
ha_release: 2027.1
ha_category:
  - Energy
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@MaxDrattcev'
ha_domain: waviot_home
ha_platforms:
  - sensor
ha_integration_type: hub
ha_quality_scale: bronze
---

The **WAVIoT HOME** {% term integration %} connects your [WAVIoT HOME](https://waviot-home.ru) account to Home Assistant. WAVIoT HOME is a smart home platform with electricity meters, EV chargers, and sensors that report to the WAVIoT cloud.

Use it to follow the energy use of your meters and chargers, or the temperature, humidity, and battery level of your sensors, together with the rest of your home.

## Supported devices

The following devices are supported by the integration:

- TEX-1 and TEX-3 electricity meters (single-phase and three-phase)
- wbox EV chargers
- SmartHub SH-211
- LA-25 leak sensors

## Unsupported devices

The following WAVIoT HOME devices are not supported yet. If your account has them, they don't show up in Home Assistant:

- Aqua-2 water meters
- Betar gas meters
- Gefest heat meters

## Prerequisites

You need a WAVIoT HOME account with your devices already added in the WAVIoT HOME mobile app.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: "The login of your WAVIoT HOME account."
Password:
  description: "The password of your WAVIoT HOME account."
{% endconfiguration_basic %}

## Supported functionality

The integration creates one device for each supported WAVIoT HOME device on your account. The integration only reads data. It can't switch relays or start charging.

### Sensors

- **Energy**
  - **Description**: Total energy used, in kWh.
  - **Available for devices**: TEX-1, TEX-3
- **Voltage**, **Current**, **Power**
  - **Description**: Instantaneous electrical values of the meter.
  - **Available for devices**: TEX-1, TEX-3
  - **Remarks**: TEX-3 meters report each phase separately, as **Voltage phase A**, **Voltage phase B**, and **Voltage phase C**. The same applies to current and power.
- **Power**
  - **Description**: Current charging power, in kW.
  - **Available for devices**: wbox
- **Session energy**
  - **Description**: Energy delivered during the current charging session, in kWh.
  - **Available for devices**: wbox
- **Charger state**
  - **Description**: The state of the charger.
  - **Options**: Free, Waiting for start, Charging, State D, RCD error, Ground lost, Overheat, Paused, Disabled, Unknown
  - **Available for devices**: wbox
  - **Remarks**: This is a diagnostic entity.
- **Temperature**, **Humidity**
  - **Description**: Temperature and relative humidity measured by the hub.
  - **Available for devices**: SmartHub SH-211
- **Battery voltage**
  - **Description**: Battery voltage of the sensor.
  - **Available for devices**: LA-25
  - **Remarks**: This is a diagnostic entity.

## Data updates

The integration {% term polling polls %} the WAVIoT cloud every 15 minutes.

A device is shown as unavailable when it hasn't reported to the cloud for a while: after 2 days for meters, hubs, and leak sensors, and after 20 to 120 minutes for wbox chargers.

## Known limitations

- The integration only reads data from your devices and doesn't control them.
- New devices added to your WAVIoT HOME account appear after you reload the integration or restart Home Assistant.
- If your WAVIoT HOME session expires and the stored password is no longer accepted, for example after you change your password, remove the integration and add it again.

## Troubleshooting

{% details "Can't set up the integration" %}

### Symptom: "Invalid authentication"

When trying to set up the integration, the form shows the message "Invalid authentication".

#### Description

This means the WAVIoT HOME cloud didn't accept the username or password.

#### Resolution

1. Open the WAVIoT HOME mobile app and sign in with the same username and password.
2. If signing in works, enter the same details in Home Assistant again.

{% enddetails %}

{% details "Devices are unavailable" %}

### Symptom: Entities of a device are unavailable

All entities of one device show as unavailable.

#### Description

The device hasn't reported to the WAVIoT cloud for a while.

#### Resolution

1. Open the WAVIoT HOME mobile app and check whether the device shows recent data.
2. Check that the device is powered and has a connection.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
