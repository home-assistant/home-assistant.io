---
description: Instructions on how to integrate Bosch cameras into Home Assistant.
ha_release: 2026.11
ha_domain: bosch_smart_camera
---

The **Bosch Smart Camera** {% term integration %} connects your Bosch SingleKey ID account to Home Assistant. Each camera of the account is added as a camera entity that shows the latest available event image.

## Supported devices

The following cameras are supported with this account:

- Eyes Outdoor camera
- 360° Indoor camera
- Eyes Outdoor camera II
- Eyes Indoor camera II

## Prerequisites

You need a Bosch SingleKey ID account that has at least one camera registered in the Bosch Smart Camera app.

{% include integrations/config_flow.md %}

You are redirected to the Bosch login page to sign in with your SingleKey ID.

## Supported functionality

The integration adds one camera entity per camera of the account. The entity shows the latest available event image, for example a motion or person event. It is not a live image. The image is cached for 60 seconds, so dashboards and automations can request it often without extra load on the Bosch cloud.

Each camera is also added as a device, together with its model and firmware version. Cameras that are added to or removed from the account are added or removed in Home Assistant automatically.

### Privacy mode

The **Privacy mode** switch turns the privacy mode of a camera on or off. While privacy mode is on, the camera does not record or stream. The switch is shown with the configuration entities of the device.

### Wi-Fi signal strength

The **Wi-Fi signal strength** sensor shows how well a camera is connected to your Wi-Fi network, in percent. It is a diagnostic sensor and is disabled by default. To use it, [enable the entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) from the device page of the camera.

### Live stream

The camera entity can show a live stream in dashboards and in the more-info dialog. Home Assistant opens a stream session when you start watching. The camera manages stream sessions of up to 60 minutes. Home Assistant renews the session automatically while you are watching, or while **Preload stream** is enabled for the camera. Otherwise, the session stays open until the camera ends it.

Home Assistant must be able to reach the camera in your local network to show the stream.

### Speaker level

The **Speaker level** number sets the speaker volume of a camera, from 0 to 100 percent. It is only added for cameras that have a speaker and is shown with the configuration entities of the device.

### Motion detection

The **Motion detection** switch turns the motion detection of a camera on or off. The switch is shown with the configuration entities of the device. The camera can switch motion detection back on its own, for example because of its own rules. The switch then shows the state the camera reports at the next update.

### Notifications

The **Notifications** switch turns the push notifications of a camera on or off. While it is off, the camera sends no push notifications. The switch is shown with the configuration entities of the device.

### Restart

The **Restart** button restarts a camera. It is disabled by default. To use it, [enable the entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) from the device page of the camera.

### Firmware

The **Firmware** entity shows the installed firmware version of a camera and whether a newer version is available. Bosch installs firmware updates on its own, so you cannot start an update from Home Assistant. While an update is installed, the entity shows its progress.

### Camera light

The **Camera light** entity switches the light of an Eyes Outdoor camera on and off. The light cannot be dimmed. The entity is only added for the Eyes Outdoor camera.

### Gen2 camera lights

Gen2 outdoor cameras provide the dimmable lights **Front light**, **Top LED** and **Bottom LED**. Setting a brightness of 0 turns a light off. The color or white balance configured on the camera is kept.

## Data updates

The integration polls the Bosch cloud for the list of cameras every 5 minutes. The image of a camera is only retrieved when it is requested.

## Known limitations

### Event images

The image of the camera entity is the latest available event image, not a live image. A camera without any event image has no image to show.

### Live stream

The live stream uses the HLS format, so it is shown with a delay of a few seconds. WebRTC is not supported yet.

### Cloud connection

A cloud connection is required.

## Troubleshooting

### The login page does not return to Home Assistant

#### Symptom

After signing in, you are not sent back to Home Assistant.

#### Resolution

1. Make sure [My Home Assistant](https://my.home-assistant.io/) is configured with your instance URL in the same browser you use to sign in.
2. Start the setup again from {% my integrations title="**Settings** > **Devices & services**" %}.

### Signing in again

#### Symptom

Home Assistant shows that the integration needs you to sign in again.

#### Resolution

Follow the prompt to sign in again with your SingleKey ID. The cameras and their entities stay as they are.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
