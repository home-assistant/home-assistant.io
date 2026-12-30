---
description: Instructions on how to integrate SABnzbd with Home Assistant.
ha_release: 0.7
ha_domain: sabnzbd
---

The **SABnzbd** {% term integration %} allows you to monitor and control your downloads with [SABnzbd](https://sabnzbd.org) from within Home Assistant and set up automations based on download status and activity.

SABnzbd is a popular newsgroup binary downloader that automates the downloading, verification, repairing, and extraction of files from Usenet. With this integration, you can create smart home automations that respond to your download activity, monitor disk space, and control your downloads remotely.

## Use cases

Here are some practical ways you can use the SABnzbd integration:

- Download completion notifications: Get notified on your phone or smart display when downloads finish.
- Bandwidth management: Automatically pause downloads during peak internet usage hours or when streaming services are active.
- Disk space monitoring: Set up alerts when your download drive is running low on space.
- Smart scheduling: Automatically start downloads during off-peak hours when internet is faster or cheaper.
- Home theater integration: Pause downloads when movie night starts to ensure smooth streaming.
- Security monitoring: Get alerted if SABnzbd goes offline or becomes unreachable.

## Prerequisites

You need to grab your API key from your SABnzbd instance to configure this integration:

1. Navigate to your SABnzbd web interface.
2. Select *Config** {% icon "mdi:settings" %}, then **General**.
3. Copy your API key under **Security**.

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
    description: "The full URL, including port, of your SABnzbd server. Example: `http://localhost:8080` or `http://a02368d7-sabnzbd:8080`, if you are using the SABnzbd app for Home Assistant."
API key:
    description: "The API key of your SABnzbd server. You can find this in the SABnzbd web interface under **Config** {% icon "mdi:settings" %} (top right) > **General** > **Security**."
{% endconfiguration_basic %}

## Supported functionality

### Binary sensors

- **Warnings**: Indicates if SABnzbd has any warnings (for example, disk space low, download errors)

### Buttons

- **Pause**: Pause all downloads
- **Resume**: Resume paused downloads

### Sensors

This integration creates the following sensors to monitor your SABnzbd instance:

- **Status**: The current status of SABnzbd (such as Idle, Downloading, or Paused)
- **Speed**: The current download speed in MB/s
- **Queue**: The total size of the download queue in GB
- **Left to download**: The remaining size of the download queue in GB
- **Total disk space**: The total disk size at SABnzbd's download location in GB
- **Free disk space**: The available disk space at SABnzbd's download location in GB
- **Queue count**: The number of items in the download queue
- **Total**: Total GB downloaded since SABnzbd was last restarted

### Numbers

- **Speedlimit**: Set the download speed limit (as a percentage of your configured maximum speed).

## SABnzbd automation examples

Use the SABnzbd entities to keep track of your downloads and to control them. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when downloads finish

Send a notification when SABnzbd has finished downloading.

- **Trigger**: State changed
  - **Entity**: Your SABnzbd Status (`sensor.sabnzbd_status`)
  - **From**: `Downloading`
  - **To**: `Idle`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Download complete`
  - **Message**: `SABnzbd has finished downloading and extracting files.`

{% details "YAML example for a notification when downloads finish" %}

Replace the entity IDs with the ones of your SABnzbd Status sensor and notification device.

{% example %}
automation: |
  alias: "SABnzbd download complete"
  triggers:
    - trigger: state
      entity_id: sensor.sabnzbd_status
      from: "Downloading"
      to: "Idle"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Download complete"
        message: "SABnzbd has finished downloading and extracting files."
{% endexample %}

{% enddetails %}

### Automation: Warning when disk space runs low

Send a notification when the free space on your download drive drops below 10 GB.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your SABnzbd Free disk space (`sensor.sabnzbd_free_disk_space`)
  - **Below**: `10`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Low disk space`
  - **Message**: The free disk space, using the template from the YAML example

{% details "YAML example for a low disk space warning" %}

Replace the entity IDs with the ones of your SABnzbd Free disk space sensor and notification device.

{% example %}
automation: |
  alias: "SABnzbd low disk space warning"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.sabnzbd_free_disk_space
      below: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Low disk space"
        message: >
          The download drive has only
          {{ states('sensor.sabnzbd_free_disk_space') }} GB free.
{% endexample %}

{% enddetails %}

### Automation: Pausing downloads while you watch TV

Pause downloads when your TV starts playing.

- **Trigger**: State changed
  - **Entity**: Living room TV (`media_player.living_room_tv`)
  - **To**: Playing
- **Condition**: State
  - **Entity**: Your SABnzbd Status (`sensor.sabnzbd_status`)
  - **State**: `Downloading`
- **Action**: Press button
  - **Target**: Your SABnzbd Pause (`button.sabnzbd_pause`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Downloads paused for movie time.`

{% details "YAML example for pausing downloads while you watch TV" %}

Replace the entity IDs with the ones of your TV, your SABnzbd entities, and notification device.

{% example %}
automation: |
  alias: "Pause downloads during movie time"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_tv
      to: "playing"
  conditions:
    - condition: state
      entity_id: sensor.sabnzbd_status
      state: "Downloading"
  actions:
    - action: button.press
      target:
        entity_id: button.sabnzbd_pause
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Downloads paused for movie time."
{% endexample %}

{% enddetails %}

### Automation: Resuming downloads after you watch TV

Resume the paused downloads 5 minutes after your TV stops playing.

- **Trigger**: State changed
  - **Entity**: Living room TV (`media_player.living_room_tv`)
  - **From**: Playing
  - **For at least**: 5 minutes
- **Condition**: State
  - **Entity**: Your SABnzbd Status (`sensor.sabnzbd_status`)
  - **State**: `Paused`
- **Action**: Press button
  - **Target**: Your SABnzbd Resume (`button.sabnzbd_resume`)

{% details "YAML example for resuming downloads after you watch TV" %}

Replace the entity IDs with the ones of your TV and your SABnzbd entities.

{% example %}
automation: |
  alias: "Resume downloads after movie time"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_tv
      from: "playing"
      for:
        minutes: 5
  conditions:
    - condition: state
      entity_id: sensor.sabnzbd_status
      state: "Paused"
  actions:
    - action: button.press
      target:
        entity_id: button.sabnzbd_resume
{% endexample %}

{% enddetails %}

### Automation: Lowering the download speed during peak hours

Reduce the download speed to 30% during peak hours, from 18:00.

- **Trigger**: Time
  - **At time**: `18:00`
- **Action**: Set number value
  - **Target**: Your SABnzbd Speedlimit (`number.sabnzbd_speedlimit`)
  - **Value**: `30`

{% details "YAML example for lowering the download speed during peak hours" %}

Replace the entity ID with the one of your SABnzbd Speedlimit entity.

{% example %}
automation: |
  alias: "SABnzbd peak hours speed limit"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: number.set_value
      target:
        entity_id: number.sabnzbd_speedlimit
      data:
        value: 30
{% endexample %}

{% enddetails %}

### Automation: Downloading at full speed outside peak hours

Set the download speed back to 100% at 23:00, when peak hours are over.

- **Trigger**: Time
  - **At time**: `23:00`
- **Action**: Set number value
  - **Target**: Your SABnzbd Speedlimit (`number.sabnzbd_speedlimit`)
  - **Value**: `100`

{% details "YAML example for downloading at full speed outside peak hours" %}

Replace the entity ID with the one of your SABnzbd Speedlimit entity.

{% example %}
automation: |
  alias: "SABnzbd off-peak full speed"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: number.set_value
      target:
        entity_id: number.sabnzbd_speedlimit
      data:
        value: 100
{% endexample %}

{% enddetails %}

## Creating a SABnzbd dashboard card

Create a comprehensive SABnzbd monitoring card for your dashboard:

```yaml
type: entities
title: SABnzbd Downloads
entities:
  - entity: sensor.sabnzbd_status
    name: Status
  - entity: sensor.sabnzbd_speed
    name: Download speed
  - entity: sensor.sabnzbd_queue_count
    name: Items in queue
  - entity: sensor.sabnzbd_left_to_download
    name: Remaining
  - type: divider
  - entity: button.sabnzbd_pause
    name: Pause downloads
  - entity: button.sabnzbd_resume
    name: Resume downloads
  - type: divider
  - entity: sensor.sabnzbd_free_disk_space
    name: Free space
  - entity: number.sabnzbd_speedlimit
    name: Speed limit
```

## Data updates

The SABnzbd integration {% term polling polls %} data from your SABnzbd server every 30 seconds by default. This provides near real-time updates of download progress, queue status, and system information without putting excessive load on your SABnzbd instance.

## Troubleshooting

### SABnzbd not found or unreachable

1. Verify SABnzbd is running: Check that SABnzbd is running and accessible via its web interface.
2. Check the URL: Ensure you're using the correct URL format including the port (typically `http://localhost:8080`).
3. Test API key: Verify your API key is correct by comparing it in the SABnzbd web interface.
4. Network connectivity: If SABnzbd is on another device, ensure Home Assistant can reach it over the network
5. Firewall settings: Check that your firewall allows connections to SABnzbd's port.
6. Enable debug logging: Temporarily enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics) for the SABnzbd integration to get more detailed error messages.

### SABnzbd app-specific issues

If you're using the SABnzbd app for Home Assistant (formerly known as add-on):

1. Use internal URL: Use `http://a02368d7-sabnzbd:8080` instead of `localhost`.
2. Check app logs: Review the SABnzbd app logs for any error messages.
3. App configuration: Ensure the app is properly configured and started.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
