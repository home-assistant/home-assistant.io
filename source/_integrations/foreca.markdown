---
description: Instructions on how to integrate Foreca weather forecasts within Home Assistant.
ha_release: '2026.11'
ha_domain: foreca
---

The **Foreca Weather** {% term integration %} uses the [Foreca Weather API](https://business.foreca.com/weather-api) to provide weather forecasts for any location worldwide. [Foreca](https://business.foreca.com) is an independent weather company that has produced forecasts for consumer and business services since 1996.

You can use this integration free of charge with a [Foreca Weather API Freemium](https://business.foreca.com/weather-api/free-weather-api) subscription, which is strictly for non-commercial use. It also works with [Foreca's premium packages](https://business.foreca.com/weather-api/pricing), which allow commercial use and provide higher request limits and further weather products.

## Use cases

- Delay irrigation when the daily forecast predicts rain.
- Switch on a fan when the hourly forecast shows the temperature climbing.
- Warn ahead of a frosty night using the daily minimum temperature.

## Prerequisites

You need a Foreca Weather API key, from either subscription.

1. On the [Foreca Weather API pricing page](https://business.foreca.com/weather-api/pricing#freemium), select **Subscribe** under the subscription that suits you. **Freemium** covers everything this integration does.
2. Create your account and verify your email address.
3. On [developer.foreca.com](https://developer.foreca.com), go to **My API** and copy your API key.

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
    description: "The API key from the **My API** page of your Foreca developer account."
{% endconfiguration_basic %}

Setup asks only for the API key and automatically adds your Home Assistant home location. You can add more locations afterward, each with its own device and weather entity.

## Configuration options

{% configuration_basic %}
Location:
    description: "The location to retrieve weather data for. Defaults to the home location set in your Home Assistant configuration."
{% endconfiguration_basic %}

To add another location later, select **Add location** on the Foreca Weather entry under **Settings** > **Devices & services**. One API key covers as many locations as its request limit allows.

To change a location afterward, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **Foreca Weather**, and then select the cogwheel {% icon "mdi:cog-outline" %} next to the location.

{% configuration_basic %}
Follow the home location:
    description: "The location uses the home location of your Home Assistant and moves with it when it changes, for example, when an automation updates the home location of a boat or a camper. The location then takes the name of your home. A location that follows home always uses the nearest station, and only one location can follow home."
Observation station:
    description: "The weather station the observation sensors read. **Nearest station**, the default, lets Foreca pick a station close to the location with recent and complete measurements. The list also offers the stations reporting near the location, up to six, with their distance and direction when Foreca reports them."
{% endconfiguration_basic %}

A location that stops following home stays where the home was when you opened its settings.

## Supported functionality

### Weather

The integration creates one weather {% term entity %} per location, providing the current conditions, a daily forecast for the next 14 days, and an hourly forecast for the next 7 days.

The current conditions include temperature, apparent temperature, dew point, humidity, air pressure, wind speed, wind gust speed, wind bearing, visibility, cloud coverage, and UV index.

The daily forecast includes:

- Condition
- Maximum and minimum temperature
- Maximum apparent temperature
- Maximum dew point
- Total precipitation and its probability
- Maximum wind speed and wind gust speed
- Wind bearing
- Air pressure
- Cloud coverage
- UV index

The hourly forecast includes:

- Condition
- Temperature and apparent temperature
- Dew point
- Humidity
- Precipitation and its probability
- Wind speed, wind gust speed, and wind bearing
- Air pressure
- Cloud coverage
- UV index

### Sensors

Each location also gets four sensors for the current conditions:

- **Precipitation intensity**: the current rate of precipitation, in mm/h.
- **Precipitation probability**: the current probability of precipitation, in percent.
- **Thunderstorm probability**: the current probability of thunder, in percent.
- **Weather symbol**: Foreca's code for the current weather, such as `d421` for overcast with sleet showers in the daytime. It describes the weather in more detail than the weather entity's condition. For what each code means, see [Foreca's symbol codes](https://developer.foreca.com/resources). [Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

These sensors come from the same requests as the weather entity, so they add nothing to your request count.

Each location also gets the latest measurements from the nearest weather station, or from the station you chose for it:

- **Observation station**: the name of the station the measurements come from. This is a diagnostic entity.
- **Distance to observation station**: how far the station is from the location, in kilometers or miles, depending on your unit system. This is a diagnostic entity.
- **Observation time**: when the station took the measurements. This is a diagnostic entity and is disabled by default.
- **Observed temperature** and **Observed humidity**.
- **Observed condition**: the weather the station reports, such as sunny, rainy, or snowy. Disabled by default.
- **Observed hourly precipitation**: the precipitation the station measured in its latest full hour, in mm. Its **Last reset** attribute shows when that hour started. It shows as unknown when that hour ended more than two hours before the station's latest measurements, for example, when the station skips reports.
- **Observed precipitation type**: the type of precipitation in the station's latest full hour: rain, sleet, snow, hail, or icing. It shows as unknown when there was no precipitation in that hour, when the station cannot determine the type, or when the hourly precipitation sensor is unknown. Disabled by default.
- **Observed 24-hour precipitation**: the station's own precipitation total, in mm, for its latest 24-hour period. This period usually ends at 06:00 UTC. This sensor is enabled by default.
- **Observed 3-hour precipitation**, **Observed 6-hour precipitation**, and **Observed 12-hour precipitation**: the station's own precipitation totals, in mm, for its latest 3-, 6-, and 12-hour periods. Disabled by default.
- **Observed apparent temperature**, **Observed pressure**, **Observed wind speed**, **Observed wind gust speed**, **Observed wind direction**, **Observed visibility**, and **Observed snow depth**. These are disabled by default.

The precipitation total sensors have a **Last reset** attribute that shows when each period started. The periods a station reports vary. A total shows as unknown when the station does not report that period, or when the period ended more than its length plus one hour before the station's latest measurements.

Where no station reports nearby, the observation sensors show as **Unknown**.
If you chose a station and it stops reporting, its observation sensors show as unavailable until it reports again. The integration does not switch to another station on its own.

Each location also gets the US EPA air quality index for the current hour:

- **Air quality index** and **Dominant pollutant**.
- An index for each pollutant: **Carbon monoxide index**, **Nitrogen dioxide index**, **Ozone index**, **Sulphur dioxide index**, **PM10 index**, and **PM2.5 index**. These are disabled by default.

{% include integrations/actions.md %}

## Data updates

The integration {% term polling polls %} the Foreca Weather API every 30 minutes. Each update uses six requests per location: three for the forecast and current conditions, two for the weather station sensors, and one for the air quality sensors. That's around 290 requests per day for one location, which stays well inside the Freemium plan's daily limit of 2,000 requests. Each location you add polls separately, so that limit allows around 6 locations. Choosing an observation station does not change the request count of an update. Opening a location's settings to choose one uses one request.
Because the integration polls continuously, a Freemium key used this way does not go idle.

When the home location changes, a location that follows home retrieves the weather for the new place once the home has stayed within 500 meters for five minutes. A home on the move uses no extra requests for the places it passes through, and neither do small shifts in a GPS position; a regular update in between uses the latest place.

You can save requests by disabling sensors:

- Disable all of a location's observed precipitation total sensors to save one request per update. This includes the 24-hour sensor, which is enabled by default.
- Disable all of its other observation sensors to save one request per update.
- Disable all of its air quality sensors to save one request per update.

The `weather.get_forecasts` and `foreca.get_forecasts_extra` actions read the forecast the integration has already retrieved, so using them in templates and automations costs no extra requests.

The `foreca.get_3_hour_forecast`, `foreca.get_minute_forecast`, `foreca.get_15_minute_forecast`, and `foreca.get_air_quality_forecast` actions request fresh data, so each call uses one request for every Foreca weather entity it targets.

## Known limitations

- The API dates a daily forecast rather than timing it, so each daily entry is reported at the start of that day in your Home Assistant time zone.
- The Freemium plan is for non-commercial use only and is provided on a best-effort basis, without a service level agreement or support. Commercial use needs a paid plan.
- A Freemium key deactivates after 30 days without any requests.
- The set of available weather products depends on your Foreca plan. See the [pricing page](https://business.foreca.com/weather-api/pricing) for what each plan includes.

## Troubleshooting

{% details "Cannot authenticate account" %}

### Symptom: The integration reports invalid authentication

#### Resolution

- Check that the API key was copied in full from the **My API** page.
- Confirm that your subscription is still active in your [Foreca developer account](https://developer.foreca.com).
- If using a free plan, make sure that you create an account with a verified email address before configuring the integration.
- A Freemium key that has gone 30 days without any requests is deactivated. Create a new key on the **My API** page.

{% enddetails %}

{% details "Entities show as unavailable" %}

### Symptom: Entities show as unavailable

#### Description

The integration marks entities as unavailable when the API cannot be reached or the daily request limit is exceeded. If only a weather station request or the air quality request fails, only the sensors that use it are unavailable, and the rest keep updating. The observation sensors are also unavailable when the station you chose for the location is not reporting.

#### Resolution

Check your remaining requests on the **My API** page. If only the observation sensors are unavailable, choose another observation station or **Nearest station** for the location.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

Revoking the API key itself is done on the **My API** page of your Foreca developer account.
