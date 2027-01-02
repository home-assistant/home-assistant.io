---
description: Instructions on how to connect your GoodWe Inverter to Home Assistant.
ha_release: 2022.2
ha_domain: goodwe
related:
  - docs: /integrations/modbus/
    title: Modbus
---

The **GoodWe** {% term integration %} will poll a [GoodWe](http://www.goodwe.com/) solar inverter over the local network and present its runtime values as sensors in Home Assistant.

It works with GoodWe ET, EH, BT, BH, ES, EM, DT, MS, D-NS, XS and BP families of inverters. Different inverter families/models expose different sets of sensors, the newer models have usually broader support.

{% note %}
If you can't communicate with the inverter even though your model is listed above, ensure the Modbus TCP option is enabled on the communication dongle. It is also possible you have an old ARM firmware version. You should ask manufacturer support to upgrade your ARM firmware (not just inverter firmware) to be able to communicate with the inverter via UDP.

It may work on other inverter families as well, as long as they listen on UDP port 8899 and respond to one of the supported communication protocols. In general, if you can communicate with the inverter via an official mobile application (PvMaster, SolarGo), it is very likely the integration will work too.
{% endnote %}

{% include integrations/config_flow.md %}

## Energy dashboard

The plugin provides several values suitable for the energy dashboard.
The best supported are the inverters of ET/EH families, where the sensors `Meter Total Energy (export)`, `Meter Total Energy (import)`, `Total PV Generation`, `Total Battery Charge` and `Total Battery Discharge` are the most suitable for the dashboard measurements and statistics.

For the other inverter families, if such sensors are not directly available by the inverter, they can be calculated from existing sensors. [Template Sensor](/integrations/template/) can be used to separate buy and sell power values and [Riemann Sum](/integrations/integration/) can be used to convert these instant power (W) values into cumulative energy values (Wh), which then can be used within the energy dashboard.

## Fast charging

Fast charging (called **Immediate charge to battery** in the SolarGo app) charges the battery right away, also from the grid, until a target state of charge is reached. This is useful, for example, to charge the battery when grid energy is cheap.

You can find the following fast charging entities on the device page, under **Configuration**:

- **Fast charging**: A switch that starts (on) and stops (off) fast charging.
- **Fast charging target SoC**: The battery state of charge (SoC), in %, at which fast charging stops. The value must be higher than the battery's current state of charge, or the inverter rejects it.
- **Fast charging power**: The power used for fast charging (in % of the inverter's rated power).

These entities are available on ET, EH, BT, BH, ES, EM, and BP inverters with ARM firmware 19 or newer. The **Fast charging power** entity is only available on ET, EH, BT, and BH inverters.

{% note %}
Fast charging can draw a lot of power from the grid. If your inverter has the **Fast charging power** entity, start with a lower value to check how your installation behaves.
{% endnote %}

For an example, see the [automation that charges the battery at night](#automation-charge-the-battery-at-night).

## Inverter polling interval

The integration will poll the inverter for new values every 10 seconds. If you wish to receive fresh inverter data less (or more) frequently, you can disable the automatic refresh in the integration's system options (Enable polling for updates) and create your own automation with your desired polling frequency. For an example, see the [GoodWe Inverter automation examples](#goodwe-inverter-automation-examples).

{% note %}
It has been observed in some rare situations that frequent polling conflicts with updates to the Goodwe SEMS cloud portal and do not receive any updates anymore. Reducing polling frequency to 30 seconds or 1 minute seems to help in such cases.
{% endnote %}

For more detailed steps on how to define a custom polling interval, follow the procedure below.

### Defining a custom polling interval

{% include common-tasks/define_custom_polling.md %}

## GoodWe Inverter automation examples

Use automations to charge the battery when energy is cheap, or to poll your inverter at your own interval. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Charge the battery at night

Charge the battery from the grid while energy is cheap. This automation starts fast charging every night at 02:00, at half of the inverter's rated power, and the inverter stops charging when the battery reaches 90%.

- **Trigger**: Time
  - **At time**: `02:00`
- **Action**: Set number value
  - **Target**: GoodWe Fast charging target SoC (`number.goodwe_fast_charging_target_soc`)
  - **Value**: `90`
- **Action**: Set number value
  - **Target**: GoodWe Fast charging power (`number.goodwe_fast_charging_power`)
  - **Value**: `50`
- **Action**: Turn on switch
  - **Target**: GoodWe Fast charging (`switch.goodwe_fast_charging`)

If your inverter does not have the **Fast charging power** entity, leave out the action that sets it.

If the battery is already at 90% or higher when the automation runs, the inverter rejects the target and fast charging doesn't start.

{% details "YAML example for charging the battery at night" %}

Replace the entity IDs with the ones of your inverter.

{% example %}
automation: |
  alias: "Charge the battery at night"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: number.set_value
      target:
        entity_id: number.goodwe_fast_charging_target_soc
      data:
        value: 90
    # Leave out this action if your inverter does not have this entity
    - action: number.set_value
      target:
        entity_id: number.goodwe_fast_charging_power
      data:
        value: 50
    - action: switch.turn_on
      target:
        entity_id: switch.goodwe_fast_charging
{% endexample %}

{% enddetails %}

### Automation: Poll the inverter every 30 seconds

Update the inverter data every 30 seconds. Turn off the default polling first, as described in [Defining a custom polling interval](#defining-a-custom-polling-interval).

- **Trigger**: Time pattern
  - **Seconds**: `/30`
- **Action**: Update entity
  - **Entities to update**: Your inverter's PV power sensor (`sensor.ppv`)

{% details "YAML example for polling the inverter" %}

Replace the entity ID with the one of a sensor of your inverter.

{% example %}
automation: |
  alias: "GoodWe inverter data polling"
  triggers:
    - trigger: time_pattern
      seconds: "/30"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.ppv
{% endexample %}

{% enddetails %}
