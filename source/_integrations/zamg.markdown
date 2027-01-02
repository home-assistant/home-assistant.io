---
description: Instructions on how to integrate GeoSphere Austria (formerly known as ZAMG) within Home Assistant.
ha_release: 0.35
ha_domain: zamg
---

The **GeoSphere Austria** {% term integration %} uses meteorological details published by the Austrian weather service [GeoSphere Austria](https://www.geosphere.at).

With this integration, it is possible to get weather station data from 285 active GeoSphere stations across Austria. The station metadata lists 288 stations in total. The integration uses the [datahub-api](https://dataset.api.hub.geosphere.at/v1/docs/index.html).

{% include integrations/config_flow.md %}

There is currently support for the following device types within Home Assistant:

- **[Weather](#weather)**
- **[Sensor](#sensor)**

## Weather

The weather entity combines the measurements of the station with the weather model forecast of GeoSphere Austria for the location of the station.

|Name|Current|Hourly forecast|Description|
|----|-------|---------------|-----------|
|Condition|Forecast|Y|Weather condition|
|Temperature|Station|Y|Temperature in °C|
|Humidity|Station|Y|Humidity in %|
|Pressure|Station|Y|Station pressure in hPa (current), sea level pressure in hPa (forecast)|
|Wind Speed|Station|Y|Wind speed in km/h|
|Wind Bearing|Station|Y|Wind bearing in °|
|Wind Gust Speed| |Y|Max wind speed in the hour in km/h|
|Cloud Coverage|Forecast|Y|Cloud coverage in %|
|Precipitation| |Y|Precipitation in the hour in mm|

The forecast is updated every hour and covers about the next two days. It is available through the [`weather.get_forecasts`](/actions/weather.get_forecasts/) action. A daily forecast is not available.

GeoSphere Austria's weather symbols don't distinguish day and night. The integration shows the condition **Clear, night** instead of **Sunny** when the forecast global radiation of the hour is 0. An hour with sunrise or sunset counts as daytime.

The station data does not depend on the forecast: if the forecast cannot be fetched, the station values are still updated. The last forecast is kept for up to 3 hours. After that, the condition and cloud coverage are unknown and no hourly forecast is available, until the forecast can be fetched again.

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

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
