---
title: "Get recording frame"
action: ring.get_recording_frame
domain: ring
response: required
description: "Returns a JPEG image from a specific point in the last Ring recording."
related_actions:
  - camera.snapshot
---

Use **Get recording frame** to pick a moment in the latest video from your Ring camera.
For example, you can get an image 2.5 seconds into a doorbell recording to see where a delivery was left.

## Prerequisites

- You need a Ring subscription that includes video recordings.
- [Enable](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) the **Last recording** camera for your device.
- In {% my tools_states title="**Settings** > **Tools** > **States**" %}, select that camera and copy its `recording_id` attribute.

{% include actions/ui_header.md %}

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. For a new automation, add a trigger in the **When** section. Scripts don't need a trigger.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your **Last recording** camera.
6. Under **Ring**, select **Get recording frame**.
7. Enter the **Recording ID** and **Playback position**.
8. Set **Response variable** to `frame` so later steps can use the image.
9. Select **Save**.

A copied ID works only while that recording is the latest one.
For recurring automations, [use a template](#using-this-action-in-yaml) to read the ID at run time.

### Options in the UI

{% options_ui %}
Recording ID:
  description: The full ID you copied from the camera. It changes with each new recording.
  required: true
Playback position:
  description: The time in milliseconds from the start of the video. Enter `0` for the first frame or `2500` for 2.5 seconds.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

Use a template to read the current recording ID each time the action runs.

{% example %}
action: |
  action: ring.get_recording_frame
  target:
    entity_id: camera.front_door_last_recording
  data:
    recording_id: >
      {{ state_attr('camera.front_door_last_recording', 'recording_id') }}
    offset_ms: 2500
  response_variable: frame
{% endexample %}

### Options in YAML

{% options_yaml %}
recording_id:
  description: The `recording_id` attribute of the selected camera. If you enter the digits directly, enclose them in quotes to preserve the full ID.
  required: true
  type: string
offset_ms:
  description: The playback position in milliseconds, starting at `0`.
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" entity_type="Ring camera" example="camera.front_door_last_recording" %}

Select a single **Last recording** camera. Each recording ID belongs to one camera, and **Live view** cameras can't return recording frames.

## Response data

{% include actions/response.md %}

The response contains the JPEG image as Base64 text in the `image` field under the camera's entity ID.
In the example above, access it with `frame['camera.front_door_last_recording'].image`.

## Good to know

- If the requested time falls between frames, you may get the next frame.
- The action fails if a newer video replaces the recording, the video is unavailable, or the playback position is at or past the end.
- The action returns image data. It doesn't save a file. Treat the response as private because anyone with the Base64 text can reconstruct the image.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Check that a new recording is readable

Get the first frame when the recording ID changes. Home Assistant shows a notification only if it can read the frame.

- **Trigger**: State, when the `recording_id` attribute changes
  - **Target**: Front door last recording (`camera.front_door_last_recording`)
- **Condition**: Template, the new recording has an ID
- **Action**: Get recording frame
  - **Target**: Front door last recording (`camera.front_door_last_recording`)
  - **Recording ID**: The ID from the trigger
  - **Playback position**: `0`
  - **Response variable**: `frame`
- **Action**: Create persistent notification

{% details "YAML example for checking a new recording" %}

{% example %}
automation: |
  alias: "Check new front door recordings"
  triggers:
    - trigger: state
      entity_id: camera.front_door_last_recording
      attribute: recording_id
  conditions:
    - >
      {{ trigger.to_state is not none
         and trigger.to_state.attributes.recording_id is defined }}
  actions:
    - action: ring.get_recording_frame
      target:
        entity_id: camera.front_door_last_recording
      data:
        recording_id: "{{ trigger.to_state.attributes.recording_id }}"
        offset_ms: 0
      response_variable: frame
    - action: persistent_notification.create
      data:
        message: "The front door recording is ready to view."
        notification_id: "front_door_recording"
{% endexample %}

{% enddetails %}

### Automation: Show a still on a local display

When you return home, update an [MQTT image](/integrations/image.mqtt/) with a frame from the last recording.
Set up the image first with `image_topic` set to `home/entrance/frame` and `image_encoding` set to `b64`.
Use a private local broker and restrict access to the topic.

- **Trigger**: State, when you arrive home
  - **Target**: Alex (`person.alex`)
- **Action**: Get recording frame
  - **Target**: Front door last recording (`camera.front_door_last_recording`)
  - **Recording ID**: The camera's current recording ID
  - **Playback position**: `2500`
  - **Response variable**: `frame`
- **Action**: Publish
  - **Topic**: `home/entrance/frame`
  - **Payload**: The image from the response

{% details "YAML example for updating an MQTT image" %}

{% example %}
automation: |
  alias: "Update the entrance image when Alex comes home"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "home"
  actions:
    - action: ring.get_recording_frame
      target:
        entity_id: camera.front_door_last_recording
      data:
        recording_id: >
          {{ state_attr('camera.front_door_last_recording', 'recording_id') }}
        offset_ms: 2500
      response_variable: frame
    - action: mqtt.publish
      data:
        topic: "home/entrance/frame"
        payload: "{{ frame['camera.front_door_last_recording'].image }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
