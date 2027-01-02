---
description: Instructions on how to integrate Netatmo integration into Home Assistant.
ha_release: '0.20'
ha_domain: netatmo
---

[Netatmo](https://www.netatmo.com/) is a smart home brand from the Legrand group that makes connected devices for the home, including weather stations, indoor and outdoor cameras, video doorbells, smart thermostats and radiator valves, air quality monitors, and Legrand and BTicino electrical products such as switches, dimmers, and power plugs.

The **Netatmo** {% term integration %} connects these devices to Home Assistant, so you can monitor and control your Netatmo products alongside the rest of your smart home. It communicates with Netatmo's cloud service, so an active internet connection and a Netatmo account are required.

There is currently support for the following device types within Home Assistant:

- [Binary sensor](#binary-sensor)
- [Button](#button)
- [Camera](#camera)
- [Climate](#climate)
- [Cover](#cover)
- [Fan](#fan)
- [Light](#light)
- [Sensor](#sensor)
- [Switch](#switch)
- [Webhook Events](#webhook-events)

## Prerequisites

Before you set up the integration, make sure you have the following:

- A Netatmo account. If you don't have one yet, create one in the Netatmo app or on the [Netatmo website](https://www.netatmo.com/) and add your devices there first.
- At least one Netatmo device set up and working in the Netatmo app.
- An active internet connection. The integration talks to Netatmo's cloud service, so your devices need to be reachable through your Netatmo account.

To receive instant updates through [webhook events](#webhook-events), your Home Assistant instance needs to be reachable from the internet. This is optional, but recommended for the best responsiveness. See [Webhook Events](#webhook-events) for setup requirements and limitations.

{% include integrations/config_flow.md %}

### Extra configuration of the integration

Configuration of Netatmo public weather stations is offered from the front end. Enter the Netatmo integration and press the "CONFIGURE", then set "Area name" for new area.

In the dialog, it is possible to create, edit and remove public weather sensors. For each area a unique name has to be set along with an area to be covered and whether to display average, maximum or minimum values.

To edit an existing area, enter its name and follow the dialog.

By default, the opening entity *device class* (e.g. `door`, `window`) shows up as best match to Netatmo configuration. You can manually change its icon (e.g. `mdi:cupboard` for `furniture`) to better match the real appliance when no matching device class in Home Assistant.

## Binary sensor

The binary sensor platform shows connectivity entities for the [Netatmo Smart Home Weather Station](https://www.netatmo.com/smart-weather-station).
It also exposes [Netatmo Smart Door and Window Sensors](https://www.netatmo.com/smart-door-and-window-sensors) as *opening* binary sensors (open/closed) and provides additional connectivity entity.

## Button

The `netatmo` button sensor platform provides support for moving compatible shutters to a preferred position.
Not all covers support this functionality, and we cannot automatically determine the capability, so these entities are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

## Camera

The `netatmo` camera platform is consuming the information provided by a [Netatmo Smart Indoor](https://www.netatmo.com/smart-indoor-camera), [Outdoor](https://www.netatmo.com/smart-outdoor-camera) and [Netatmo Smart Video Doorbell](https://www.netatmo.com/smart-video-doorbell) camera. This integration allows you to view the current live stream created by the camera (exception: video doorbell).

The doorbell is currently not supported with the Home Assistant Link mode (configured in the integration). Please use a [Netatmo dev account](#development--testing-with-your-own-client-id). Note that: if you have already created the Netatmo integration, you must remove it and configure it with the Netatmo dev account as explained in the previous link. Then you will see a Smart Doorbell device with a camera sensor.

## Climate

The `netatmo` thermostat platform is consuming the information provided by a [Netatmo Smart Thermostat](https://www.netatmo.com/product/energy/thermostat), [Smart Modulating Thermostat](https://www.netatmo.com/smart-modulating-thermostat) and [Netatmo Smart Radiator Valve](https://www.netatmo.com/additional-smart-radiator-valve). This integration allows you to view the current temperature and control the setpoint.

## Cover

The `netatmo` cover platform provides support for Bubendorff shutters. 

## Fan

The `netatmo` fan platform provides support for Legrand centralized ventilation control.

## Light

The `netatmo` light platform is consuming information provided by a [Netatmo Smart Outdoor](https://www.netatmo.com/smart-outdoor-camera) camera and requires an active webhook. This integration allows you to turn on/off the flood lights.
It further provides support for Legrand/BTicino dimmers.

## Sensor

The `netatmo` sensor platform is consuming the information provided by a [Netatmo Smart Home Weather Station](https://www.netatmo.com/smart-weather-station) a
[Netatmo Smart Indoor Air Quality Monitor](https://www.netatmo.com/smart-indoor-air-quality-monitor) device or [Netatmo Public Weather Stations](https://weathermap.netatmo.com/).

## Energy

If you have a Legrand gateway with an energy meter connected to it, Netatmo can record the energy use of your whole home under the gateway. The integration imports this hourly energy, in kWh, as a statistic. It is not available as a sensor entity.

To use it in the energy dashboard, go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}. Under **Electricity grid**, select **Add grid connection**, and then select the statistic as the energy consumed from the grid. Its name is made up of the name of your home, the name of the gateway, and the word "energy".

You can also find the statistic in {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} by searching for `netatmo:`.

The first import covers up to 30 days of history. After that, the integration checks for new data every hour. It also reads the day before the last imported hour again, because Netatmo can add or correct values later.

### Energy limitations

- Only completed hours are imported, so the most recent energy use appears with a delay.
- If Netatmo has no energy recorded under your gateway, no statistic is created.
- If Home Assistant has not imported any data for more than 40 days, only the last 40 days are imported. Older missing hours are not filled in.

## Switch

The `netatmo` switch platform provides support for Legrand/BTicino switches and power plugs.

{% include integrations/actions.md %}

## Webhook Events

The Netatmo backend sends instant events to Home Assistant by using webhooks which unlocks improved responsiveness of most devices with the exception of [Netatmo Smart Home Weather Station](https://www.netatmo.com/smart-weather-station),
[Netatmo Smart Indoor Air Quality Monitor](https://www.netatmo.com/smart-indoor-air-quality-monitor) or [Netatmo Public Weather Stations](https://weathermap.netatmo.com/).

{% warning %}
Netatmo webhook events have known issues with Home Assistant Link.
It is therefore recommended to use [an individual development account](#development--testing-with-your-own-client-id).
{% endwarning %}

To be able to receive events from [Netatmo](https://www.netatmo.com/), your Home Assistant instance needs to be accessible from the web over port `443`. To achieve this you can either use your Nabu Casa account or for example Duck DNS ([Home Assistant instructions](/addons/duckdns/)). You also need to have the external URL configured in the Home Assistant [configuration](/integrations/homeassistant/#allowlist_external_urls).

Events coming in from Netatmo will be available as an event in Home Assistant and are fired as `netatmo_event`, along with their data. You can use these events to trigger automations.

You can find the available event types at the [official Netatmo API documentation](https://dev.netatmo.com/apidocumentation/security#events).

For examples, see the [Netatmo automation examples](#netatmo-automation-examples).

## Device triggers

In addition to the raw [webhook events](#webhook-events), the Netatmo integration provides device triggers that you can select in the automation editor.
Go to {% my automations title="**Settings** > **Automations & scenes**" %}, create or open an automation, then select **Add trigger** > **Device**.
These triggers wrap the underlying `netatmo_event` types for supported devices.

The following device triggers are available:

- **Smart Indoor Camera**
  - Detected movement
  - Detected a person
  - Detected a person has left
  - Detected an alarm
- **Smart Outdoor Camera**
  - Detected an outdoor event
  - Detected a human
  - Detected an animal
  - Detected a vehicle
- **Smart Thermostat** and **Smart Valve**
  - Target temperature set manually
  - Has resumed its schedule
  - Switched to "{subtype}" (subtype: Schedule, Frost guard, or Away)

## Netatmo automation examples

Use the Netatmo webhook events to react to what your cameras and sensors detect. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Counting Netatmo events

Count all events that the Netatmo API pushes to Home Assistant, with a [counter](/integrations/counter/) helper.

- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
- **Action**: Increment counter
  - **Target**: Event counter (`counter.event_counter`)

{% details "YAML example for counting Netatmo events" %}

Replace the entity ID with the one of your counter.

{% example %}
automation: |
  alias: "Netatmo event example"
  triggers:
    - trigger: event
      event_type: netatmo_event
  actions:
    - action: counter.increment
      target:
        entity_id: counter.event_counter
{% endexample %}

{% enddetails %}

### Automation: Notifying on movement at home

Create a notification when a Netatmo Smart Indoor Camera detects movement.

- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
  - **Event data**: `type: movement`
- **Action**: Create persistent notification
  - **Title**: `Netatmo event`
  - **Message**: The event message and home name, using the template from the YAML example

{% details "YAML example for a notification on movement at home" %}

{% example %}
automation: |
  alias: "Motion at home"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: movement
  actions:
    - action: persistent_notification.create
      data:
        title: "Netatmo event"
        message: >
          {{ trigger.event.data.data.message }}
          at {{ trigger.event.data.data.home_name }}
{% endexample %}

{% enddetails %}

### Automation: Notifying when a person is detected outside

Create a notification when a Netatmo Smart Outdoor Camera detects a person. To react to animals or vehicles instead, use the `animal` or `vehicle` type.

- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
  - **Event data**: `type: human`
- **Action**: Create persistent notification
  - **Title**: `Netatmo event`
  - **Message**: The event message and home name, using the template from the YAML example

{% details "YAML example for a notification when a person is detected outside" %}

{% example %}
automation: |
  alias: "Person detected outside"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: human
  actions:
    - action: persistent_notification.create
      data:
        title: "Netatmo event"
        message: >
          {{ trigger.event.data.data.message }}
          at {{ trigger.event.data.data.home_name }}
{% endexample %}

{% enddetails %}

### Automation: Notifying when a door or window opens or moves

Create a notification that says which door or window was opened or moved.

- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
  - **Event data**: `type: tag_open`
- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
  - **Event data**: `type: tag_big_move`
- **Trigger**: Manual event received
  - **Event type**: `netatmo_event`
  - **Event data**: `type: tag_small_move`
- **Action**: Create persistent notification
  - **Title**: `Netatmo event`
  - **Message**: The event message, using the template from the YAML example

{% details "YAML example for a notification when a door or window opens or moves" %}

{% example %}
automation: |
  alias: "Door or window open or movement"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_open
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_big_move
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_small_move
  actions:
    - action: persistent_notification.create
      data:
        title: "Netatmo event"
        message: "{{ trigger.event.data.data.message }}"
{% endexample %}

{% enddetails %}

## Development / Testing with your own client ID

To enable the Netatmo integration with your own development credentials, you have
to declare a new application in the [Netatmo Developer Page](https://dev.netatmo.com/).

Sign in using your username and password from your regular Netatmo account.

{% important %}
In your Netatmo Application configuration, do not enter a 'redirect URI' or a 'webhook URI'.  The 'webhook URI' is automatically registered by this integration based on the external URL configured in the Home Assistant [configuration](/integrations/homeassistant/#editing-the-general-settings-in-yaml).
{% endimportant %}

See [Application Credentials](/integrations/application_credentials) for instructions on how to configure your *Client ID* and *Client Secret*, then enable Netatmo through the integrations page.

Menu: **Settings** > **Devices & services**.

Click on the `+` sign to add an integration and click on **Netatmo**.
After completing the configuration flow, the Netatmo integration will be available.

During the process you have to choose the new Application Credentials name.

## Troubleshooting

### Receiving events

To confirm your Home Assistant instance is receiving events via webhooks, you can listen to `netatmo_event` in {% my tools_events title="**Settings** > **Tools** > **Events**" %}.

### Light

If the lights show as unavailable, the webhook has likely been banned by Netatmo. To resolve this, go to the [Netatmo Developer Page](https://dev.netatmo.com/) to unban your webhook, and then reload the integration.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

If you imported energy statistics, they are not deleted when you remove the integration. To delete them, go to {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} and search for `netatmo:`.
