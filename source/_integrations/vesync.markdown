---
description: Instructions on how to set up VeSync devices with Home Assistant.
ha_release: 0.66
ha_domain: vesync
---

The **VeSync** {% term integration %} enables you to control a wide variety of Levoit devices connected to the VeSync App. Currently this integration supports most bulbs, fans, air purifiers, switches, outlets, humidifers and select air fryers.

The devices must be added to the VeSync App before this {% term integration %} can discover them.

The following platforms are supported:

- **binary sensor**
- **button**
- **fan**
- **humidifier**
- **light**
- **number**
- **select**
- **sensor**
- **switch**
- **update**

## Supported devices

This {% term integration %} supports devices controllable by the VeSync App. The following devices are supported by this {% term integration %}. This list may not be exhaustive as devices have multiple model numbers within this.

### Bulbs
- Etekcity WiFi Dimmable LED Bulb (ESL100)
- Etekcity WiFi Dimmable and Tunable White LED Bulb (ESL100CW)

### Wall switches

- Etekcity In Wall Smart Switch (EWSL01-USA)
- Etekcity Wifi Dimmer Switch (ESD16)
- Etekcity Wifi Dimmer Switch (ESWD16)

### Outlet plugs

- Etekcity 7 Amp US outlet - ESW01-USA (Round)
- Etekcity 10 Amp US outlet - ESW10-USA (Round)
- Etekcity 10 Amp EU outlet - ESW10-EU (Round)
- Etekcity 15 Amp US outlet - ESW15-USA (Rectangular)
- Etekcity 2 Plug Outdoor Outlet - ESO15-TB

### Fans

- Core 200S: Smart True HEPA Air Purifier
- Core 300S: Smart True HEPA Air Purifier
- Core 400S: Smart True HEPA Air Purifier
- Core 600S: Smart True HEPA Air Purifier
- EverestAir: Smart Air Purifier
- Vital 100S Smart True HEPA Air Purifier (LAP-V102S-WUS) 
- Vital 200S Smart True HEPA Air Purifier (LAP-V201S-WUS)
- LEVOIT Smart Wifi Air Purifier (LV-PUR131S)
- LEVOIT Smart Tower Fan (LTF-F422S-WUS)

### Humidifiers

- Classic200S: Classic 200S Smart Ultrasonic Cool Mist Humidifier
- Classic300S: Classic 300S Ultrasonic Smart Humidifier
- OasisMist 4.5L Smart Humidifier (LUH-O451S-WEU)
- OasisMist 1000S Smart Ultrasonic Cool Mist Tower Humidifier (LUH-M101S-WUS)
- Superior6000S: Superior 6000S Smart Evaporative Humidifier

### Air Fryers

- Cosori 3.7 and 5.8 Quart Air Fryer
- Cosori TurboBlaze 6 Quart Air Fryer
- Cosori Dual Blaze 6.8 Quart Air Fryer
- Cosori Twinfry Dual Air Fryer
- Cosori Turbo Tower Pro Smart Air Fryer

## Prerequisite

Before you can use this {% term integration %}, all devices must be registered with the
VeSync App. Once registration is complete, continue with the steps described in
the configuration section below.

{% include integrations/config_flow.md %}

## Data updates

The integration {% term polling polls %} the VeSync cloud every 60 seconds. The weekly, monthly, and yearly energy use of outlets is fetched every 6 hours. Firmware updates are checked when the integration starts and then once every 24 hours. New devices added to your VeSync account are picked up once an hour and added to Home Assistant automatically.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

{% include integrations/actions.md %}

## Power & energy sensors

Many VeSync outlets support power & energy monitoring. This data is exposed as sensor entities alongside the outlet
itself. Note that prior versions of the {% term integration %} exposed these as state attributes on the outlet switch {% term entity %}.

