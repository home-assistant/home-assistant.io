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
IP Address:
  description: "The local IP address of your Altruist device. You can find it in your router, or use the device's `.local` name."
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

### The device is not discovered

Make sure the device and Home Assistant are on the same network segment and that multicast (mDNS) traffic is not blocked. You can always add the device manually by its IP address.

### Some sensors are unavailable

Readings appear only for sensors that are fitted in your device. Some sensors need a few minutes after power-on before they report values.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
