---
description: Instructions on how to integrate your Acaia smart coffee scale with Home Assistant.
ha_release: 2024.12
ha_domain: acaia
---

The **Acaia** {% term integration %} allows you to control [Acaia](https://acaia.co/) scales through Home Assistant.

If your machine is within Bluetooth range to your Home Assistant host and the [Bluetooth](/integrations/bluetooth) integration is fully loaded, the scale should be discovered automatically. If you are configuring the device manually, your scale needs to be turned on during setup.

Once the integration is set up, Home Assistant will try to connect to your scale every 15 seconds. This means there is sometimes a small delay between you turning the scale on and Home Assistant connecting to it. Because the scale only runs its own auto-off timer while nothing is connected to it, a permanent connection keeps it from turning off by itself. Use the **Idle disconnect timeout** option to change this.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "The Bluetooth device that is your scale."
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Idle disconnect timeout:
  description: "Minutes without a weight change after which Home Assistant disconnects from the scale, so the scale can turn itself off. Set to `0` (the default) to stay connected."
{% endconfiguration_basic %}

## Available platforms & entities

### Binary sensors

- **Timer running**: Whether the timer is currently running on the scale

### Buttons

- **Tare**: Tares the scale.
- **Reset timer**: Resets the timer. If the timer is running, it will continue to run.
- **Start/stop timer**: Starts or stops the timer, depending on whether the timer is currently running. Does not reset, but continue the timer.

### Sensors

- **Battery**: Current battery level of the scale.
- **Volume flow rate**: Calculates the current flow rate (in mL/s) while brewing.
- **Weight**: The weight currently shown on the scale.

## Supported devices

The following devices have been tested successfully with this integration:

- Lunar
- Pyxis
- Pearl
- Pearl S

If you have successfully tested this integration with another Acaia model, please let us know by enhancing this documentation, or by opening an issue in GitHub.

## Possible use-cases

This integration can be used in combination with integrations for smart coffee machines, such as the [La Marzocco integration](/integrations/lamarzocco/) integration.
It could also be used to display the weight on secondary displays when brewing on a Pyxis or Lunar where you cannot see the display.

## Acaia automation examples

Use the Acaia entities to automate your coffee routine. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Tare and start the timer when a brew starts

When a brew starts on your machine, tare the scale, reset the timer, and start the timer on the scale.

- **Trigger**: State changed
  - **Entity**: LM001234 Brewing active (`binary_sensor.lm001234_brewing_active`)
  - **From**: Off
  - **To**: On
- **Action**: Press button
  - **Target**: Lunar Tare (`button.lunar_tare`)
- **Action**: Press button
  - **Target**: Lunar Reset timer (`button.lunar_reset_timer`)
- **Action**: Press button
  - **Target**: Lunar Start/stop timer (`button.lunar_start_stop_timer`)

{% details "YAML example for starting the timer when a brew starts" %}

Replace the entity IDs with the ones of your Acaia scale and coffee machine.

{% example %}
automation: |
  alias: "Start timer on scale"
  triggers:
    - trigger: state
      entity_id: binary_sensor.lm001234_brewing_active
      from: "off"
      to: "on"
  actions:
    - action: button.press
      target:
        entity_id: button.lunar_tare
    - action: button.press
      target:
        entity_id: button.lunar_reset_timer
    - action: button.press
      target:
        entity_id: button.lunar_start_stop_timer
{% endexample %}

{% enddetails %}

## Letting the scale turn off automatically

Acaia scales only run their auto-off timer while no device is connected to them over Bluetooth. By default, Home Assistant stays connected at all times, so the scale never turns itself off and its battery drains even when it is not in use.

To change this, set the **Idle disconnect timeout** option to a number of minutes. Once the weight hasn't changed for that long, Home Assistant disconnects and leaves the scale alone until it turns itself off. It reconnects within about 15 seconds of the scale being turned on again.

If you want to use the scale again before it has turned itself off, turn it off for more than 30 seconds and then back on. Reloading the integration also reconnects it.

## Known limitations

- While this integration is configured for your device, you won't be able to use the official app, as only one connection at a time is supported.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}

## Troubleshooting

{% details "Device not discovered or found" %}

Make sure your scale is turned on and in Bluetooth range to your Home Assistant instance. [ESPHome Bluetooth Proxies](https://esphome.io/components/bluetooth_proxy/) are a great way to increase the range if your instance is too far away. Turn on debug settings in the acaia integration and check your logs.
{% enddetails %}
