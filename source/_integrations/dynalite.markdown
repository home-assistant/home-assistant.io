---
description: Instructions on setting up Philips Dynalite within Home Assistant.
ha_release: 0.106
ha_domain: dynalite
---

Philips Dynalite support is integrated into Home Assistant as a hub that can drive the light, switch, and cover platforms. 

There is currently support for the following device types within Home Assistant:

- Lights
- Switches
- Covers

A Philips Dynalite hub connects to the Dynet network, which is composed of areas, channels, and preset. 

A Dynalite area typically (although not necessarily) defines some physical area, such as a room. 

Each area can have one or more channels that correspond to the different devices they control. A channel can relate to a dimmable light, or other devices.

Additionally, each area can have one or more presets that determine the behavior of all the channels, and sometimes trigger additional actions. Typically, preset '1' in an area means 'on', and preset '4' means 'off'. Additional presets could be used for scenes and dimming.

{% include integrations/config_flow.md %}

## Setup

Since Philips Dynalite has virtually no auto-discover capabilities, once it is added via the UI, it needs to be configured via Dynalite panel. Note that the panel is only available to "admin" level users.

There are global setup parameters and advanced parameters that should normally be left as is. The most important part is defining the areas. Each area normally corresponds to a room or function. They have to be added manually via the UI and match the setup of the existing dynalite installation.

## Devices and entities

Home Assistant shows your Dynalite network as a device, and each Dynalite area as a device that is part of it.
The lights, switches, and covers of an area are entities of that area's device.

Entities are named after the channels and presets in the Dynalite panel.
An entity that controls the whole area, such as the switch of an on/off area or a cover, has the name of the area.
When you change a name in the panel, Home Assistant uses the new name right away, unless you gave the device or entity a name of your own in Home Assistant.

If you remove an area, channel, or preset in the panel, or change the area's template, the entities that are no longer configured are removed from Home Assistant.
Home Assistant remembers their settings in case you add them again.
After you remove an area, you can also delete its device:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Philips Dynalite** integration card.
2. Select the device of the area.
3. Select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Delete**.

## Changing the gateway's address

If the IP address or port of your Dynalite gateway changes, or you replace it with another gateway on the same Dynalite network, you can update the address without removing the integration.
Your areas, presets, and entities are kept.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Philips Dynalite** integration card.
2. Next to the gateway, select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Reconfigure**.
3. Enter the new host and port, then select **Submit**.

If the gateway's host changed, also update any automations and scripts that set the `host` field in a `dynalite_preset` or `dynalite_packet` event trigger, or in a Dynalite action. If only the port changed, you don't need to update them.

## Initial configuration and discovery

Maybe the most difficult thing about a Dynalite system is finding out the areas and channel mapping. If you have them or have access to the Dynalite software and your configuration files, this could be easy,
but in the likely case that your system was installed by an integrator, you will have to discover them on your own.

This is where the `autodiscover` option comes handy. If it is on, the component will track the Dynet network and every time a device is used, it will be added to Home Assistant. It will initially show as "Area 123 Channel 7", but you can then add it to your {% term "`configuration.yaml`" %} with the correct configuration.

For example, you would go to your kitchen light and turn it on. Now you sign in to Home Assistant and see what the channel was. If there was more than one discovered (for example, someone turned off the living room lights), you can try one, turn it on and off in Home Assistant and see which light it affects.

The initial process can be a bit time consuming and tedious, but it only has to be done once. Once you are done configuring, it is better to set `autodiscover` to `false`, since there are many "fake" channels and areas that the system uses for internal communication and you do not want to have visible.

After you turn off `autodiscover`, the channels and presets that you did not add to your configuration are removed the next time the integration starts.

{% include integrations/actions.md %}

## Events

### Event `dynalite_preset`

Event `dynalite_preset` is fired every time a preset is selected in a given Dynalite area.

| Field    | Description                           |
| -------- | ------------------------------------- |
| `host`   | Host IP of the Dynalite gateway       |
| `area`   | Area number where preset was selected |
| `preset` | The specific preset that was selected |

### Event `dynalite_packet`

Event `dynalite_packet` is fired whenever there is a packet on the Dynalite network.

| Field    | Description                                                             |
| -------- | ----------------------------------------------------------------------- |
| `host`   | Host IP of the Dynalite gateway                                         |
| `packet` | List of integers representing the 8-byte packet, including the checksum |
