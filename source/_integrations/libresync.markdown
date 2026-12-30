---
description: Instructions on how to integrate audio hubs built on the Libre Wireless LibreSync platform, such as the Platin Stereo Hub, into Home Assistant.
ha_domain: libresync
ha_release: '2026.11'
---

The **LibreSync** {% term integration %} lets you control audio hubs built on the Libre Wireless LibreSync platform, such as the Platin Stereo Hub, over your local network. It does not need a cloud account. You only need the vendor's app to set up the hub and to create or edit its EQ presets.

## Use cases

- Reduce bass at night with a softer EQ preset, and switch back to your regular preset in the morning.
- Select a film EQ preset when the hub switches to the TV input, and a music preset when it switches back to streaming.
- Show what the hub is playing, and from which source, on a dashboard.
- Lower the volume in the evening from an automation.
- Mute the hub on any source, including the TV, when the phone rings or someone presses the doorbell.

## Supported devices

The integration has been tested with:

- Platin Stereo Hub, firmware 1.52

The same hardware and software are sold under other brands, and are expected to work, but have not been tested: System Audio Stereo Hub, Buchardt Audio Stereo Hub, Econik Stereo Hub, and Triangle Compact Stereo Hub.

The newer hubs built on Libre's LS10 module, such as the Platin Stereo Hub HT (New Generation, model PTX3) and the Platin Surround Hub, are currently not supported, and the integration refuses to add them.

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

