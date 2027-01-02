---
description: Instructions on how to integrate BSBLan device into Home Assistant.
ha_release: '0.110'
ha_domain: bsblan
---

The **BSB-LAN** {% term integration %} integrates [BSB-LAN](https://github.com/fredlcore/BSB-LAN) devices into Home Assistant.

BSBLan is a device that is made by `Frederik Holst` and with the help of many other contributors. The board v3 is designed for an Arduino Due with an Ethernet-Shield for web-based controlling of heating systems such as `Elco Thision`, `Brötje` and similar systems. Also available is an ESP32 version of the board.

It can interface with the heating system over Boiler-System-Bus, Local Process Bus, and <abbr title="Punkt-zu-Punkt Schnittstelle">PPS</abbr>. For more information on which systems it supports, take a look at their [documentation](https://docs.bsb-lan.de).

{% include integrations/config_flow.md %}

For authentication, HTTP authentication using a username and password or using a passkey is supported. Use either one.

If your heating system exposes more than one heating circuit, Home Assistant discovers the available circuits automatically during setup. The integration creates one main BSB-LAN device for shared entities, and adds each detected heating circuit as its own device, connected through the main BSB-LAN device, so you can control each zone independently.

If your heating system changes later, for example after you enable an extra circuit in the controller, run the integration's reconfigure flow to let Home Assistant discover the updated circuit list.

## Supported functionality

Depending on your system and the available heating circuits, the following entities are available:

- Button
- Climate
- Diagnostics
- Number
- Sensor
- Water heater

### Device structure

The integration groups entities by device in Home Assistant:

- The main BSB-LAN device contains shared entities, like the **Sync time** button and the outside temperature sensor.
- Each detected heating circuit appears as its own device, connected through the main BSB-LAN device, with its climate entity and temperature sensor.
- If your system supports domestic hot water, it can also appear as its own device, connected through the main BSB-LAN device.

### Buttons

- **Sync time**: Synchronizes the BSB-LAN device time with the current Home Assistant time. Use it when your device's time drifts or doesn't match Home Assistant's time.

The **Sync time** button appears under the **Configuration** section of the device page, not on your dashboards by default. You can also trigger the same synchronization programmatically using the `bsblan.sync_time` action, such as in a daily automation.

### Climate

- Home Assistant creates one climate entity for each detected heating circuit.
- These appear in Home Assistant as **Heating circuit 1** and **Heating circuit 2**, depending on what your system exposes.
- Each heating circuit has its own device, connected through the main BSB-LAN device.

The target temperature is the setpoint the controller uses right now. The mode and preset set which setpoint that is:

- **Auto**: The heating circuit follows its time program. The preset shows whether the comfort or reduced level is in effect.
- **Heat** with the **Comfort** preset: The heating circuit heats to the comfort setpoint until you change the mode or preset.
- **Heat** with the **Eco** preset: The heating circuit heats to the reduced setpoint until you change the mode or preset.
- **Off**: The heating circuit only heats to protect against frost. Selecting a preset switches it to **Heat**.

In **Auto** mode, selecting a preset overrides the time program until its next switch point.

In **Heat** mode, changing the target temperature changes the comfort setpoint, or the reduced setpoint when the **Eco** preset is active. In **Auto** and **Off** modes, the controller decides the setpoint, so changing the target temperature has no effect. To change the temperatures that **Auto** mode uses, change the [comfort and reduced temperatures](#numbers) of the heating circuit.

Presets aren't available for controllers connected over PPS.

### Water heater

- If your heating system exposes domestic hot water controls, Home Assistant creates a water heater entity for it.
- The water heater entity has its own device, connected through the main BSB-LAN device.
- The target temperature is the hot water setpoint the controller uses right now, the nominal or the reduced one depending on its release program. Changing it changes that setpoint.
- When the water heater is off, the target temperature shows the frost protection setpoint, and changing it does nothing.

### Numbers

Home Assistant creates number entities for the setpoints of each heating circuit and of the domestic hot water. They appear under the **Configuration** section of the heating circuit or domestic hot water device page.

- **Comfort temperature** and **Reduced temperature**: the setpoints a heating circuit uses during the comfort and reduced periods of its time program.
- **Nominal temperature** and **Reduced temperature**: the setpoints of the domestic hot water.

You can change a setpoint at any time, even when the controller is not using it right now. The reduced setpoint can't be higher than the comfort or nominal one, so Home Assistant refuses a change that would break this order.

A number entity only appears if your controller exposes that setpoint.

### Sensors

The following sensors are available, depending on your heating system:

- Temperature, one for each heating circuit
- Outside temperature
- Total Energy (disabled by default)

To use the **Total Energy** sensor, [enable the entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) in Home Assistant.

{% note %}
The **Total Energy** sensor is not real-time. It updates in 1 kWh steps, so the value changes only after another 1 kWh has been used.
{% endnote %}

{% include integrations/actions.md %}

## Setting a weekday and weekend schedule

This example sets different schedules for weekdays and weekends. Each day can have multiple time slots.
Replace `abc123device456` with the device ID of your BSB-LAN device. To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your BSB-LAN device: the device ID is the last part of the page address.

```yaml
action: bsblan.set_hot_water_schedule
target:
  device_id: abc123device456
data:
  monday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  tuesday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  wednesday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  thursday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  friday_slots:
    - start_time: "06:00:00"
      end_time: "08:00:00"
    - start_time: "17:00:00"
      end_time: "21:00:00"
  saturday_slots:
    - start_time: "08:00:00"
      end_time: "22:00:00"
  sunday_slots:
    - start_time: "08:00:00"
      end_time: "22:00:00"
```

For more documentation of the BSBLan device, check the [manual](https://docs.bsb-lan.de).

To see a more detailed listing of the reported systems which are successfully used with BSB-LAN, please follow the corresponding link:

[Supported heating systems](https://docs.bsb-lan.de/supported_heating_systems.html)

The integration is tested with the stable firmware version `5.0.16-20250525002819`. A newer firmware version may not work because the API could have changed. For autodiscovery, use the latest release: [release 5.0](https://github.com/fredlcore/bsb-lan/releases/tag/v5.0).

## BSB-LAN automation examples

Use the BSB-LAN actions to adjust your heating system to the season. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Set the winter hot water schedule

When the season changes to winter, set the hot water schedule for the winter months.

- **Trigger**: State changed
  - **Entity**: Season (`sensor.season`)
  - **To**: Winter
- **Action**: Set hot water schedule
  - **Device**: Your BSB-LAN device, using the template from the YAML example
  - **Monday time slots** to **Sunday time slots**: The time slots from the YAML example

{% details "YAML example for the winter hot water schedule" %}

Replace `water_heater.bsblan_hot_water` with the entity ID of your BSB-LAN water heater.

{% example %}
automation: |
  alias: "Set hot water schedule - winter"
  triggers:
    - trigger: state
      entity_id: sensor.season
      to: "winter"
  actions:
    - action: bsblan.set_hot_water_schedule
      target:
        device_id: "{{ device_id('water_heater.bsblan_hot_water') }}"
      data:
        monday_slots:
          - start_time: "05:00:00"
            end_time: "08:30:00"
          - start_time: "16:00:00"
            end_time: "23:00:00"
        tuesday_slots:
          - start_time: "05:00:00"
            end_time: "08:30:00"
          - start_time: "16:00:00"
            end_time: "23:00:00"
        wednesday_slots:
          - start_time: "05:00:00"
            end_time: "08:30:00"
          - start_time: "16:00:00"
            end_time: "23:00:00"
        thursday_slots:
          - start_time: "05:00:00"
            end_time: "08:30:00"
          - start_time: "16:00:00"
            end_time: "23:00:00"
        friday_slots:
          - start_time: "05:00:00"
            end_time: "08:30:00"
          - start_time: "16:00:00"
            end_time: "23:00:00"
        saturday_slots:
          - start_time: "07:00:00"
            end_time: "23:00:00"
        sunday_slots:
          - start_time: "07:00:00"
            end_time: "23:00:00"
{% endexample %}

{% enddetails %}

### Automation: Set the summer hot water schedule

When the season changes to summer, set the hot water schedule for the summer months.

- **Trigger**: State changed
  - **Entity**: Season (`sensor.season`)
  - **To**: Summer
- **Action**: Set hot water schedule
  - **Device**: Your BSB-LAN device, using the template from the YAML example
  - **Monday time slots** to **Sunday time slots**: The time slots from the YAML example

{% details "YAML example for the summer hot water schedule" %}

Replace `water_heater.bsblan_hot_water` with the entity ID of your BSB-LAN water heater.

{% example %}
automation: |
  alias: "Set hot water schedule - summer"
  triggers:
    - trigger: state
      entity_id: sensor.season
      to: "summer"
  actions:
    - action: bsblan.set_hot_water_schedule
      target:
        device_id: "{{ device_id('water_heater.bsblan_hot_water') }}"
      data:
        monday_slots:
          - start_time: "06:00:00"
            end_time: "07:00:00"
          - start_time: "18:00:00"
            end_time: "20:00:00"
        tuesday_slots:
          - start_time: "06:00:00"
            end_time: "07:00:00"
          - start_time: "18:00:00"
            end_time: "20:00:00"
        wednesday_slots:
          - start_time: "06:00:00"
            end_time: "07:00:00"
          - start_time: "18:00:00"
            end_time: "20:00:00"
        thursday_slots:
          - start_time: "06:00:00"
            end_time: "07:00:00"
          - start_time: "18:00:00"
            end_time: "20:00:00"
        friday_slots:
          - start_time: "06:00:00"
            end_time: "07:00:00"
          - start_time: "18:00:00"
            end_time: "20:00:00"
        saturday_slots:
          - start_time: "08:00:00"
            end_time: "21:00:00"
        sunday_slots:
          - start_time: "08:00:00"
            end_time: "21:00:00"
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} the BSB-LAN device every 12 seconds for state and sensor values, and every 5 minutes for the domestic hot water settings.
Each schedule is read at startup and again after Home Assistant writes that schedule.
The **Get heating schedule** and **Get hot water schedule** actions read the current schedule from the device when you run them.
