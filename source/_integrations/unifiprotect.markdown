---
description: Instructions on how to configure the Ubiquiti UniFi Protect integration.
ha_release: 2022.2
ha_domain: unifiprotect
---

The **UniFi Protect** {% term integration %} adds support for retrieving camera feeds and sensor data from a [UniFi Protect application](https://ui.com/camera-security) by [Ubiquiti Networks, inc.](https://www.ui.com/) that is running on a UniFi OS Console.

## Prerequisites

### Hardware support

This {% term integration %} supports all UniFi OS Consoles that can run UniFi Protect.

{% important %}
Only UniFi Protect running on a UniFi OS Console is supported.

Ubiquiti does not offer UniFi Protect for self-hosting. Unofficial ports that run the UniFi Protect application in a container or on third-party hardware are outside the scope of this {% term integration %} and are not supported.

These setups can report information that Home Assistant cannot use. For example, UniFi Protect reports the address it is bound to, so an instance running in a container hands out a container-internal address in its camera stream URLs, which Home Assistant cannot reach.

We recommend against running UniFi Protect this way. Unless Ubiquiti starts offering UniFi Protect for self-hosting, do not open issues for these setups.
{% endimportant %}

### Software support

Home Assistant requires UniFi Protect `7.2.105` or later. If you're running an earlier version, update UniFi Protect before you set up the integration.

### Public API features

Some entities depend on features that were added to the UniFi Protect public API in a specific version. If your UniFi Protect version is older than the version that introduced a given feature, the corresponding entity will not be available. You can look up which features were introduced in which version on the [UniFi Protect developer portal](https://developer.ui.com/protect/).

### No EA support
{% important %}
**Early Access and Release Candidate versions are not supported by Home Assistant.**

Using Early Access Release Candidate versions of UniFi Protect or UniFi OS will likely cause your UniFi Protect {% term integration %} to break unexpectedly. If you choose to opt into either the Early Access or the Release Candidate release channel and anything breaks in Home Assistant, you will need to wait until that version goes to the official Stable Release channel before it is expected to work.

It is OK to open Early Access (EA) issues—it's actually encouraged as an early warning that something might soon break. However, it is very important to understand:
This does not mean that everything reported from EA channels will be fixed immediately. Please, before opening a new issue, check thoroughly if there is already an open or closed issue or pull request regarding your problem.
Also, make sure your report is reproducible and provides all necessary context: always include the Protect version, and if your issue concerns specific cameras, please mention the model(s) as well. Whenever possible, also provide relevant excerpts from the error log.
{% endimportant %}

### Connection modes

The {% term integration %} always uses an API key, which connects to the public UniFi Protect Integration API. You can add a local user, which adds the private API for the features the public API does not offer yet.

When you set up the {% term integration %}, you choose one of two options:

- **API key only**: uses only the public Integration API. The table below and the [device type table](#device-support) show what is available in this mode. Actions (except [trigger alarm webhook](/actions/unifiprotect.trigger_alarm_webhook/)), the media source, and the proxy views need a local user.
- **API key and local user**: adds the private API and gives you access to all the entities described on this page. This is currently the recommended option for most people.

You can switch between the two modes at any time. See [Reconfiguration](#reconfiguration).

The table below shows which {% term entity %} domains are available in each mode:

| Domain              |          API key only           | With a local user |
| ------------------- | :-----------------------------: | :---------------: |
| Alarm control panel |               ✅                |        ✅         |
| Binary sensor       |   ✅ (public API values only)   |        ✅         |
| Button              |                —                |        ✅         |
| Camera              | ✅ (streams and snapshots only) |        ✅         |
| Event               | ✅ (public API detections only) |        ✅         |
| Light               |               ✅                |        ✅         |
| Media player        |  ✅ (playback only, no volume)  |        ✅         |
| Number              |  ✅ (public API settings only)  |        ✅         |
| Select              |  ✅ (public API settings only)  |        ✅         |
| Sensor              |   ✅ (public API values only)   |        ✅         |
| Siren               |               ✅                |        ✅         |
| Switch              |  ✅ (public API settings only)  |        ✅         |
| Text                |                —                |        ✅         |

With an API key only, switches are limited to the settings the public API can change: the camera status light, high FPS mode, overlay and smart detection toggles, the floodlight status light, the smart sensor detection toggles, and the relay outputs.

Numbers are limited in the same way: the camera microphone level, the floodlight motion sensitivity and auto-shutoff duration, the smart sensor motion sensitivity, and the smart chime ring volume per paired doorbell.

Selects are limited in the same way: the camera HDR mode, the floodlight light mode, and the alarm profile.

Sensors are limited in the same way: the smart sensor battery, signal strength, signal quality, light, humidity and temperature readings with their trip timestamps, the floodlight last motion, and the key fob sensors.

With an API key only, binary sensors are limited to the states the public API reports: camera motion, sound detections, and smart detections other than package, which is an event {% term entity %}; floodlight "Is Dark" and motion; smart sensor contact, motion, leak, tamper, and low battery; key fob low battery; and the relay inputs. The read-only mirrors of settings are not created, as the switch or light {% term entity %} already exposes the setting.

Events are limited in the same way: the camera motion, smart detection, sound detection and package events, the smoke detector alarm and maintenance events, the key fob buttons, and the Alarm Hub events. The doorbell ring, NFC, fingerprint and vehicle events need a local user.

{% note %}
The public Integration API is actively growing, so more features become available with an API key only over time.
{% endnote %}

<a id="api-key-only"></a>

### Create an API key

Every setup needs an API key.

1. Log in to your _Local Portal_ on your UniFi OS device with an administrator account.
2. Open **UniFi Protect** and go to **Integrations**, or go directly to `https://[IP address]/protect/integrations/` (for example `https://192.168.1.1/protect/integrations/`).
3. Enter a new name for the API key, like "Home Assistant".
4. Select **Create API Key** and copy the generated key.
5. When you add the {% term integration %}, select **API key only** and enter the key. To add the private API, also [create a local user](#add-a-local-user) and select **API key and local user** instead.

{% tip %}
Currently, creating an API key requires you to be logged in as an administrator.
{% endtip %}

<a id="full-access"></a>
<a id="local-user"></a>

### Add a local user

A local user adds the private API. You will need a local user created in your UniFi OS Console to log in with. Ubiquiti SSO Cloud Users will **not** work.
It is recommended you use the Administrator or a user with full read/write access to get the most out of the integration,
but it is not required. The entities that are created will automatically adjust based on the permissions of the user you
use has.

1. Log in to your _Local Portal_ on your UniFi OS device, and click on _Users_.  
**Note**: This **must** be done from the UniFi OS by accessing it directly by IP address (for example `192.168.1.1`), not via `unifi.ui.com` or within the UniFi Protect app.
2. Go to **Admins & Users** from the left hand side menu and select the **Admins** tab or go to `https://[IP address]/admins/` (for example `https://192.168.1.1/admins/`).
3. Click on **+** in the top right corner and select **Add Admin**.
4. Select **Restrict to local access only** and enter a new _username_ and _password_.
5. Select **Full Management** for the _Protect_ role.
6. Click **Add** in the bottom right.

![UniFi OS User Creation](/images/integrations/unifiprotect/user.png)

When you add the {% term integration %}, select **API key and local user** and enter the username, password, and [API key](#create-an-api-key).

### Camera streams

Live camera feeds use the <abbr title="real-time streaming protocol secure">RTSPS</abbr> streams provided by the UniFi Protect public API. Home Assistant reads the streams that are active on each camera and uses the highest-quality one as the default live feed.

If a camera does not have a stream available yet, Home Assistant creates a repair that can enable one for you in a single step. Until a stream is available, the live feed falls back to repeatedly refreshing camera snapshots, which can put extra load on your UniFi Protect console.

{% include integrations/config_flow.md %}

## Reconfiguration

You can switch between **API key only** and **API key and local user** at any time without removing and re-adding the {% term integration %}:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **UniFi Protect** {% term integration %}, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
3. Choose the connection mode you want to switch to and follow the steps on screen.

{% note %}
If you switch to **API key only**, the entities that need a local user become unavailable. The local user credentials are kept, and the entities become available again if you switch back to **API key and local user**. See [Connection modes](#connection-modes) to check which entity domains are supported in each mode.
{% endnote %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Disable the RTSP stream:
  description: "Turns off live video in Home Assistant for all cameras on this console. The camera entities show snapshots instead. This option is off by default."
"Realtime metrics (WARNING: Greatly increases CPU usage)":
  description: "Updates diagnostic sensors, such as storage utilization, in real time. Only turn this on if you use these sensors and want them updated in real time. This option requires a local user and is off by default. When it's off, Home Assistant updates these sensors every 15 minutes."
Override connection host:
  description: "Uses the host configured for the integration in camera stream addresses. Turn this on if Home Assistant can't reach the address that UniFi Protect reports. This option is off by default."
"Max number of event to load for Media Browser (increases RAM usage)":
  description: "The maximum number of events the [media browser](#media-browser) loads at once, from 100 to 10,000. The default is 1,000. Higher values use more memory."
{% endconfiguration_basic %}

## Device support

This {% term integration %} supports the device types documented below. Other UniFi Protect devices, such as the AI Port and standalone speakers, are not supported. Each supported device gets a variety of entities added for
each of the different {% term entity %} platforms.

{% note %}
**Permissions**: The below sections on the features available to your Home Assistant instance assume your local user has full
write access to each device. If the local user has limited access to some devices, you will get fewer entities
and in many cases, get a read-only sensor instead of an editable switch/select/number {% term entity %}.
Some controls are the exception: they use the API key, so they are available regardless of the local user's permissions.

- Floodlights: the light, status light, motion sensitivity, auto-shutoff duration, and light mode
- Cameras: the status light, high FPS, overlay, smart detection, HDR mode, and microphone level controls, and the doorbell text select and text entities
- Smart sensors: the detection toggles and the motion sensitivity
- Smart chimes: the ring volume for each paired doorbell
{% endnote %}

The table below shows what each device type provides in each connection mode. See [Connection modes](#connection-modes) for details.

| Device type  |                                       API key only                                        | With a local user |
| ------------ | :---------------------------------------------------------------------------------------: | :---------------: |
| Camera       | ✅ (streams, snapshots, switches, numbers, selects, binary sensors, events, media player) |        ✅         |
| Floodlight   |              ✅ (light, switches, numbers, selects, sensors, binary sensors)              |        ✅         |
| Smart sensor |                  ✅ (switches, numbers, sensors, binary sensors, events)                  |        ✅         |
| Viewer       |                                             —                                             |        ✅         |
| Smart chime  |                                ✅ (ring volume per camera)                                |        ✅         |
| Relay        |                                            ✅                                             |        ✅         |
| Siren        |                                            ✅                                             |        ✅         |
| Key fob      |                                            ✅                                             |        ✅         |
| Alarm Hub    |                                            ✅                                             |        ✅         |
| NVR          |                                  ✅ (Alarm Manager only)                                  |        ✅         |

### UniFi Protect cameras

{% note %}
**Smart Detections**: Smart detections depend on the camera. Home Assistant creates the detection entities for the detection types your camera reports as supported in UniFi Protect.
{% endnote %}

Each UniFi Protect camera will get a device in Home Assistant with the following:

- **Camera** - A camera {% term entity %} for each active RTSPS quality (up to four: high, medium, low, and package). Only the highest-quality stream is enabled by default.
  - If your camera is a G4 Doorbell Pro, an additional camera {% term entity %} is added for the package camera. The package camera has a very low frame rate, so its live feed can be choppy, but it works the same way as the other streams.
- **Media Player** - If your camera has a speaker, you will get a media player {% term entity %} that allows you to play audio to your camera's speaker. Any audio file URI that is playable by FFmpeg will be able to be played to your speaker, including via the [TTS Say action](/integrations/tts/#action-say). With **API key only**, you can play audio, but you cannot change the speaker volume.
- **Privacy Mode** - If your camera allows for Privacy Masks, there will be a configuration switch to toggle a "Privacy Mode" that disables recording, microphone, and a black privacy zone over the whole camera.
- **Sensors** - Sensors include "Is Dark", "Motion Detected", and detected object sensors (if the camera supports smart detections). Wireless cameras also get a Wi-Fi signal strength sensor.
  - There is one detected object sensor per Smart Detection supported by the camera and a combined sensor for if _any_ object is detected. Package detection is the exception: it is exposed as an event {% term entity %} (see **Events**) rather than a binary sensor.
- **Events** - Cameras expose event entities for momentary motion and supported smart detections. Smart detection event entities include the raw Protect `event_source`, which distinguishes zone, line-crossing, and loitering detections. Package detection is provided as an event entity (`event.*_package`) rather than a binary sensor, because UniFi Protect reports it as a single, already-ended detection that a sustained binary sensor cannot represent.
- **Device Configuration** - Cameras will get various configuration controls based on the features available to the camera. Currently provided configuration controls:
  - configuration numbers for wide dynamic range, microphone level, system sounds volume, doorbell ring volume, zoom level, chime duration, and infrared custom lux trigger
  - configuration switches for overlay information, smart detection types, status light, high FPS mode, system sounds, color night vision, and motion detection
  - configuration selects for recording mode, infrared mode, chime type, and HDR mode (Auto, Always on, Always off)
  - configuration text and select for LCD Screen for doorbells to either set custom messages or use predefined messages
- **Button** - A [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) button is added for each camera device. The button will let you reboot your camera device.

#### PTZ cameras

If your camera supports <abbr title="pan, tilt, and zoom">PTZ</abbr>, the following additional entities and functionality are available:

- **PTZ patrol** - A select entity that lets you start or stop patrols that are configured in UniFi Protect. The state reflects the currently active patrol. Select **Stopped** to stop the current patrol.
- **PTZ presets** - Use the [PTZ go to preset action](/actions/unifiprotect.ptz_goto_preset/) (`unifiprotect.ptz_goto_preset`) to move your PTZ camera to a saved preset position, including the home position. Presets must be configured in the UniFi Protect app first.
- **Person tracking** - A switch that turns automatic person tracking on or off.

### UniFi Protect floodlights

Each UniFi Protect floodlight will get a device in Home Assistant with the following:

- **Light** - A light {% term entity %} will be added for each floodlight device. The light {% term entity %} will let you control turning on or off your light as well as adjust the brightness of your floodlight.
- **Sensors** - Sensors are provided for data provided from floodlight devices. Sensors include "Is Dark" and "Motion Detected".
- **Device Configuration** - Floodlights will get configuration controls for the PIR Motion Sensitivity, the Auto-shutoff Duration after detected motion, the Status Light switch, and a light mode select that sets when the light turns on
- **Button** - A disabled by default button is added for each floodlight device. The button will let you reboot your floodlight device.

### UniFi Protect smart sensors

UniFi Protect smart sensors are a bit different than normal sensors. They are a multi-sensor that can act as a contact sensor (door/window), a motion detector, a light level detector, a humidity sensor, a temperature level sensor, an alarm sound sensor, and/or a leak detector. Each sensor function can be enabled or disabled dynamically. Disabled sensors will be marked as "unavailable".

UniFi Protect reports each sensor's capabilities, and entities are only created for the functions the device actually supports. This enables proper support for newer sensor models: for example, an entry sensor (USL Entry) gets contact and tamper entities, an environmental sensor (USL Environmental) gets temperature, humidity, light level, and leak entities, and a glass break sensor (USL GlassBreak) gets motion and tamper entities.

The UP Air Quality is listed as a device, but UniFi Protect does not report any sensor capabilities for it, so it only gets its battery and general device entities.

The USL GlassBreak detects motion as well as glass break acoustically, but only its motion detection is supported. The public API carries a setting for glass break, without a capability or a state to read, so there is nothing to build an entity from. To act on glass break, configure it in the UniFi Protect Alarm Manager. Adopting a sensor switches the Alarm Manager to _Global_ mode. See [NVR](#nvr) for which alarm entities you get in each mode.

- **Sensors** - A sensor is provided for each major function of the smart sensor device. Some depend on the mount type, which you set in the UniFi Protect app:
  - **Contact** - A contact sensor will be available if the mount type is set as "Door", "Window" or "Garage".
  - **Motion Detection** - A motion detection sensor will be available if the mount type is not set to "Leak" and motion detection is enabled.
  - **Light Level** - A light level sensor will be available if the mount type is not set to "Leak" and the light sensor is enabled.
  - **Humidity** - A humidity sensor will be available if the mount type is not set to "Leak" and the humidity sensor is enabled.
  - **Temperature** - A temperature sensor will be available if the mount type is not set to "Leak" and the temperature sensor is enabled.
  - **Alarm Sound** - An alarm sensor will be available if the mount type is not set to "Leak" and the alarm sound sensor is enabled. The Alarm Sound sensor can have the values "none", "smoke" and "co". More values may be added over time automatically as UniFi Protect adds support for detecting more alarms.
  - **Leak** - A moisture sensor will be available if the mount type is set to "Leak", or if the sensor supports water leak detection and leak detection is enabled.
  - **Tamper** - A binary sensor to detect tampering.
- **Events** - Smoke detectors, such as the USL Smoke, get an **Alarm** and a **Maintenance** event {% term entity %}. See [Smoke Detector Alarm Event](#smoke-detector-alarm-event) and [Smoke Detector Maintenance Event](#smoke-detector-maintenance-event).
- **Device Configuration** - Smart sensors will get configuration controls for the Status Light and for enabling/disabling all of the main sensors.
- **Button** - A button to clear the tampered state as well as a disabled by default button to restart the device.

#### Tamper sensor

Once the tamper sensor is triggered, it stays active until manually cleared. A button {% term entity %} is available to clear the tampered state.

### UniFi Protect viewers

Each UniFi Protect viewer will get a device in Home Assistant with the following:

- **Liveview Select** - A select control will be added for each viewer device that will allow you to select which liveview is being displayed on the viewer.
- **Button** - A disabled by default button is added for each viewer device. The button will let you reboot your viewer device.

### UniFi Protect Smart Chime

Each UniFi Protect smart chime will get a device in Home Assistant with the following:

- **Button** - A button to trigger the chime manually for each smart chime device. Also, a disabled by default button is added to let you reboot your smart chime device.
- **Device Configuration** - Smart chimes will get a volume slider to adjust the chime's loudness and a sensor for the last time the chime rang.
- **Ring volume** - A ring volume slider for each doorbell paired with the chime. It also works in the **API key only** connection mode. The chime's own volume slider and the buttons need a local user.

### UniFi Protect relays

Each UniFi Protect relay is added as a separate device in Home Assistant, linked to the <abbr title="Network Video Recorder">NVR</abbr>. See [Public API features](#public-api-features).

- **Switch**: A switch entity is added for each relay output channel to turn the output on or off.
- **Binary sensor**: A generic binary sensor entity is added for every relay input channel. Its name uses the input name configured in UniFi Protect, and its state reflects the logical input state reported by UniFi Protect.

### UniFi Protect sirens

Each UniFi Protect siren is added as a separate device in Home Assistant, linked to the <abbr title="Network Video Recorder">NVR</abbr>.

- **Siren**: A siren entity to trigger and stop the siren.
  You can also set the volume level and the duration before triggering.
  The duration can be 5, 10, 20, or 30 seconds, and the default is 5 seconds.
  If you specify any other whole number of seconds, the action returns an error.
  Running the siren indefinitely is not supported.

### UniFi Protect key fobs

Each UniFi Protect key fob (USL-FOB) is added as a separate device in Home Assistant, linked to the NVR. See [Public API features](#public-api-features).

- **Button**: An event entity that fires when a button on the fob is pressed. The pressed button is reported as the event type. See [Key Fob Button Event](#key-fob-button-event).
- **Battery**: A diagnostic sensor with the remaining battery percentage.
- **Battery low**: A diagnostic binary sensor that turns on when the fob reports a low battery.
- **Signal strength**: A diagnostic sensor with the fob's signal strength in dBm. Disabled by default.
- **Signal quality**: A diagnostic sensor with the fob's signal quality in percent. Disabled by default.
- **Status**: A diagnostic sensor reporting the fob's presence as _Online_, _Recently seen_, _No recent heartbeat_, or _Device lost_.

### UniFi Protect Alarm Hub

Each UniFi Protect Alarm Hub is added as a separate device in Home Assistant, linked to the NVR. See [Public API features](#public-api-features).

UniFi Protect reports what happens at an Alarm Hub as events. The Alarm Hub therefore has event entities, which report that something happened, instead of entities with a state.

- **Inputs**: An event entity for each enabled input. Its name uses the input name configured in UniFi Protect, or _Input_ followed by the number of its terminal. The emergency input has no entity of its own. Its events arrive on the Alarm Hub entity. See [Alarm Hub Input Event](#alarm-hub-input-event).
- **Alarm Hub**: An event entity named after the Alarm Hub, for events of the hub itself, such as an opened cover, a low backup battery, or a switched relay. See [Alarm Hub Event](#alarm-hub-event).

Inputs enabled, disabled, or renamed in UniFi Protect are picked up when the integration is reloaded. Until then, the events of a newly enabled input arrive on the Alarm Hub entity.

### NVR

Your main UniFi Protect <abbr title="Network Video Recorder">NVR</abbr> device also gets several entities that can be used for tracking and controlling your UniFi Protect system:

- **Alarm Manager**: An alarm control panel entity to arm and disarm the NVR Alarm Manager. It arms using the currently selected alarm profile and always reports the generic _armed away_ state. The name of the active profile is shown by the **Alarm profile** entity instead.
- **Alarm profile**: A select entity that lets you switch between the alarm profiles configured in UniFi Protect. The state reflects the currently active alarm profile. You can only change the profile while the alarm is disarmed. To switch profiles while armed, disarm first, select the new profile, and arm again.
- **Arm profiles**: An alarm control panel entity for each arm profile of the global Alarm Manager, named after the profile. You can arm and disarm each profile on its own. The entity shows _arming_ during the exit delay, _pending_ during the entry delay, and _triggered_ when the alarm is breached. Arm profiles you add in UniFi OS are added in Home Assistant automatically. The entities are unavailable while Home Assistant has no up-to-date list of arm profiles from UniFi Protect. A deleted profile is removed once the list is up to date again.
- **Disk health**: With a local user, Home Assistant creates a binary sensor for each installed disk your <abbr title="Network Video Recorder">NVR</abbr> reports.
  The sensor shows **OK** or **Problem**.
  Use the slot number in the sensor's default name to identify the disk.
  For example, **<abbr title="Hard disk drive">HDD</abbr> 1** identifies a hard disk drive in slot 1.
- **Storage Sensors**: Sensors for storage utilization, recording capacity, and the distribution of the video on disk.

{% important %}
Which alarm entities you get depends on the mode of the UniFi Protect Alarm Manager:

- In _Local_ mode, you get the **Alarm Manager** and **Alarm profile** entities.
- In _Global_ mode, you get an alarm control panel entity for each arm profile. This requires UniFi Protect 7.4 or later. On earlier versions, the alarm cannot be controlled from Home Assistant in _Global_ mode.

UniFi Protect automatically switches the Alarm Manager to _Global_ mode when you adopt sensors, relays, fobs, or an Alarm Hub.
When the mode changes, Home Assistant replaces the alarm entities.
Update the automations and dashboards that use them.
{% endimportant %}

## Media source

A media source is provided for your UniFi Protect cameras so you can fetch video clips and event thumbnails.

{% note %}
The media source needs a local user. Entries set up with **API key only** do not provide a media source. See [Connection modes](#connection-modes).
{% endnote %}

### Media browser

The media source is split into 5 folders/levels:

1. NVR Console Selector - only appears if you have more then one Protect NVR Console. Allows you to select your NVR Console you want to view events for.
2. Camera Selector - either lets you select all cameras or a specific camera to view events for.
3. Event Selector - either lets you select all events or a specific event type to view events for.
4. Time Selector - filters events for a given time range:
   - Last 24 Hours
   - Last 7 Days
   - Last 30 Days
   - By Month since start of recording - selecting a month lets you either view the whole month or a specific date
5. Event Selector - lets you select the specific event for playback

By default, the media browser loads up to 1,000 events at a time.
When the event count reaches the configured limit, the title shows **TRUNCATED** after the count, for example **(1000 TRUNCATED)**.
You can set the limit from 100 to 10,000 in **UniFi Protect options**.
Higher limits use more memory.

### Media identifiers

Below are the accepted identifiers to resolve media. Since events do not necessarily map to any Home Assistant {% term entity %}, all IDs are in reference to the UniFi Protect IDs, not Home Assistant ones.

| Identifier Format                | Description                        |
| -------------------------------- | ---------------------------------- |
| `{nvr_id}:event:{event_id}`      | MP4 video clip for specific event. |
| `{nvr_id}:eventthumb:{event_id}` | JPEG thumbnail for specific event. |

{% include integrations/actions.md %}

## Views

The {% term integrations %} provides four proxy views to proxy media content from your Home Assistant instance so you can access thumbnails and video clips from within the context of Home Assistant without having to expose your UniFi Protect NVR Console. As with the media identifiers, all IDs are UniFi Protect IDs as they may not map to specific Home Assistant entities depending on how you have configured your {% term integrations %}.

These URLs require authentication. They work in notifications to the [Home Assistant Companion app](https://companion.home-assistant.io/docs/notifications/notification-attachments), which loads them with its own login, and with integrations that sign Home Assistant URLs, like [media players](/integrations/media_player/) playing them with `media_player.play_media`. Services that download the file without authentication can't load them.

{% note %}
These proxy views need a local user. They are not available for entries set up with **API key only**. See [Connection modes](#connection-modes).
{% endnote %}

Four URLs for proxy API endpoints:

`/api/unifiprotect/thumbnail/{nvr_id}/{event_id}`

- Proxies a JPEG event thumbnail from UniFi Protect.

`/api/unifiprotect/video/{nvr_id}/{event_id}`

- Proxies a MP4 video clip from UniFi Protect for a specific event. To get the video, the event needs to be finished. If it's still ongoing, use the camera endpoint defined below.

`/api/unifiprotect/snapshot/{nvr_id}/{camera_id}/{timestamp}`

- Proxies a JPEG from UniFi Protect for a specific camera at the specified timestamp. timestamp must be in [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html).

`/api/unifiprotect/video/{nvr_id}/{camera_id}/{start}/{end}`

- Proxies a MP4 video clip from UniFi Protect for a specific camera. Start and end must be in [ISO 8601 format](https://www.iso.org/iso-8601-date-and-time-format.html).

`nvr_id` can either be the UniFi Protect ID of your NVR or the config entry ID for your UniFi Protect {% term integrations %}. `camera_id` can either be the UniFi Protect ID of your camera or an entity ID of any {% term entity %} provided by the UniFi Protect {% term integrations %} that can be reversed to a UniFi Protect camera (for example, an entity ID of a detected object sensor).

The easiest way to find the `nvr_id`, `camera_id`, `start`, and `end` times is by viewing one of the videos from UniFi Protect in the Media browser. If you open the video in a new browser tab, you will see all these values in the URL. The `start` time is close to the last_changed timestamp of the event when the sensor started detecting motion. The `end` time is close to the last_changed timestamp of the event when the sensor stopped detecting motion. Similarly, to see the `event_id` of the image, go to {% my tools_states title="**Settings** > **Tools** > **States**" %} and find the event when the sensor started detecting motion.

For examples, see the [automation that sends a notification with a thumbnail](#automation-sending-a-notification-with-a-thumbnail-when-motion-is-detected) and the [automation that sends a notification with a video](#automation-sending-a-notification-with-a-video-after-motion-ends).

{% note %}
The iOS Companion App does not support video attachments via local URLs. Images work with relative paths, but for video attachments you need to use an externally accessible URL or a different delivery method.
{% endnote %}

## Event entities support

The UniFi Protect integration provides support for various event types triggered by connected devices. Below are the descriptions for each supported event type:

### Doorbell ring event

- **Event Name**: Doorbell
- **Event Attributes**:
  - **event_type**: `ring`
  - **event_id**: A unique ID that identifies the doorbell event.
- **Description**: This event is triggered when someone rings the doorbell. To start an automation on a ring, use the [Event received](/triggers/event.received/) trigger with the `ring` event type. It only reacts to actual rings, not to the entity becoming available again after a restart. The `event_id` attribute can be used to fetch related media, such as a thumbnail of the event. For instance, you can use `event.g4_doorbell_pro_poe_doorbell` to get the thumbnail image when a ring occurs.

The Event received trigger only reacts to actual `ring` events. It does not fire during startup or power-cycle state restoration, when the entity may temporarily transition through the `unavailable` state (such as during a UniFi Protect restart).

For an example, see the [automation that notifies you when someone rings the doorbell](#automation-notifying-when-someone-rings-the-doorbell).

### NFC card scanned event

- **Event Name**: NFC
- **Event Attributes**:
  - **event_type**: `scanned`
  - **event_id**: A unique ID that identifies the NFC card scan event.
  - **nfc_id**: The ID of the scanned NFC card.
- **Description**: This event is triggered when an NFC card is scanned at a compatible device (for example, a smart doorbell). It contains information such as the `nfc_id` of the scanned card.

For an example, see the [automation that notifies you when a known NFC card is scanned](#automation-notifying-when-a-known-nfc-card-is-scanned).

You can obtain the `nfc_id` using the [Action unifiprotect.get_user_keyring_info](/actions/unifiprotect.get_user_keyring_info/).

{% warning %}
When processing NFC scans, always validate the scanned ID. Unknown NFC cards also trigger the scan event. Additionally, this event was developed using third-party cards, as the developer did not have access to official UniFi cards at the time. With third-party cards, the scan relies on the card's serial number. While this approach is not uncommon, it is essential to note that the card's serial number is generally not considered a secure identifier and can be duplicated relatively easily. When the device becomes unavailable and becomes available again in Home Assistant, repeated event processing can occur. The state change is not an issue with the integration but should be considered, mainly if the device is used for actions such as unlocking doors.
{% endwarning %}

### Fingerprint identified event

- **Event Name**: Fingerprint
- **Event Attributes**:
  - **event_type**: Either `identified` or `not_identified`
  - **event_id**: A unique ID that identifies the fingerprint event.
  - **ulp_id**: The ID used to identify the person. If no fingerprint match is found, the `ulp_id` will be empty and the `event_type` will be `not_identified`.
- **Description**: This event is triggered when a fingerprint is scanned by a compatible device. If the fingerprint is recognized, it provides a `ulp_id`, which represents the internal user ID. If the fingerprint is not recognized, the `event_type` will be set to `not_identified`, and no `ulp_id` will be provided.

You can obtain the `ulp_id` using the [Action unifiprotect.get_user_keyring_info](/actions/unifiprotect.get_user_keyring_info/).

For an example, see the [automation that notifies you when a known fingerprint is identified](#automation-notifying-when-a-known-fingerprint-is-identified).

{% warning %}
Similar to NFC, an event is triggered when a fingerprint is recognized and not recognized. However, unlike NFC, at the time of implementation, no fingerprint ID is included in the event if the fingerprint is unknown. When the device becomes unavailable and becomes available again in Home Assistant, repeated event processing can occur. The state change is not an issue with the integration but should be considered, mainly if the device is used for actions such as unlocking doors.
{% endwarning %}

### Vehicle detection event

- **Event Name**: Vehicle
- **Event Attributes**:
  - **event_type**: `detected`
  - **event_id**: A unique ID that identifies the vehicle detection event.
  - **thumbnail_count**: The number of thumbnails received for this event.
  - **confidence**: Detection confidence score (0-100, optional).
  - **clock_best_wall**: Timestamp of the best detection frame in ISO 8601 format (optional).
  - **license_plate**: Detected license plate (optional, requires License Plate Recognition).
  - **attributes**: Additional detection metadata from UniFi Protect (optional), including:
    - **trackerId**: Internal tracking ID for the detected vehicle.
    - **vehicleType**: Detected vehicle type (for example, car, truck or bus) with confidence score.
    - **color**: Detected vehicle color with confidence score.
    - **zone**: List of zone IDs where the vehicle was detected.
- **Description**: This event is triggered when a camera with Smart Detection capabilities detects a vehicle. Unlike other event types that fire immediately, vehicle detection uses a 3-second delay to allow optimal thumbnail and License Plate Recognition (LPR) data to arrive. The delay ensures Home Assistant receives the thumbnail with the highest confidence LPR data before firing the event.

#### How vehicle detection works

The vehicle detection event uses a delayed firing mechanism to optimize data quality:

1. When a vehicle is detected, the camera starts sending thumbnail data via WebSocket.
2. A 3-second timer starts waiting for additional thumbnails.
3. If new thumbnails arrive for the same event, the timer resets to 3 seconds.
4. After the timer expires, the event fires with the best available thumbnail based on:
   - License plate detection (highest priority)
   - Confidence score (higher is better)
   - Timestamp (most recent)
5. If a new vehicle event starts while a timer is pending, the old event fires immediately, then a new timer starts for the new event.
6. In rare cases, if UniFi Protect sends updated data after the event has already fired, an additional event will be triggered with the new information.

#### Requirements

- Camera with Smart Detection support (`feature_flags.has_smart_detect = true`)
- Vehicle detection must be enabled on the camera
- License Plate Recognition is optional

For examples, see the [automation that notifies you when a vehicle is detected](#automation-notifying-when-a-vehicle-is-detected) and the [automation that opens the garage door for a known vehicle](#automation-opening-the-garage-door-for-a-known-vehicle).

{% note %}
Vehicle detection events are fired even if no license plate is detected. The `license_plate` attribute will only be present when License Plate Recognition successfully identifies a plate. The 3-second delay ensures that if LPR data is available, it will be included in the event.
{% endnote %}

{% warning %}
License Plate Recognition can be triggered by various sources, including images or printed materials showing license plates. Always use caution when creating automations based on license plate detection, especially for security-sensitive actions like opening garage doors or unlocking gates. Consider implementing additional verification methods or time-based restrictions to prevent unwanted triggering. Use at your own risk.
{% endwarning %}

### Motion detection event

- **Event Name**: Motion detection
- **Event Attributes**:
  - **event_type**: `motion`
  - **event_id**: A unique ID that identifies the motion event.
- **Description**: This event fires each time a camera starts detecting motion. It complements the camera's **Motion** sensor by giving you a point-in-time event to trigger automations on, and provides an `event_id` you can use to fetch related media.

### Smart detection event

- **Event Name**: Smart detection
- **Event Attributes**:
  - **event_type**: The detected object type, such as `person`, `vehicle`, `animal`, `package`, `license_plate`, `face`, `car`, or `pet`. New types are surfaced automatically as UniFi Protect adds support for them.
  - **event_source**: The raw Protect event type: `smartDetectZone`, `smartDetectLine`, or `smartDetectLoiterZone`.
  - **event_id**: A unique ID that identifies the detection event.
  - **smart_detect_types**: The full set of object types detected during the event.
- **Description**: This event fires for each object type and event source a Smart Detection camera detects, including types that do not have their own sensor. Each object and source pair fires once across the lifecycle of an event (start, update, and end), so a type that UniFi Protect only reports partway through an event still surfaces reliably.

{% note %}
This is a behavior change. An existing automation that does not filter `event_source` can run multiple times for the same `event_id` and object type when Protect emits overlapping sources. Automations that should react only to line crossings must filter for `smartDetectLine`.

The Package event entity exposes the same `event_source` attribute and can likewise fire once for each distinct source.

Line-crossing event data does not identify which configured line was crossed or the crossing direction. Home Assistant can therefore distinguish a line crossing from zone and loitering detections, but it cannot provide a line name, line ID, or direction.

The Smart detection event reports _which_ type was detected, not the richer recognized metadata behind it. The UniFi Protect public API does not currently expose details such as the recognized license plate text, vehicle color and type, or detection confidence on this event. For the recognized license plate and vehicle attributes, use the dedicated [Vehicle Detection Event](#vehicle-detection-event), which still sources that data from the private API.
{% endnote %}

For an example, see the [automation that notifies you when a person is detected](#automation-notifying-when-a-person-is-detected).

### Sound detection event

- **Event Name**: Sound detection
- **Event Attributes**:
  - **event_type**: The detected sound type, such as `smoke`, `co`, `siren`, `baby_cry`, `speaking`, `bark`, `car_alarm`, `car_horn`, or `glass_break`. New types are surfaced automatically as UniFi Protect adds support for them.
  - **event_id**: A unique ID that identifies the detection event.
  - **smart_detect_types**: The full set of sound types detected during the event.
- **Description**: This event fires for each sound a camera with audio detection detects. As with smart detection, each type fires once across the lifecycle of an event, so an audio alarm that UniFi Protect reports partway through an event surfaces reliably.

### Key fob button event

- **Event Name**: Button
- **Event Attributes**:
  - **event_type**: The pressed button, one of `arm`, `disarm`, `night`, `panic`, `function`, `left`, `right`, `input1`, `input2`, or `alarm_hub_button`.
  - **event_id**: A unique ID that identifies the button press event.
- **Description**: This event is triggered when a button on a UniFi Protect key fob (USL-FOB) is pressed. Each fob has a single **Button** entity, and the button that was pressed is reported as the event type.

{% note %}
A key fob does not report which buttons it physically has, so every fob exposes the full list of button types above. Only the buttons your fob actually has can fire.
{% endnote %}

For an example, see the [automation that notifies you when the panic button is pressed](#automation-notifying-when-the-panic-button-is-pressed).

### Alarm Hub input event

- **Event Name**: The input name configured in UniFi Protect, or _Input_ followed by the number of its terminal.
- **Event Attributes**:
  - **event_type**: One of `motion`, `entry_opened`, `entry_closed`, `smoke`, `glass_break`, `button_press`, or `tamper`.
  - **event_id**: A unique ID that identifies the event.
  - **status**: The status UniFi Protect reports with the event, such as `alarm`, `normal` for a closed entry input, or `short` and `cut` for a tampered wire.
- **Description**: This event is triggered when an input of a UniFi Protect Alarm Hub reports something. The event type follows the input type set in UniFi Protect. An input without a type reports `motion`.

Each event is a one-time notification, not a state. An entry input reports both opening and closing. For the other input types, the event fires when the input triggers. There is no event when it returns to normal.

{% note %}
The type of an input can change in UniFi Protect, so every input exposes the full list of event types above. Reload the integration after you enable, disable, or rename an input in UniFi Protect.
{% endnote %}

To react to an Alarm Hub event in an automation, use the [**Event received**](/triggers/event.received/) trigger and select the event types you want.

For examples, see the [automation that notifies you when the front door opens](#automation-notifying-when-the-front-door-opens) and the [automation that turns on the hallway light on motion](#automation-turning-on-the-hallway-light-on-motion).

#### Example Alarm Hub door state

To see whether a door is open or closed, you can create a binary sensor from the entry events. Add this to your {% term "`configuration.yaml`" %} file. The binary sensor keeps its state when Home Assistant restarts and updates with the next entry event.

{% raw %}

```yaml
template:
  - triggers:
      - trigger: event.received
        target:
          # Replace with your Alarm Hub input entity
          entity_id: event.alarm_hub_front_door
        options:
          event_type:
            - entry_opened
            - entry_closed
    binary_sensor:
      - name: "Front door"
        device_class: door
        state: >
          {{ trigger.to_state.attributes.event_type == 'entry_opened' }}
```

{% endraw %}

### Alarm Hub event

- **Event Name**: The name of the Alarm Hub.
- **Event Attributes**:
  - **event_type**: One of `device_tamper` (the cover was opened), `battery_low`, `battery_connected` (the backup battery was connected or disconnected), or `relay_switched`. Events of an input without an entity of its own, such as the emergency input, use the input event types listed above.
  - **event_id**: A unique ID that identifies the event.
  - **status**: The status UniFi Protect reports with the event, if any.
  - **input**: The terminal number of the input the event belongs to, if any.
- **Description**: This event is triggered when the Alarm Hub itself reports something, or when an input without an entity of its own triggers.

There is no event when the cover is closed again. UniFi Protect keeps the tamper alert until it is cleared in UniFi Protect.

### Smoke detector alarm event

- **Event Name**: Alarm
- **Event Attributes**:
  - **event_type**: `smoke` or `co` (carbon monoxide).
  - **event_id**: A unique ID that identifies the alarm.
- **Description**: This event is triggered when a UniFi Protect smoke detector reports a smoke or carbon monoxide alarm. It fires when the alarm starts. There is no separate event when the alarm stops.

The UP Sense also gets these entities, because UniFi Protect reports smoke support for it.

{% important %}
The detector sounds its own alarm, whether or not Home Assistant is running. Use this event for additional actions, such as turning on lights or sending notifications. Home Assistant only receives alarms while it is connected to UniFi Protect. An alarm that starts during an outage can be reported late, when the alarm ends, or not at all. If Home Assistant restarts while an alarm is sounding, the event can fire again when the alarm ends.
{% endimportant %}

For an example, see the [automation that turns on all lights on a smoke alarm](#automation-turning-on-all-lights-on-a-smoke-alarm).

### Smoke detector maintenance event

- **Event Name**: Maintenance
- **Event Attributes**:
  - **event_type**: One of `self_test` (a self-test ran), `battery_low`, `needs_cleaning`, `smoke_fault`, `co_fault`, or `end_of_life`.
  - **event_id**: A unique ID that identifies the event.
- **Description**: This event is triggered when a UniFi Protect smoke detector reports a self-test, a low battery, that it needs cleaning, a smoke or carbon monoxide sensor fault, or that it has reached the end of its service life.

Each is a one-time notification, not a state. Check the UniFi Protect app for the current state of a detector.

## UniFi Protect automation examples

Use the UniFi Protect sensors and event entities to react to what your cameras, doorbells, and sensors detect. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Sending a notification with a thumbnail when motion is detected

Send a notification with a camera thumbnail when motion is detected. The short delay makes sure that the thumbnail is available before the notification is sent. The thumbnail comes from one of the [proxy views](#views).

- **Trigger**: State changed
  - **Entity**: G4 Instant Motion (`binary_sensor.g4_instant_motion`)
  - **From**: Clear
  - **To**: Detected
- **Action**: Wait for time to pass (delay)
  - **Duration**: 2 seconds
- **Action**: Send a notification via mobile_app_your_device
  - **Message**: `Motion detected`
  - **Data**: `image` with the thumbnail address, using the template from the YAML example

{% details "YAML example for sending a notification with a thumbnail when motion is detected" %}

Replace the entity ID with the one of your camera's motion sensor, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Motion detection with image"
  triggers:
    - trigger: state
      entity_id: binary_sensor.g4_instant_motion
      from: "off"
      to: "on"
  actions:
    - delay:
        seconds: 2
    - action: notify.mobile_app_your_device
      data:
        message: "Motion detected"
        data:
          image: >
            /api/unifiprotect/thumbnail/{{ config_entry_id(trigger.entity_id)
            }}/{{ trigger.to_state.attributes.event_id }}
{% endexample %}

{% enddetails %}

### Automation: Sending a notification with a video after motion ends

Send a notification with a thumbnail and a video when motion is no longer detected. Waiting for the motion sensor to change from `on` to `off` before sending the notification is essential. Waiting makes sure that the event has ended and the video is accessible. Otherwise, you may get an error instead of the video link. The thumbnail and video come from the [proxy views](#views).

- **Trigger**: State changed
  - **Entity**: G5 Bullet Motion (`binary_sensor.g5_bullet_motion`)
  - **From**: Detected
  - **To**: Clear
- **Action**: Send a notification via mobile_app_your_device
  - **Message**: `Motion detected at the G5 Bullet`
  - **Data**: `image` and `video` with the thumbnail and video addresses, using the templates from the YAML example

{% details "YAML example for sending a notification with a video after motion ends" %}

Replace the entity ID with the one of your camera's motion sensor, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Security: Camera motion notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.g5_bullet_motion
      from: "on"
      to: "off"
  actions:
    - action: notify.mobile_app_your_device
      data:
        message: "Motion detected at the G5 Bullet"
        data:
          image: >
            /api/unifiprotect/thumbnail/{{ config_entry_id(trigger.entity_id)
            }}/{{ trigger.from_state.attributes.event_id }}
          video: >
            /api/unifiprotect/video/{{ config_entry_id(trigger.entity_id)
            }}/{{ trigger.from_state.attributes.event_id }}
{% endexample %}

{% enddetails %}

### Automation: Notifying when someone rings the doorbell

Send a notification when someone rings the G4 Doorbell Pro.

- **Trigger**: Event received
  - **Target**: G4 Doorbell Pro PoE Doorbell (`event.g4_doorbell_pro_poe_doorbell`)
  - **Event type**: Ring
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `Doorbell notification`
  - **Message**: `Someone is at the door!`

{% details "YAML example for a notification when someone rings the doorbell" %}

Replace the entity ID with the one of your doorbell, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "G4 Doorbell ring triggered automation"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.g4_doorbell_pro_poe_doorbell
      options:
        event_type:
          - ring
  actions:
    - action: notify.mobile_app_your_device
      data:
        title: "Doorbell notification"
        message: "Someone is at the door!"
{% endexample %}

{% enddetails %}

### Automation: Notifying when a known NFC card is scanned

Send a notification when one of your NFC cards is scanned at the G4 Doorbell Pro. Read the [warning about NFC scans](#nfc-card-scanned-event) before you use this for actions such as unlocking doors.

- **Trigger**: Event received
  - **Target**: G4 Doorbell Pro PoE NFC (`event.g4_doorbell_pro_poe_nfc`)
  - **Event type**: Scanned
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the card ID is one of your cards
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `NFC scan notification`
  - **Message**: The ID of the card, using the template from the YAML example

{% details "YAML example for a notification when a known NFC card is scanned" %}

Replace the entity ID with the one of your doorbell, `ABCDEF1234` and `OTHER_ALLOWED_ID` with the IDs of your cards, and `notify.mobile_app_your_device` with the notification action of your phone. To find the card IDs, use the [Get user keyring info](/actions/unifiprotect.get_user_keyring_info/) action.

{% example %}
automation: |
  alias: "G4 Doorbell NFC scanned automation"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.g4_doorbell_pro_poe_nfc
      options:
        event_type:
          - scanned
  conditions:
    - >
      {{ trigger.to_state.attributes.nfc_id
         in ['ABCDEF1234', 'OTHER_ALLOWED_ID'] }}
  actions:
    - action: notify.mobile_app_your_device
      data:
        title: "NFC scan notification"
        message: >
          The NFC card with ID {{ trigger.to_state.attributes.nfc_id }} has
          been scanned at the doorbell.
{% endexample %}

{% enddetails %}

### Automation: Notifying when a known fingerprint is identified

Send a notification when the G4 Doorbell Pro identifies one of your fingerprints. Read the [warning about fingerprint events](#fingerprint-identified-event) before you use this for actions such as unlocking doors.

- **Trigger**: Event received
  - **Target**: G4 Doorbell Pro PoE Fingerprint (`event.g4_doorbell_pro_poe_fingerprint`)
  - **Event type**: Identified
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the ID is one of your fingerprint IDs
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Fingerprint scan notification`
  - **Message**: The ID of the person, using the template from the YAML example

{% details "YAML example for a notification when a known fingerprint is identified" %}

Replace the entity IDs with the ones of your doorbell and notification device, and `ALLOWED_ID1` and `ALLOWED_ID2` with the IDs of your users. To find the IDs, use the [Get user keyring info](/actions/unifiprotect.get_user_keyring_info/) action.

{% example %}
automation: |
  alias: "G4 Doorbell fingerprint identified automation"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.g4_doorbell_pro_poe_fingerprint
      options:
        event_type:
          - identified
  conditions:
    - >
      {{ trigger.to_state.attributes.ulp_id
         in ['ALLOWED_ID1', 'ALLOWED_ID2'] }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Fingerprint scan notification"
        message: >
          Fingerprint identified with ID:
          {{ trigger.to_state.attributes.ulp_id }}
{% endexample %}

{% enddetails %}

### Automation: Notifying when a vehicle is detected

Send a notification when the driveway camera detects a vehicle. The message includes the detection confidence and the license plate when they are available.

- **Trigger**: Event received
  - **Target**: Driveway camera Vehicle (`event.driveway_camera_vehicle`)
  - **Event type**: Detected
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `Vehicle detection`
  - **Message**: The confidence and license plate, using the template from the YAML example

{% details "YAML example for a notification when a vehicle is detected" %}

Replace the entity ID with the one of your camera's vehicle event entity, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Vehicle detected at driveway"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.driveway_camera_vehicle
      options:
        event_type:
          - detected
  actions:
    - action: notify.mobile_app_your_device
      data:
        title: "Vehicle detection"
        message: >
          {% set a = trigger.to_state.attributes %}
          Vehicle detected{% if a.confidence is defined %} with
          {{ a.confidence }}% confidence{% endif %}.
          {% if a.license_plate is defined %}License plate:
          {{ a.license_plate }}{% endif %}
{% endexample %}

{% enddetails %}

### Automation: Opening the garage door for a known vehicle

Open the garage door and send a notification when the driveway camera detects one of your license plates. Read the [warning about License Plate Recognition](#vehicle-detection-event) before you use this automation.

- **Trigger**: Event received
  - **Target**: Driveway camera Vehicle (`event.driveway_camera_vehicle`)
  - **Event type**: Detected
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the license plate is one of yours
- **Action**: Open cover
  - **Target**: Garage door (`cover.garage_door`)
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `Garage door notification`
  - **Message**: The license plate, using the template from the YAML example

{% details "YAML example for opening the garage door for a known vehicle" %}

Replace the entity IDs with the ones of your camera's vehicle event entity and garage door, `ABC123` and `XYZ789` with your license plates, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Garage door open for known vehicle"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.driveway_camera_vehicle
      options:
        event_type:
          - detected
  conditions:
    - >
      {{ trigger.to_state.attributes.license_plate
         in ['ABC123', 'XYZ789'] }}
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.garage_door
    - action: notify.mobile_app_your_device
      data:
        title: "Garage door notification"
        message: >
          Garage door opened for vehicle
          {{ trigger.to_state.attributes.license_plate }}.
{% endexample %}

{% enddetails %}

### Automation: Notifying when a person is detected

Send a notification when the driveway camera detects a person.

- **Trigger**: Event received
  - **Target**: Driveway camera Smart detection (`event.driveway_camera_smart_detection`)
  - **Event type**: Person
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `Smart detection`
  - **Message**: `A person was detected.`

{% details "YAML example for a notification when a person is detected" %}

Replace the entity ID with the one of your camera's smart detection event entity, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Person detected notification"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.driveway_camera_smart_detection
      options:
        event_type:
          - person
  actions:
    - action: notify.mobile_app_your_device
      data:
        title: "Smart detection"
        message: "A person was detected."
{% endexample %}

{% enddetails %}

### Automation: Notifying when the panic button is pressed

Send a notification when someone presses the panic button on a key fob.

- **Trigger**: Event received
  - **Target**: Front door fob Button (`event.front_door_fob_button`)
  - **Event type**: Panic
- **Action**: Send a notification via mobile_app_your_device
  - **Title**: `Key fob alert`
  - **Message**: `Panic button pressed on the key fob!`

{% details "YAML example for a notification when the panic button is pressed" %}

Replace the entity ID with the one of your key fob, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Key fob panic button automation"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.front_door_fob_button
      options:
        event_type:
          - panic
  actions:
    - action: notify.mobile_app_your_device
      data:
        title: "Key fob alert"
        message: "Panic button pressed on the key fob!"
{% endexample %}

{% enddetails %}

### Automation: Notifying when the front door opens

Send a notification when the front door contact of your Alarm Hub opens.

- **Trigger**: Event received
  - **Target**: Alarm Hub Front door (`event.alarm_hub_front_door`)
  - **Event type**: Entry opened
- **Action**: Send a notification via mobile_app_your_device
  - **Message**: `The front door was opened.`

{% details "YAML example for a notification when the front door opens" %}

Replace the entity ID with the one of your Alarm Hub input, and `notify.mobile_app_your_device` with the notification action of your phone.

{% example %}
automation: |
  alias: "Alarm Hub front door opened"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.alarm_hub_front_door
      options:
        event_type:
          - entry_opened
  actions:
    - action: notify.mobile_app_your_device
      data:
        message: "The front door was opened."
{% endexample %}

{% enddetails %}

### Automation: Turning on the hallway light on motion

Turn on the hallway light when the motion detector of your Alarm Hub triggers. A motion input reports motion, but not when the motion ends. In **Restart** mode, each motion event starts the delay again, so the light turns off 2 minutes after the last motion event.

- **Trigger**: Event received
  - **Target**: Alarm Hub Hallway (`event.alarm_hub_hallway`)
  - **Event type**: Motion
- **Action**: Turn on light
  - **Target**: Hallway (`light.hallway`)
- **Action**: Wait for time to pass (delay)
  - **Duration**: 2 minutes
- **Action**: Turn off light
  - **Target**: Hallway (`light.hallway`)
- **Mode**: Restart

{% details "YAML example for turning on the hallway light on motion" %}

Replace the entity IDs with the ones of your Alarm Hub input and light.

{% example %}
automation: |
  alias: "Alarm Hub hallway light"
  mode: restart
  triggers:
    - trigger: event.received
      target:
        entity_id: event.alarm_hub_hallway
      options:
        event_type:
          - motion
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
    - delay:
        minutes: 2
    - action: light.turn_off
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### Automation: Turning on all lights on a smoke alarm

Turn on all lights at full brightness when a smoke detector reports a smoke or carbon monoxide alarm. The automation editor cannot select all lights, so the YAML example uses `entity_id: all`.

- **Trigger**: Event received
  - **Target**: Kitchen smoke detector Alarm (`event.kitchen_smoke_detector_alarm`)
  - **Event type**: Smoke and Carbon monoxide
- **Action**: Turn on light
  - **Target**: All lights, set in YAML mode (`entity_id: all`)
  - **Brightness**: `100`

{% details "YAML example for turning on all lights on a smoke alarm" %}

Replace the entity ID with the one of your smoke detector.

{% example %}
automation: |
  alias: "Smoke alarm lights"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.kitchen_smoke_detector_alarm
      options:
        event_type:
          - smoke
          - co
  actions:
    - action: light.turn_on
      target:
        entity_id: all
      data:
        brightness_pct: 100
{% endexample %}

{% enddetails %}

## Troubleshooting

### Delay in video feed

The default settings on the stream integration will give you a 5-15+ second delay. You can reduce this delay to 1-3 seconds, by enabling [LL-HLS in the stream integration](/integrations/stream/#ll-hls). You will also want to put an HTTP/2 reverse proxy in front of Home Assistant so you can have connection pooling. If you do not add a reverse proxy, you may start to get "Waiting for WebSocket..." messages while trying to view too many camera streams at once. One way to do this is using the official NGINX Proxy Add-on:

{% my supervisor_addon addon="core_nginx_proxy" badge %}

### Cannot play audio to speakers

Playing audio to your speakers requires Home Assistant to be able to reach your camera directly on `udp/7004`. You can [enable debug logging](/docs/configuration/troubleshooting/#enabling-debug-logging) and it will output the full FFmpeg command that will be run and the output from FFmpeg to help you troubleshoot why audio is not playing to the device.

### Liveview options for viewer missing options or out of date

Main control selects currently cannot have dynamic options since the options are exported out to voice assistants. After you add/remove/change a Liveview in UniFi Protect, you must restart Home Assistant to get the new options for your Viewer.

### NvrErrors with "404 - Reason: Not Found" or "502 - Reason: Bad Gateway"

If you get errors while authenticating or fetching data for `NvrError... 404 - Reason: Not Found`, there is a good chance that your UniFi Protect application has crashed. UniFi Protect runs in a supervised way on UniFi OS (similar to Home Assistant OS + Home Assistant Core). Getting a 404 for a URL that should not produce a 404 means UniFi Protect is probably not running. You may want to check the health of your disks or look into debugging UniFi Protect to see why it is crashing.

Similarly, a `502 Bad Gateway` also means that your UniFi Protect application may not be running.

```log
uiprotect.NvrError: Fetching Camera List failed: 404 - Reason: Not Found
```