| Sensor                                    | Description                                                             | Example |
| ------------------------------------------|-------------------------------------------------------------------------|---------|
| `sensor.<outlet name>_current_power`      | The present power consumption of the switch in watts                    | 7.89    |
| `sensor.<outlet name>_energy_use_today`   | The kilowatt hours used by the switch during the previous 24 hours      | 0.12    |
| `sensor.<outlet name>_voltage`            | The present voltage of the switch in Volts as a diagnostic sensor       | 120.32  |
| `sensor.<outlet name>_energy_use_weekly`  | Total energy usage for week starting from Monday 12:01AM in kWh         | 14.74   |
| `sensor.<outlet name>_energy_use_monthly` | Total energy usage for month starting from 12:01AM on the first in kWh  | 52.30   |
| `sensor.<outlet name>_energy_use_yearly`  | Total energy usage for year start from 12:01AM on Jan 1 in kWh          | 105.25  |

## Fan & air quality sensors
All VeSync air purifiers expose the remaining filter lifetime, and some also expose air quality measurements.

| Sensor                  | Description                                                                            | Example   |
| ----------------------- | -------------------------------------------------------------------------------------- | --------- |
| `filter_life`           | Remaining percentage of the filter. (LV-PUR131S, Core200S/300s/400s/600s/EverestAir)   | 142       |
| `air_quality`           | The current air quality reading. (LV-PUR131S, Core300s/400s/600s)                      | excellent |
| `pm2_5`                 | The current air quality reading. (Core300s/400s/600s/EverestAir)                       | 8         |
| `pm1`                   | The current PM1 reading in µg/m³ (purifiers that measure it).                          | 5         |
| `pm10`                  | The current PM10 reading in µg/m³ (purifiers that measure it).                         | 12        |

| Switch                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `display`               | Display On or Off                                                                  | On        |
| `mute`                  | Mutes the sounds the device makes. Only available on fans that support muting.     | On        |
| `light_detection`       | Light detection On or Off. When on, the purifier responds to the light level in the room. (Vital 200S, EverestAir) | On        |
| `child_lock`            | Child lock On or Off                                                               | Off       |

| Button                  | Description                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `reset_filter`          | Resets the filter life to 100%. Press it after replacing the filter. (Core 200S)   |

## Fan exposed attributes

VeSync air purifiers will expose the following details depending on the features supported by the model:

| Attribute               | Description                                                                       | Example         |
| ----------------------- | --------------------------------------------------------------------------------- | --------------- |
| `mode`                  | The current mode the device is in. (LV-PUR131S, Core200S/300s/400s)               | manual          |
| `oscillating`           | If the fan is currently oscillating                                               | True            |
| `active_time`           | The number of seconds since the device has been in a non-off mode. (LV-PUR131S)   | 1598            |
| `display_status`        | The current status of the display.                                                | on              |
| `night_light`           | The current status of the night light (Core200S/Core400s)                         | off             |
| `child_lock`            | The current status of the child lock (Core200S/300s/400s)                         | off             |

| Select                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `night_light_level`     | Night light brightness level (Values: off, dim, on).                               | off       |

## Humidifier

Sensors and settings exposed by VeSync humidifiers.

On humidifiers with a color night light, the **Night light** entity provides on/off, brightness, and color controls. You can control the night light while mist output is off.

The OasisMist 4.5L has a minimum light brightness of 40%, so its night light cannot dim below that level.

| Sensor                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `humidity`              | Current humidity (in %)                                                            | 35        |
| `temperature`           | Current temperature (Superior6000S)                                                | 68        |
| `drying_end_time`       | When the current wick drying cycle will finish; unknown when not drying. Only available on humidifiers that support drying mode. | 2026-11-16 12:27:44 |

| Number                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `mist_level`            | Mist level intensity (Range: 1-9, Step: 1). Only available in manual mode.         | 1         |

| Select                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `night_light_level`     | Night light brightness level (Values: off, dim, bright).                           | off       |

| Switch                  | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `display`               | Display On or Off                                                                  | On        |
| `auto_off_config`       | Auto turn off when humidity target exceeded, resume when below target              | On        |
| `drying_mode_power_off` | Enable drying mode while power is off. Only available on humidifiers that support drying mode. | On        |


## Binary Sensors

