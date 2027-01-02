---
description: Instructions on how to integrate NZBGet within Home Assistant.
ha_release: 0.17
ha_domain: nzbget
---

The **NZBGet** {% term integration %} allows you to monitor and control your downloads with [NZBGet](https://nzbget.net/) from within Home Assistant. It also allows you to set up automation based on the information.

{% include integrations/config_flow.md %}

## Sensor

This integration will create these sensors:

- `nzbget_article_cache`: Article cache size in MB.
- `nzbget_average_speed`: Average download rate since server start in MB/s.
- `nzbget_download_paused`: Whether downloading is paused.
- `nzbget_speed`: Current download rate in MB/s.
- `nzbget_queue_size`: Remaining size to download in MB.
- `nzbget_disk_free`: Free disk space at the storage location of NZBGet.
- `nzbget_post_processing_jobs`: Number of Par-Jobs or Post-processing script jobs in the post-processing queue.
- `nzbget_post_processing_paused`: Whether post processing is paused.
- `nzbget_uptime`: NZBGet server uptime.
- `nzbget_size`: Amount of data downloaded since server start in MB.
- `nzbget_speed_limit`: Download queue speed limit in MB/s.

## Download events

The NZBGet integration continuously monitors nzbget's download history. When a download completes, an event usable for automation is triggered on the Home Assistant Bus.

Possible events are:

- `nzbget_download_complete`

The event includes the name, category, and status of the downloaded nzb.

{% include integrations/actions.md %}

## NZBGet automation examples

Use the NZBGet download events to get notified when downloads complete. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying on a completed download

Send a Telegram message when a download in the `tv` category completes.

- **Trigger**: Manual event received
  - **Event type**: `nzbget_download_complete`
  - **Event data**: `category: tv`
- **Action**: Send a notification message
  - **Target**: Your Telegram chat (`notify.telegram_bot_chat`)
  - **Title**: `Download completed!`
  - **Message**: The name of the download, using the template from the YAML example

{% details "YAML example for a notification on a completed download" %}

Replace the entity ID with the one of your [Telegram bot notify entity](/integrations/telegram_bot/#notifiers).

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Completed download"
  triggers:
    - trigger: event
      event_type: nzbget_download_complete
      event_data:
        category: tv
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.telegram_bot_chat
      data:
        title: "Download completed!"
        message: "{{ trigger.event.data.name }}"
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}
