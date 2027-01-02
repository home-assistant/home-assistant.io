---
description: Instructions on how to set up Seerr with Home Assistant.
ha_release: 2025.2
ha_domain: overseerr
---

Seerr is a service that allows you to manage media requests and to integrate these media requests with Plex, Jellyfin, Radarr, and Sonarr. The **Seerr** {% term integration %} allows you to integrate your [Seerr](https://seerr.dev/) instance. The integration is backward compatible with [Overseerr](https://github.com/sct/overseerr).

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
    description: "The URL of your Seerr instance."
    required: true
    type: string
API key:
    description: "The API key of your Seerr instance, which can be found in the Seerr settings."
    required: true
    type: string
Manage the Seerr webhook:
    description: "Lets Home Assistant set up the webhook in Seerr and replace an existing one. Turn this off to keep your own webhook."
    required: true
    type: boolean
    default: true
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Manage the Seerr webhook:
    description: "Lets Home Assistant set up the webhook in Seerr and replace an existing one. Turn this off to keep your own webhook. This is on by default."
{% endconfiguration_basic %}

## Supported versions

The latest version of Seerr is supported by this integration.

## Supported functionality

The Seerr integration provides a couple of entities to Home Assistant.
Below is an overview of these entities.

### Events

Seerr provides an event entity for updates around media.
The possible events that this entity has are:
 - `pending`
 - `approved`
 - `available`
 - `failed`
 - `declined`
 - `auto_approved`

Relevant data about the request is stored in the attributes.

### Sensors

The integration provides statistics for both requests and issues stored in Seerr.

#### Request sensors

There are sensors for:
 - Total requests
 - Movie requests
 - TV requests
 - Pending requests
 - Declined requests
 - Processing requests
 - Available requests

#### Issue sensors

There are sensors for:
 - Total issues
 - Open issues
 - Closed issues
 - Video issues
 - Audio issues
 - Subtitle issues

{% include integrations/actions.md %}

## Seerr automation examples

Use the Seerr event entity and sensors to get notified about new media requests and issues. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying about a new request

Send a push notification when someone requests new media.

- **Trigger**: State changed
  - **Entity**: Seerr Last media event (`event.seerr_last_media_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Seerr Last media event (`event.seerr_last_media_event`)
  - **Attribute**: Event type
  - **State**: Pending
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The requested media, using the template from the YAML example

{% details "YAML example for a notification about a new request" %}

Replace the entity IDs with the ones of your Seerr event entity and notification device.

{% example %}
automation: |
  alias: "Seerr push notification"
  triggers:
    - trigger: state
      entity_id: event.seerr_last_media_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.seerr_last_media_event
      attribute: event_type
      state: "pending"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ state_attr('event.seerr_last_media_event', 'subject') }}
          has been requested.
{% endexample %}

{% enddetails %}

### Automation: Notifying when open issues exceed a threshold

Send a notification when there are more than 10 open issues in Seerr.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Seerr Open issues (`sensor.seerr_open_issues`)
  - **Above**: `10`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `High issue count`
  - **Message**: The number of open issues, using the template from the YAML example

{% details "YAML example for a notification when open issues exceed a threshold" %}

Replace the entity IDs with the ones of your Seerr open issues sensor and notification device.

{% example %}
automation: |
  alias: "Notify when too many open issues"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.seerr_open_issues
      above: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High issue count"
        message: >
          Warning: {{ states('sensor.seerr_open_issues') }}
          open issues in Seerr!
{% endexample %}

{% enddetails %}

### Automation: Alerting when video issues spike

Send a notification when there are more than 5 video issues.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Seerr Video issues (`sensor.seerr_video_issues`)
  - **Above**: `5`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Video quality alert`
  - **Message**: The number of video issues, using the template from the YAML example

{% details "YAML example for an alert when video issues spike" %}

Replace the entity IDs with the ones of your Seerr video issues sensor and notification device.

{% example %}
automation: |
  alias: "Video issues spike alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.seerr_video_issues
      above: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Video quality alert"
        message: >
          Video issues are elevated:
          {{ states('sensor.seerr_video_issues') }} issues detected.
{% endexample %}

{% enddetails %}

### Automation: Sending a daily issue report

Every morning at 09:00, send a report of all issue types when there are any issues.

- **Trigger**: Time
  - **At time**: `09:00`
- **Condition**: Numeric state
  - **Entity**: Seerr Total issues (`sensor.seerr_total_issues`)
  - **Above**: `0`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Seerr daily report`
  - **Message**: The number of issues of each type, using the template from the YAML example

{% details "YAML example for a daily issue report" %}

Replace the entity IDs with the ones of your Seerr issue sensors and notification device.

{% example %}
automation: |
  alias: "Daily Seerr issue summary"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.seerr_total_issues
      above: 0
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Seerr daily report"
        message: |
          Total issues: {{ states('sensor.seerr_total_issues') }}
          Open: {{ states('sensor.seerr_open_issues') }}
          Closed: {{ states('sensor.seerr_closed_issues') }}
          Video: {{ states('sensor.seerr_video_issues') }}
          Audio: {{ states('sensor.seerr_audio_issues') }}
          Subtitle: {{ states('sensor.seerr_subtitle_issues') }}
{% endexample %}

{% enddetails %}

## Tracking Seerr issues

### Tracking the audio issues trend with a statistics sensor

```yaml
sensor:
  - platform: statistics
    name: "Audio issues statistics"
    entity_id: sensor.seerr_audio_issues
    state_characteristic: mean
    max_age:
      days: 7
    sampling_size: 100
```

### Showing subtitle issues on a dashboard

```yaml
type: entity
entity: sensor.seerr_subtitle_issues
name: Subtitle issues
icon: mdi:subtitles
```

## Data updates

By default, when loading the integration, it will try to configure the webhook in Seerr to give updates to Home Assistant.
This makes the integration a push-based integration.

When the integration receives an update about the requests, it updates the statistics to make sure they are up to date.
In addition, the integration checks for updates every 5 minutes.

If you turn off **Manage the Seerr webhook**, the webhook in Seerr is left as is. The sensors are then updated every 5 minutes, and the media event entity is unavailable.

## Known limitations

There are a few known limitations for using the integration:
- Seerr is only capable of having one webhook set up at a time.
This means you can only have one Home Assistant instance connected to your Seerr instance at a time.
By default, the integration replaces a webhook you set up yourself. To keep your own webhook, turn off **Manage the Seerr webhook** during setup or in the integration options.
- The integration is not able to function with <abbr title="cross-site request forgery">CSRF</abbr> protection turned on. In Overseer, go to **Settings** and turn off the **CSRF Protection**.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}

## Troubleshooting

{% details "Failed to register Seerr webhook" %}

Make sure your Seerr instance can reach your Home Assistant instance.
{% enddetails %}
