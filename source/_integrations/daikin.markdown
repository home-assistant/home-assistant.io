---
description: Instructions on how to integrate Daikin AC devices with Home Assistant.
ha_release: 0.59
ha_domain: daikin
---

The **Daikin** {% term integration %} integrates Daikin air conditioning systems into Home Assistant.

There is currently support for the following device types within Home Assistant:

- [Climate](#climate)
- [Sensor](#sensor)
- [Switch](#switch)

## Supported hardware

- The European versions of the Wifi Controller Unit BRP069Axx, which is powered by the ONECTA application ([Google Play](https://play.google.com/store/apps/details?id=com.daikineurope.online.controller), [App Store](https://apps.apple.com/fr/app/onecta/id1474811586?l=en-GB), previously known as [Daikin Online Controller](https://play.google.com/store/apps/details?id=eu.daikin.remoapp)). The new version of the Wifi Controller Unit BRP069Bxx is also confirmed to work. Tested working devices include BRP069B41 and BRP069B45.
- Australian Daikin Wifi controllers:
  - BRP072A42, which is operated by the [Daikin Mobile Controller (iOS)](https://apps.apple.com/au/app/id917168708) ([Android](https://play.google.com/store/apps/details?id=ao.daikin.remoapp)) application. Confirmed working models include:
    - Daikin Cora Series Reverse Cycle Split System Air Conditioner 2.5kW Cooling FTXM25QVMA, with operation mode, temp, and fan swing (3d, horizontal, vertical).
    - Daikin Alira X series (FTXM20YVMA and FTXM60WVMA).
  - BRP072Cxx based units (including Zena devices)*.
- The United States version of the Wifi Controller Unit (BRP072A43), which is powered by the [Daikin Comfort Control](https://play.google.com/store/apps/details?id=us.daikin.comfortcontrols) application. Confirmed working on a Daikin Wall Units FTXS09LVJU, FTXS15LVJU, FTXS18LVJU and a Floor Unit FVXS15NVJU with operation mode, temp, fan swing (3d, horizontal, vertical).
- BRP084Cxx units using firmware 2.8.0 was added in Home Assistant 2025.9.
- The Australian version of the Daikin Wifi Controller for **AirBase** units (BRP15B61), which is operated by the [Daikin Airbase](https://play.google.com/store/apps/details?id=au.com.daikin.airbase) application.
- **SKYFi** based units, which is operated by the SKYFi application*.

If your unit is not in the list above there is another option, to buy and install an [ESP32-Faikout](https://codeberg.org/RevK/ESP32-Faikout).

{% include integrations/config_flow.md %}

If your device is set up with password, use the password. If it has an API key, use the API key. In all other cases, leave the fields blank.

{% note %}
  
If your Daikin unit does not reside in the same network as your Home Assistant instance (that is, your network is segmented), note that a couple of UDP connections are made during discovery:

- From Home Assistant to the Daikin controller: `UDP:30000` => `30050`
- From the Daikin controller to Home Assistant: `UDP:<random port>` => `30000`

If this situation applies to you, you may need to adjust your firewall(s) accordingly.

{% endnote %}

## Climate

The `daikin` climate platform integrates Daikin air conditioning systems into Home Assistant, enabling control of setting the following parameters:

- [**set_hvac_mode**](/integrations/climate/#action-set-hvac-mode) (`off`, `heat`, `cool`, `heat_cool`, or `fan_only`)
- [**target temperature**](/integrations/climate/#action-set-temperature)
- [**turn on/off**](/integrations/climate/#action-turn-on)
- [**fan mode**](/integrations/climate/#action-set-fan-mode) (speed)
- [**swing mode**](/integrations/climate/#action-set-swing-mode)
- [**set_preset_mode**](/integrations/climate/#action-set-preset-mode) (away, none)

Current inside temperature is displayed.

When your controller supports zone temperature control (AirBase/SKYFi), the integration also exposes one climate entity per zone.

### Target temperature increments

Climate entities of units with a BRP069 or BRP072C Wi-Fi adapter initially offer target temperature increments of 0.5 °C. Not all units support half-degree temperatures.

- If a half-degree setpoint is accepted and confirmed by the unit, the entity continues to offer 0.5 °C increments.
- If a half-degree setpoint is rejected, the integration may retry using the next whole degree (for example, 22.5 °C becomes 23 °C). If this succeeds, the entity switches to 1 °C increments.
- A subsequently confirmed half-degree setpoint can restore 0.5 °C increments.

The detected increment is kept across restarts.

AirBase, BRP084, and SKYFi units, as well as zone climate entities, continue to use 1 °C increments.

### Zone climate entities

- Each zone climate entity can set the temperature within a ±2 °C window around the system set point.
- Turn a zone on or off from either its zone climate entity or its zone switch entity. Both entities stay synchronized, and neither one changes the power state of the main Daikin climate entity.
- Even when a zone is switched off you can adjust its target temperature; Daikin applies the stored set point as soon as the zone is re-enabled.
- Only controllers that advertise Linear Zone Control and expose the zone temperature tables (for example AirHub Touch Zone Controller, AirBase/SKYFi models with Linear Zone Control) create these extra climate entities.

The primary Daikin climate continues to provide the `zone_temps` attribute for a quick overview of all zone targets.

{% note %}
  
Some models do not support setting of **fan speed** or **swing mode**.
  
{% endnote %}

{% note %}

Preset mode **away** translates to Daikin's "Holiday Mode":<br/>
<br>
_"Holiday mode" is used when you want to turn off your units when you leave you home for a longer time._<br>
<br>
_When "Holiday mode" is enabled, the following action take place:_

- _All connected units are turned OFF._
- _All schedule timers are disabled._

{% endnote %}

## Sensor

The `daikin` sensor platform integrates Daikin air conditioning systems into Home Assistant, enabling displaying the following parameters by device:

- Inside temperature
- Inside humidity
- Hourly energy consumption in cool mode
- Hourly energy consumption in heat mode
- Today's total energy consumption (updated hourly, resets at 00:00)
- Heat exchanger temperature (diagnostic, disabled by default)
- Fan speed (diagnostic, disabled by default)

The integration displays the following parameters for the outdoor compressor:

- Outside temperature
- Outside compressor Estimated power consumption (sum of all devices)
- Outside compressor Energy consumption (sum of all devices, resets at 00:00)
- Outside compressor frequency

{% note %}

- Some models only report outside temperature when they are turned on.
- The heat exchanger temperature and fan speed are only available on BRP069 controllers that report this data. These controllers can also report the outside temperature while the unit is off.
- The fan speed is the raw value reported by the unit. Its unit of measurement is not known.
- Some models do not have humidity sensor.
- Some models do not report the power/energy consumption.
- Some models do not report the compressor frequency.

{% endnote %}

{% note %}

- The 'Outdoor compressor Energy consumption' and 'Outdoor compressor Estimated power consumption' sensors are updated every time 100 Wh are consumed by all different operating modes summed together.
- The 'Outdoor compressor Estimated power consumption' sensor is derived from the above energy consumption and not provided by the AC directly.
- The 'cool/heat' energy sensors are updated hourly with the previous hour energy consumption
  of a given mode and a given AC.
- The 'cool' mode also includes the 'fan' and 'dehumidifier' modes' power consumption.
- If you have multiple indoor devices, the 'Outdoor compressor' sensors will be created multiple times but will all report the same values. You can disable all but one.

{% endnote %}

## Switch

AirBase and SKYFi units exposes zones (typically rooms) that can be switched on/off individually.

{% note %}

Zones with the name `-` will be ignored, just as the AirBase application is working.

{% endnote %}

A switch is created for each device that will toggle the unit on/off. This will turn the unit on to its previous state, or toggle it off. This switch works in conjunction with the climate entity.

Additionally the Daikin Streamer (air purifier) function can be toggled on supported devices using a switch. Note that it isn't currently possible to reliably detect whether a specific device has streamer support, so the switch may appear in the UI even if the functionality isn't actually supported.

## Region changing

The European and United States controllers (Most likely the Australian controllers too) have an HTTP API endpoint that allows you to change the controllers region so that other regional apps can be used. (Sometimes these controllers get exported to regions that cannot download the app for the controllers region.)

`http://Daikin-IP-Address/common/set_regioncode?reg=XX` Replace XX with your region code of choice.

Currently known region codes:

- AU
- EU
- JP
- US
- TH

If you experience problems with certain apps such as the Daikin ONECTA, try setting a lowercase region code (for example, `eu`).

{% include integrations/actions.md %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
