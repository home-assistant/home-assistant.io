---
description: Instructions on how to set up Hikvision cameras and NVRs within Home Assistant.
ha_release: 0.35
ha_domain: hikvision
---

The **Hikvision** {% term integration %} connects your [Hikvision IP Camera or <abbr title="Network Video Recorder">NVR</abbr>](https://www.hikvision.com/) to Home Assistant, providing:

- Binary sensors that parse the event stream and present camera/NVR events as sensors with either an "off" or "on" state, and become unavailable while the event stream is disconnected
- Camera entities with <abbr title="Real Time Streaming Protocol">RTSP</abbr> streaming and <abbr title="Hypertext Transfer Protocol">HTTP</abbr> snapshot capabilities

The platform will automatically add all sensors to Home Assistant that are
configured within the camera/nvr interface to "Notify the surveillance center"
as a trigger. If you would like to hide a sensor type you can do so by
unchecking "Notify the surveillance center" in the camera configuration.

{% important %}
In order for the sensors to work the hikvision user must have the 'Remote: Notify Surveillance Center/Trigger Alarm Output' permission which can be enabled from the user management section of the web interface. If authentication issues persist after permissions are verified, try accessing using an admin user. Certain devices will only authenticate with an admin account despite permissions being set correctly.
Also, the 'WEB Authentication' needs to be set to 'digest/basic' in the security/authentication section. Ensure this is applied on each individual camera in case of using an NVR.
{% endimportant %}

For example, if you configure a camera with the name "Front Porch" that has
motion detection and line crossing events enabled to notify the surveillance
center the following binary sensors will be added to Home Assistant:

```text
binary_sensor.front_porch_motion
binary_sensor.front_porch_line_crossing
```

When used with a NVR device the sensors will be appended with the channel number
they represent. For example,
if you configure an NVR with the name "Home" that supports 2 cameras with
motion detection and line crossing events enabled to notify the surveillance
center the following binary sensors will be added to Home Assistant:

```text
binary_sensor.home_motion_1
binary_sensor.home_motion_2
binary_sensor.home_line_crossing_1
binary_sensor.home_line_crossing_2
```

This platform should work with all Hikvision cameras and nvrs,
and has been confirmed to work with the following models:

- DS-2CD2032-I
- DS-2CD2042WD-I
- DS-2CD2043G0-I
- DS-2CD2142FWD-I
- DS-2CD2155FWD-IS
- DS-2CD2232-I5
- DS-2CD2385G1
- DS-2CD2387G2-LU
- DS-2CD2686G2
- DS-2CD3132-I
- DS-7616NI-K2 (NVR)
- ERI-K104-PR (NVR)
- IPC-D140H(-M)

This platform has also been confirmed to work with the following Hikvision-based NVRs:

- N46PCK (Annke H800 4K NVR)
- N48PAW (Annke 4K NVR)
- Luma NVRs

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Hikvision device. For example, `192.168.1.100`."
Port:
  description: "The port number of the web interface of your device. The default is `80`."
Username:
  description: "The username of a user on your device. This user needs the permissions described earlier on this page."
Password:
  description: "The password of that user."
Use SSL:
  description: "Turn on if your device uses HTTPS. This is off by default."
Verify SSL certificate:
  description: "Turn off if your device uses a self-signed certificate, which is what Hikvision devices come with. This only applies when **Use SSL** is on. This is on by default."
{% endconfiguration_basic %}

You cannot change these settings after you add the device. To use different settings, remove the integration and add it again.

## Camera

The integration creates camera entities for each video channel on your Hikvision device. These camera entities support:

- RTSP streaming: Live video streaming using the RTSP protocol
- HTTP snapshots: Still image capture via the camera's HTTP API

### NVR video channel discovery

When connecting to an NVR (Network Video Recorder) that manages multiple cameras, the integration automatically discovers all video channels. A separate camera entity is created for each channel, allowing you to view and manage each connected camera individually.

For example, if you configure an NVR named "Home" with 4 connected cameras, the following camera entities will be created:

```text
camera.home_channel_1
camera.home_channel_2
camera.home_channel_3
camera.home_channel_4
```

## Binary sensor

### Event notification methods

The integration detects events using the camera's event stream. For standalone cameras, events configured to "Notify the surveillance center" are automatically detected.

For NVR devices, the integration supports extended event detection with additional notification methods beyond the standard "center" and "HTTP" methods. The following notification triggers are supported:

- Center: Notify the surveillance center (standard method)
- HTTP: HTTP notification
- Record: Recording trigger
- Email: Email notification trigger
- Beep: Audible beep notification

This extended support allows detection of events that may be configured with non-standard notification methods on your NVR, which some devices use by default.

### Supported event types

Supported event types are:

- Motion
- Line Crossing
- Field Detection
- Tamper Detection
- Shelter Alarm
- Disk Full
- Disk Error
- Net Interface Broken
- IP Conflict
- Illegal Access
- Video Mismatch
- Bad Video
- PIR Alarm
- Face Detection
- Scene Change Detection
- I/O
- Unattended Baggage
- Attended Baggage
- Recording Failure
- Exiting Region
- Entering Region
- Thermometry (thermal cameras, as a **Temperature alarm** heat sensor)

### Availability

The binary sensors follow the connection to your device's event stream. While the stream is down, for example because the device is powered off or unreachable on your network, the sensors show as unavailable instead of keeping their last state. They return to reporting "off" or "on" once the connection is restored.

## Event

Some Hikvision devices classify what triggered a smart event, so you can tell a person from a passing car. The integration creates an event entity for each of these kinds of events on each channel:

- Motion
- Line crossing
- Field detection

Each event entity reports one of these event types when it triggers:

- `human`
- `pet`
- `vehicle`
- `triggered`, when the device does not say what caused the event

Whether your device classifies events, and which of these values it uses, depends on the model and the firmware. Devices that do not classify report `triggered` every time.

Use these entities when you want an automation to react only to a particular kind of trigger, for example to send a notification for a person crossing a line but not for a vehicle. Use the binary sensors instead when you want to know whether an event is currently active.

## Troubleshooting

{% details "The device rejects the username or password" %}

### Symptom: "Invalid authentication" when adding the device

When you add the device, the form shows **Invalid authentication**.

#### Description

The device rejected the username or password you entered.

#### Resolution

1. Check the username and password by signing in to the web interface of the device.
2. Make sure the user has the permissions described at the start of this page, and that **WEB Authentication** is set to `digest/basic`.
3. If the problem continues, try a user with administrator rights. Some devices only accept an administrator account.

{% enddetails %}

{% details "Home Assistant asks you to reauthenticate" %}

### Symptom: A notification says the authentication expired

Home Assistant shows a reauthentication notification for your Hikvision device, and the entities of the device are not available.

#### Description

The device rejected the stored username or password, for example because you changed the password of the user. Home Assistant stops connecting to the device until you enter the current credentials. This avoids repeated failed sign-ins, which can lock the user on the device for a while.

#### Resolution

1. Follow the reauthentication notification.
2. Enter the current username and password. They must belong to the same device. If they belong to a different device, Home Assistant stops with the message **The credentials belong to a different device than the one being reauthenticated.**

   Some devices report an ID that is too short to tell them apart, and older versions of the integration gave such a device a new random ID at every connection. For a device added that way, Home Assistant cannot check which device answers, and accepts any device at the address of the entry. Check the host before you enter the credentials.

The host, port, and SSL settings are kept, and Home Assistant reloads the integration without removing your entities or automations.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
