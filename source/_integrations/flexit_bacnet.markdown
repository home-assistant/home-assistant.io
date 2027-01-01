---
description: Instructions on how to integrate Flexit air handling unit into Home Assistant.
ha_release: 2024.1
ha_domain: flexit_bacnet
---

Integrates [Flexit](https://www.flexit.no/en/) Nordic series air handling unit into Home Assistant.

## Prerequisites

Your Flexit device should be equipped with an ethernet port, and no additional modules should be required. This integration communicates with the BACnet protocol over Ethernet.

To configure the integration, you need to obtain the IP address and Device ID for the unit.

1. Open the Flexit Go app on your mobile.
2. On the main screen, select the **Find product** button.
3. Select your device and select **Connect**.
4. Enter the installer code (default: 1000) and select **Login**.
5. Go to **More** > **Installer** > **Communication**  > **BACnet settings**.
6. Note down the **IP address** and **Device ID**.

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "The IP address of your Flexit Nordic device."
Device ID:
  description: "The Device ID of your Flexit Nordic device. This is usually 2."
{% endconfiguration_basic %}

## Platforms

This integration supports the following platforms.

### Climate

The integration adds an entity for climate with controls for preset ventilation modes and fan mode. It also has state for temperatures.

### Sensor

The integration adds entities for sensors with different readings from the device. There is currently support for the following sensors:

 - Outside air temperature
 - Supply air temperature 
 - Exhaust air temperature
 - Extract air temperature
 - Extract air humidity (only on units with a built-in humidity sensor)
 - Room temperature
 - Fireplace ventilation remaining duration
 - Rapid ventilation remaining duration
 - Supply air fan control signal
 - Supply air fan
 - Exhaust air fan control signal
 - Exhaust air fan
 - Electric heater power
 - Air filter operating time
 - Heat exchanger efficiency
 - Heat exchanger speed
 - Plant state
 - Plant operating mode (diagnostic)
 - Dehumidification fan control
 - Humidity setpoint
 - Humidity rise (diagnostic, disabled by default)

The _Plant state_ sensor shows what the unit is currently doing, for example normal operation, deicing, air quality control, dehumidification (humidity above the setpoint or a rapid humidity rise, such as during a shower), free cooling, startup or shutdown. The _Plant operating mode_ sensor shows the operating mode of the controller, for example economy, comfort or free cooling.

The _Dehumidification fan control_ sensor shows the fan speed increase requested by the humidity control, and _Humidity setpoint_ shows the humidity setpoint currently in use. _Humidity rise_ is the rate of change of the extract air humidity, which the unit uses to detect a rapid humidity rise.

These sensors are only added when the unit reports a value for them.

### Binary sensor

The integration adds the following binary sensors:

- _Air filter polluted_ tells if it's time to change the filters in the unit.
- _Free cooling active_ tells if the unit is cooling the house with cool outside air.
- _Dehumidification by humidity rise_ (diagnostic) tells if the unit is ventilating more because of a rapid humidity rise.

The free cooling and humidity rise binary sensors are only added when the unit reports a value for them.

### Number

The integration adds entities for setting setpoints for the fan in the respective mode:

 - Away
 - Home
 - Fireplace
 - High
 - Cooker hood

The integration adds entities for setting remaining time in minutes for:

 - Fireplace mode runtime (in minutes)

The integration adds configuration entities for the humidity control:

- _Home humidity setpoint_, _Away humidity setpoint_, and _High humidity setpoint_: the extract air humidity above which the unit ventilates more in the respective mode.
- _Humidity rise switch-on point_ and _Humidity rise switch-off point_: how fast the humidity has to rise to start the extra ventilation, and how fast it has to fall to stop it.
- _Humidity rise switch-on delay_ (disabled by default).
- _Dehumidification switch-off delay_ and _Dehumidification maximum runtime_ (in minutes).

The integration adds configuration entities for free cooling:

- _Free cooling extract air setpoint_ (in °C): the extract air temperature above which free cooling can start.
- _Free cooling outside air limit_ (in °C): the outside air temperature below which free cooling is not used.
- _Free cooling start difference_ (in K): how much colder than the extract air the outside air has to be for free cooling to start. It is always higher than the stop difference.
- _Free cooling stop difference_ (in K): free cooling stops when the difference between the extract air and outside air temperatures drops below this value.

The humidity control and free cooling entities are only added when the unit reports a value for them. The ranges are the same as in the installer menu of the Flexit GO app, except for _Humidity rise switch-on delay_, which the app does not show.

### Switch

The integration adds the following switches:

- _Electric heater_ that controls the heating element in the unit.
- _Dehumidification by humidity setpoint_ that turns on more ventilation when the extract air humidity is above the setpoint.
- _Free cooling_ that allows the unit to cool the house with cool outside air.

The dehumidification and free cooling switches are only added when the unit reports a value for them.

### A note about shutting down the device
 
Flexit recommends that the function to turn off the unit is not made accessible in the interface for an ordinary user. It will therefore be removed from the integration in the future.

The consequences of shutting down the unit can be costly and extensive. For example, there can be condensation issues in freezing temperatures, and rotary heat exchangers can freeze.

If you need to shut down the unit, make sure to take all necessary precautions, such as securing the system with frost protection dampers.

Furthermore, Flexit recommends unplugging the unit from the power socket before replacing a filter. To prevent damage, always initiate a controlled shutdown from the control panel (or, in the future, from an action in Home Assistant) before unplugging the device.

## Data updates

The integration {% term polling polls %} data from the Flexit device every 60 seconds by default. This interval is not configurable.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
