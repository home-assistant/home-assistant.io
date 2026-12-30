---
description: Instructions on setting up Bond Bridge within Home Assistant.
ha_release: 0.113
ha_domain: bond
---

The **Bond** {% term integration %} allows you to control appliances through your [Bond Bridge](https://bondhome.io/). Duplicates your RF remote control.

Supported devices (see Requirements section below):

- Ceiling fans
- Shades
- Fireplaces
- Lights

## Tested Bond devices

The following devices have been tested with Home Assistant and confirmed to be working:

- Bond Bridge v1 (snowbird)
- Bond Bridge v2 (zermatt)
- Bond Bridge Pro (zermatt-pro)
- Smart By Bond Fans (breck)

## Prerequisites

To use Bond controlled devices in your installation, add your Bond hub host and access token from the integrations page. Instructions for how to obtain an access token can be found on the [Bond Local API](http://docs-local.appbond.com/#section/Getting-Started/Get-Device-Information) documentation, which includes a section for how to obtain the [IP address of the device](http://docs-local.appbond.com/#section/Getting-Started/Finding-the-Bond-IP) which you will need to obtain the access token.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address of your Bond hub. Home Assistant doesn't ask for it when it discovers the hub on your network."
Access token:
  description: "The local access token of your Bond hub. If Home Assistant discovers the hub shortly after the hub is powered on, it reads the token from the hub and doesn't ask for it."
{% endconfiguration_basic %}

## Requirements

This integration supports Bond bridges with firmware v2.10.x and up.
Bond bridges with firmware v2.9.x and lower will **not** work correctly. Please
upgrade your firmware from Bond app before adding this integration.

## Lights

Bond lights support the features their device advertises:

- On/off for every light
- Brightness for dimmable lights
- Color temperature for lights that support it
- Color (hue and saturation) for lights that support the Bond color feature, such as RGB light controllers

Bond does not report whether a light that supports both color and color temperature is showing a color or a white temperature.
Home Assistant shows the mode it last set, and keeps it across restarts.

## BPUP support (Push updates)

Firmware version 2.10.8 or newer is required for push updates. The integration
will fallback to polling for 2.10.x versions lower than .8

{% include integrations/actions.md %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
