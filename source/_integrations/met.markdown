---
description: Instructions on how to integrate Met.no with Home Assistant.
ha_release: 0.79
ha_domain: met
related:
  - docs: /integrations/weather/
    title: Weather entity
  - url: https://api.met.no/doc/TermsOfService
    title: Met.no terms of service
---

The **Meteorologisk institutt (Met.no)** {% term integration %} uses the [Met.no](https://met.no/) web service to retrieve meteorological data for your location. The Norwegian Meteorological Institute and NRK provide the weather forecast. The service is free and does not require an API key.

{% include integrations/config_flow.md %}

During onboarding, Home Assistant sets up this integration for your home location, if you set one.
This forecast follows your home location.
When you change your home location, the forecast changes with it.
To change your home location, follow the steps in [Editing the home information](/docs/configuration/basic/#editing-the-home-information).

To get the forecast for another place, add a service for that place:

1. Go to {% my integration domain="met" title="**Settings** > **Devices & services** > **Meteorologisk institutt (Met.no)**" %}, and select **Add service**.
2. On the **Location** map, select the place.
   - The map starts at your home location.
3. Select **Submit**.
   - Result: A weather {% term entity %} for that place is created.
   - The forecast stays at that place, even when you change your home location later.
4. Under **Device name**, enter a name for the place.
   - For example, enter `Holiday home`.
   - The weather entity gets the same name.
     Without a name, it shows the coordinates of the place, for example `Met.no (59.91, 10.75)`.
5. If you want, select an **Area**.
   - An {% term area %} groups the devices of a room or another part of your home.
     For a forecast of another place, you usually don't need one.
     An area helps when the place is part of your home, for example a holiday home that you set up as an area.
     The forecast then shows up with the other devices of that area.
   - To learn more about areas, refer to [Areas](/docs/organizing/areas/).
6. Select **Finish**.

To change the location of a forecast, follow these steps:

1. Go to {% my integration domain="met" title="**Settings** > **Devices & services** > **Meteorologisk institutt (Met.no)**" %}.
2. Next to the forecast, select **Configure** {% icon "mdi:cog-outline" %}.
3. On the **Location** map, select the new place, and then select **Submit**.
   - Result: The forecast is for the new place.
   - If you change the location of the forecast that onboarding set up, it no longer follows your home location.

## Configuration options

{% configuration_basic %}
Location:
  description: "The location for which to retrieve weather data."
Elevation:
  description: "The elevation (in meters) of the location. This affects the accuracy of the temperature forecast, especially in mountainous areas."
{% endconfiguration_basic %}

## Supported functionality

The integration creates one `weather` entity per configured location. Each entity provides the current weather, a daily forecast, and an hourly forecast.

The entity exposes the following current-weather attributes:

- Temperature and dew point
- Humidity and pressure
- Wind speed, wind gust, and wind bearing
- Cloud coverage
- UV index

Forecasts additionally include precipitation and precipitation probability.

## Data updates

The integration {% term polling polls %} weather data every 55 to 65 minutes. The polling interval is randomized to spread load across the Met.no API.

When you update your Home Assistant home location, the integration automatically refreshes the weather data for instances tracking the home location.

## Known limitations

The integration uses the free Met.no public API. Usage is subject to the [Met.no terms of service](https://api.met.no/doc/TermsOfService), which include fair-use policies and attribution requirements.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
