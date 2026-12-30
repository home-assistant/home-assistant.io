---
title: "Media player current source"
condition: media_player.is_current_source
domain: media_player
description: "Tests if one or more media players are set to a specific source."
related_conditions:
  - media_player.is_on
  - media_player.is_playing
  - media_player.is_volume
---

The **Media player current source** condition passes when a media player {% term entity %} is set to one of the sources you select. Sources are the inputs a device can switch between, and they are device-specific: a TV might offer **HDMI 1**, **HDMI 2**, and **TV**, while an amplifier might offer **Phono**, **Stream**, or **Coax1**. Use **Media player current source** when you want an automation to run only while a media player is on a particular input, for example to dim the lights only when the receiver is switched to your Blu-ray player.

When you target more than one media player, the condition's **Condition passes if** option controls how the check combines results. You can require any targeted media player to be on the selected source, or demand that all of them are.

{% include conditions/ui_header.md %}

To use **Media player current source** in an automation:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation, or select **Create automation** > **Create new automation**.
3. In the **And if** section, select **Add condition**.
4. Select what you want to check. Under **By target** (see [Targets](#targets)), pick the area your media player is in, or select a device, a specific entity, a floor, or a label.
5. From the conditions shown for that target, select **Media player current source**.
6. Under **Source**, select one or more sources to check for. The list shows the sources the targeted media players offer. You can also type a source that isn't listed.
7. Under **Condition passes if** (see [Behavior](#behavior-with-multiple-targets)), pick **Any** or **All**.
8. Under **For at least**, enter how long the media player must stay on the selected source before the condition passes.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Source:
  description: The source or sources to check for. The list shows the sources the targeted media players offer, and you can also type one that isn't listed. Sources are device-specific and typically include inputs like **HDMI 1**, **TV**, **Bluetooth**, or **Phono**.
Condition passes if:
  description: |
    When multiple media players are targeted, controls how results combine:

    - **Any**: Passes if at least one targeted media player is on one of the selected sources (default).
    - **All**: Passes only when every targeted media player that reports a source is on one of the selected sources.
For at least:
  description: How long the media player must stay on the selected source before the condition passes. Default is `0` (passes immediately).
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

In YAML, **Media player current source** is referred to as `media_player.is_current_source`. A basic example looks like this:

{% example %}
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.amplifier
  options:
    source: "Phono"
{% endexample %}

This passes when the amplifier is currently set to the `Phono` source.

To check for any one of several sources:

{% example %}
condition: |
  condition: media_player.is_current_source
  target:
    entity_id: media_player.living_room_tv
  options:
    source:
      - "HDMI 1"
      - "HDMI 2"
{% endexample %}

### Options in YAML

{% options_yaml %}
source:
  description: >
    The source or sources to check for. Accepts a single source string or a list of source strings. Each source must match the name the media player reports exactly, including capitalization.
  required: true
  type: [string, list]
behavior:
  description: |
    When multiple media players are targeted, controls how results combine:

    - `any` (**Any** in the UI, default): passes if at least one targeted media player is on one of the selected sources.
    - `all` (**All** in the UI): passes only when every targeted media player that reports a source is on one of the selected sources.
  required: false
  type: string
  default: any
for:
  description: >
    How long the media player must stay on the selected source before the condition passes. Accepts a duration string in `HH:MM:SS` format. For example, `00:05:00` waits 5 minutes. For a list of all accepted formats, refer to [Duration formats in YAML](/docs/automation/durations/#duration-formats-in-yaml).
  required: false
  type: [ string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## Good to know

- The available sources depend entirely on the device. Home Assistant only shows the sources the targeted media player reports.
- The condition checks the source a media player reports. This includes media players that report their current source but can't be switched to another source from Home Assistant.
- Some media players only report their source list while they are powered on. If the device is off when you build the automation, the **Source** dropdown may be empty. Turn the device on to pick a source, or type it in.
- Media players that are off, `unavailable`, `unknown`, or not reporting a source are left out of the check. A media player doesn't report a source while it's off. With **Any**, they can't make the condition pass. With **All**, they don't make it fail. If none of the targeted media players report a source, **Any** fails and **All** passes. To also require that a media player is on, combine this condition with [Media player is on](/conditions/media_player.is_on/).

{% details "How do I find out what's playing?" %}

The source tells you which input is selected, such as **HDMI 1**.
To see what your player reports, go to {% my tools_states title="**Settings** > **Tools** > **States**" %}, find your media player, and look for the `media_title` attribute.

In an automation, you can save the title in a variable with the following action.
Replace `media_player.living_room` with your player's entity ID.

{% example %}
action: |
  - variables:
      now_playing: "{{ state_attr('media_player.living_room', 'media_title') }}"
{% endexample %}

Use `now_playing` in a template in a later action, such as a notification message.
If the player doesn't report a title, [`state_attr`](/template-functions/state_attr/) returns `None`.
Some players keep the title when paused, so use [Media player is playing](/conditions/media_player.is_playing/) if you only want the automation to run during playback.

{% enddetails %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### Automation: Activate the cinema scene only for the Blu-ray source

When you press the movie night button, activate the cinema {% term scene %}, but only if the living room receiver is already switched to the **HDMI 1** (Blu-ray) source.

- **Trigger**: State changed
  - **Target**: Movie night input button
- **Condition**: Media player current source
  - **Target**: Living room receiver
  - **Source**: HDMI 1
- **Action**: Activate scene
  - **Target**: Cinema scene

{% details "YAML example for the cinema scene" %}

{% example %}
automation: |
  alias: "Activate cinema scene for Blu-ray"
  triggers:
    - trigger: state
      entity_id: input_button.movie_night
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.living_room_receiver
      options:
        source: "HDMI 1"
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.cinema
{% endexample %}

{% enddetails %}

### Automation: Send a reminder when the amplifier is on an external input

Every evening, if the amplifier is on one of its external inputs, send a reminder to switch back to streaming.

- **Trigger**: Time
  - **At time**: `22:00:00`
- **Condition**: Media player current source
  - **Target**: Amplifier
  - **Source**: Coax1, Opt1
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for an external-input reminder" %}

{% example %}
automation: |
  alias: "Remind me that the amplifier is on an external input"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: media_player.is_current_source
      target:
        entity_id: media_player.amplifier
      options:
        source:
          - "Coax1"
          - "Opt1"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The amplifier is still on an external input."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
