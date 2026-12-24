---
description: Instructions on how to integrate cameras within Home Assistant.
ha_release: 0.7
ha_domain: camera
---

The **Camera** {% term integration %} allows you to use IP cameras with Home Assistant.

{% include integrations/building_block_integration.md %}

## Streaming video

If your camera supports it, and the [`stream`](/integrations/stream) integration is set up, you will be able to stream your cameras in the frontend and on supported media players.

The `Preload stream` option will start the camera feed on Home Assistant startup and continue to keep the stream alive. This will result in reduced latency when opening the stream in the frontend, as well as when using the `play_stream` action or Google Home integration. It does, however, utilize more resources on your machine, so it is recommended to check CPU usage if you plan to use this feature.

<p class='img'>
  <img src='/images/integrations/camera/preload-stream.png' alt='Screenshot showing Preload Stream option in Home Assistant front end.'>
  Example showing the Preload Stream option in the camera dialog.
</p>

## Two-way audio

{% labs %}
Requires the **Two-way audio** Labs preview feature. Enable it at {% my labs title="**Settings** > **System** > **Labs**" %}.
{% endlabs %}

With two-way audio, you can talk to people near a camera or doorbell while you watch its live stream. For example, you can answer a visitor at your front door from your phone. Home Assistant sends the sound from your microphone to the speaker of the camera. Your microphone is only used after you select **Start talking**, and never by default.

### Talking through a camera

Prerequisites:

- The camera or doorbell supports two-way audio.
- The integration of the camera supports two-way audio, such as [Matter](/integrations/matter/), [Reolink](/integrations/reolink/), or [Ring](/integrations/ring/). Some integrations have extra requirements, so check the documentation of your camera's integration.
- Home Assistant can stream the camera using WebRTC.

  This is the case if the integration of the camera supports WebRTC, such as [Matter](/integrations/matter/) or [Ring](/integrations/ring/), or if the [`go2rtc`](/integrations/go2rtc/) integration is set up. On {% term "Home Assistant Operating System" %} and {% term "Home Assistant Container" %}, `go2rtc` is set up by default if your configuration includes [`default_config`](/integrations/default_config/). If you see the **Start talking** button, this requirement is met.
- You open Home Assistant in one of these ways:
  - In a browser or a Home Assistant app, using an HTTPS address. Browsers only allow access to the microphone over a secure connection.
  - In the Home Assistant app on iPhone or iPad, version 2026.10.3 or later. The app also supports two-way audio over HTTP.
  - In the Home Assistant app on Android, version 2026.12.1 or later. The app also supports two-way audio over HTTP.

To talk through a camera:

1. Open the more-info dialog of the camera. For example, select the camera on your dashboard.
2. Below the live stream, select **Start talking**. The first time you do this, your browser or app asks for permission to use the microphone. Allow access.

   The button changes to **Stop talking**. People near the camera can now hear you.
3. When you're done, select **Stop talking**. The microphone also turns off when you close the live stream.

## Camera states

A camera can have the following states. Not all camera integrations support all states. Each item shows the label you see in the Home Assistant interface, followed by the state as Home Assistant stores it. If you write templates or edit automations in YAML, use the stored state.

- **Recording** (`recording`): The camera reports that it is recording video. This state takes priority over streaming.
- **Streaming** (`streaming`): The camera reports that it is streaming live video, but not recording.
- **Idle** (`idle`): The camera reports that it is not recording or streaming. Cameras that don't report either always show this state, even while you watch their live feed.
- **Unavailable** (`unavailable`): The entity is currently unavailable.

{% include integrations/actions.md %}

## Knowing who views a camera

Home Assistant fires the `camera_view_requested` event when someone requests a
view of a camera. You can use it in automations, for example to get a
notification when the babysitter opens the nursery camera.

A view is requested when someone asks Home Assistant for an image or a live
stream of a camera. This includes a dashboard card that shows the camera and
the previews in the **Media** panel. The event reports the request, not that
the image or stream was shown. It is not fired again when the same user
requests the same kind of view of the camera again within 6 minutes, so a card
that refreshes its image fires it once. Still images and live streams are
tracked separately.

| Field       | Description                                            |
| ----------- | ------------------------------------------------------ |
| `entity_id` | The entity ID of the camera.                           |
| `view`      | `stream` for a live stream, `image` for a still image. |

The user who requested the view is available as `context.user_id` of the
event. It is empty when Home Assistant does not know who requested it.

### Examples

Send a notification when a specific user requests a view of the nursery
camera. To find the ID of a user, go to **Settings** > **People** > **Users**
and select the user. Leave out `context` to be notified about every request,
also those without a known user. Add `view: stream` to `event_data` to be
notified about live streams only.

```yaml
automation:
  - alias: "Alert when the nanny views the nursery camera"
    triggers:
      - trigger: event
        event_type: camera_view_requested
        event_data:
          entity_id: camera.nursery
        context:
          user_id:
            - 0123456789abcdef0123456789abcdef
    actions:
      - action: notify.mobile_app_my_phone
        data:
          message: "The nanny opened the nursery camera."
```

