---
description: Integrate EZVIZ camera within Home Assistant.
ha_release: 0.107
ha_domain: ezviz
related:
  - docs: /dashboards/picture-glance/#creating-a-card-to-control-the-camera
    title: Controlling the camera from the dashboard
---

The **EZVIZ** integration uses the ezvizlife.com API to interact with the devices.
It also exposes an RTSP stream, by using the local camera IPs (so the device hosting Home Assistant has to be able to access the local IP of the cameras).
Devices without RTSP, such as battery cameras and doorbells, show live video through the EZVIZ cloud instead. For details, see [Live view without RTSP](#live-view-without-rtsp).

The integration retrieves data from the API used in the EZVIZ mobile app, [hosted here](https://apiieu.ezvizlife.com).

The password for each camera is usually written near the QR code. This could be underneath the device or in the user manual. It is usually referred to as the camera "verification code".

The local RTSP server on your camera needs to be enabled. To do that:

- Open the EZVIZ mobile app.
- Select the profile icon.
- Navigate to **Settings** > **LAN Live View** > **Start Scanning**.
- Select your camera.
- Select the gear-like icon in the top-right corner > **Local Server Settings** > **enable RTSP**.

If your camera turns RTSP off after a power cut, you can turn it back on from Home Assistant with the [Local RTSP switch](#local-rtsp-switch).

{% include integrations/config_flow.md %}

If two-step verification is enabled on your EZVIZ account, EZVIZ sends you a verification code during setup. Enter this code in the **Verification code** field to finish the setup.

Your cameras will now show under integration options as "discovered devices". Please complete the setup for each camera to see the video stream within Home Assistant.

You can also change the camera options should you need to access a high or low res stream. Generally, though it will just work without any modification to options.

### Live view without RTSP

Some EZVIZ devices do not have a local RTSP server, for example battery cameras, doorbells, and cameras with newer firmware. For these devices, Home Assistant shows live video through the EZVIZ cloud, the same way the EZVIZ app does. You don't need to enter a camera verification code for this.

- Live video needs an internet connection and a working EZVIZ cloud service.
- Video encryption must be turned off for the device in the EZVIZ app. Encrypted cloud video is not supported.
- Opening the live view wakes up a battery device, so video starts after a few seconds. The device stays awake while you watch, which uses battery power.
- While the live view is open, the camera picture on your dashboard comes from the live video. Otherwise, it shows the picture of the last detected event, so dashboards do not wake up battery devices.

### Integration entity options

`Request Timeout (seconds)`:

- This option determines the duration Home Assistant waits for data from the EZVIZ API before giving up. This timeout is specified in seconds. If the API response takes longer than the specified timeout, Home Assistant will stop waiting and assume the request has failed. Adjust this value according to your network conditions and the responsiveness of the EZVIZ API. A higher timeout may be necessary for slower connections.

- Example: If you set the **Request Timeout** to 30 seconds (default option), Home Assistant will wait up to 30 seconds for a response from the EZVIZ API before timing out.

- This only works on the main EZVIZ cloud entity.

`Arguments passed to ffmpeg for cameras`:

- This option allows you to define additional parameters for capturing footage from your EZVIZ cameras. While camera resolution and codec settings are typically configured in the "Ezviz Studio" desktop application, you can use this option to select the desired stream or substream for capturing the footage.

- To choose the appropriate stream or substream, specify the corresponding channel path in the `Arguments passed to ffmpeg for cameras` field. The channel path identifies the specific stream or substream of the camera.

- Example: If you want to use the camera's substream, you can specify the channel path as `/Streaming/Channels/102`. Alternatively, if you prefer the main stream, use `/Streaming/Channels/101`. You can also configure multiple stream/substream options based on your camera's capabilities and resource requirements.

- Cameras typically default to the main stream if this is invalid or not specified.

- This only works on the camera entities.

### Alarm control panel entity

The Alarm control panel entity in the EZVIZ platform allows users to manage and control the armed status of all their EZVIZ devices. With this entity, users can choose between three options: **Arm Away**, **Arm Sleep**, and **Disarm**.

### OTA update

Trigger device OTA firmware update process for latest stable version.

### Motion detection sensitivity

The motion detection sensitivity can be adjusted using the "Detection sensitivity" Number entity. It's important to note that this entity fetches information from the device and will not update if your battery-powered camera is in sleep mode, as this measure is implemented to preserve battery life and prevent excessive drainage.

### Siren

The Siren entity allows you to activate the Alarm function on the device. In most cameras, the Alarm function incorporates a strobe light and/or an audible siren that is designed to deter potential intruders.
Once triggered, the siren will automatically deactivate after 60 seconds (EZVIZ does this, not done via integration). Alternatively, you can manually deactivate the siren by using the entity.

### PTZ

<abbr title="pan, tilt, and zoom">PTZ</abbr> up/down/left/right buttons are available on supported <abbr title="pan, tilt, and zoom">PTZ</abbr> cameras for pan and tilt control.

### Warning sound

If your camera supports motion detection warning sounds, you can use this entity to select the level.

### Battery work mode

For battery powered cameras, you can use this entity to select the battery work mode to optimize your battery consumption.

| Battery work mode              | Description                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| Plugged in             | The camera will keep recording. The camera should be plugged in.                                     |
| High performance       | One video clip is longer but saves less power.                                                       |
| Power save             | One video clip is shorter and saves more power.                                                      |
| Super power saving     | Sleep mode is on. Active live view can wake up the camera.                                           |
| Custom                 | The camera will use the schedules registered in the app.                                            |

### Local RTSP switch

Cameras that you set up with their verification code get a **Local RTSP** switch. The switch shows whether the camera's local RTSP server is on and lets you turn it on or off. Cameras set up without a verification code do not get this switch.

Home Assistant communicates with the camera directly over your local network (port 8000), without using the EZVIZ cloud. The camera must be reachable from Home Assistant. If the camera does not respond, or Home Assistant does not know its IP address, the switch becomes unavailable.

After you change the switch, the camera restarts its local services. This can take up to a minute, so wait before you change the switch again. Home Assistant checks the state of the switch every 5 minutes.

### Light entity

A light entity will be added to cameras + light combos. You can turn it on/off and set the brightness.

### Image entity

The image entity represents the last detected event from a camera and visually represents the event within Home Assistant.

### Motion event entity

Each camera has a motion event entity. It fires every time the camera reports a new alarm, so you can use it to trigger automations on a detection. Doorbell rings and unlocks, which EZVIZ doorbells and intercoms also report as alarms, do not fire it.

The event carries the alarm in its attributes:

- `alarm_time`: the time of the alarm as reported by EZVIZ, for example `2026-11-17 12:00:20`.
- `alarm_type_code`: the alarm code reported by EZVIZ, for example `10079`.
- `alarm_type_name`: the alarm name reported by EZVIZ, for example `Smart Detection Alarm`.

The integration reads the last alarm when it polls the EZVIZ API, every 30 seconds. An event can therefore arrive up to about 30 seconds after the detection, and if the camera reports more than one alarm between two polls, only the latest one fires an event. The alarm that is already present when Home Assistant starts is not fired as a new event.

{% include integrations/actions.md %}

## Troubleshooting

- `authentication failed`: Google, Facebook, TikTok, or other OAuth-based accounts will not work. Use an EZVIZ account that signs in with a username and password.
- `The verification code is invalid or has expired`: Enter the latest code that EZVIZ sent you. If the code still does not work, start the setup again to receive a new code.