- Playback state, including whether a physical input is carrying sound.
- Source selection, from the list of inputs the hub reports.
- Volume control and simulated mute (see [Known limitations](#known-limitations)).
- Play, pause, stop, next track, and previous track, for content streamed to the hub.
- Title, artist, album, artwork, duration, and position of the current track.

### Selects

- **EQ preset**: Selects one of the hub's three EQ presets, `1`, `2`, or `3`. Create and edit the presets in the vendor's app. Opening the app's EQ editor changes the state to `unknown` until one of the three presets is selected again.

## LibreSync automation examples

{% include docs/paste_yaml_tip.md %}

### Automation: Use a softer EQ preset at night

Create a preset with less bass in the vendor's app, for example preset 3. This automation selects it at 22:00 and switches back to preset 1 at 07:00.

- **Trigger**: Time
  - **At time**: 22:00
  - **Trigger ID**: `night`
- **Trigger**: Time
  - **At time**: 07:00
  - **Trigger ID**: `morning`
- **Action**: Select option
  - **Target**: Stereo hub EQ preset (`select.stereo_hub_eq_preset`)
  - **Option**: The template from the YAML example, which selects preset 3 at night and preset 1 in the morning

{% details "YAML example for a softer EQ preset at night" %}

{% example %}
automation: |
  alias: "Softer EQ preset at night"
  triggers:
    - trigger: time
      at: "22:00:00"
      id: night
    - trigger: time
      at: "07:00:00"
      id: morning
  actions:
    - action: select.select_option
      target:
        entity_id: select.stereo_hub_eq_preset
      data:
        option: "{{ '3' if trigger.id == 'night' else '1' }}"
{% endexample %}

{% enddetails %}

### Automation: Select the EQ preset by source

This example selects preset 2, created for films, when the hub switches to the HDMI source, and preset 1 when it switches back to streaming. Use the source names your hub reports in the media player's source list. The condition keeps your preset when the hub only reconnects, without a change of source.

- **Trigger**: State changed
  - **Entity**: Stereo hub (`media_player.stereo_hub`)
  - **Attribute**: Source
  - **To**: HDMI
  - **Trigger ID**: `film`
- **Trigger**: State changed
  - **Entity**: Stereo hub (`media_player.stereo_hub`)
  - **Attribute**: Source
  - **To**: Streaming
  - **Trigger ID**: `music`
- **Condition**: Template
  - **Value template**: The template from the YAML example, which is true when the hub already had a source before the change
- **Action**: Select option
  - **Target**: Stereo hub EQ preset (`select.stereo_hub_eq_preset`)
  - **Option**: The template from the YAML example, which selects preset 2 for HDMI and preset 1 for streaming
- **Mode**: Queued

{% details "YAML example for selecting the EQ preset by source" %}

<!-- textlint-disable terminology -->

{% example %}
automation: |
  alias: "EQ preset by source"
  mode: queued
  triggers:
    - trigger: state
      entity_id: media_player.stereo_hub
      attribute: source
      to: "hdmi"
      id: film
    - trigger: state
      entity_id: media_player.stereo_hub
      attribute: source
      to: "streaming"
      id: music
  conditions:
    - condition: template
      value_template: "{{ trigger.from_state is not none and trigger.from_state.attributes.source is defined }}"
  actions:
    - action: select.select_option
      target:
        entity_id: select.stereo_hub_eq_preset
      data:
        option: "{{ '2' if trigger.id == 'film' else '1' }}"
{% endexample %}

<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Lower the volume in the evening

- **Trigger**: Time
  - **At time**: 22:00
- **Action**: Set media player volume
  - **Target**: Stereo hub (`media_player.stereo_hub`)
  - **Level**: 0.2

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

- **Trigger**: State changed
  - **Entity**: Phone Phone state (`sensor.phone_phone_state`)
  - **To**: `ringing`
  - **Trigger ID**: `call`
- **Trigger**: State changed
  - **Entity**: Doorbell (`binary_sensor.doorbell`)
  - **To**: On
  - **Trigger ID**: `doorbell`
- **Condition**: State
  - **Entity**: Stereo hub (`media_player.stereo_hub`)
  - **Attribute**: Muted
  - **State**: False
- **Action**: Mute/unmute media player
  - **Target**: Stereo hub (`media_player.stereo_hub`)
  - **Muted**: On
- **Action**: If-then
  - **If**: Triggered by `call`
  - **Then**: Wait for a template, which waits until the phone is idle, for at most 1 hour
  - **Else**: Wait for time to pass (delay) of 1 minute
- **Action**: Mute/unmute media player
  - **Target**: Stereo hub (`media_player.stereo_hub`)
  - **Muted**: Off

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

The hub pushes changes to volume, source, playback state, track information, and the EQ preset as they happen, so Home Assistant usually reflects them within a second. The integration also contacts the hub every 30 seconds, which is how it notices a hub that has lost power.

## Known limitations

- **No on/off control.** The hub's power button does not switch it off in the usual sense. It stops playback, and the hub switches itself back on as soon as something starts playing. The media player therefore has no on/off control.
- **Mute is simulated.** The hub has no mute command that works over the network, so muting from Home Assistant sets the volume to zero and unmuting restores the previous volume. If the volume changes while the hub is muted, unmuting keeps the new volume. If the hub is muted with its remote or the vendor's app, Home Assistant shows it as muted but cannot unmute it.
- Seeking, media browsing, speaker grouping, and multiroom are not supported.
- Room correction and manual EQ are not supported.
- You can only select EQ presets in Home Assistant. Create and edit them in the vendor's app.

## Troubleshooting

{% details "The hub cannot be added" %}

### Symptom: "The hub answers, but its UPnP service on port 38400 does not"

When you add the hub, the form says that the hub answers but cannot identify itself.

#### Description

The hub identifies itself through its UPnP service on TCP port 38400. That service can stop responding while the rest of the hub keeps working, or something on the network can block the port.

#### Resolution

1. Check that nothing blocks TCP port 38400 between Home Assistant and the hub.
2. Unplug the hub, plug it back in, and wait a minute.
3. Add the hub again.

{% enddetails %}

{% details "The hub is unavailable" %}

### Symptom: The hub's entities show as unavailable

All the entities of the hub show as unavailable.

#### Description

Home Assistant cannot reach the hub on TCP ports 50006 and 7777, which it uses to control the hub.

#### Resolution

1. Check that the hub is powered and connected to the network.
2. Check that nothing blocks TCP ports 50006 and 7777 between Home Assistant and the hub.

The integration reconnects automatically when the hub comes back online.

{% enddetails %}

{% details "The hub has a new IP address" %}

### Symptom: The hub is unavailable after it got a new IP address

The hub's entities show as unavailable, and the hub has a new address in your router's list of connected devices.

#### Description

When Home Assistant discovers the hub on the network, it updates the address automatically. When discovery does not reach the hub, for example across separate networks, you change the address yourself.

#### Resolution

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **LibreSync**.
2. Select the three dots {% icon "mdi:dots-vertical" %} menu next to the hub, and select **Reconfigure**.
3. Enter the new address in **Host**, and select **Submit**.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
