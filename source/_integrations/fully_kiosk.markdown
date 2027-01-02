---
description: Instructions on how to integrate Fully Kiosk Browser with Home Assistant
ha_release: 2022.9
ha_domain: fully_kiosk
---

[Fully Kiosk Browser](https://www.fully-kiosk.com) is a powerful kiosk browser for Android devices. It provides several features for monitoring and controlling your Android device. This integration gives you access to control your device and view the status in Home Assistant.

## Requirements

This integration requires the Fully Remote Admin feature to be enabled in the Fully Kiosk Browser app. This feature requires the paid Fully Plus license. You can test it out for free, but Fully Kiosk Browser will display a watermark on your device.

You will need the IP address of your device, and the Fully Remote Admin password you set in the Fully Kiosk Browser app.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The IP address or hostname of your device.
Password:
  description: The Fully Remote Admin password from the Fully Kiosk Browser app.
Uses an SSL certificate:
  description: Whether Fully Kiosk Browser is configured to use an SSL certificate for connections.
Verify SSL certificate:
  description: Whether to verify the SSL certificate when connecting to Fully Kiosk Browser. This should be off for self-signed certificates.
{% endconfiguration_basic %}

## Capabilities

The following is available as sensors:

- Device plugged in
- Motion detected (see [Motion sensor](#motion-sensor))
- Kiosk mode enabled/disabled
- Battery level
- Current page
- Current foreground app
- Device storage space available
- Device RAM available

The following controls are available:

- Bring Fully Kiosk to the foreground
- Send Fully Kiosk to the background
- Load the start URL
- Restart the Fully Kiosk Browser app
- Reboot your device (requires root)
- Maintenance mode on/off
- Lock/unlock kiosk mode
- Motion detection on/off
- Screensaver on/off
- Screensaver timer
- Screensaver brightness
- Screen on/off
- Screen off timer
- Screen brightness
- Play and stop media files
- Set device volume
- Clear Fully Kiosk Browser cache

The following is available as camera entity:

- Camera (the camera only works in Fully Kiosk if the **Motion detection** is set to **On**).

The following is available as image entity:

- Screenshot

The following notify entities that can be passed to `notify.send_message` action are available:

- Text-to-speech
- Overlay message

The following is available as update entity:

- App version (refer to [App updates](#app-updates))

{% note %}
The Fully Kiosk Browser app does not provide feedback on the device volume or media playback status, so we are unable to display the current volume level or playback status.
{% endnote %}

### App updates

Devices with a supported app and edition have an update {% term entity %} with the same name as the device.
It shows the version of the Fully app installed on the device and the latest version available from the Fully website.
When you install an update, the app downloads it from the Fully website, installs it, and restarts.
Until the new version is running, the entity shows which step the update is in: downloading, installing, waiting for someone to confirm the installation, or restarting.

What the update entity can do depends on the app and edition installed on your device:

- **Fully Kiosk Browser (APK)**, **Fully Single App Kiosk**, and **Fully Video Kiosk**: Install the latest version.
- **Fully Kiosk Browser EMM**: Install the latest version of the EMM edition.
- **Rooted devices with an app version older than 62**: Informational only, because these versions can't install updates with root on current Android versions. Install version 62 or later on the device once, from the [Fully download page](https://www.fully-kiosk.com/docs/en/getting-started/downloads).
- **Google Play edition**: Informational only. You can't install updates from Home Assistant. The latest version shown is the one available as an APK file from the Fully website, which can differ from the version available on Google Play.

#### Confirming the installation on the device

Android installs the update without asking only when Fully Kiosk Browser is the device owner, or when the device is rooted.
On other devices, someone has to confirm the installation on the device's screen.
Home Assistant warns you about this before the update starts, and the update shows **Waiting for user** while the device waits for the confirmation.

To get a notification when a device waits for someone to confirm an update, you can use an automation like this one.

{% details "YAML example for a notification when the update waits for a confirmation" %}

{% example %}
automation: |
  alias: "Send a notification when the tablet waits for an update confirmation"
  triggers:
    - trigger: state
      entity_id: update.wall_tablet
      attribute: install_phase
      to: waiting_for_user
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Update waiting"
        message: >
          Confirm the Fully Kiosk Browser update on the wall tablet's screen.
{% endexample %}

{% enddetails %}
### Motion sensor

The motion sensor shows when the camera of your device detects motion. Fully Kiosk Browser only reports motion through MQTT, so the sensor only works when all of the following apply:

- The [MQTT integration](/integrations/mqtt/) is set up in Home Assistant.
- In the Fully Kiosk Browser app, under **Settings** > **Other Settings** > **MQTT Integration**, **Enable MQTT** is turned on and the app is connected to the same MQTT broker as Home Assistant.
- In the Fully Kiosk Browser app, under **Settings** > **Motion Detection**, **Enable Visual Motion Detection** is turned on. You can also use the **Motion detection** switch in Home Assistant for this.

The sensor is only added when MQTT is turned on in the app. If you turned on MQTT in the app after setting up the integration, reload the integration to add the motion sensor. If the MQTT integration is not set up in Home Assistant, the sensor is shown as unavailable.

Fully Kiosk Browser reports when motion is detected, but not when it stops. The sensor therefore turns off again when no motion has been reported for 10 seconds.

{% include integrations/actions.md %}

## Data updates

The integration {% term polling polls %} each Fully Kiosk Browser device every 30 seconds. If MQTT is enabled in the Fully Kiosk Browser app and the [MQTT integration](/integrations/mqtt/) is set up, the motion sensor, the screen switch, and the screensaver switch are updated immediately.

For app updates, the integration also checks the update feed on the Fully website every 12 hours.
This check is shared between all your devices.
If the check fails, the integration tries again after 15 minutes and keeps the known versions. If no check has succeeded yet, the update entities are unavailable.

## Known limitations

The following limitations apply to app updates:

- You can only install the latest version listed in the Fully update feed. You can't reinstall the installed version or pick another one.
- You can't switch to a different app or edition. For example, you can't replace the regular edition with the EMM edition.
- If an installation fails on the device, or the new version is not running in time, the action shows an error. The update has 5 minutes, or 15 minutes when someone has to confirm the installation on the device.
- Devices on Android 6 or earlier don't have an update entity, because the current versions of the app don't support them.
- Apps other than the ones listed in [App updates](#app-updates), such as Fully Exam Kiosk, don't have an update entity.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
