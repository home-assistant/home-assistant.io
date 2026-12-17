---
title: "Show camera via Google Cast"
action: cast.show_camera
domain: cast
description: "Streams a camera to a Google Cast device over WebRTC."
since: "2027.1"
related_actions:
  - cast.show_lovelace_view
  - camera.play_stream
---

Use this action to show a live camera on a Chromecast or a TV with Chromecast built in or Google TV. For example, put your front door camera on the living room TV. The camera streams over <abbr title="Web Real-Time Communication">WebRTC</abbr> and plays about 1 second behind live.

You pick the Cast device and the camera. Unlike casting a camera from the media browser, this action never plays the camera over <abbr title="HTTP Live Streaming">HLS</abbr>. If the Cast device or the camera can't use WebRTC, or the stream doesn't start within 15 seconds, the action fails with an error. For the requirements and how casting a camera works, refer to [Casting a camera](/integrations/cast/#casting-a-camera).

{% include actions/ui_header.md %}

To show a camera from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your Cast device.
6. From the actions shown for that target, select **Show camera via Google Cast**.
7. In the **Camera** field, select the camera to stream.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Camera:
  description: The camera to stream.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `cast.show_camera`. A basic example looks like this:

{% example %}
action: |
  action: cast.show_camera
  target:
    entity_id: media_player.living_room_tv
  data:
    camera_entity_id: camera.front_door
{% endexample %}

This streams the front door camera to the living room TV.

### Options in YAML

{% options_yaml %}
camera_entity_id:
  description: The camera to stream.
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" entity_type="Cast media player" example="media_player.living_room_tv" %}

## Good to know

- Speakers, like the Google Nest Mini or Google Home, and speaker groups aren't supported.
- The action can show these errors, among others:
  - "`camera.front_door` can't be streamed over WebRTC to this Google Cast device." The Cast device or the camera can't use WebRTC. The message starts with the entity ID of your camera.
  - "The Google Cast device did not show the camera stream in time." The stream didn't start within 15 seconds.
  - "The Google Cast device could not show the camera stream." The stream failed to start.
- The action finishes when the camera appears on the device. This can take up to 15 seconds, and later steps in an automation or script wait for it.
- If the stream doesn't start, refer to [Troubleshooting camera casting](/integrations/cast/#troubleshooting-camera-casting).
- For what happens while the camera streams, and how to stop it, refer to [Camera casting behavior](/integrations/cast/#camera-casting-behavior).

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
