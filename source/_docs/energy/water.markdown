---
title: "Integrating your water usage"
description: "Learn how to add information about your water usage to Home Assistant home energy management."
---

Home Assistant allows you to track your water usage in the home [energy management](#viewing-your-water-usage) too.

## General notes on reading water meters

There are countless types of water meters being used around the world.

First check whether Home Assistant has an integration for your water meter or water provider.
If you need a separate reader, check whether your meter has a display, a rotating disk, a magnet, or a wireless transmitter. Confirm that the reader supports your meter model before you buy or build it.

## Home Assistant integrations

The following integrations can provide water usage data.

- [Droplet](/integrations/droplet)
- [Flo](/integrations/flo)
- [Flume](/integrations/flume)
- [HomeWizard Energy](/integrations/homewizard)
- [StreamLabs](/integrations/streamlabswater)
- [Suez Water](/integrations/suez_water)
- [Watergate](/integrations/watergate)

If your water meter has a seven-segment display, you can use Home Assistant's built-in [Seven Segments OCR](/integrations/seven_segments) integration to read the digits.
It requires a [camera](/integrations/camera) in Home Assistant pointed at the display.
The integration creates an `image_processing` entity, so you must convert its numeric output to a water sensor with `device_class: water`, a supported volume unit, and `state_class: total` or `total_increasing` before adding it to the Energy dashboard.
If your water monitor uses one of these protocols, use the corresponding integration.

- [Z-Wave](/integrations/zwave_js)
- [Zigbee](/integrations/zha)
- [Matter](/integrations/matter)

Some water monitors also let you control a [shutoff valve](/integrations/valve) or monitor temperature and pressure.

## Individual water devices

Similar to tracking individual energy devices, Home Assistant supports tracking water usage of individual devices.
This feature allows you to monitor water consumption from specific appliances or fixtures in your home, such as washing machines, dishwashers, or individual faucets.

You can create hierarchies of water devices by setting one device as an "upstream device" of another.
This prevents double-counting when you have, for example, a main water meter and individual device meters.
For more details on setting up device hierarchies and preventing double-counting, see the [individual devices documentation](/docs/energy/individual-devices).

## Community-made sensors

### Meter display (using a camera)

You can use a camera to read the numbers on your meter's display.

![How camera based sensors read a meter display](/images/docs/energy/ai-on-the-edge-device.jpg)

- [AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) runs on an ESP32-CAM and sends readings to Home Assistant using MQTT discovery.
- [watermeter](https://github.com/nohn/watermeter) runs in Docker and reads meter images using optical character recognition (OCR) and statistical pattern recognition. It is also available as a [Home Assistant App](/docs/apps-and-integrations).

### Rotating disk (using a light sensor)

The [Muino water meter reader](https://watermeter.muino.nl/) uses ESPHome and a three-phase light sensor to track the rotation of the disk.
If you're building a battery-powered reader, you can use the [Muino light sensor](https://muino.nl/product/3-phase-muino-light-sensor-encoder/).

### Rotating magnet

A proximity sensor detects each pass of the magnet.
Check your meter's specifications to find out how much water each pulse represents.

These ESPHome readers use proximity sensors.

- [S0tool](https://s0tool.nl/) ("Made for ESPHome" approved)
- [Waterlezer dongle](https://smart-stuff.nl/product/esphome-waterlezer-dongle/) (Dutch)
- [Slimme Watermeter Gateway](https://smartgateways.nl/product/slimme-watermeter-gateway/) (Dutch)
- [watermeterkit.nl](https://watermeterkit.nl/) (Dutch)

You can also build your own reader.

- Follow Pieter Brinkman's guide to [build a proximity sensor with ESPHome](https://www.pieterbrinkman.com/2022/02/02/build-a-cheap-water-usage-sensor-using-esphome-home-assistant-and-a-proximity-sensor/).
- [Build a water meter reader](https://www.ztatz.nl/p1-monitor-watermeter/) for the [P1 Monitor](/integrations/p1_monitor) integration.
- [Build an ESPHome reader with a magnetometer](https://github.com/tronikos/esphome-magnetometer-water-gas-meter) using a [QMC5883L](https://esphome.io/components/sensor/qmc5883l/) or [HMC5883L](https://esphome.io/components/sensor/hmc5883l/). The [Flume compatibility guide](https://help.flumewater.com/articles/1618594) can help you identify meters that may work with this approach.

### Culligan water softeners

On compatible Culligan water softeners, [cullAssistant](https://github.com/LelandSindt/cullAssistant) uses ESPHome to read the `DEBUG PORT`.
It reports total usage, flow rate, and the number of gallons remaining until the next recharge.

## Wireless meter readers

If your meter transmits readings wirelessly, choose a receiver and software that support its protocol.

### Wireless M-Bus

If your meter uses [Wireless M-Bus](https://en.wikipedia.org/wiki/Meter-Bus), the [wmbusmeters app for Home Assistant](https://github.com/wmbusmeters/wmbusmeters-ha-addon) can publish readings over MQTT.
The [wmbusmeters project](https://github.com/wmbusmeters/wmbusmeters/) supports several receivers, including RTL-SDR with the [rtl-wmbus library](https://github.com/xaelsouth/rtl-wmbus). You can also build an [ESPHome-based receiver](https://github.com/SzczepanLeon/esphome-components).
For setup tips, see the [community page](https://community.home-assistant.io/t/add-on-request-wmbusmeter/228988).

### Itron EverBlu Cyble Enhanced RF meters

The [everblu-meters-esp8266/esp32](https://github.com/genestealer/everblu-meters-esp8266-improved) project reads these meters using the RADIAN protocol at 433 MHz. It requires an ESP32 or ESP8266 and a CC1101 transceiver and supports MQTT discovery in Home Assistant.
Support for AnyQuest Cyble Enhanced, EverBlu Cyble, and AnyQuest Cyble Basic meters is untested.

### Reading the meter wirelessly via RTL-SDR

{% include energy/rtl_sdr.md %}

## Configuring sensors manually

If you use [MQTT](/integrations/mqtt) or [RESTful](/integrations/rest) to configure a sensor manually, set its `device_class`, `state_class`, and `unit_of_measurement`.

## Viewing your water usage

Once a compatible water consumption sensor is available in Home Assistant, go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %} and add it to the **Energy** dashboard.
Home Assistant then uses long-term statistics from the sensor to calculate and display your water consumption over time.
Use the date controls on the **Energy** dashboard to review usage for different periods.

For cumulative water meters, a sensor with `state_class: total_increasing` can handle meter resets.
When the sensor value drops because a meter resets or is replaced, Home Assistant starts a new meter cycle while keeping the previously accumulated consumption in its long-term statistics.
