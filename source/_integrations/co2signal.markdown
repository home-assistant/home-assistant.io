---
description: Instructions on how to use the Electricity Maps (formerly known as CO2Signal) data within Home Assistant
ha_release: 0.87
ha_domain: co2signal
---

The **Electricity Maps** {% term integration %} (formerly known as CO2Signal) queries the [Electricity Maps](https://app.electricitymaps.com/home-assistant) API for the CO2 intensity of a specific region. 
Data can be collected for your home by using the home location, latitude/longitude, or a zone key.

This API uses the same data as shown on the [Electricity Maps app](https://app.electricitymaps.com/map/). 
Not all countries/regions in the world are supported, so please check the app to verify local availability before setting up the integration.

## Use case

The Electricity Maps integration helps you understand the carbon intensity of your electricity grid in real-time. This information can be valuable for:

- Timing energy-intensive tasks (like charging electric vehicles or running appliances) during periods of lower carbon intensity.
- Creating automations that respond to changing grid conditions.
- Visualizing your region's progress towards cleaner energy.
- Understanding how weather conditions affect renewable energy availability in your area.
- Tracking the carbon impact of your home's energy usage in the {% my energy title="**Energy Dashboard**" %}.

## Prerequisites

To configure and use this integration, you need to obtain a free API key from Electricity Maps by activating Home Assistant access on the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant).

Please be aware that the API key is limited to one location, called a zone. A zone represents a specific electricity grid region. These zones don't match your utility provider. You need to select and specify the zone for your home location when activating access. For example, the United States has multiple zones like `US-CENT-SWPP` (Southwest Power Pool), `US-CAR-DUK` (Duke Energy Carolinas), or `US-CAR-CPLE` (Duke Energy Progress East).

To find your zone identifier, you can:
- Check the [Electricity Maps app](https://app.electricitymaps.com/map/live/fifteen_minutes) to see which zone covers your location. You can get the exact zone key from the URL. For France, the URL looks like `.../map/zone/FR/live/...`. The zone key is after `.../zone/{zone key}`. In this case, it would be `FR`.
- Use the [Coverage table](https://app.electricitymaps.com/coverage) to find zones by geographic regions.

{% include integrations/config_flow.md %}

The integration provides the following configuration options when setting it up:

{% configuration_basic %}
Location:
  description: Choose between using your Home Assistant's configured home location, a specific zone key, or custom latitude/longitude coordinates.
API key:
  description: The API key shown on the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant) after activating access.
{% endconfiguration_basic %}

When configuring the location based on latitude/longitude, you will be prompted to enter the following:

{% configuration_basic %}
Latitude:
  description: The latitude of your home location.
Longitude:
  description: The longitude of your home location.
{% endconfiguration_basic %}

When configuring the location based on a zone key, you will be prompted to enter the following:

{% configuration_basic %}
Zone key:
  description: The zone key for your home location. For most countries, this is the two-letter ISO 3166-1 alpha-2 country code (for example, `DE` for Germany, `GB` for Great Britain). However, for the United States, you need to specify a zone key that includes the specific electricity grid region, such as `US-CENT-SWPP` for the Southwest Power Pool, `US-CAR-DUK` for Duke Energy Carolinas, or `US-CAR-CPLE` for Duke Energy Progress East. You can find zone key in the [Electricity Maps app](https://app.electricitymaps.com) or using the [Zones API reference](https://app.electricitymaps.com/developer-hub/api/reference#zones).
{% endconfiguration_basic %}

## Supported functionality

### Sensors

The integration creates two sensors for each configured location:

- **Carbon intensity**: Shows the carbon intensity of electricity production in your area, measured in gCO2eq/kWh (grams of CO2 equivalent per kilowatt-hour).
- **Fossil fuel percentage**: Shows what percentage of the electricity grid currently relies on fossil fuels for production.

## Showing carbon intensity on your dashboards

### Creating a dashboard card

You can create a gauge card to visualize the carbon intensity of your electricity:

```yaml
type: gauge
entity: sensor.electricity_maps_carbon_intensity
name: Carbon Intensity
min: 0
max: 500
severity:
  green: 0
  yellow: 150
  red: 300
```

### Creating a history graph to track changes

Add this to your dashboard to track how carbon intensity changes throughout the day:

```yaml
type: history-graph
entities:
  - entity: sensor.electricity_maps_carbon_intensity
    name: Carbon Intensity
hours_to_show: 24
refresh_interval: 60
```

### Energy Dashboard integration

The Electricity Maps integration is automatically used on the Energy Dashboard when set up. The carbon intensity data appears in the Energy Dashboard as a real-time gauge showing the carbon footprint of your household electricity usage.

You don't need to manually configure anything - the integration is automatically detected and used by the Energy Dashboard to calculate and display your home's carbon emissions based on your energy consumption and the current grid carbon intensity.

To view this information:
1. Navigate to the {% my energy title="**Energy Dashboard**" %}.
2. Look for the carbon intensity gauge in the dashboard.

If you don't see the carbon information in your Energy Dashboard:
1. Make sure the Electricity Maps integration is properly set up and working.
2. Verify that you have energy monitoring configured in Home Assistant.

## Electricity Maps automation examples

Use the carbon intensity of your electricity grid to run appliances when the power is cleanest. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Run appliances when carbon intensity is low

Start your dishwasher at night when the carbon intensity has been below 100 gCO2eq/kWh for 10 minutes, and send a notification.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Electricity Maps Carbon intensity (`sensor.electricity_maps_carbon_intensity`)
  - **Below**: `100`
  - **For at least**: 10 minutes
- **Condition**: Time
  - **After**: `22:00`
  - **Before**: `06:00`
- **Condition**: State
  - **Entity**: Dishwasher ready (`binary_sensor.dishwasher_ready`)
  - **State**: On
- **Action**: Turn on switch
  - **Target**: Dishwasher (`switch.dishwasher`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The carbon intensity, using the template from the YAML example

{% details "YAML example for running the dishwasher at low carbon intensity" %}

Replace the entity IDs with the ones of your Electricity Maps sensor, dishwasher, and notification device.

{% example %}
automation: |
  alias: "Run dishwasher at low carbon intensity"
  description: "Starts the dishwasher when carbon intensity is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.electricity_maps_carbon_intensity
      below: 100
      for:
        minutes: 10
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
    - condition: state
      entity_id: binary_sensor.dishwasher_ready
      state: "on"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Dishwasher started during low carbon intensity period
          ({{ states('sensor.electricity_maps_carbon_intensity') }} gCO2eq/kWh)
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} data from the Electricity Maps API every 15 minutes by default. The actual update frequency may be limited by your API tier's rate limits.

## Known limitations

- The API key is limited to one zone. A zone represents a specific electricity grid region. You need to specify the zone when activating access. You can change the zone on the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant). If you need to change zones, you will need to delete and reconfigure the integration.
- Not all geographic regions are supported by Electricity Maps. Check their app to see if your region has coverage.

## Troubleshooting

### Integration fails to set up

#### Symptom: "The given token is invalid" during setup

If you see an invalid token error during setup, your API key may be invalid or expired.

##### Resolution

1. Verify that you've correctly copied the API key from the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant).
2. Check that your Home Assistant access is still active on the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant).
3. Try generating a new API key if the issue persists.

#### Symptom: "No data available for selected location" during setup

If you receive a "No data available for selected location" error, the coordinates or zone key you provided might not be supported by Electricity Maps, or there may be a zone mismatch.

##### Resolution

1. Check the [Electricity Maps app](https://app.electricitymaps.com) to verify coverage for your location.
2. If using a zone key, verify that you're using the correct format. For the United States for example, you should use a specific zone key like `US-CENT-SWPP` rather than just `US`. For country level data, use the two-letter ISO country code.
3. Make sure the zone key you enter in Home Assistant matches the zone you selected when activating access. If you need to change zones, change it on the [Electricity Maps Home Assistant page](https://app.electricitymaps.com/home-assistant), then delete and reconfigure the integration.
4. Try using a zone key instead of coordinates. This is more accurate and less error prone.
5. If your exact location isn't supported, try using the nearest supported location.

### Sensors show "unavailable"

If your sensors show as "unavailable" after successful setup, there might be issues with the API connection.

#### Resolution

1. Check your internet connection.
2. Verify that your API key still has available quota for the day.
3. Check if the Electricity Maps service is experiencing downtime.
4. Restart Home Assistant if the issue persists.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
