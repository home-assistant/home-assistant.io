---
description: Instructions on how to integrate your Qbus installation with Home Assistant.
ha_release: 2025.2
ha_domain: qbus
---

The **Qbus** {% term integration %} allows you to integrate your [Qbus Control](https://www.qbus.be) into Home Assistant. **Qbus** is a Belgian manufacturer of Home Automation systems.

## Prerequisites

This integration communicates with a **Qbus** controller over an MQTT server.

The controllers cannot communicate directly with MQTT. Therefore, you need to install the Qbus gateway before enabling this integration. The Qbus gateway is a software tool that runs on all Linux platforms. It can be installed by running a script or a Docker container. For detailed instructions, please refer to the [Qbus MQTT Gateway documentation](https://github.com/Qbus-iot/qbus-mqttgw).

The Qbus gateway finds your controller by searching your local network. For this to work, the gateway must be on the same subnet as the controller. If the gateway is on a different subnet, the controller is not discovered.

For information on setting up Home Assistant with a **Qbus** controller, refer to the [Qbus documentation](https://iot.qbus.be/). The documentation is currently only available in Dutch, but translations are planned for the future.

Once the Qbus controller is connected to the MQTT server, you need to set up an MQTT client in Home Assistant to enable communication between Home Assistant and your **Qbus** system. This client should connect to the same MQTT Server as your Qbus controller. For detailed instructions, refer to the [MQTT integration documentation](/integrations/mqtt/).

{% include integrations/config_flow.md %}

## Supported devices

There is currently support for the following **Qbus** products within Home Assistant:

- **CTD01E to CTD03E (CTD 3.0)**: main controllers (yellow).
- **CTD10 to CTDMax (CTD 3.5)**: main controllers (black).

## Available entities

- **Binary sensor**: display values from weather stations and controller information.
- **Climate**: manage thermostats by setting temperature and choosing presets.
- **Cover**: operate covers with support for actions like open, close, stop, position adjustment, and tilt — depending on your setup.
  - The slats are closed at tilt position `0` and `100`, and open at `50`. [Toggle cover tilt](/actions/cover.toggle_cover_tilt/) opens the slats from both closed positions. [Close cover tilt](/actions/cover.close_cover_tilt/) moves them to `0`.
- **Light**: control dimmer, multi-color, and warm-white/cold-white lights.
  - All support on/off and brightness adjustment.
  - Multi-color lights also support changing the color.
  - Warm-white/cold-white lights support adjusting the color temperature.
  - Multi-color and warm-white/cold-white lights support effects if effects are configured on the Qbus output.
- **Scene**: activate predefined scenes.
- **Select**: select stepper values.
- **Sensor**: display sensor values from devices like gauges, humidity sensors, thermostats, ventilation, and weather stations.
- **Switch**: toggle on/off outputs.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

## Qbus automation examples

Use the Qbus scenes together with your other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Activating a Qbus scene when the TV turns on

Activate the **Watching TV** Qbus scene when you turn on your TV.

- **Trigger**: State changed
  - **Entity**: Your TV (`media_player.my_tv`)
  - **From**: Off
  - **To**: On
- **Action**: Activate scene
  - **Target**: CTD 000001 Watching TV (`scene.ctd_000001_watching_tv`)

{% details "YAML example for activating a Qbus scene when the TV turns on" %}

Replace the entity IDs with the ones of your TV and Qbus scene.

{% example %}
automation: |
  alias: "Activate TV scene when turning on TV"
  triggers:
    - trigger: state
      entity_id: media_player.my_tv
      from: "off"
      to: "on"
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.ctd_000001_watching_tv
{% endexample %}

{% enddetails %}

### Automation: Playing music when a Qbus scene is activated

Automations can also be triggered by Qbus scenes. Play the **Home Assistant Homies** playlist on the media player in the living room when the **Play music** Qbus scene is activated.
The condition makes sure the automation does not run when Home Assistant restarts or when the integration reloads.

- **Trigger**: State changed
  - **Entity**: CTD 111111 Play music (`scene.ctd_111111_play_music`)
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the scene changes from and to a known state
- **Action**: Play specified media
  - **Target**: Living room (`media_player.living_room`)
  - **Media**: The playlist `Home Assistant Homies`
  - **Enqueue**: Play now and clear queue

{% details "YAML example for playing music when a Qbus scene is activated" %}

Replace the entity IDs with the ones of your Qbus scene and media player, and the media with what you want to play.

{% example %}
automation: |
  alias: "Play music in living room"
  triggers:
    - trigger: state
      entity_id: scene.ctd_111111_play_music
  conditions:
    - >
      {{ trigger.from_state is not none
         and trigger.to_state is not none
         and trigger.from_state.state not in ['unavailable', 'unknown']
         and trigger.to_state.state not in ['unavailable', 'unknown'] }}
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room
      data:
        enqueue: replace
        media_content_id: "Home Assistant Homies"
        media_content_type: playlist
{% endexample %}

{% enddetails %}

## Data updates

All data from **Qbus** entities are pushed to Home Assistant over MQTT.

## Known limitations

### Firmware updates

The integration does not provide a way to update the firmware on the devices. This can only be done with the configuration software System Manager.

### Color temperature of warm-white/cold-white lights

Qbus controls warm-white/cold-white lights by mixing the warm and cold white channels. The Qbus controller does not know the color temperature range of the connected LED strip, so Home Assistant assumes a typical range of 2700 K (warm white) to 6500 K (cold white). If your LED strip has a different range, the color temperature shown in Home Assistant may differ slightly from the actual light color.

At the warmest setting, Home Assistant turns on only the first channel. At the coldest setting, it turns on only the second channel. If your LED strip has the warm and cold white channels wired the other way around, warm and cold are reversed in Home Assistant.

## Troubleshooting

### Can't set up the device

#### Symptom: "No devices are discovered"

When trying to set up the integration, no devices are discovered.

##### Description

This means that the integration did not receive a valid configuration from the gateway.

##### Resolution

To resolve this issue, try the following steps:

1. Make sure your controller is online and not connected to System Manager.
2. Make sure you have an MQTT broker running.
3. Make sure that the gateway software is up and running and connected to the broker.
4. Make sure the gateway is on the same subnet as your controller. If it isn't, the controller is not discovered.
5. Make sure you have an MQTT client integration connected to the broker.
