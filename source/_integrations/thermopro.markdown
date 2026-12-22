---
description: Instructions on how to integrate ThermoPro devices into Home Assistant.
ha_release: 2022.9
ha_domain: thermopro
---

Integrates [ThermoPro](https://buythermopro.com/) devices into Home Assistant.

## Supported devices

- [TP357 Bluetooth Indoor Thermometer Hygrometer](https://buythermopro.com/products/tp357-bluetooth-hygrometer-thermometer)
- [TP358 Bluetooth Indoor Thermometer Hygrometer](https://buythermopro.com/products/tp358-bluetooth-indoor-thermometer-hygrometer)
- [TP359 Bluetooth Indoor Thermometer Hygrometer](https://buythermopro.com/products/tp359-bluetooth-indoor-hygrometer-thermometer)
- [TP393 Bluetooth Indoor Thermometer Hygrometer](https://device.report/manual/3622300)
- [TP960 TempSpike Bluetooth Meat Thermometer](https://buythermopro.com/products/tp960-tempspike-bluetooth-meat-thermometer)
- [TP962 Twin TempSpike Bluetooth Meat Thermometer](https://buythermopro.com/products/tp962-twin-tempspike-bluetooth-meat-thermometer)
- [TP970 TempSpike Plus Bluetooth Meat Thermometer](https://buythermopro.com/products/tp970-tempspike-plus-bluetooth-meat-thermometer)

The ThermoPro integration will automatically discover devices once the [Bluetooth](/integrations/bluetooth) integration is enabled and functional.

{% include integrations/config_flow.md %}

## Buttons

These {% term actions %} allow one to set the time on supported devices (TP358, TP393) via Home Assistant.

### Button `Set Date&Time`

Sets the date & time on target devices to the system time in 24-hour notation.
The device is capable of showing 12-hour notation (AM/PM) but setting this is currently not implemented.

## ThermoPro automation examples

Use the ThermoPro buttons to keep the clock of your thermometer right. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Setting the date and time every day

Set the date and time of the thermometer every day at 03:03:03.

- **Trigger**: Time
  - **At time**: `03:03:03`
- **Action**: Press button
  - **Target**: Your thermometer Set date & time (`button.tp_358_xxxx_your_device_set_date_time`)

{% details "YAML example for setting the date and time every day" %}

Replace the entity ID with the one of the **Set date & time** button of your thermometer.

{% example %}
automation: |
  alias: "Set the thermometer date and time"
  triggers:
    - trigger: time
      at: "03:03:03"
  actions:
    - action: button.press
      target:
        entity_id: button.tp_358_xxxx_your_device_set_date_time
{% endexample %}

{% enddetails %}
