---
description: Instructions on how to add Google Maps travel time to Home Assistant.
ha_release: 0.19
ha_domain: google_travel_time
---

The **Google Maps Travel Time** {% term integration %} provides travel time from the [Google Maps Routes API](https://developers.google.com/maps/documentation/routes/overview).

## Setup

You need to register for an API key by following the instructions [here](https://developers.google.com/maps/documentation/routes/get-api-key-v2). You only need to turn on the Routes API.

Google requires billing to be enabled (and a valid credit card loaded) to access Google Maps APIs.

By default, the integration requests traffic-aware routing, which triggers use of the Compute Routes Pro SKU (5,000 free requests per month). The sensor will update the travel time every 10 minutes, making approximately 144 calls per day. Note that at this rate, using more than 1 sensor will exceed the free credit limit. As the update frequency cannot be decreased, if you require more frequent data updates, consider triggering on-demand updates (see the automation example below).

The integration also supports routing without considering live traffic. These requests are billed as Compute Routes Essentials, which provides 10,000 free requests per month. To use this for a sensor, go to {% my integrations title="**Settings** > **Devices & services**" %}, select the **Google Maps Travel Time** integration, select **Configure**, and set **Travel routing preference** to **Traffic-unaware**. For action calls, set **Travel routing preference** in the [Get travel times](/actions/google_travel_time.get_travel_times/) action.

A quota can be set against the API to limit costs. Set the 'quota per day' to a limit of 161 or less to avoid exceeding the free credit for Pro, or 322 if using only Essentials. Details on how to configure a quota can be found [here](https://developers.google.com/maps/documentation/routes/report-monitor#quotas).

{% include integrations/config_flow.md %}

Notes:

- Origin and Destination can be the address or the GPS coordinates of the location (GPS coordinates have to be separated by a comma). You can also enter an entity ID that provides this information in its state, an entity ID with latitude and longitude attributes, or zone friendly name (case sensitive).
- When selecting a **Travel routing preference** of **Traffic-aware** or **Traffic-unaware**, the **Traffic model** must not be specified.

{% include integrations/actions.md %}

## Dynamic Configuration

Tracking can be set up to track entities of type `device_tracker`, `zone`, `sensor` and `person`. If an entity is placed in the Origin or Destination then every 5 minutes when the platform updates it will use the latest location of that entity.

### Examples

#### Tracking entity to entity

Origin: device_tracker.mobile_phone
Destination: zone.home

#### Tracking entity to zone friendly name (e.g. "Eddies House")

Origin: zone.home
Destination: Eddies House

## Entity Tracking

- **device_tracker**
  - If state is a zone then the zone location will be used
  - If state is not a zone it will look for the longitude and latitude attributes
- **zone**
  - Uses the longitude and latitude attributes
  - Can also be referenced by just the zone's friendly name found in the attributes.
- **sensor**
  - If state is a zone or zone friendly name then will use the zone location
  - All other states will be passed directly into the Google API
    - This includes all valid locations listed in the *Configuration Variables*

## Updating sensors on-demand using Automation

Using automatic polling can lead to calls that exceed your API limit, especially when you are tracking multiple travel times using the same API key. To use more granular polling, disable automated polling.

You can use the `homeassistant.update_entity` action to update the sensor on-demand. For example, to update `sensor.morning_commute` every 2 minutes on weekday mornings, see the [Google Maps Travel Time automation examples](#google-maps-travel-time-automation-examples).

For more detailed steps on how to define a custom polling interval, follow the procedure below.

### Defining a custom polling interval

{% include common-tasks/define_custom_polling.md %}

## Google Maps Travel Time automation examples

Use an automation to update your travel time sensors only when you need them. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Update the morning commute sensor

Update `sensor.morning_commute` every 2 minutes between 08:00 and 11:00 on weekdays. Turn off the default polling first, as described in [Defining a custom polling interval](#defining-a-custom-polling-interval).

- **Trigger**: Time pattern
  - **Minutes**: `/2`
- **Condition**: Time
  - **After**: `08:00`
  - **Before**: `11:00`
- **Condition**: Time
  - **Days of the week**: Monday, Tuesday, Wednesday, Thursday, and Friday
- **Action**: Update entity
  - **Entities to update**: Morning commute (`sensor.morning_commute`)

{% details "YAML example for updating the morning commute sensor" %}

Replace the entity ID with the one of your travel time sensor.

{% example %}
automation: |
  alias: "Commute - Update morning commute sensor"
  triggers:
    - trigger: time_pattern
      minutes: "/2"
  conditions:
    - condition: time
      after: "08:00:00"
      before: "11:00:00"
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.morning_commute
{% endexample %}

{% enddetails %}
