---
description: Instructions on how to integrate pyLoad download manager with Home Assistant.
ha_release: 0.58
ha_domain: pyload
---

The [**pyLoad**](https://pyload.net/) {% term integration %} enables monitoring your downloads directly in Home Assistant. This integration provides various sensors to keep track of your download activities and allows creating automations based on the sensor information, alongside button and switch controls for performing specific tasks such as aborting downloads and managing file restarts.

## About pyLoad

**pyLoad** is an open-source download manager designed for always-on devices like home servers, NAS systems, and routers. It supports various file hosts, container formats, and web standards, enabling fully automated, unattended downloads. With its web interface, pyLoad allows for easy remote management from any device.

## How you can use this integration

The **pyLoad** integration allows you to monitor and control your downloads directly from Home Assistant. Here are some ways you can use it:

- **Track active downloads** – Send a notification when all downloads are complete or if the queue is empty.
- **Free space alerts** – Set up an automation to alert you when disk space is low, ensuring downloads don’t fail due to storage issues.
- **Pause downloads** – Automatically pause downloads when streaming or gaming to avoid bandwidth congestion, then resume them later.

## Prerequisites

To set up the pyLoad integration, you must have a running pyLoad instance on your home server, NAS, or any other device. An always-on device is recommended. Ensure that pyLoad's web interface is accessible for Home Assistant.

If you haven't set up pyLoad yet, an easy way to get it up and running is by installing the [pyLoad-ng app for Home Assistant](https://github.com/tr4nt0r/pyload-ng).

- During the setup process in Home Assistant, you will need:
  - pyLoad account credentials – A valid *username* and *password* to authenticate with pyLoad.
  - The full URL of your pyLoad web interface, including the protocol (HTTP or HTTPS), hostname or IP address, port (pyLoad uses 8000 by default), and any path prefix if applicable.

{% note %}

The account used for integration must either be an admin account or one with at least the following permissions: `DELETE`, `STATUS`, `LIST`, and `MODIFY`. You can set up and manage users and permissions under **Settings -> Users** in the pyLoad web interface.

{% endnote %}

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
URL:
  description: "The full URL of the pyLoad web interface, including the protocol (HTTP or HTTPS), hostname or IP address, port, and any path prefix if applicable. Example: `https://example.com:8000/path`"
Verify SSL certificate:
  description: "If checked, the SSL certificate will be validated to ensure a secure connection."
API key:
  description: "The API key to authenticato with the pyLoad API."
Username [Deprecated]:
  description: "The username used to access the pyLoad instance. No longer supported with pyLoad 0.5.0b3.dev97 or later."
Password [Deprecated]:
  description: "The password associated with the pyLoad account. No longer supported with pyLoad 0.5.0b3.dev97 or later."
{% endconfiguration_basic %}

## Sensors

- **Speed**: Monitors the current download speed.
- **Active downloads**: Indicates the number of files pyLoad is actively downloading
- **Downloads in queue**: Shows the number of downloads currently in the queue.
- **Finished downloads**: Indicates the number of completed downloads.
- **Free space**: Shows the available disk space in the download directory.

## Buttons

- **Abort all running downloads**: Aborts all currently running downloads.
- **Delete finished files/packages**: Deletes all finished files and packages.
- **Restart all failed files/packages**: Restarts all failed downloads.
- **Restart pyLoad core**: Restarts the pyLoad core.

## Switches

- **Pause/Resume Queue**: Pauses or resumes the download queue. When paused, active downloads will continue, but new downloads in the queue will not start.
- **Auto-reconnect**: If configured, enables pyLoad to automatically reconnect the internet connection.

## pyLoad automation examples

Use the pyLoad entities to control your downloads automatically. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Pausing downloads when disk space is low

Pause new downloads when your available disk space falls below 5 GiB (about 5.4 GB).

- **Trigger**: Numeric state crossed threshold
  - **Entity**: pyLoad Free space (`sensor.pyload_free_space`)
  - **Below**: `5`
- **Action**: Turn off switch
  - **Target**: pyLoad Pause/Resume queue (`switch.pyload_pause_resume_queue`)
- **Action**: Send a persistent notification
  - **Message**: `Free space is low, pausing pyLoad queue.`

{% details "YAML example for pausing downloads when disk space is low" %}

Replace the entity IDs with the ones of your pyLoad free space sensor and pause/resume queue switch. The free space sensor shows its value in GiB by default. If you changed its unit, change the threshold to match.

{% example %}
automation: |
  alias: "Pause pyLoad queue when disk space is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.pyload_free_space
      below: 5
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.pyload_pause_resume_queue
    - action: notify.persistent_notification
      data:
        message: "Free space is low, pausing pyLoad queue."
{% endexample %}

{% enddetails %}

### Automation: Halting downloads when watching Netflix

Halt all active pyLoad downloads when Netflix starts playing on your media player.

- **Trigger**: State changed
  - **Entity**: Your media player (`media_player.android_tv`)
  - **To**: Playing
- **Condition**: State
  - **Entity**: Your media player (`media_player.android_tv`)
  - **Attribute**: App ID
  - **State**: `com.netflix.ninja`
- **Action**: Press button
  - **Target**: pyLoad Abort all running downloads (`button.pyload_abort_all_running_downloads`)
- **Action**: Send a persistent notification
  - **Message**: `pyLoad downloads have been halted because Netflix streaming started.`

{% details "YAML example for halting downloads when watching Netflix" %}

Replace the entity IDs with the ones of your media player and pyLoad abort button.

{% example %}
automation: |
  alias: "Halt pyLoad downloads when watching Netflix"
  triggers:
    - trigger: state
      entity_id: media_player.android_tv
      to: "playing"
  conditions:
    - condition: state
      entity_id: media_player.android_tv
      attribute: app_id
      state: "com.netflix.ninja"
  actions:
    - action: button.press
      target:
        entity_id: button.pyload_abort_all_running_downloads
    - action: notify.persistent_notification
      data:
        message: >
          pyLoad downloads have been halted because Netflix streaming started.
{% endexample %}

{% enddetails %}

## Data updates

This integration {% term polling polls %} your **pyLoad** instance every 20 seconds. If you prefer a different update frequency, you can define a **custom polling interval** — see [Defining a custom polling interval](/common-tasks/general/#defining-a-custom-polling-interval) for details.

## Known limitations

- **Paused downloads**: When the download queue is paused, active downloads will continue, but new downloads in the queue will not start until the queue is resumed.
- **Halt all downloads**: To completely halt downloading, use the `Abort all running downloads` action. The `Restart failed files/packages` action will also resume any aborted downloads.

## Troubleshooting

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue reoccurs, stop the debug logging again (*download of debug log file will start automatically*). Further, if still possible, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}
