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

To get forecasts for more places, [add a service](/common-tasks/general/integrations/#adding-another-instance-of-an-integration) for each place.
The **Location** map starts at your home location.
A forecast that you add yourself stays at its place, even when you change your home location later.

When the service is created, you can enter a **Device name** and select an **Area**.
The weather {% term entity %} gets the device name.
Without a name, it shows the coordinates of the place, for example `Met.no (59.91, 10.75)`.
For a forecast of another place, you usually don't need an {% term area %}.
An area helps when the place is part of your home, for example a holiday home that you set up as an area.
To learn more, refer to [Areas](/docs/organizing/areas/).

## Configuration options

{% configuration_basic %}
Location:
  description: "The place to get the weather forecast for. If you change the location of the forecast that onboarding set up, it no longer follows your home location."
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

### Diagnostic sensors

The integration also provides diagnostic sensors for each configured location.
Use them to check which location the current forecast is for, for example, after your home location has changed.
These sensors are disabled by default.
To use them, refer to [Disabling or enabling an entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

- **Forecast latitude**
  - **Description**: The latitude that Met.no returned the current forecast for. Coordinates are rounded to 4 decimals, so this can differ slightly from the location you configured.
- **Forecast longitude**
  - **Description**: The longitude that Met.no returned the current forecast for, rounded in the same way.
- **Last forecast retrieval**
  - **Description**: The date and time when the current forecast was last retrieved from Met.no. The integration can reuse a retrieved forecast for 3 hours or longer, so this does not change with every update.

If retrieving a forecast fails, these sensors become unavailable together with the weather entity.

## Data updates

The integration {% term polling polls %} for new weather data every 55 to 65 minutes.
The polling interval is randomized to spread load across the Met.no API.
To limit the load further, a retrieved forecast is reused for at least 3 hours before a new one is requested.

When you update your Home Assistant home location, the integration automatically refreshes the weather data for instances tracking the home location.

## Known limitations

The integration uses the free Met.no public API. Usage is subject to the [Met.no terms of service](https://api.met.no/doc/TermsOfService), which include fair-use policies and attribution requirements.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
