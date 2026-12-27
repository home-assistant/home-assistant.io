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

## Use cases

The integration can be used to build automations to help and notify you of new media requests and issues.

## Example automations

{% details "Send me a push notification on a new request" %}

```yaml
alias: "Overseerr push notification"
description: "Send me a push notification on a new media request"
triggers:
  - trigger: state
    entity_id:
      - event.overseerr_last_media_event
    not_from:
      - unknown
      - unavailable
conditions:
  - condition: template
    value_template: >-
      {{ state_attr('event.overseerr_last_media_event', 'event_type') ==
      'pending' }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    metadata: {}
    data:
      message: >-
        {{ state_attr('event.overseerr_last_media_event', 'subject') }} has been
        requested
```
{% enddetails %}

{% details "Send notification when open issues exceed threshold" %}

```yaml
alias: "Notify when too many open issues"
description: "Alert when open issues in Overseerr exceed 10"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_open_issues
    above: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Warning: {{ states('sensor.overseerr_open_issues') }} open issues in Overseerr!
      title: "High Issue Count"
```
{% enddetails %}

{% details "Track audio issues trend with statistics sensor" %}

```yaml
alias: "Monitor audio issue trends"
description: "Create a statistics sensor to track audio issue trends over time"
sensor:
  - platform: statistics
    name: "Audio Issues Statistics"
    entity_id: sensor.overseerr_audio_issues
    state_characteristic: mean
    max_age:
      days: 7
    sampling_size: 100
```
{% enddetails %}

{% details "Alert when video issues spike" %}

```yaml
alias: "Video issues spike alert"
description: "Notify when video issues increase significantly"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_video_issues
    above: 5
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Video issues are elevated: {{ states('sensor.overseerr_video_issues') }} issues detected
      title: "Video Quality Alert"
```
{% enddetails %}

{% details "Daily issue report" %}

```yaml
alias: "Daily Overseerr issue summary"
description: "Send a daily report of all issue types"
triggers:
  - trigger: time
    at: "09:00:00"
conditions:
  - condition: numeric_state
    entity_id: sensor.overseerr_total_issues
    above: 0
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Overseerr Daily Report"
      message: >-
        Total Issues: {{ states('sensor.overseerr_total_issues') }}
        Open: {{ states('sensor.overseerr_open_issues') }}
        Closed: {{ states('sensor.overseerr_closed_issues') }}
        Video: {{ states('sensor.overseerr_video_issues') }}
        Audio: {{ states('sensor.overseerr_audio_issues') }}
        Subtitle: {{ states('sensor.overseerr_subtitle_issues') }}
```
{% enddetails %}

{% details "Create dashboard badge for subtitle issues" %}

```yaml
type: entity
entity: sensor.overseerr_subtitle_issues
name: Subtitle Issues
icon: mdi:subtitles
```
{% enddetails %}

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
