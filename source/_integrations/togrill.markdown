---
description: Control and monitor your ToGrill compatible BBQ thermometers.
ha_release: '2025.9'
ha_domain: togrill
---

The **ToGrill** {% term integration %} allows you to connect your ToGrill compatible Bluetooth grill thermometer.

{% tip %}

The recommended way to connect the device to Home Assistant is by using an [ESPHome Bluetooth Proxy](https://esphome.io/projects/?type=bluetooth), as they provide the best experience.

{% endtip %}

{% include integrations/config_flow.md %}

Home Assistant will display a list of addresses of the available desks, and you just need to select the one you want to add. Repeat the process to add more than one desk.

{% note %}
When the Home Assistant integration is active, it will take exclusive control over the device and block access by other controllers like the standard smart phone applications.
{% endnote %}

## Known working devices

Many ToGrill compatible devices exist from many different vendors. Only a subset has been tested successfully. These are known to work. Other detected devices may work or may not work as expected.

| Device                           | Model  |
|----------------------------------|--------|
| Rubicson - BBQ probe thermometer | Pro-05 |
| MostEssential - BBQ thermometer  | AT-02  |

## Events

**Event**: The most recently triggered alarm or event on the probe. The following event types are expected:

- `ambient_cool_down` - The ambient temperature returned to normal.
- `ambient_low_temp` - The ambient temperature is too low.
- `ambient_over_heat` - The ambient temperature is too high.
- `device_high_temp` - Internal temperature too high.
- `device_low_power` - Power is low.
- `ignition_failure` - Ignition failed.
- `probe_above_maximum` - Temperature is above the allowed range.
- `probe_acknowledge` - Temperature probe alarm was acknowledged by user.
- `probe_alarm` - Temperature has reached it's set temperature target.
- `probe_below_minimum` - Temperature is below the allowed range.
- `probe_disconnected` - Probe disconnected from device.
- `probe_timer_alarm` - Timer alarm triggered (Note. some device will instead trigger `probe_alarm`).

## Sensors

**Temperature**: The current temperature of the given temperature probe
**Battery**: The current battery level of the device.
**Estimated done**: The estimated time when the given probe reaches its target temperature. It is unknown when no target temperature is set, or while the probe is still collecting temperature history. Once the target is reached, it shows when that happened. The estimate only updates when it changes by more than a minute.
**Cook phase**: The current phase of the cook for the given probe:

- `collecting` - The probe has too little temperature history for an estimate yet.
- `steady` - The temperature is not changing, such as a probe not inserted into anything.
- `cooling` - The temperature is falling, such as a probe removed from the food.
- `warming_up` - The temperature is rising faster and faster, such as just after the food is put on the grill.
- `heating` - The temperature is rising at a steady or slowing rate towards the target.
- `stall` - The temperature has stopped rising well below the target.
- `done` - The target temperature has been reached.

{% tip %}

The estimate assumes a steady cooking temperature. Opening the lid, changing the heat, or moving the probe makes it less accurate until it has collected a few minutes of new temperature readings.

{% endtip %}

## Select

**Grill type**: The meat that is currently being measured.
**Taste**: The taste wanted when finished.

## Numbers

**Target temperature**: The target temperature of the given temperature probe. Set value to 0 to disable target alarm.
**Minimum temperature**: The minimum temperature the grill probe is allowed to reach. Set value to 0 to disable target alarm.
**Maximum temperature**: The maximum temperature the grill probe is allowed to reach. Set value to 0 to disable target alarm.
**Ambient target temperature**: The target temperature of the ambient sensor, on devices that have one. Set value to 0 to disable target alarm.
**Ambient minimum temperature**: The minimum temperature the ambient sensor is allowed to reach. Set value to 0 to disable target alarm.
**Ambient maximum temperature**: The maximum temperature the ambient sensor is allowed to reach. Set value to 0 to disable target alarm.
**Timer**: A countdown timer, in minutes, for the given probe. The device sounds an alarm when it reaches zero. Set value to 0 to stop the timer.
**Alarm interval**: The interval in minutes between successive alarms.

{% tip %}

**Target temperature** and the **Minimum temperature** / **Maximum temperature** are exclusive, and will disable the other setting when set on same probe. The same applies to the ambient settings.

{% endtip %}

## Buttons

**Silence alarm**: Acknowledges an active alarm, silencing the device's buzzer for both temperature and timer alarms. The alarm targets themselves are not changed.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
