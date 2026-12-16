---
description: Instructions on integrating Abode home security with Home Assistant.
ha_release: 0.52
ha_domain: abode
---

The **Abode** {% term integration %} allows you to integrate your Abode Home Security systems into Home Assistant and use its alarm system and sensors to trigger automations.

Please visit the [Abode website](https://goabode.com/) for further information about Abode Security.

There is currently support for the following {% term device %} types within Home Assistant:

- **Alarm control panel**: Reports on the current alarm status and can be used to arm and disarm the system.
- **Binary sensor**: Reports on `Quick Actions`, `Door Contacts`, `Connectivity` {% term sensors %} (remotes, keypads, and status indicators), `Moisture` sensors, and `Motion` or `Occupancy` sensors.
- **Camera**: Reports on `Camera` devices and will download and show the latest captured still image. Can be turned off and on using the [`camera.turn_off`](/integrations/camera/#action-turn-off) and [`camera.turn_on`](/integrations/camera/#action-turn-on) {% term actions %}.
- **Cover**: Reports on `Secure Barriers` and can be used to open and close the cover.
- **Lock**: Reports on `Door Locks` and can be used to lock and unlock the door.
- **Light**: Reports on `Dimmer` lights and can be used to dim or turn the light on and off.
- **Switch**: Reports on `Power Switch` and `Water Valve` devices which can be turned on and off. Also reports on `Automations` set up in the Abode system and allows you to activate or deactivate them.
- **Sensor**: Reports on `Temperature`, `Humidity`, and `Light` sensors.

{% include integrations/config_flow.md %}

## Events

There are several {% term events %} that can be triggered from Abode.
They are grouped into the below events:

- **abode_alarm**: Fired when an alarm event is triggered from Abode. This includes Smoke, CO, Panic, and Burglar alarms.
- **abode_alarm_end**: Fired when an alarm end event is triggered from Abode.
- **abode_automation**: Fired when an Automation is triggered from Abode.
- **abode_panel_fault**: Fired when there is a fault with the Abode hub. This includes events like loss of power, low battery, tamper switches, polling failures, and signal interference.
- **abode_panel_restore**: Fired when the panel fault is restored.
- **abode_disarm**: Fired when the alarm is disarmed.
- **abode_arm**: Fired when the alarm is armed (home or away).
- **abode_arm_fault**: Fired when the alarm is armed (home or away) and has a fault. This includes open door/windows, low battery, backup connection. abode_arm is not fired if a fault is present.
- **abode_test**: Fired when a sensor is in test mode.
- **abode_capture**: Fired when an image is captured.
- **abode_device**: Fired for device changes/additions/deletions.

All {% term events %} have the fields:

| Field | Description |
| ----- | ----------- |
| `device_id` | The Abode device ID of the event. |
| `device_name` | The Abode device name of the event. |
| `device_type` | The Abode device type of the event. |
| `event_code` | The event code of the event. |
| `event_name` | The name of the event. |
| `event_type` | The type of the event. |
| `event_utc` | The UTC timestamp of the event. |
| `user_name` | The Abode user that triggered the event, if applicable. |
| `app_type` | The Abode app that triggered the event (e.g.,  web app, iOS app, etc.). |
| `event_by` | The keypad user that triggered the event. |
| `date` | The date of the event in the format `MM/DD/YYYY`. |
| `time` | The time of the event in the format `HH:MM AM`. |

There is a unique list of known event_codes are defined in
[events.csv](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/events.csv)
and the inferred groups and their ranges of event codes are defined in
[timeline.py](https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/timeline.py).

{% include integrations/actions.md %}

## Removing a device

When you remove a device from your Abode account, Home Assistant keeps its device entry.
You can delete the entry yourself.

Prerequisites:

- The device is removed from your Abode account.
- Home Assistant has restarted, or the Abode integration has been reloaded, since you removed the device. Until then, the integration still counts the device as part of your account.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select **Abode**, and then select the device.
2. Select the three dots {% icon "mdi:dots-vertical" %} menu and then select **Delete**.
   - Result: The device and its entities are removed from Home Assistant.

You can only delete a device that is no longer in your Abode account.
Devices that are still in the account, including the alarm panel, can't be deleted.
