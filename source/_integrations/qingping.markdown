---
description: Instructions on how to integrate Qingping devices into Home Assistant.
ha_release: 2022.9
ha_domain: qingping
---

The **Qingping** {% term integration %} lets you monitor [Qingping](https://qingping.co/) environmental sensors directly over Bluetooth Low Energy. No cloud account or hub is required: the devices broadcast their readings and Home Assistant listens passively.

## Use cases

- **Air quality**: combine the CO₂, PM2.5, and PM10 readings of an Air Monitor Lite with automations to ventilate a room and keep particle levels low.
- **Instrument storage**: track temperature and humidity for instruments with the LEE GUITARS Thermo-Hygrometer and get an alert when conditions leave the safe range.
- **Occupancy and access**: use the Motion & Ambient Light Sensor and the Door/Window Sensor for presence-driven lighting and door-open notifications.
- **Multi-room climate**: place Temp RH monitors in several rooms and compare conditions at a glance on a dashboard.

## Supported devices

- [Air Monitor Lite](https://www.qingping.co/air-monitor-lite/overview) (CGDN1)
- [Alarm Clock](https://www.qingping.co/bluetooth-alarm-clock/overview) (CGD1)
- [BT Clock Lite](https://www.qingping.co/bluetooth-clock/overview) (CGC1)
- [CO2 Temp RH](https://www.qingping.co/co2-temp-rh-monitor/overview) (CGP22C)
- [Door/Window Sensor](https://www.qingping.co/door-window-sensor/overview) (CGH1)
- [LEE GUITARS Thermo-Hygrometer](https://www.qingping.co/lee-guitars-thermo-hygrometer/overview) (CGM1)
- [Motion & Ambient Light Sensor](https://www.qingping.co/motion-light-sensor/overview) (CGPR1)
- [Temp RH M](https://www.qingping.co/temp-rh-monitor/overview#mi) (CGG1, CGG3)
- [Temp RH Pro E](https://www.qingping.co/temp-rh-monitor-pro-e/overview) (CGF1W)
- [Temp & RH Monitor Pro](https://www.qingping.co/temp-rh-monitor-pro-s/overview) (CGP23W)
- Qingping Temp RH Baro (CGP1W)

## Prerequisites

This integration requires a working [Bluetooth](/integrations/bluetooth/) setup, either a local Bluetooth adapter or an [ESPHome Bluetooth proxy](/integrations/esphome/).

{% include integrations/config_flow.md %}

The Qingping integration will automatically discover devices once the [Bluetooth](/integrations/bluetooth/) integration is enabled and functional.

## Supported functionality

### Sensors

All devices provide the following diagnostic sensors:

- **Battery**: the device battery percentage.
- **Signal strength**: the Bluetooth signal strength ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)).

Depending on the model, the devices provide the following sensors:

- **Temperature** and **Humidity**: temperature and relative humidity (CGDN1, CGD1, CGC1, CGM1, CGG1, CGG3, CGF1W, CGP23W, CGP1W, CGP22C).
- **Pressure**: the atmospheric pressure (CGP1W).
- **Carbon dioxide**: the CO₂ concentration in ppm (CGDN1, CGP22C).
- **PM2.5** and **PM10**: particulate matter concentrations in µg/m³ (CGDN1).
- **Illuminance**: the ambient light level (CGPR1).

### Binary sensors

Depending on the model, the devices provide the following binary sensors:

- **Motion**: motion detected (CGPR1).
- **Light**: ambient light detected (CGPR1).
- **Door**: a door or window is open (CGH1).
- **Problem**: the door has been left open (CGH1).

## Qingping automation examples

Use the Qingping sensors to react to the air quality and to doors in your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on ventilation when the CO₂ level is high

Turn on the ventilation when the CO₂ level stays above 1000 ppm for 5 minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your CO₂ sensor Carbon dioxide (`sensor.co2_temp_rh_1234_carbon_dioxide`)
  - **Above**: `1000`
  - **For at least**: 5 minutes
- **Action**: Turn on switch
  - **Target**: Ventilation (`switch.ventilation`)

{% details "YAML example for turning on ventilation when the CO₂ level is high" %}

Replace the entity IDs with the ones of your Qingping CO₂ sensor and ventilation switch.

{% example %}
automation: |
  alias: "Ventilate when CO₂ is high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.co2_temp_rh_1234_carbon_dioxide
      above: 1000
      for:
        minutes: 5
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ventilation
{% endexample %}

{% enddetails %}

### Automation: Notifying when a door is left open

Send a notification when a door has been open for 10 minutes.

- **Trigger**: State changed
  - **Entity**: Your door sensor Door (`binary_sensor.door_window_sensor_1234_door`)
  - **To**: Open
  - **For at least**: 10 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The door has been open for 10 minutes.`

{% details "YAML example for a notification when a door is left open" %}

Replace the entity IDs with the ones of your Qingping door sensor and notification device.

{% example %}
automation: |
  alias: "Door left open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_1234_door
      to: "on"
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The door has been open for 10 minutes."
{% endexample %}

{% enddetails %}

## Data updates

The devices broadcast their readings in Bluetooth advertisements, and Home Assistant passively listens for them. Bluetooth-only devices send an advertisement at least once every few seconds, even when running on battery. Devices with Wi-Fi broadcast about once a second while powered over USB. The integration does not poll and never connects to the device, so no data leaves your network and the device battery is not drained by Home Assistant. {% term Entities %} update whenever a new advertisement is received.

On battery, devices with Wi-Fi save power by keeping their radio off most of the time and broadcast only around their scheduled network connections. Their updates arrive in bursts and can be spaced further apart. Once a device has been seen, its entities keep their last value instead of becoming unavailable, and resume updating with the next advertisement. For steady updates over Bluetooth, keep these devices powered over USB.

## Known limitations

The integration is passive and read-only. It reports the values the devices broadcast, but cannot change device settings, alarm thresholds, or display content. Those features require the Qingping app.

The default device name comes from the Bluetooth advertisement. You can change the display name in Home Assistant, but the integration cannot change the name broadcast by the device.

## Troubleshooting

### Device is not discovered

Make sure the device is awake and broadcasting, your Bluetooth adapter or proxy is in range of the device, and the [Bluetooth](/integrations/bluetooth/) integration is set up and working. If the device has Wi-Fi and runs on battery, plug it into power, or press and hold the button on the device to enter pairing mode: it then broadcasts rapidly for about 30 seconds and can be discovered.

### Values stop updating

The device saves battery by pausing broadcasts; entities keep the last value and resume when the next advertisement arrives. If the device has Wi-Fi and runs on battery, plug it into power for steady updates. If values stay stale for a long time, check the device's battery.

### Motion or door events are delayed

Events are delivered in the next advertisement, so a short delay of a few seconds is normal. Longer gaps usually mean the device is out of range.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
