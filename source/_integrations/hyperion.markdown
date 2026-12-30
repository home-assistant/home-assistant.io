---
description: Instructions on how to integrate Hyperion into Home Assistant.
ha_release: 0.7.6
ha_domain: hyperion
---

The **Hyperion** {% term integration %} allows you to integrate your
[Hyperion](https://docs.hyperion-project.org/) into Home Assistant. Hyperion is
an open source Ambilight implementation which runs on many platforms.

**NOTE**: [Hyperion-NG](https://github.com/hyperion-project/hyperion.ng) is
supported, the original [discontinued Hyperion](https://github.com/hyperion-project/hyperion) is not supported by
this integration.

{% include integrations/config_flow.md %}

### Extra configuration of the integration

All configuration options are offered from the frontend. Choose `Options` under the
relevant entry on the `Integrations` page.

Options supported:
- **Priority**: The priority for color and effects. Hyperion will choose the source 
  with the lowest priority number as active input. If you have other sources (not 
  originating from Home Assistant) configured, make sure this option is lower than 
  those sources priority in Hyperion itself (typically lower than 200 is appropriate).
- **Effects to hide**: An optional selection of effects to hide from the light effects
  list. New effects added to the Hyperion server will be shown by default.

## Hyperion instances

This integration supports multiple Hyperion instances running on a single Hyperion
server. As instances are added/removed on the Hyperion UI, they will automatically be
added/removed from Home Assistant.

## Light entity

The default light entity will send data to Hyperion on the priority you have configured 
during integration setup. When turned off, it will clear the configured priority again. 
Other light sources independent of Home Assistant configured in Hyperion might still be 
active and cause light to be emitted. To turn the light output off entirely 
regardless of active light sources, you can enable the LED device entity that acts as 
a global switch (see [Entities for higher extensibility and interoperability](/integrations/hyperion/#entities-for-higher-extensibility-and-interoperability)).

## Effects

The effect list is dynamically pulled from the Hyperion server. Additionally, there
will be a 'Solid' effect to switch (back) to showing a solid color only.

## Hyperion camera

A Hyperion camera entity is created that shows a stream of the input to Hyperion (e.g., a
USB Capture device). This could be used to show a small "preview window" next to TV
controls, for example.

Only the currently live Hyperion priority can be streamed, and only
streamable sources will actually stream content (e.g., USB Capture Devices will work, but
static colors will not).

## Sensors

A sensor (Visible Priority) provides the effect currently displayed by the Hyperion server for the selected instance. Attributes of this sensor provide more details on the nature of the effect. For a detailed description, refer to the [Hyperion API](https://docs.hyperion-project.org/en/json/ServerInfo.html#priorities).

## Entities for higher extensibility and interoperability

The Hyperion integration comes with a series of disabled-by-default entities for
particular use cases. These entities expose 'raw' underlying Hyperion API components for
improved extensibility and interoperability which are particularly useful in cases where
there are multiple Hyperion server clients (of which Home Assistant is one).

These entities may be enabled by visiting the `Integrations` page, choosing the relevant
entity and toggling `Enable entity`, followed by `Update`.

### Control over external sources: Screen capture and USB capture

Provided entities for controlling external sources:

- `switch.[instance]_component_platform_capture`: Toggles the `Screen Capture` source
- `switch.[instance]_component_usb_capture`: Toggles the `USB Capture` source
- `switch.[instance]_component_audio_capture`: Toggles the `Audio Capture` source

### Control over Hyperion functionality

Further entities to control Hyperion functionality:

- There will be additional `switch.[instance]_component_[component]` entities that can
  be used to toggle the relevant underlying Hyperion component as shown on the Hyperion
  server `Remote Control` page under `Components Control`. This allows fine grained 
  control over Hyperion functionality (e.g. `Blackbar Detection`) or device
  state (`LED Device`).
- `switch.[instance]_component_all`: refers to the entire Hyperion instance state that
  controls the toggle on the Hyperion server `Dashboard` page.

## Hyperion automation examples

Use the Hyperion light and switch entities to start effects and capture sources together with your other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Starting an effect when the light turns on

Start Hyperion with an effect when you turn on the Hyperion light.

- **Trigger**: State changed
  - **Entity**: Hyperion (`light.hyperion`)
  - **To**: On
- **Action**: Turn on light
  - **Target**: Hyperion (`light.hyperion`)
  - **Effect**: `Full color mood blobs`

{% details "YAML example for starting an effect when the light turns on" %}

Replace the entity ID with the one of your Hyperion light.

{% example %}
automation: |
  alias: "Start a Hyperion effect when the light turns on"
  triggers:
    - trigger: state
      entity_id: light.hyperion
      to: "on"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hyperion
      data:
        effect: "Full color mood blobs"
{% endexample %}

{% enddetails %}

### Automation: Playing an effect when playback stops

Play an effect on the lights when a media player like Plex pauses, becomes idle, or turns off.

- **Trigger**: State changed
  - **Entity**: Plex (`media_player.plex`)
  - **To**: Off, Paused, Idle
- **Action**: Turn on light
  - **Target**: Hyperion (`light.hyperion`)
  - **Effect**: `Full color mood blobs`

{% details "YAML example for playing an effect when playback stops" %}

Replace the entity IDs with the ones of your media player and Hyperion light.

{% example %}
automation: |
  alias: "Play a Hyperion effect after playback"
  triggers:
    - trigger: state
      entity_id: media_player.plex
      to:
        - "off"
        - "paused"
        - "idle"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hyperion
      data:
        effect: "Full color mood blobs"
{% endexample %}

{% enddetails %}

### Automation: Capturing the screen when playback starts

Turn on USB capture when a media player starts playing. The USB capture switch is disabled by default. To enable it, see [Entities for higher extensibility and interoperability](#entities-for-higher-extensibility-and-interoperability).

- **Trigger**: State changed
  - **Entity**: Plex (`media_player.plex`)
  - **To**: Playing
- **Action**: Turn on switch
  - **Target**: Hyperion Component USB capture (`switch.hyperion_component_usb_capture`)

{% details "YAML example for capturing the screen when playback starts" %}

Replace the entity IDs with the ones of your media player and the USB capture switch of your Hyperion instance. In this example, the instance is named `hyperion`, so `switch.[instance]_component_usb_capture` becomes `switch.hyperion_component_usb_capture`.

{% example %}
automation: |
  alias: "Start Hyperion USB capture when playback starts"
  triggers:
    - trigger: state
      entity_id: media_player.plex
      to: "playing"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hyperion_component_usb_capture
{% endexample %}

{% enddetails %}

### Automation: Turning on the LED device with the light

Turn on the LED device together with the Hyperion light, so that light output is on for all sources. To turn both off together, create another automation with the values reversed. The LED device switch is disabled by default. To enable it, see [Entities for higher extensibility and interoperability](#entities-for-higher-extensibility-and-interoperability).

- **Trigger**: State changed
  - **Entity**: Hyperion (`light.hyperion`)
  - **From**: Off
  - **To**: On
- **Condition**: State
  - **Entity**: Hyperion Component LED device (`switch.hyperion_component_led_device`)
  - **State**: Off
- **Action**: Turn on switch
  - **Target**: Hyperion Component LED device (`switch.hyperion_component_led_device`)

{% details "YAML example for turning on the LED device with the light" %}

Replace the entity IDs with the ones of your Hyperion light and the LED device switch of your Hyperion instance. In this example, the instance is named `hyperion`, so `switch.[instance]_component_led_device` becomes `switch.hyperion_component_led_device`.

{% example %}
automation: |
  alias: "Turn on the Hyperion LED device with the light"
  triggers:
    - trigger: state
      entity_id: light.hyperion
      from: "off"
      to: "on"
  conditions:
    - condition: state
      entity_id: switch.hyperion_component_led_device
      state: "off"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hyperion_component_led_device
{% endexample %}

{% enddetails %}
