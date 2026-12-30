---
description: Instructions on how to set up Altruist air quality sensors in Home Assistant.
ha_release: 2025.7
ha_domain: altruist
---

The **Altruist** {% term integration %} connects Home Assistant to Altruist air quality sensors. Altruist devices are made by Pinout Limited. They measure air quality, noise, and climate locally and can optionally share their readings with the open [sensors.social](https://sensors.social) map. The integration reads the measurements directly from the device over your local network; no cloud account is needed.

## Supported devices

- [Altruist Urban](https://sensors.social/altruist/urban/): outdoor station for particulate matter, temperature, humidity, pressure, and noise.
- [Altruist Insight](https://sensors.social/altruist/insight/): indoor monitor for CO2, temperature, humidity, and pressure.

The entities you get depend on the sensors fitted in your device.

## Prerequisites

The device must be connected to the same network as Home Assistant. On first start (or when it cannot join the saved Wi-Fi network), the device opens its own access point named `Altruist-<model>-<id>`. Connect to it and open `http://192.168.4.1` to enter your Wi-Fi credentials.

{% include integrations/config_flow.md %}

Devices on your network are discovered automatically. If yours is not discovered, add the integration manually and enter its address.

{% configuration_basic %}
Host:
  description: "The IP address or hostname of your Altruist device on your local network. You can find the IP address in your router."
{% endconfiguration_basic %}

## Available sensors

The integration will fetch data from each device. The following sensors are supported, depending on the device:

- Humidity
- Temperature
- Atmospheric pressure
- PM2.5 density
- PM10 density
- Ambient noise level (average and maximum)
- Carbon dioxide (CO2) level
- Total volatile organic compounds (TVOC), from a CCS811 sensor
- Ambient radiation level, from a Geiger counter
- Wi-Fi signal strength

## Data updates

The integration {% term polling polls %} the Altruist sensor every 15 seconds.

## Troubleshooting

{% details "The device is not discovered" %}

### Symptom: Home Assistant doesn't find the device

The device is connected to your network, but Home Assistant doesn't show it as discovered.

#### Description

Home Assistant discovers Altruist devices with mDNS (service type `_altruist._tcp`). This only works when multicast traffic can travel between the device and Home Assistant.

#### Resolution

1. Make sure the device and Home Assistant are on the same network.
2. Make sure your network doesn't block multicast (mDNS) traffic.
3. If the device still isn't discovered, add the integration manually and enter the IP address of the device.

{% enddetails %}

{% details "A sensor is missing" %}

### Symptom: Not all sensors are shown

Some of the sensors in the list of available sensors don't show up for your device.

#### Description

Home Assistant only adds sensors that the device reports when the integration starts. The device doesn't report sensors it doesn't have, and some sensors need a few minutes after the device is powered on.

#### Resolution

1. Check that your device has the sensor.
2. Wait a few minutes after you power on the device, and then reload the integration.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
