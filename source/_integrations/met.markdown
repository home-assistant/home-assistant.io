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

By default, the integration uses your Home Assistant [home location](/docs/configuration/basic/). To retrieve weather data for additional locations, add the integration multiple times and specify different coordinates for each instance.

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
- Visibility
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

The integration {% term polling polls %} weather data every 55 to 65 minutes. The polling interval is randomized to spread load across the Met.no API.

When you update your Home Assistant home location, the integration automatically refreshes the weather data for instances tracking the home location.

## Known limitations

The integration uses the free Met.no public API. Usage is subject to the [Met.no terms of service](https://api.met.no/doc/TermsOfService), which include fair-use policies and attribution requirements.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
