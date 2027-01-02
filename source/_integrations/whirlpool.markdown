---
description: Instructions on how to integrate Whirlpool appliances with Home Assistant.
ha_release: '2022.10'
ha_domain: whirlpool
---

The **Whirlpool Appliances** {% term integration %} allows you to connect Whirlpool, Maytag, KitchenAid, and Consul appliances to Home Assistant.

## Supported devices

The following appliances are confirmed to be working, but other models may also work.

Air conditioners:

- Whirlpool SPIW309A2WF
- Whirlpool SPIW312A2WF
- Whirlpool SPIW409A2WF

Washers:

- Whirlpool WTW6120HW2
- Whirlpool WTW8127LW1
- Whirlpool WFW5720RR0
- Maytag MFW7020RF0
- Maytag MHW8630HW0
- Maytag MTW7205RF1
- Maytag MTW7205RR0

Dryers:

- Whirlpool WGD8127LW3
- Maytag MED6205RW0
- Maytag MED7205RW0
- Maytag MGD7020RF0
- Maytag MGD7205RR0
- Maytag YMED7205RF0

Ovens and ranges:

- Whirlpool 859991569260
- Whirlpool WFE975H0HZ

## Prerequisites

- Valid Whirlpool (or related brand) account credentials.
- Registered appliances in the official Whirlpool (or related brand) mobile app.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "The username of your Whirlpool (or related brand) account."
Password:
    description: "The password of your Whirlpool (or related brand) account."
Region:
    description: "The region in which your account is registered."
Brand:
    description: "The brand of the mobile app. It may or may not be the same brand as the appliances."
{% endconfiguration_basic %}

## Supported functionality

This {% term integration %} maps appliances to entities in Home Assistant. A single appliance may be represented by one or more entities.

- [Binary Sensor](#binary-sensor)
- [Button](#button)
- [Climate](#climate)
- [Light](#light)
- [Number](#number)
- [Select](#select)
- [Sensor](#sensor)
- [Switch](#switch)

### Binary sensor

The binary sensor platform provides the following functionality:

- state of the washer/dryer machine door (open/closed)

### Button

The button platform provides the following functionality:

- stop the current cooking program for an oven cavity

### Climate

The `whirlpool` climate platform integrates Whirlpool air conditioning systems into Home Assistant, allowing control of the appliance through the user interface. The current inside temperature is also displayed on the thermostat card.

The following actions are also available:

- [**set_hvac_mode**](/integrations/climate/#action-set-hvac-mode) (`off`, `heat`, `cool`, `fan_only`)
- [**target temperature**](/integrations/climate/#action-set-temperature)
- [**turn on/off**](/integrations/climate/#action-turn-on)
- [**fan mode**](/integrations/climate/#action-set-fan-mode) (`low`, `medium`, `high`)
- [**swing mode**](/integrations/climate/#action-set-swing-mode) (`off`, `horizontal`)

### Light

The light platform provides the following functionality:

- turn an oven cavity light on or off

Ovens with two cavities have separate light entities for the upper and lower cavity.

### Number

The number platform provides the following entity for ovens:

- **Target temperature**: Sets the target temperature for an oven cavity, keeping the current cooking mode.

{% important %}
If the oven is idle, setting the target temperature starts a bake cycle at the set temperature.
{% endimportant %}

### Select

The select platform provides the following entity for refrigerators:

- **Temperature level**: Sets the temperature level of the refrigerator. The available options are `-4 °C`, `-2 °C`, `0 °C`, `3 °C`, and `5 °C`.

The select platform provides the following entity for ovens:

- **Cook mode**: Sets the cook mode of an oven cavity, keeping the current target temperature. Selecting `Standby` turns the oven off by stopping the current cook.

### Sensor

The `whirlpool` sensor platform integrates Whirlpool Washer and Dryer systems into Home Assistant, allowing views of the machine state, time remaining, and the "wash & go" tank fill status as sensors for each device.

### Switch

On the air conditioner's device page, you can turn the following modes on or off. Home Assistant only shows switches that your model supports.

- **Turbo mode** helps the room reach the target temperature faster.
- **Eco mode** reduces energy use.
- **Quiet mode** reduces fan noise.

Some models turn off **Eco mode** when you enable **Turbo mode**, and vice versa. If the air conditioner rejects a change, check the current operating mode. For example, your model may require you to turn off **Turbo mode** before enabling **Quiet mode**, or switch to heating or cooling before enabling **Eco mode**.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
