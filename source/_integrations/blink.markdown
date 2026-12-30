---
description: Instructions for how to integrate Blink camera/security system within Home Assistant.
ha_release: '0.40'
ha_domain: blink
---

The **Blink** {% term integration %}  lets you view camera images and motion events from [Blink](https://blinkforhome.com/) camera and security systems.

{% important %}
This integration does NOT allow for live viewing of your Blink camera within Home Assistant.
{% endimportant %}

## Setup

You will need your Blink login information (username, which is usually your email address, and password) to use this module.

## Configuration

The preferred method for setting this up is by using the configuration flow. Go to the integrations page in your configuration and click on new integration -> Blink. When you are prompted for your pin, there are (currently) two possibilities:

1. You are sent an email asking for you to allow Home Assistant to access Blink. In this case, leave the pin field blank and hit `Submit`.

2. You are sent an email or SMS containing a 2FA pin. In this case, please enter the pin and hit `Submit`.

Your integration will then set up. Given that setup is asynchronous, you may see your sensors before they have finished extracting data from the Blink servers. After a few minutes (at most) this information should populate.

Once Home Assistant starts and you authenticate access, the `blink` integration will create the following platforms (note: Blink Mini cameras do not currently support any of the sensors, nor the battery status binary sensor):

- An `alarm_control_panel` to arm/disarm the whole blink system (note, `alarm_arm_home` is not implemented and will not actually do anything, despite it being an option in the GUI).
- A `camera` for each camera linked to your Blink sync module.
- A `sensor` per camera for temperature and Wi-Fi strength.
- A `binary_sensor` motion detection, camera armed status, and battery status.
- A `switch` per camera to enable/disable motion detection

Since the cameras are battery operated, polling must be done with care so as to not drain the battery too quickly, or hammer Blink's servers with too many API requests. If an alternate polling rate is desired, disable the "enable poll for updates" option in the Blink integration system options and poll with `homeassistant.update_entity` action. The cameras can be also manually updated via the `trigger_camera` action. As a note, all of the camera-specific sensors are only polled when a new image is requested from the camera. This means that relying on any of these sensors to provide timely and accurate data is not recommended.

Each camera reports two different states: one as `sensor.blink_<camera_name>_status` and the other as `binary_sensor.blink_<camera_name>_motion_enabled`. The `motion_enabled` property reports if the `camera` is ready to detect motion **regardless if the system is actually armed**.

{% include integrations/actions.md %}

In addition to these actions, the generic [camera](/integrations/camera/), [alarm control panel](/integrations/alarm_control_panel/), and [Home Assistant Core](/integrations/homeassistant/) actions are available. The `camera.enable_motion_detection` and `camera.disable_motion_detection` actions enable and disable motion detection for individual cameras. The `alarm_control_panel.alarm_arm_away` and `alarm_control_panel.alarm_disarm` actions arm and disarm the whole system. The `homeassistant.update_entity` action forces an update of the Blink system. Blink Mini cameras linked to an existing sync module cannot be armed or disarmed individually in Home Assistant.

## Taking a picture and saving it locally

This example script shows how to take a picture with your camera, named `My Camera` in your Blink app (this is **not necessarily** the friendly name in Home Assistant).  After snapping a picture, the image will then be saved to a local directory called `/tmp/my_image.jpg`.  Note that this example uses actions found in the [camera integration](/integrations/camera#action-snapshot)

```yaml
alias: "Blink Snap Picture"
sequence:
  - action: blink.trigger_camera
    target:
      entity_id: camera.blink_my_camera
  - action: camera.snapshot
    target:
      entity_id: camera.blink_my_camera
    data:
      filename: /tmp/my_image.jpg
```

## Blink automation examples

Use the Blink cameras and sync module to arm your system and keep your videos. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Arm Blink when away

Arm your Blink sync module when everyone has left home. The sync module detects motion on all Blink cameras that have motion detection turned on. By default, Blink turns on motion detection for all cameras. To turn it on for individual cameras, use the [camera action](/integrations/camera/#action-enable-motion-detection). Motion is only captured when the sync module is armed.

- **Trigger**: Zone occupancy cleared
  - **Zone**: Home (`zone.home`)
- **Action**: Arm alarm away
  - **Target**: Blink My Sync Module (`alarm_control_panel.blink_my_sync_module`)

{% details "YAML example for arming Blink when away" %}

Replace `alarm_control_panel.blink_my_sync_module` with the entity ID of your sync module.

{% example %}
automation: |
  alias: "Arm Blink when away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.blink_my_sync_module
{% endexample %}

{% enddetails %}

### Automation: Disarm Blink when home

Disarm your Blink sync module when someone arrives home.

- **Trigger**: Zone occupancy detected
  - **Zone**: Home (`zone.home`)
- **Action**: Disarm alarm
  - **Target**: Blink My Sync Module (`alarm_control_panel.blink_my_sync_module`)

{% details "YAML example for disarming Blink when home" %}

Replace `alarm_control_panel.blink_my_sync_module` with the entity ID of your sync module.

{% example %}
automation: |
  alias: "Disarm Blink when home"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.blink_my_sync_module
{% endexample %}

{% enddetails %}

### Automation: Save the most recent video when motion is detected

When motion is detected, save the last recorded video locally, rather than relying on the Blink servers to keep your data. The file is saved to `/tmp/videos/blink_video_{YYYYMMDD_HHmmSS}.mp4`, where `{YYYYMMDD_HHmmSS}` is a timestamp created with a [template](/docs/templating/).

- **Trigger**: State changed
  - **Entity**: Blink My Camera Motion detected (`binary_sensor.blink_my_camera_motion_detected`)
  - **To**: Detected
- **Action**: Save video
  - **Target**: Blink My Camera (`camera.blink_my_camera`)
  - **File name**: The file name, using the template from the YAML example

{% details "YAML example for saving a video on motion" %}

Replace the entity IDs with the ones of your Blink camera.

{% example %}
automation: |
  alias: "Save Blink video on motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.blink_my_camera_motion_detected
      to: "on"
  actions:
    - action: blink.save_video
      target:
        entity_id: camera.blink_my_camera
      data:
        filename: >
          /tmp/videos/blink_video_{{ now().strftime('%Y%m%d_%H%M%S') }}.mp4
{% endexample %}

{% enddetails %}

### Automation: Save all recent clips on a schedule

The list of recent video clips is updated at each refresh of the Blink system. The clips are available in a download list (per camera) for up to an hour, and you can download them at any time before they expire. After a clip is downloaded, it is removed from the list.

Save the recent clips every three minutes. The files are saved to `/tmp/videos/YYYYMMDD_HHmmSS_MyCamera.mp4`. The file name of the downloaded video file is not configurable.

- **Trigger**: Time pattern
  - **Minutes**: `/3`
- **Action**: Save recent clips
  - **Target**: My Camera (`camera.my_camera`)
  - **Output directory**: `/tmp/videos`

{% details "YAML example for saving recent clips on a schedule" %}

Replace `camera.my_camera` with the entity ID of your Blink camera.

{% example %}
automation: |
  alias: "Save recent clips from my camera"
  triggers:
    - trigger: time_pattern
      minutes: "/3"
  actions:
    - action: blink.save_recent_clips
      target:
        entity_id: camera.my_camera
      data:
        file_path: "/tmp/videos"
{% endexample %}

{% enddetails %}
