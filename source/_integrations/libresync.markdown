---
description: Instructions on how to integrate audio hubs built on the Libre Wireless LibreSync platform, such as the Platin Stereo Hub, into Home Assistant.
ha_domain: libresync
ha_release: '2026.11'
---

The **LibreSync** {% term integration %} lets you control audio hubs built on the Libre Wireless LibreSync platform over your local network, such as the Platin Stereo Hub. It needs no cloud account, and the vendor's app is only needed for the hub's initial setup.

## Use cases

- Show what the hub is playing, and from which source, on a dashboard.
- Lower the volume in the evening from an automation.
- Mute the hub on any source, including the TV, when the phone rings or someone presses the doorbell.

## Supported devices

The integration has been tested with:

- Platin Stereo Hub, firmware 1.52

The same hardware and software are sold under other brands, and are expected to work, but have not been tested: System Audio Stereo Hub, Buchardt Audio Stereo Hub, Econik Stereo Hub, and Triangle Compact Stereo Hub.

The newer hubs built on Libre's LS10 module, such as the Platin Stereo Hub HT (New Generation, model PTX3) and the Platin Surround Hub, are currently not supported, and the integration refuses to add them. On these hubs, port 7777, which carries volume and playback, does not accept the integration's connection.

## Prerequisites

- The hub must be connected to the same network as Home Assistant, and set up in the vendor's app.
- Home Assistant must be able to reach the hub on TCP ports 50006 and 7777, which control it, and on TCP port 38400, where the hub describes itself when it is added.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of the hub, for example `192.168.1.50`. You can find it in your router's list of connected devices.
{% endconfiguration_basic %}

## Supported functionality

### Media player

The hub is represented by a media player entity, which provides:

- Playback state, including whether sound is coming out of a physical input.
- Source selection, from the list of inputs the hub reports.
- Volume control and simulated mute (see [Known limitations](#known-limitations)).
- Play, pause, stop, next track, and previous track, for content streamed to the hub.
- The title, artist, album, artwork, duration, and position of the current track.

## LibreSync automation examples

{% include docs/paste_yaml_tip.md %}

### Automation: Lower the volume in the evening

- **Trigger**: Time: 22:00
- **Action**: Media player: set the hub's volume to 20%

{% details "YAML example for lowering the volume in the evening" %}

{% example %}
automation: |
  alias: "Lower the hub volume in the evening"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.stereo_hub
      data:
        volume_level: 0.2
{% endexample %}

{% enddetails %}

### Automation: Mute the hub for phone calls and the doorbell

Muting works on every source, including the TV on a physical input, where pausing does not. This example uses the phone state sensor of the Home Assistant Companion app for Android and a doorbell binary sensor. The hub stays muted until the call ends, for at most 1 hour, or for 1 minute after the doorbell. A hub that was already muted is left alone, and a call that starts during the doorbell minute does not extend it.

- **Trigger**: State: the phone starts ringing, or the doorbell is pressed
- **Condition**: State: the hub is not muted
- **Action**: Media player: mute the hub, wait, and unmute it

{% details "YAML example for muting the hub for calls and the doorbell" %}

{% example %}
automation: |
  alias: "Mute the hub for calls and the doorbell"
  triggers:
    - trigger: state
      entity_id: sensor.phone_phone_state
      to: "ringing"
      id: call
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
      id: doorbell
  conditions:
    - condition: state
      entity_id: media_player.stereo_hub
      attribute: is_volume_muted
      state: false
  actions:
    - action: media_player.volume_mute
      target:
        entity_id: media_player.stereo_hub
      data:
        is_volume_muted: true
    - if:
        - condition: trigger
          id: call
      then:
        - wait_template: "{{ is_state('sensor.phone_phone_state', 'idle') }}"
          timeout: "01:00:00"
      else:
        - delay: "00:01:00"
    - action: media_player.volume_mute
      target:
        entity_id: media_player.stereo_hub
      data:
        is_volume_muted: false
{% endexample %}

{% enddetails %}

## Data updates

The hub pushes changes to volume, source, playback state, and track information as they happen, so Home Assistant usually reflects them within a second. The integration also contacts the hub every 30 seconds, which is how it notices a hub that has lost power.

## Known limitations

- **No on/off control.** The hub's power button does not switch it off in the usual sense. It stops playback, and the hub switches itself back on as soon as something starts playing. The media player therefore has no on/off control.
- **Mute is simulated.** The hub has no mute command that works over the network, so muting from Home Assistant sets the volume to zero and unmuting restores the previous volume. If the volume changes while the hub is muted, unmuting keeps the new volume. If the hub is muted with its remote or the vendor's app, Home Assistant shows it as muted but cannot unmute it.
- Seeking, media browsing, speaker grouping, and multiroom are not supported.
- EQ, room correction, and EQ presets are not supported.

## Troubleshooting

### The hub cannot be added

If setup reports that the hub does not identify itself, check that nothing blocks TCP port 38400 between Home Assistant and the hub. If the port is open, unplug the hub from the mains, plug it back in, wait a minute, and try again. The hub identifies itself through its UPnP service on that port, which can stop responding while the rest of the hub keeps working; restarting the hub brings it back.

### The hub is unavailable

Check that the hub is powered and connected to the network, and that nothing blocks TCP ports 50006 and 7777 between Home Assistant and the hub. The integration reconnects by itself when the hub comes back.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
