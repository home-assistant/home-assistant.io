---
description: Instructions on how to integrate motionEye into Home Assistant.
ha_release: 2021.5
ha_domain: motioneye
---

The **motionEye** {% term integration %} allows you to integrate your
[motionEye](https://github.com/motioneye-project/motioneye) server into Home Assistant. motionEye
is an open source web-frontend for the motion daemon, used to centralize the management
and visualization of multiple types of cameras.

{% include integrations/config_flow.md %}

{% configuration_basic %}
url:
  description: The URL of the motionEye server itself -- **not** the URL for the camera stream(s) that it makes available.
admin_username:
  description: The username of the motionEye administrative account, used for changing camera settings.
admin_password:
  description: The password of the motionEye administrative account.
surveillance_username:
  description: The username of the motionEye surveillance user, used to authenticate video streams.
surveillance_password:
  description: The password of the motionEye surveillance account.
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Configure motionEye webhooks to report events to Home Assistant:
  description: Whether or not motionEye webhooks should be configured to callback into Home Assistant. If this option is disabled, no motion detected or file stored events will be generated unless the webhooks are manually configured.
Overwrite unrecognized webhooks:
  description: Whether or not to overwrite webhooks that are already configured and are not recognized as belonging to this integration (webhooks are deemed to belong to this integration if they contain `src=hass-motioneye` in the query string).
Stream URL template:
  description: A [jinja2](https://jinja.palletsprojects.com/) template that is used to override the standard MJPEG stream URL (e.g. for use with reverse proxies). See [Camera MJPEG Streams](#streams) below.
{% endconfiguration_basic %}

## Usage

### Entities

| Platform | Description                                                                                                                                                                                                                                   |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `camera` | An MJPEG camera that shows the motionEye video stream.                                                                                                                                                                                        |
| `switch` | Switch entities to enable/disable motion detection, text overlay, video streaming, still image capture, movie capture and upload enabled.                                                                                                     |
| `sensor` | An "action sensor" that shows the number of configured [actions](https://github.com/ccrisan/motioneye/wiki/Action-Buttons) for this device. The names of the available actions are viewable in the `actions`  attribute of the sensor entity. |

**Note**:
  - If the video streaming switch is turned off, the camera entity, and actions that operate on that camera, will become unavailable. The rest of the integration will continue to function.
  - As cameras are added or removed to motionEye, devices/entities are automatically added or removed from Home Assistant.


<a name="streams"></a>

#### Camera MJPEG Streams

In order for the MJPEG streams to function they need to be accessible at
`<motioneyehost>:<streaming port>`, that is, Home Assistant will directly connect to the streaming port
that is configured in the `motionEye` UI (under `Video Streaming`) on the host that the
motionEye integration is configured to use.

Example:
- If this integration is configured to talk to motionEye at `http://motioneye:8765`, and
  a camera is configured to stream on port `8081` -- Home Assistant needs to
  be able to communicate to `motioneye` port `8081`.

##### Stream URL Template

For advanced usecases, this behavior can be changed with the [Stream URL
template](#options) option. When set, this string will override the default
stream address that is derived from the default behavior described above. This
option supports [jinja2 templates](https://jinja.palletsprojects.com/) and has
the `camera` dict variables from motionEye
([example](https://github.com/dermotduffy/hass-motioneye/blob/main/tests/__init__.py#L22))
available for the template. Note that no Home Assistant state is available to
the template, only the camera dict from motionEye.

This is very useful when motionEye is behind a custom configured reverse proxy,
and/or when the stream ports are otherwise not accessible to Home Assistant
(e.g. firewall rules).

###### Stream URL Template Examples

The below are useful examples of how this option may be set.

**Use the camera name in the stream URL**:

{% raw %}
http://motioneye/video/{{ name }}
{% endraw %}

**Use the camera name in the stream URL, converting it to lowercase first**:

{% raw %}
http://motioneye/video/{{ name|lower }}
{% endraw %}

**Use the camera id in the stream URL**:

{% raw %}
http://motioneye/video/{{ id }}
{% endraw %}

<a name="events"></a>

### Events

On receipt of a motion or file stored callbacks, events will be fired which can be used
in automations (etc).

#### Data in events

- The event data includes the Home Assistant `device_id` for this motionEye
  camera device and the Home Assistant device `name`.
- Event data also includes as many [Motion Conversion
  Specifiers](https://motion-project.github.io/motion_config.html#conversion_specifiers)
  as make sense for that event type.
- Any additional `&key=value` pairs added manually to the motionEye webhook
  (in the motionEye UI) will automatically propagate to the event data. If
  you manually tweak the webhook, remove the `src=hass-motioneye` parameter
  or the webhook will be overwritten.
- For file storage events, the integration will automatically add
  `media_content_id` (an identifier that can be used to play the media in a
  Home Assistant media player) and `file_url` (a raw URL to the media). See
  the [automation that plays stored movies](#automation-playing-stored-movies-on-a-tv)
  for an illustration of how this can be used.
- `file_type` will be less than 8 if the media stored is an image, otherwise,
  it is a movie/video. See [the motion
  source](https://github.com/Motion-Project/motion/blob/master/src/motion.h#L177)
  for more details.


#### Example motion detected event

```json
{
    "event_type": "motioneye.motion_detected",
    "data": {
        "device_id": "662aa1c77657dbc4af836abcdf80000a",
        "name": "Office",
        "camera_id": "2",
        "changed_pixels": "99354",
        "despeckle_labels": "55",
        "event": "02",
        "fps": "24",
        "frame_number": "10",
        "height": "1080",
        "host": "6aa7a495490c",
        "motion_center_x": "314",
        "motion_center_y": "565",
        "motion_height": "730",
        "motion_version": "4.2.2",
        "motion_width": "252",
        "noise_level": "12",
        "threshold": "20736",
        "width": "1920"
    },
    "origin": "LOCAL",
    "time_fired": "2021-04-11T04:25:41.106964+00:00",
    "context": {
        "id": "0320bb897aa3656dbb02affddce322f2",
        "parent_id": null,
        "user_id": null
    }
}
```

#### Example file stored event

```json
{
    "event_type": "motioneye.file_stored",
    "data": {
        "device_id": "662aa1c77657dbc4af836abcdf80000a",
        "name": "Office",
        "camera_id": "2",
        "event": "03",
        "file_path": "/var/lib/motioneye/Camera2/2021-04-10/21-27-53.mp4",
        "file_type": "8",
        "media_content_id": "media-source://motioneye/74565ad414754616000674c87bdc876c#662aa1c77657dbc4af836abcdf80000a#movies#/2021-04-10/21-27-53.mp4",
        "file_url": "https://cctv/movie/2/playback/2021-04-10/21-27-53.mp4?_username=admin&_signature=bc4565fe414754616000674c87bdcacbd",
        "fps": "25",
        "frame_number": "21",
        "height": "1080",
        "host": "6aa7a495490c",
        "motion_version": "4.2.2",
        "noise_level": "12",
        "threshold": "20736",
        "width": "1920"
    },
    "origin": "LOCAL",
    "time_fired": "2021-04-11T04:27:54.528671+00:00",
    "context": {
        "id": "0358cac9457e3e3a2039da8c998e4c25",
        "parent_id": null,
        "user_id": null
    }
}
```

{% include integrations/actions.md %}

## Media Browsing

Saved motionEye media (movies and images) can be natively browsed from the Home Assistant "Media
Browser".

### Manually Configured Root Directories

While this integration allows drilling down into the media for each camera separately,
underneath motionEye is using the directory structure to associate media items to each
individual camera. Thus if multiple cameras are manually configured to share the same
root directory, motionEye will return the _combination_ of the media items when any one
of the "overlapping" cameras are queried. Use different root directories (in motionEye:
`File Storage -> Root Directory`) to ensure motionEye (and thus this integration) will
correctly associate media with the camera from which that media was captured.

## Example Dashboard Card

A dashboard card with icons that will call the `action` action to send action commands to motionEye.

```yaml
- type: picture-glance
  title: "Living Room"
  camera_image: camera.living_room
  camera_view: live
  entities:
      - entity: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-left"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: left
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-right"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: right
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-up"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: up
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-down"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: down
            entity_id: camera.living_room
```

## motionEye automation examples

Use the motionEye actions and events to show information on your cameras and play stored media. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Showing on the camera that the alarm is armed

Show `Alarm is ARMED` as text on the camera when the alarm is armed away. The text overlay must be turned on for this to work, with the Text overlay switch of your camera (`switch.living_room_text_overlay`).

- **Trigger**: State changed
  - **Entity**: Your alarm (`alarm_control_panel.home_alarm`)
  - **To**: Armed away
- **Action**: Set text overlay
  - **Target**: Living room (`camera.living_room`)
  - **Left text overlay**: `custom-text`
  - **Left custom text**: `Alarm is ARMED`

{% details "YAML example for showing on the camera that the alarm is armed" %}

Replace the entity IDs with the ones of your alarm control panel and motionEye camera.

{% example %}
automation: |
  alias: "Set camera text overlay to armed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "armed_away"
  actions:
    - action: motioneye.set_text_overlay
      target:
        entity_id: camera.living_room
      data:
        left_text: custom-text
        custom_left_text: "Alarm is ARMED"
{% endexample %}

{% enddetails %}

### Automation: Showing on the camera that the alarm is disarmed

Show `Alarm is disarmed` as text on the camera when the alarm is disarmed. The text overlay must be turned on for this to work, with the Text overlay switch of your camera (`switch.living_room_text_overlay`).

- **Trigger**: State changed
  - **Entity**: Your alarm (`alarm_control_panel.home_alarm`)
  - **To**: Disarmed
- **Action**: Set text overlay
  - **Target**: Living room (`camera.living_room`)
  - **Left text overlay**: `custom-text`
  - **Left custom text**: `Alarm is disarmed`

{% details "YAML example for showing on the camera that the alarm is disarmed" %}

Replace the entity IDs with the ones of your alarm control panel and motionEye camera.

{% example %}
automation: |
  alias: "Set camera text overlay to disarmed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "disarmed"
  actions:
    - action: motioneye.set_text_overlay
      target:
        entity_id: camera.living_room
      data:
        left_text: custom-text
        custom_left_text: "Alarm is disarmed"
{% endexample %}

{% enddetails %}

### Automation: Playing stored movies on a TV

Cast stored movie clips to a TV as they arrive.

- **Trigger**: Manual event received
  - **Event type**: `motioneye.file_stored`
  - **Event data**: `file_type: "8"`, so only movies are cast
- **Action**: Play specified media
  - **Target**: Kitchen TV (`media_player.kitchen_tv`)
  - **Media content ID**: The stored movie, using the template from the YAML example
  - **Media content type**: `video`

{% details "YAML example for playing stored movies on a TV" %}

Replace the entity ID with the one of your media player.

{% example %}
automation: |
  alias: "Cast motionEye movie clips"
  triggers:
    - trigger: event
      event_type: motioneye.file_stored
      event_data:
        file_type: "8"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.kitchen_tv
      data:
        media_content_id: "{{ trigger.event.data.media_content_id }}"
        media_content_type: video
{% endexample %}

{% enddetails %}

## Debugging

### Debug Logging

To enable debug logging for both the integration and the underlying client library,
enable the following in your {% term "`configuration.yaml`" %} and then restart:

```yaml
logger:
  default: warning
  logs:
    motioneye_client: debug
    homeassistant.components.motioneye: debug
```
