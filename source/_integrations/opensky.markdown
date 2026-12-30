---
description: Instructions on how to integrate OpenSky Network into Home Assistant.
ha_release: 0.43
ha_domain: opensky
---

The **OpenSky** {% term integration %} allows one to track overhead flights in a given region. It uses crowd-sourced data from the [OpenSky Network](https://opensky-network.org/) public API. It will also fire Home Assistant events when flights enter and exit the defined region.

{% include integrations/config_flow.md %}

{% configuration_basic %}
location:
  description: The location and radius in meters of the area to track. Defaulted with the home's location.
altitude:
  description: The maximum altitude in meters in which the planes are tracked. No input (or 0) means all planes in the area are tracked.
{% endconfiguration_basic %}

## Authentication

By default, polling is done every 15 minutes not to hit the API limit.
More API requests are allowed as authenticated users.
You can add your credentials after setting up the integration.

## Events

- **opensky_entry**: Fired when a flight enters the region.
- **opensky_exit**: Fired when a flight exits the region.

Both events have two attributes in common:

- **sensor**: Name of `opensky` sensor that fired the event.
- **callsign**: Callsign of the flight.

**opensky_entry** has 4 additional attributes:

- **altitude**: Altitude of the flight in meters.
- **latitude**: Latitude of the flight in decimal.
- **longitude**: Longitude of the flight in decimal.
- **icao24**: The ICAO 24-bit address of the aircraft's transponder.

## OpenSky Network automation examples

Use the OpenSky Network events to get notified about flights that enter your region. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when a flight enters the region

Send a notification with the callsign of each flight that enters the region.

- **Trigger**: Manual event received
  - **Event type**: `opensky_entry`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The callsign of the flight, using the template from the YAML example

{% details "YAML example for a flight entry notification" %}

Replace the entity ID with the one of your notification device.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Flight entry notification"
  triggers:
    - trigger: event
      event_type: opensky_entry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Flight entry of {{ trigger.event.data.callsign }}"
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Notifying about a flight with a link to track it

Send a notification to your phone with the [Home Assistant Companion App](https://companion.home-assistant.io/) when a flight enters the region. The notification has a button that opens the flight on the OpenSky Network website, using the `icao24` identification of the flight.

- **Trigger**: Manual event received
  - **Event type**: `opensky_entry`
- **Action**: Send a notification via mobile_app_your_phone
  - **Message**: The callsign of the flight, using the template from the YAML example
  - **Data**: A **Track the flight** button with a link to the flight, using the template from the YAML example

{% details "YAML example for a flight entry notification with a tracking link" %}

Replace `notify.mobile_app_your_phone` with the notification action of your phone.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Flight entry notification with tracking link"
  triggers:
    - trigger: event
      event_type: opensky_entry
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: "Flight entry of {{ trigger.event.data.callsign }}"
        data:
          actions:
            - action: URI
              title: "Track the flight"
              uri: >
                https://opensky-network.org/aircraft-profile?icao24={{
                trigger.event.data.icao24 }}
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}
