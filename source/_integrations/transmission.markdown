---
description: Instructions on how to integrate Transmission within Home Assistant.
ha_release: 0.87
ha_domain: transmission
---

The **Transmission** {% term integration %} allows you to monitor your [Transmission](https://www.transmissionbt.com/) BitTorrent downloads from within Home Assistant and set up automations based on that information.

## Prerequisites

Before setting up the Transmission integration, ensure you have:

1. Transmission installed and running on your network.
2. The IP address or hostname and port of your Transmission instance.
3. The username and password of your Transmission instance, if set.
4. Your Transmission client must first be configured to allow remote access. In your Transmission client navigate to **Preferences** > **Remote** tab and then click the **Allow remote access** checkbox.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address or hostname of your Transmission instance. For example: `192.168.1.100` or `transmission.local`."
Path:
  description: "The RPC request target path, for example, `/transmission/rpc`."
Port:
  description: "The port Transmission is running on. Default is `9091`."
Username:
  description: "Your Transmission username, if set."
Password:
  description: "Your Transmission password, if set."
Uses an SSL certificate:
  description: "Connect to the Transmission RPC interface using HTTPS."
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Limit:
  description: "The maximum number of torrents listed in the `torrent_info` attribute, from 1 to 500. Defaults to 10."
Order:
  description: "The order of the torrents in the `torrent_info` attribute: oldest first (the default), newest first, best ratio first, or worst ratio first."
{% endconfiguration_basic %}

## Supported functionality

The **Transmission** integration provides the following sensors and switches.

### Sensors

- The status of your Transmission daemon.
- The current download speed [MB/s].
- The current upload speed [MB/s].
- The current number of active torrents.
- The current number of paused torrents.
- The total number of torrents present in the client.
- The current number of started torrents (downloading).
- The current number of completed torrents (seeding).
- The current session downloaded data [GB].
- The current session uploaded data [GB].
- The total downloaded data [GB].
- The total uploaded data [GB].
- The current session upload/download ratio.
- The total upload/download ratio.
- The available disk space of the download directory [GB].

### Switches

- A switch to start/stop all torrents.
- A switch to enable turtle mode (a.k.a. alternative speed limits).

## Event entity

The **Transmission** {% term integration %} provides an {% term "Event entity" %} that records the last torrent event. The entity state stores the time of that event, and several event attributes provide more details that you can use in automations.

- **State attribute**: `event_type`
  - **Description**: The type of the last torrent event. Possible states are Started, Downloaded, and Removed.

- **State attribute**: `name`
  - **Description**: The filename of the torrent.

- **State attribute**: `id`
  - **Description**: The ID of the torrent within **Transmission**.

- **State attribute**: `download_path`
  - **Description**: The path where the torrent content is downloaded.

- **State attribute**: `labels`
  - **Description**: The list of labels added to the torrent.

For an example, see the [automation that notifies you when a torrent is downloaded](#automation-notifying-when-a-torrent-is-downloaded).

## Event automation

The Transmission integration is continuously monitoring the status of torrents in the target client. Once a torrent is started or completed, an event is triggered on the Home Assistant Bus containing the torrent name, ID, and labels, which can be used with automations.

Possible events are:

- `transmission_downloaded_torrent`
- `transmission_started_torrent`
- `transmission_removed_torrent`

Inside the event, there is the name of the torrent that is started or completed and the path where the files are downloaded, as seen in the Transmission User Interface.

For an example, see the [automation that removes downloaded torrents with a label](#automation-removing-downloaded-torrents-with-a-label).

{% include integrations/actions.md %}

## Transmission automation examples

Use the Transmission event entity and events to react to your torrents. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when a torrent is downloaded

Create a persistent notification when a torrent is downloaded.

- **Trigger**: State changed
  - **Entity**: Transmission Torrent (`event.transmission_torrent`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Transmission Torrent (`event.transmission_torrent`)
  - **Attribute**: Event type
  - **State**: Downloaded
- **Action**: Create persistent notification
  - **Message**: The name of the torrent, using the template from the YAML example

{% details "YAML example for a notification when a torrent is downloaded" %}

Replace the entity ID with the one of your Transmission event entity.

{% example %}
automation: |
  alias: "Transmission torrent downloaded event"
  triggers:
    - trigger: state
      entity_id: event.transmission_torrent
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.transmission_torrent
      attribute: event_type
      state: "downloaded"
  actions:
    - action: persistent_notification.create
      data:
        message: >
          {{ state_attr(trigger.entity_id, 'name') }} was downloaded.
{% endexample %}

{% enddetails %}

### Automation: Removing downloaded torrents with a label

Create a persistent notification when a download is complete, and remove the torrent from the client if it has the `Remove` label. The downloaded files stay.

- **Trigger**: Manual event received
  - **Event type**: `transmission_downloaded_torrent`
- **Action**: Send a persistent notification
  - **Message**: The name, download path, and labels of the torrent, using the template from the YAML example
- **Action**: If-then
  - **If**: Template, which checks if the torrent has the `Remove` label
  - **Then**: Remove torrent, with your Transmission entry as **Transmission entry**, and the torrent ID from the event as **ID**, using the template from the YAML example

{% details "YAML example for removing downloaded torrents with a label" %}

Replace `YOUR_TRANSMISSION_ENTRY_ID` with the ID of your Transmission entry. When you create the automation in the editor, you can select the entry under **Transmission entry** instead.

{% example %}
automation: |
  alias: "Transmission download complete"
  triggers:
    - trigger: event
      event_type: transmission_downloaded_torrent
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          {{ trigger.event.data.name }} downloaded to
          {{ trigger.event.data.download_path }} with labels
          {{ trigger.event.data.labels }}
    - if:
        - "{{ 'Remove' in trigger.event.data.labels }}"
      then:
        - action: transmission.remove_torrent
          data:
            entry_id: YOUR_TRANSMISSION_ENTRY_ID
            id: "{{ trigger.event.data.id }}"
{% endexample %}

{% enddetails %}

## Templating

### Attribute `torrent_info`

All `*_torrents` sensors, such as `sensor.transmission_total_torrents` or `sensor.transmission_started_torrents`, have a state attribute `torrent_info` that contains information about the torrents that are currently in a corresponding state. You can see this information in {% my tools_states title="**Settings** > **Tools** > **States**" %} > `sensor.transmission_total_torrents` > **Attributes**, or by adding a [Markdown card](/dashboards/markdown/) to a dashboard with the following code:

```yaml
content: >
  {% set payload = state_attr('sensor.transmission_total_torrents', 'torrent_info') %}

  {% for torrent in payload.items() %} {% set name = torrent[0] %} {% set data = torrent[1] %}

  {{ name|truncate(20) }} is {{ data.percent_done }}% complete, with {{ data.ratio }} ratio, {{ data.eta }} remaining {% endfor %}
type: markdown
```

## Data updates

The integration {% term polling polls %} the Transmission server every 2 minutes.

## Removing the integration

This integration follows standard integration removal. After removal, your Transmission instance continues running with its current configuration.

{% include integrations/remove_device_service.md %}
