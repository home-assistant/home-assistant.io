---
description: Instructions on how to integrate Emby into Home Assistant.
ha_release: 0.32
ha_domain: emby
---

The **Emby** {% term integration %} lets you see what's playing on your [Emby](https://emby.media/) media server and control playback from Home Assistant. It creates a media player for each client that is connected to the server, such as a TV app, a web browser, or a phone.

## Prerequisites

1. Sign in to your Emby server as an administrator, and open the dashboard.
2. Go to **Advanced** > **API Keys**.
3. Select **New API Key**, and enter a name, like `Home Assistant`.
4. Copy the key. You need it during setup.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Emby server."
Port:
  description: "The port of your Emby server. The default is `8096`. If you turn on **Uses an SSL certificate**, change it to `8920`, unless your server uses a different port."
Uses an SSL certificate:
  description: "Connect to the Emby server over HTTPS. Home Assistant doesn't verify the certificate, so a self-signed certificate works."
API key:
  description: "The API key you created in the Emby dashboard."
{% endconfiguration_basic %}

### Moving from YAML

If you set up Emby in your {% term "`configuration.yaml`" %} file, Home Assistant imports it automatically when it starts. After the import, remove the `emby` media player platform from your {% term "`configuration.yaml`" %} file. If the import fails, a repair explains why. Fix the problem and restart Home Assistant to try the import again.

## Supported functionality

### Media players

The integration creates a media player for each client session on the Emby server, named `Emby` followed by the client name. The media player shows:

- The title of what is playing
- For TV shows, the series, season, and episode
- For music, the album, artist, and album artist
- The artwork
- The playback position
- The Emby user who is signed in on the client, as the app name

For clients that support remote control, you can play, pause, stop, skip to the next or previous item, and seek.

## Emby automation examples

The Emby media players let you control playback from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Pause playback when the doorbell rings

Pause what's playing on the living room TV when someone rings the doorbell, so you don't miss anything.

- **Trigger**: State changed
  - **Entity**: Doorbell (`binary_sensor.doorbell`)
  - **To**: On
- **Condition**: State
  - **Entity**: Emby Living room TV (`media_player.emby_living_room_tv`)
  - **State**: Playing
- **Action**: Pause media
  - **Target**: Emby Living room TV (`media_player.emby_living_room_tv`)

{% details "YAML example for pausing playback when the doorbell rings" %}

Replace the entity IDs with the ones of your doorbell and your Emby media player.

{% example %}
automation: |
  alias: "Pause Emby when the doorbell rings"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  conditions:
    - condition: state
      entity_id: media_player.emby_living_room_tv
      state: "playing"
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.emby_living_room_tv
{% endexample %}

{% enddetails %}

### Automation: Stop playback at bedtime

Stop playback on the kids' tablet at bedtime.

- **Trigger**: Time
  - **At time**: `20:00`
- **Action**: Stop media
  - **Target**: Emby Kids tablet (`media_player.emby_kids_tablet`)

{% details "YAML example for stopping playback at bedtime" %}

Replace the entity ID with the one of your Emby media player.

{% example %}
automation: |
  alias: "Stop Emby playback at bedtime"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: media_player.media_stop
      target:
        entity_id: media_player.emby_kids_tablet
{% endexample %}

{% enddetails %}

## Data updates

The Emby server pushes changes to Home Assistant as they happen. If the connection to the server is lost, Home Assistant reconnects automatically.

## Known limitations

- A media player is unavailable while its client is not connected to the Emby server, and while Home Assistant is not connected to the server.
- The integration does not support volume control, turning clients on or off, starting a specific movie or song, or browsing your media library.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

If you no longer need the API key, delete it in the Emby dashboard under **Advanced** > **API Keys**.
