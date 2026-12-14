---
title: Sony Infrared
description: Control a Sony device with an infrared emitter.
ha_release: 2026.12
ha_domain: sony_infrared
---

The **Sony Infrared** {% term integration %} lets you control a Sony TV or Blu-ray player using any infrared emitter you already have set up in Home Assistant.

Infrared only goes one way. Commands are sent to the device, but the device never reports back, so Home Assistant can't tell whether it's on or how loud it is. The integration uses assumed states.

If your Sony TV is on your network, the [Sony Bravia TV](/integrations/braviatv/) integration can read the TV's real state and is usually the better choice. This integration is for sets that aren't on the network, or when you'd rather not use the network API.

## Supported devices

### TVs

The integration works with Sony TVs that use the standard Sony infrared command set (12-bit SIRC on address 1). That covers Bravia sets from the older KDL models through current Android TV and Google TV models, and many older Sony TVs before them.

### Blu-ray players

The integration uses codes shared by many Sony Blu-ray players manufactured from 2009 onward, including the UBP-X700. IRDB and Flipper-IRDB databases confirm support for many different models.

{% details "Example of a compatible Blu-ray remote" %}

![Sony RMT-VB201D Blu-ray remote control](/images/integrations/sony_infrared/sony-rmt-vb201d.jpg)

{% enddetails %}

## Prerequisites

{% include integrations/infrared_controlled.md %}

You need an infrared emitter pointed at the device. For example, an ESPHome device with an IR LED.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device type:
  description: "The type of Sony device to control. Pick **TV** or **Blu-ray**."
Infrared emitter:
  description: "The infrared emitter entity used to send commands to your device. It must come from a hardware integration (such as ESPHome) that is already set up with an IR emitter."
{% endconfiguration_basic %}

## Supported functionality

### TV

#### Media player

- **Sony TV**
  - **Description**: Represents the TV and controls it over infrared.
  - **Supported features**: Turn on, turn off, volume up, volume down, mute, next track (channel up), and previous track (channel down).

### Blu-ray

#### Media player

- **Sony Blu-ray**
  - **Description**: Represents the Blu-ray player and controls it over infrared.
  - **Supported features**: Play, pause, stop, previous track, and next track. Depending on the disc, these go to the previous or next chapter or scene.

#### Buttons

For all other commands, the following button entities are provided:

 - **Power**: Toggles the Blu-ray player power state.
 - **Eject**: Ejects the disc.
 - **Red, Green, Yellow, Blue**: Color buttons for special functions.
 - **Top menu**: Returns to the top menu of the disc.
 - **Pop-up/Menu**: Opens the pop-up/DVD menu.
 - **Return**: Returns to the previous screen or menu.
 - **Options**: Opens the options menu.
 - **Up, Down, Left, Right**: Navigation buttons for menu navigation.
 - **OK**: Confirms selections in menus.
 - **Home**: Returns to the Home menu.
 - **Rewind**: Rewinds playback.
 - **Fast forward**: Fast forwards playback.
 - **Subtitle**: Enables subtitles.
 - **Audio**: Cycles through audio tracks.
 - **Display**: Displays information.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
