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

{% note %}
The Fully Kiosk Browser app does not provide feedback on the device volume or media playback status, so we are unable to display the current volume level or playback status.
{% endnote %}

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

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
