---
description: Instructions on how to control an Anova Precision Cooker over Bluetooth in Home Assistant.
ha_release: 2027.1
ha_domain: anova_ble
---

The **Anova Precision Cooker (Bluetooth)** {% term integration %} controls the discontinued [Anova](https://anovaculinary.com) Precision Cooker sous vide over Bluetooth Low Energy. It works without the Anova app or cloud, which no longer support these cookers.

You can start and stop cooking, set the target temperature, and follow the water temperature.

This is an alternative to the [ESPHome Anova component](https://esphome.io/components/climate/anova/). Instead of dedicating an ESP32 to the cooker, this integration works with any Bluetooth adapter Home Assistant uses, including [ESPHome Bluetooth proxies](/connectivity/bluetooth/#remote-adapters-bluetooth-proxies) that are shared with other devices. Use one or the other: the cooker accepts only one connection at a time.

## Supported devices

- Anova Precision Cooker, original Bluetooth model.
- Anova Precision Cooker, discontinued Wi-Fi model. It also works over Bluetooth, although this was never advertised on the device. Tested with firmware 2.7.6.

Newer cookers that work with the current Anova app use the [Anova](/integrations/anova) integration instead.

## Prerequisites

- A Bluetooth adapter Home Assistant can use, either built in or an [ESPHome Bluetooth proxy](/connectivity/bluetooth/#remote-adapters-bluetooth-proxies).
- Nothing else connected to the cooker, such as the Anova app or an ESPHome node running the Anova component. The cooker accepts one connection and is not discovered while another device is connected.

{% include integrations/config_flow.md %}

Home Assistant discovers the cooker when it is plugged in and in range. It advertises as **Anova**.

## Supported functionality

The integration adds a device for the cooker with this entity:

- **Climate**: Starts and stops cooking, sets the target temperature, and shows the water temperature. It uses the unit the cooker is set to. The cooker accepts 0.0–99.5 °C or 32.0–211.8 °F. An alarm such as low water shows as off.

## Data updates

While cooking, the integration keeps the connection open and reads the cooker every 30 seconds. While stopped, it connects every 5 minutes, reads the cooker, and disconnects again, so the Bluetooth connection slot is free for other devices in between. After the cooker was unreachable, it reads it again as soon as the cooker is seen again.

## Known limitations

- The cooker accepts one Bluetooth connection at a time, and is not visible to other devices while Home Assistant is connected.
- For a few seconds after it is plugged in, the cooker does not answer. The integration tries again on its own.
- The integration does not use or configure the Wi-Fi of the Wi-Fi model.

## Troubleshooting

### The cooker is not discovered

- Make sure nothing else is connected to it, such as the Anova app or an ESPHome node with the Anova component. Remove `anova:` and its `ble_client:` from the node's configuration, or unplug the node.
- Move the cooker closer to a Bluetooth adapter or proxy.

### The climate entity is unavailable

The cooker is unplugged, out of range, or connected to another device. The integration reconnects on its own once the cooker is back.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