Add an entry to **Activity** when a view of a camera is requested, with the
name of the person that belongs to the user.

{% raw %}

```yaml
automation:
  - alias: "Add camera views to Activity"
    mode: parallel
    triggers:
      - trigger: event
        event_type: camera_view_requested
    variables:
      camera: "{{ trigger.event.data.entity_id }}"
      user_id: "{{ trigger.event.context.user_id }}"
    actions:
      - action: logbook.log
        data:
          name: "{{ state_attr(camera, 'friendly_name') }}"
          entity_id: "{{ camera }}"
          message: >-
            view requested by
            {{ states.person
            | selectattr('attributes.user_id', 'eq', user_id)
            | map(attribute='name') | first | default('someone unknown') }}
```

{% endraw %}

### Limitations

- This is information for automations, not a security barrier. A user with
  technical skills can view a camera without being named or noticed. If someone
  should not see a camera, do not give them an account.
- Home Assistant does not always know who is viewing. The live view of a camera
  that only provides an MJPEG stream has no user, and neither have streams for
  voice assistants. Do not rely on the user of a view on a media player.
- Views without a user count as one viewer. A wall tablet that shows the live
  view of an MJPEG camera hides other views of that camera without a user.
- One view can fire the event twice, without a user for the stream and with the
  user for its preview image.
- The `camera.snapshot` and `camera.record` actions and the small picture next
  to the name of a camera are not views.
- Viewing a camera outside Home Assistant is not tracked. Neither is viewing it
  through HomeKit Bridge or, for some cameras, through Alexa.
- The event reports that a view was requested. In rare cases nothing was shown,
  for example when the camera could not deliver its stream.
- No event is fired when someone stops viewing.

## Test if it works

A way to test if you have set up your `camera` platform correctly, is to use **Actions** from the **Tools**. Choose your action from the dropdown menu **Action**, enter something like the sample below into the **data** field, and select **Perform action**.

```yaml
entity_id: camera.living_room_camera
```

## Troubleshooting

{% details "The Start talking button doesn't appear" %}

### Symptom: No Start talking button below the live stream

When you open the live stream of a camera, there is no **Start talking** button.

#### Description

The button only appears when all of these are true:

- The **Two-way audio** Labs feature is enabled.
- The camera and its integration support two-way audio.
- Home Assistant can stream the camera using WebRTC.

#### Resolution

To make the button appear:

1. Make sure the **Two-way audio** preview feature is enabled in {% my labs title="**Settings** > **System** > **Labs**" %}.
2. Check the documentation of the integration of your camera to see if it supports two-way audio.
3. Make sure Home Assistant can stream the camera using WebRTC. On {% term "Home Assistant Operating System" %} and {% term "Home Assistant Container" %}, the [go2rtc](/integrations/go2rtc/) integration provides WebRTC for your cameras. It's set up automatically if your configuration includes [`default_config`](/integrations/default_config/).

When all of these are true, the **Start talking** button appears the next time you open the more-info dialog of the camera.

{% enddetails %}

{% details "Can't select Start talking because the connection isn't secure" %}

### Symptom: "Your browser blocks the microphone because your connection to Home Assistant is not secured using HTTPS."

The **Start talking** button can't be selected. When you hover over or tap the button, it shows the message "Your browser blocks the microphone because your connection to Home Assistant is not secured using HTTPS."

#### Description

Browsers only allow access to the microphone over a secure connection. You opened Home Assistant using an HTTP address.

#### Resolution

- Open Home Assistant using an HTTPS address, for example through [Home Assistant Link](/link/).
- If you use an iPhone or iPad, update the Home Assistant app to version 2026.10.3 or later. This version supports two-way audio over HTTP.
- If you use an Android device, update the Home Assistant app to version 2026.12.1 or later. This version supports two-way audio over HTTP.

When the problem is solved, you can select **Start talking**.

{% enddetails %}

{% details "Can't select Start talking because the stream doesn't use WebRTC" %}

### Symptom: "Talking to this camera is only possible when the stream uses WebRTC."

The **Start talking** button can't be selected. When you hover over or tap the button, it shows the message "Talking to this camera is only possible when the stream uses WebRTC."

#### Description

Two-way audio needs a WebRTC stream. Home Assistant shows the live stream using another streaming method, for example because the WebRTC stream didn't load.

#### Resolution

To get a WebRTC stream:

1. Close the live stream and open it again.
2. If the message is still there, go to {% my logs title="**Settings** > **System** > **Logs**" %} and look for errors from the integration of your camera or from the [go2rtc](/integrations/go2rtc/) integration.

{% enddetails %}

{% details "Can't select Start talking because microphone access was denied" %}

### Symptom: "Microphone access was denied. Allow it in your browser settings to talk to this camera."

The **Start talking** button can't be selected. When you hover over or tap the button, it shows the message "Microphone access was denied. Allow it in your browser settings to talk to this camera."

#### Description

You or your device blocked Home Assistant from using the microphone.

#### Resolution

To allow microphone access:

1. In the settings of your browser or device, allow Home Assistant to use the microphone.
2. Close the live stream and open it again.

When the problem is solved, you can select **Start talking**.

{% enddetails %}
