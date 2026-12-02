---
description: Instructions on how to integrate a Cambridge Audio Azur 640R AV receiver via its RS-232 serial port into Home Assistant.
ha_release: 2026.12
ha_domain: cambridgeaudio_rs232
---

The **Cambridge Audio RS-232** {% term integration %} lets you control a [Cambridge Audio](https://www.cambridgeaudio.com/) Azur 640R AV receiver through its RS-232 serial port.

With it, you can include the receiver in a movie-night scene that turns it on and selects the right input, or put it in standby at bedtime so it isn't left on overnight.

## Supported devices

The integration has been tested with the Cambridge Audio Azur 640R AV receiver. Other Cambridge Audio receivers that use the same serial command set may also work but have not been tested.

## Prerequisites

{% include integrations/serial_connected.md %}

- A Cambridge Audio Azur 640R AV receiver with its RS-232 port connected.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Port:
  description: "The serial port connected to your receiver. Select a local serial port or an ESPHome Serial Proxy."
{% endconfiguration_basic %}

There are no additional configuration options after setup.

## Supported functionality

The integration adds a single media player {% term entity %} for the receiver.

The media player supports:

- Turning the receiver on and off.
- Stepping the volume up or down.
- Muting and unmuting.
- Selecting an input source.

## Known limitations

- The receiver does not report its state on its own. The integration can only reflect state changes it makes itself; changes made with the receiver's remote control or front panel are not picked up by Home Assistant.
- The receiver's volume is controlled in relative steps only. The integration does not support setting an exact volume level.
- Tuner presets, bass and treble adjustment, and other advanced receiver settings are not exposed.

## Troubleshooting

### Can't set up the device

#### Symptom: "Failed to connect"

The setup form shows "Failed to connect".

#### Description

Home Assistant could not communicate with the receiver over the selected serial port.

#### Resolution

1. Confirm the receiver is powered on.
2. Check that the correct serial port is selected and that no other software is using it.
3. Check the RS-232 cable and adapter connections.
4. If you use an ESPHome Serial Proxy, check its connection to Home Assistant and the receiver.

### The receiver becomes unavailable

If the serial connection is lost, the entity becomes unavailable and Home Assistant attempts to reconnect. Check the cable, adapter, and ESPHome Serial Proxy connection, if used.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
