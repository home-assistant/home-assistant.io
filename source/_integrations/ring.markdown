---
description: Instructions on integrating Ring.com devices with Home Assistant.
ha_release: 0.42
ha_domain: ring
---

The **Ring** {% term integration %} allows you to control your [Ring.com](https://ring.com/) doorbell, stick up cam, chime, and intercom devices in Home Assistant.

## How you can use this integration

The Ring integration lets you do many things, such as switching devices on and off based on schedules or events, viewing live camera feeds, and controlling device configurations manually or via automations.

## Prerequisites

You need to provision your newly purchased devices via the Ring application, which will require creating a Ring account at [Ring.com](https://ring.com/) or via the official application.
After that, you will use your Ring account credentials to log on to the Ring cloud in Home Assistant.

{% include integrations/config_flow.md %}

{% configuration_basic %}

Username:
  description: |
    Your Ring account username.
Password:
  description: |
    Your Ring account password.
2fa:
  description: |
    Account verification code via the method selected in your Ring account settings.

{% endconfiguration_basic %}

## Supported devices

There is currently support for the following device types within Home Assistant:

- **Doorbells**: Doorbell, Doorbell 2, Doorbell 3, Doorbell 3 Plus, Doorbell 4, Doorbell Pro, Doorbell Pro 2, Doorbell Elite, Doorbell Wired, Battery Doorbell, Doorbell (2nd Gen), Peephole Cam
- **Stickup cams**: Floodlight Cam, Floodlight Cam Pro, Floodlight Cam Plus, Indoor Cam, Indoor Cam (2nd Gen), Spotlight Cam Battery, Spotlight Cam Wired, Spotlight Cam Plus, Spotlight Cam Pro, Stick Up Cam, Stick Up Battery, Stick Up Wired, Stick Up Cam (3rd Gen)
- **Chimes**: Chime, Chime Pro
- **Intercoms**: Intercom, Intercom Video


## Supported functionality

### Binary sensor

The binary sensor switches off and on when motion, doorbell rings, and intercom unlock events occur.

The binary sensor is being replaced with the event entity, and you should migrate any automations to the event entity by release 2025.4.0.

### Button

Once you have enabled the [Ring integration](/integrations/ring), you can start using the button platform. Currently, it supports intercom to open the door.

### Camera

You can watch live video from Ring doorbells, Ring cameras, and Ring Intercom Video using the `live_view` camera entity.

If you have a Ring subscription, supported doorbells and cameras also provide the `last_recording` camera entity.
This entity is disabled by default and isn't available for Ring Intercom Video.

{% important %}
Downloading and playing Ring video from the `last_recording` camera will require a Ring Protect plan.
{% endimportant %}

To get a still image from a specific point in the video, use [Get recording frame](/actions/ring.get_recording_frame/).
The **Last recording** camera provides a `recording_id` attribute that identifies the video.
Use this text value to preserve every digit of the recording ID.

#### Two-way audio

If your Ring doorbell or camera supports two-way talk in the Ring app, you can talk through it from the live view camera entity in Home Assistant. For the steps, refer to [Talking through a camera](/integrations/camera/#talking-through-a-camera).

Two-way audio has the following requirements:

- The **Two-way audio** preview feature is enabled in {% my labs title="**Settings** > **System** > **Labs**" %}. For more information, see [Home Assistant Labs](/integrations/labs/).
- You use the `live_view` camera entity. The `last_recording` camera entity doesn't support two-way audio.
- Home Assistant is opened over HTTPS, because browsers only allow microphone access over a secure connection. The Home Assistant app on iPhone or iPad, version 2026.10.3 or later, and on Android, version 2026.12.1 or later, also supports two-way audio over HTTP.

### Event

The event entity captures events like doorbell rings, motion alerts, and intercom unlocking.

### Sensor

Once you have enabled the [Ring integration](/integrations/ring), you can start using the sensor platform. Currently, it supports battery level, Wi-Fi signal, and the last recording timestamp for subscribed video devices.

The `last_recording` timestamp sensor is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). When enabled, it shows when Ring created the latest ready recording. Its state is `unknown` until Home Assistant retrieves recording history.

The volume sensors are being replaced with the number entity, which allows setting the volume. You should migrate any automations using the volume sensors to the number entity by release 2025.4.0.

### Siren

- Adds a siren entity for every camera that supports a siren. Note the siren will only turn on for 30 seconds before automatically turning off.
- Adds a siren entity for chimes to play the test sound.

### Switch

Once you have enabled the [Ring integration](/integrations/ring), you can start using the switch platform.

- Motion detection - Switches motion detection on and off for cameras.
- In-home chime - Switches on and off a mechanical or digital chime connected to a ring doorbell.

### Light

Once you have enabled the [Ring integration](/integrations/ring), you can start using the light platform. This will add a light for every camera that supports a light (such as a floodlight).

### Number

Once you have enabled the [Ring integration](/integrations/ring), you can start using the number platform.
Currently, it supports showing and setting the volume of the doorbell/chime ring, intercom voice volume, and intercom microphone volume.

{% include integrations/actions.md %}

## Ring automation examples

Use the Ring entities to react to your doorbell and cameras. For example, you can:

- Turn on motion detection for internal cameras when you leave home (with geofencing) and turn off when you get home.
- Start a live feed on a device when the doorbell rings.
- Turn up the volume on a digital chime when you are in the garden.

Use **Get recording frame** to pick a moment in the latest video from your Ring camera.

Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when someone rings the doorbell

Send a notification when someone presses the doorbell button.

- **Trigger**: State changed
  - **Entity**: Front door Ding (`event.front_door_ding`)
  - **From**: Is not Unknown and Unavailable
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Front door ding`
  - **Message**: `Front door ding`

{% details "YAML example for a notification when someone rings the doorbell" %}

Replace the entity IDs with the ones of your Ring doorbell event and notification device.

{% example %}
automation: |
  alias: "Doorbell alerts"
  triggers:
    - trigger: state
      entity_id: event.front_door_ding
      not_from:
        - "unknown"
        - "unavailable"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door ding"
        message: "Front door ding"
{% endexample %}

{% enddetails %}

### Automation: Saving the video when someone rings the doorbell

Save the latest video of your Ring doorbell 5 minutes after someone rings it. This example uses the [Downloader](/integrations/downloader/) integration, so set that up first. The video is saved in the download folder as `<camera_name>/<camera_name>.mp4`.

- **Trigger**: State changed
  - **Entity**: Front door Ding (`event.front_door_ding`)
  - **From**: Is not Unknown and Unavailable
- **Action**: Wait for time to pass (delay)
  - **Duration**: 5 minutes
- **Action**: Download file
  - **URL**: The video address of Front door Last recording (`camera.front_door_last_recording`), using the template from the YAML example
  - **Subdirectory** and **Filename**: The camera name, using the templates from the YAML example
  - **Overwrite**: On

{% details "YAML example for saving the video when someone rings the doorbell" %}

Replace the entity IDs with the ones of your Ring doorbell event and Last recording camera.

{% example %}
automation: |
  alias: "Save the video when the doorbell is pushed"
  triggers:
    - trigger: state
      entity_id: event.front_door_ding
      not_from:
        - "unknown"
        - "unavailable"
  actions:
    - delay:
        minutes: 5
    - action: downloader.download_file
      data:
        overwrite: true
        url: >
          {{ state_attr('camera.front_door_last_recording', 'video_url') }}
        subdir: >
          {{ state_attr('camera.front_door_last_recording', 'friendly_name') }}
        filename: >
          {{ state_attr('camera.front_door_last_recording', 'friendly_name')
          }}.mp4
{% endexample %}

To keep every video, add the date and time to the subdirectory and file name. With the following data, the video is saved as `<camera_name>/YYYY.MM/YYYY-MM-DD-at-HH-MM-SS.mp4`. You can change the date to your local format.

```yaml
data:
  url: >
    {{ state_attr('camera.front_door_last_recording', 'video_url') }}
  subdir: >
    {{ state_attr('camera.front_door_last_recording', 'friendly_name')
    }}/{{ now().strftime('%Y.%m') }}
  filename: "{{ now().strftime('%Y-%m-%d-at-%H-%M-%S') }}.mp4"
```

{% enddetails %}

## Saving doorbell videos with a Python script

Instead of an automation, you can save the latest video with a [Python script](/integrations/python_script). This also uses the [Downloader](/integrations/downloader/) integration.

Enable `python_script` in your {% term "`configuration.yaml`" %} file first:

```yaml
python_script:
```

You can then use the following `python_script` to save the video file:

```python
# obtain ring doorbell camera object
# replace the camera.front_door by your camera entity
ring_cam = hass.states.get("camera.front_door_last_recording")

subdir_name = f"ring_{ring_cam.attributes.get('friendly_name')}"

# get video URL
data = {
    "url": ring_cam.attributes.get("video_url"),
    "subdir": subdir_name,
    "filename": ring_cam.attributes.get("friendly_name"),
}

# call downloader integration to save the video
hass.services.call("downloader", "download_file", data)
```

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

## Data updates

The Ring cloud API is {% term polling polled %} for data updates every 60 seconds. When you make changes through Home Assistant (for example by switching motion detection on), the device's state is updated immediately rather than waiting for the next  {% term polling poll %}.
The Ring integration does not connect locally to devices, all communication goes via the cloud.

## Known limitations

### Last recording

To view the last recording entity you will need a Ring subscription.

### Multiple alerts

Some device models send two alerts for a single doorbell ring event.
The integration will provide a workaround for this in a future release.

## Troubleshooting

### Realtime event stability

Home Assistant requires outbound TCP access to port 5228 to connect to Ring's real-time event service.
Ensure your firewall and network configuration allow this connection.

Below are steps to follow if realtime events are not working.

#### Step 1

Issues with Ring alerts may be caused by having too many authenticated devices on your Ring account. Before version 2023.12.0, the Home Assistant Ring integration would register a new entry in `Authorized Client Devices` in the `Control Center` at [ring.com](https://account.ring.com/account/control-center/authorized-devices) on every restart.

{% important %}
When cleaning up devices:

1. Only delete entries that start with `ring-doorbell:HomeAssistant` or `Python`.
2. Do NOT delete entries for your phones or other Ring apps.
3. If there are too many devices to delete individually, you can use the **Remove all devices** option, but you'll need to re-authorize all your devices afterward.

{% endimportant %}

#### Step 2

If you're still experiencing issues after Step 1, try generating a new unique ID for the Home Assistant Ring integration instance.
To do this, select the three dots {% icon "mdi:dots-vertical" %} menu on the integration entry and select the **Reconfigure** option.
Do not try this step before clearing down all the excess `Authorized Client Devices` as per Step 1, or it will simply invalidate the reconfigured entry.

#### Step 3

If alerts are still not working after Steps 1 and 2, try toggling the Motion Warning setting:

1. Go to [ring.com](https://ring.com) and sign in.
2. Select your device.
3. Navigate to **Device Settings**.
4. Find the **Motion Warning** toggle.
5. Turn it off and wait for 30 seconds.
6. Turn it back on.

This has successfully restored alerts for many users.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
