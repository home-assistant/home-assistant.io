---
title: "Play announcement and wait"
action: sonos.play_announcement
domain: sonos
response: required
description: "Plays an audio clip and waits for Sonos to report how it ended."
---

Use this action when the next step in an automation depends on an announcement finishing. For example, you can wait for a doorbell chime to finish before playing a spoken message, even if you change the length of the chime later.

{% include actions/ui_header.md %}

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an automation or script.
3. In the **Then do** section, select **Add action**.
4. Select what you want to control. Under **By target** (see [Targets](#targets)), select your Sonos speaker.
5. Under **Sonos**, select **Play announcement and wait**.
6. In **Audio URL**, enter the address of a short MP3 or WAV file that the speaker can reach.
7. Optionally, set **Volume** for this announcement.
8. In **Response variable**, enter a name such as `announcement`. You can use this name in later steps to check how the clip ended.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Audio URL:
  description: The HTTP or HTTPS address of the audio file.
  required: true
Volume:
  description: The volume for this clip, from 1% to 100%. Leave it unset to let Sonos choose the volume.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

Replace the example URL with one your speaker can reach.

{% example %}
action: |
  action: sonos.play_announcement
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: "https://example.com/doorbell.mp3"
    volume: 25
  response_variable: announcement
{% endexample %}

### Options in YAML

{% options_yaml %}
media_content_id:
  description: The HTTP or HTTPS address of a short MP3 or WAV file.
  required: true
  type: string
volume:
  description: The volume for this clip, from 1 to 100. If omitted, Sonos chooses the volume.
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" entity_type="Sonos media player" example="media_player.living_room" %}

## Response data

{% include actions/response.md %}

Each speaker's entity ID identifies its result. For example:

```yaml
media_player.living_room:
  clip_id: "42"
  status: DONE
```

Sonos assigns a `clip_id` to each announcement. Check `status` before continuing:

- `DONE` means the clip finished playing.
- `DISMISSED` means the clip was dismissed.
- `INTERRUPTED` means another clip interrupted playback.
- `ERROR` means Sonos reported a playback error.

## Good to know

- The speaker must support Sonos audio clips and status updates. This action never switches to regular music playback.
- If the connection drops or Sonos doesn't confirm the outcome within 120 seconds of accepting the clip, the action raises an error. The clip may still be playing.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Play a message after a doorbell chime

When the doorbell rings, play a chime in the living room. Only play the message if Sonos reports that the chime finished.

- **Trigger**: State, when the doorbell changes from off to on
- **Action**: Play announcement and wait
  - **Target**: Living room speaker (`media_player.living_room`)
  - **Audio URL**: The chime file
  - **Response variable**: `chime`
- **Condition**: Template, check that the chime status is `DONE`
- **Action**: Play media, with **Announce** enabled

{% details "YAML example for announcing a visitor" %}

{% example %}
automation: |
  alias: "Announce a visitor"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      from: "off"
      to: "on"
  actions:
    - action: sonos.play_announcement
      target:
        entity_id: media_player.living_room
      data:
        media_content_id: "https://example.com/doorbell.mp3"
      response_variable: chime
    - condition: template
      value_template: "{{ chime['media_player.living_room'].status == 'DONE' }}"
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room
      data:
        media_content_type: music
        media_content_id: "https://example.com/visitor.mp3"
        announce: true
{% endexample %}

{% enddetails %}

### Automation: Flag an interrupted reminder

Play a morning reminder in the kitchen. If another clip interrupts it, create a notification in Home Assistant.

- **Trigger**: Time, at 08:00
- **Action**: Play announcement and wait
  - **Target**: Kitchen speaker (`media_player.kitchen`)
  - **Audio URL**: The reminder file
  - **Response variable**: `reminder`
- **Condition**: Template, check that the reminder status is `INTERRUPTED`
- **Action**: Create persistent notification

{% details "YAML example for checking the morning reminder" %}

{% example %}
automation: |
  alias: "Check the morning reminder"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: sonos.play_announcement
      target:
        entity_id: media_player.kitchen
      data:
        media_content_id: "https://example.com/reminder.mp3"
      response_variable: reminder
    - condition: template
      value_template: >
        {{ reminder['media_player.kitchen'].status == 'INTERRUPTED' }}
    - action: persistent_notification.create
      data:
        message: "The kitchen speaker didn't finish the morning reminder."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