| Binary Sensor           | Description                                                                        | Example   |
| ----------------------- | ---------------------------------------------------------------------------------- | --------- |
| `water_lacks`           | Indicates whether the device needs a water refill                                  | false     |
| `water_tank_lifted`     | Water tank is lifted                                                               | false     |
| `drying`                | The humidifier is drying its wick. Only available on humidifiers that support drying mode. | true      |
| `sync_chambers`         | On dual-basket air fryers, indicates whether both baskets use the same settings   | true      |

## Air Fryers

Sensors and settings exposed by VeSync Air Fryers.

| Sensor                  | Description                                                                            | Example   |
| ----------------------- | -------------------------------------------------------------------------------------- | --------- |
| `cook_status`           | Current status of the fryer                                                            | cooking   |
| `current_temp`          | Current internal temperature of the fryer,  Unknown when off.                          | 150C      |
| `cook_set_temp`         | The target cooking temperature                                                         | 165C      |
| `cook_set_time`         | The number of minutes for cooking                                                      | 15        |
| `cook_end_time`         | When the running cook finishes, preheating included. Unknown when paused or stopped    | 12:19     |
| `preheat_set_time`      | The number of minutes for pre heating                                                  | 10        |

The `preheat_set_time` sensor is only available on air fryers that support preheating. For example, the Dual Blaze doesn't have it.

On dual-basket air fryers, you get a separate set of these sensors for each basket. The sensor names include the basket number, such as **Basket 1 cooking status** and **Basket 2 cooking status**. This way, you can follow each basket on its own. On single-basket air fryers, the sensor names do not include a basket number.

| Button                  | Description                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `stop_cooking`          | Stops cooking or preheating                                                            |
| `pause_cooking`         | Pauses cooking. Only on air fryers that support pausing (CS137, CS158, Turbo Tower Pro) |
| `resume_cooking`        | Resumes paused cooking with the remaining time. Same air fryers as pause               |

On dual-basket air fryers, each button is available once per basket, such as **Basket 1 pause cooking**. It only acts on that basket.

### Sending a cook to the air fryer

To prepare a cook from Home Assistant, choose the cooking mode, temperature, and time, then send them to the air fryer. The air fryer shows the cook and starts when you press its start button.

| Entity                  | Description                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `cook_mode`             | Select for the cooking mode, such as Air fry, Bake, or Roast. The list depends on the air fryer |
| `cook_temp`             | Number for the cooking temperature, within the limits of the selected cooking mode     |
| `cook_time`             | Number for the cooking time in minutes, within the limits of the selected cooking mode |
| `send_cook`             | Button that sends the cooking mode, temperature, and time to the air fryer             |

Choosing a cooking mode sets the temperature and time to the defaults of that mode, as in the VeSync app. The values are kept in Home Assistant until you send them; changing them does not change the running cook. You can only send a cook while the basket is idle or has finished its cook. If the basket is cooking, paused, pulled out, or already waiting for the start button, stop the cook or put the basket back in first.

On dual-basket air fryers, these entities are available once per basket, such as **Basket 2 cooking mode** and **Basket 2 send to fryer**.

#### Starting from Home Assistant

The `start_cook` button (**Start cooking**) starts the selected cook right away, without pressing the start button on the air fryer. It is disabled by default. To use it, [enable the entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) from the device page of the air fryer. Only enable it if you are sure the air fryer is ready and safe to run when no one is near it, for example with food in the basket and nothing on or around the appliance. The VeSync app in some regions also only lets you start on the appliance itself.


## Extracting attribute data

To get the attributes readings from supported devices, such as voltage from outlets or fan attributes, you'll have to create a [template sensor](/integrations/template#state-based-template-sensors/).

In the example below, change all of the `vesync_switch`'s to match your device's entity ID.

Adapted from the [TP-Link integration](/integrations/tplink/#plugs).

```yaml
template:
  - sensor:
    - name: "Vesync voltage"
      state: "{{ state_attr('switch.vesync_switch', 'voltage') | float(default=0) }}"
      unit_of_measurement: "V"
```
