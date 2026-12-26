---
description: Instructions on how to set up HAVEN IAQ devices in Home Assistant.
ha_release: 2026.11
ha_domain: haven_iaq
---

The **HAVEN IAQ** {% term integration %} connects supported [HAVEN IAQ](https://haveniaq.com/) air quality monitors and controllers to Home Assistant over your local network. Depending on the device, you can view indoor air quality readings, airflow measurements, or relay states.

## Supported devices

The integration supports the following HAVEN IAQ products:

- Room Air Monitor
- Central Air Monitor
- HAVEN Controller

## Prerequisites

- Connect the HAVEN IAQ device and Home Assistant to the same local network.
- Install firmware that supports the HAVEN local API:
  - Room Air Monitor: firmware 19 or later.
  - Central Air Monitor: firmware 2.4.2 or later.
  - HAVEN Controller: firmware with local relay state support.
- In the HAVEN app, enable Home Assistant for each device. This enables the
  device's local HTTP API, which is disabled by default.

Home Assistant discovers compatible devices automatically. If a device is not discovered, you can add it manually by entering its hostname or IP address.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the HAVEN IAQ device."
{% endconfiguration_basic %}

## Supported functionality

Particle count sensors are [disabled by default](/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity) for both air monitor models. You can enable them if you want particle count measurements.

### Room Air Monitor

The Room Air Monitor provides these measurements:

- Temperature
- Humidity
- Dew point
- Carbon dioxide
- Total volatile organic compounds index
- Nitrogen oxides index
- PM1.0, PM2.5, PM4.0, and PM10 mass concentration
- PM0.5, PM1.0, PM2.5, PM4.0, and PM10 particle count

### Central Air Monitor

The Central Air Monitor provides these measurements:

- Temperature
- Humidity
- Pressure
- Carbon dioxide
- Total volatile organic compounds concentration
- PM2.5 and PM10 mass concentration
- PM2.5 and PM10 particle count
- Airflow
- Airflow duration

### HAVEN Controller

Home Assistant shows whether **Relay 1** and **Relay 2** are on or off. These indicators are read-only.

## Data updates

This integration uses local {% term polling %}. Home Assistant requests updated data from the device once per minute.

## Known limitations

- Communication uses unencrypted HTTP on the local network. Do not expose the device's HTTP port to the internet.

## Troubleshooting

### The device is not discovered

1. Confirm that Home Assistant and the HAVEN IAQ device are connected to the same local network.
2. Confirm that Home Assistant is enabled for the device in the HAVEN app.
3. Confirm that the device runs a supported firmware version.
4. Add the integration manually and enter the device's hostname or IP address.

### Entities are unavailable

1. Confirm that the HAVEN IAQ device is powered on and connected to Wi-Fi.
2. Confirm that Home Assistant remains enabled for the device in the HAVEN app.
3. Confirm that Home Assistant can still reach the device at its configured hostname or IP address.
4. If a manually entered IP address changed and the device is not rediscovered automatically, remove and add the integration again using the new address.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
