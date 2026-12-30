---
description: Instructions on how to integrate GeoSphere Austria (formerly known as ZAMG) within Home Assistant.
ha_release: 0.35
ha_domain: zamg
---

The **GeoSphere Austria** {% term integration %} uses meteorological details published by the Austrian weather service [GeoSphere Austria](https://www.geosphere.at).

With this integration, it is possible to get weather station data from 285 active GeoSphere stations across Austria. The station metadata lists 288 stations in total. The integration uses the [datahub-api](https://dataset.api.hub.geosphere.at/v1/docs/index.html).

{% include integrations/config_flow.md %}

There is currently support for the following device types within Home Assistant:

- **Weather** - It displays the current temperature, humidity, pressure and wind speed, but it doesn't have support for conditions which is a key feature of the `weather` platforms.
- **[Sensor](#sensor)**

## Sensor

This integration provides the following sensors:

|Name|Description|
|----|-----------|
|Temperature|Temperature in °C|
|Temperature Average|Average Temperature in °C|
|Humidity|Humidity in %|
|Dew Point|Dew point in °C|
|Dew Point Average|Average Dew point in °C|
|Pressure|Station pressure in hPa|
|Pressure at Sea Level|Sea level pressure in hPa|
|Wind Speed|Wind speed in km/h|
|Top Wind Speed|Max wind speed in km/h|
|Wind Bearing|Wind bearing in °|
|Top Wind Bearing|Wind bearing at max speed in °|
|Sun Last 10 Minutes|Sunshine in the last 10 minutes in sec|
|Precipitation|Precipitation in mm|
|Snow|Snow in cm|
|Global Radiation|Global Radiation in the last 10 minutes in W/m²|

{% note %}
Not every station supports every sensor. Some stations measure only a few values, for example only wind.
If the station suggested during setup provides only a few sensors, add the integration again with another station nearby, then delete the first entry.
The station list shows each station's ID, which tells stations with the same name apart: for example, of the two **NEUSIEDL AM SEE** stations, 11194 measures only wind, while 11072 also measures temperature, humidity, pressure, and precipitation.
{% endnote %}
