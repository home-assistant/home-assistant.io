---
title: ESP-Weaver
description: Control ESP RainMaker devices with local control enabled over your local network.
ha_categories:
  - diy_makers.boards_hardware
ha_release: '2027.1'
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@hcr-esp'
ha_domain: esp_weaver
ha_platforms:
  - light
ha_integration_type: device
ha_quality_scale: bronze
ha_connectivity:
  - network
related:
  - url: https://github.com/espressif/esp-rainmaker
    title: ESP RainMaker
  - url: https://github.com/espressif/esp-weaver-profiles
    title: ESP-Weaver product profiles
---

The **ESP-Weaver** {% term integration %} brings [ESP RainMaker](https://github.com/espressif/esp-rainmaker) devices with local control enabled into Home Assistant. Home Assistant communicates with each device directly over your local network using the ESP Local Control protocol, without signing in to an ESP RainMaker cloud account.

In this release, ESP-Weaver provides {% term light %} {% term entity entities %} for supported products. Support for additional device types is planned in future releases.

## Prerequisites

Before adding a device, make sure that:

- The device firmware has local control enabled and the device is connected to Wi-Fi.
- Home Assistant and the device are on the same local network. The integration discovers devices with mDNS (`_esp_local_ctrl._tcp`). AP isolation, guest networks, or separate VLANs can block discovery.
- You have the device's Proof of Possession (PoP) if local control uses security 1 or 2. Open the device's **Node Info** page in the [ESP RainMaker](https://rainmaker.espressif.com/) app to find the local control PoP. Do not use the provisioning PoP from the setup QR code; ESP-Weaver requires the local control PoP.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Manufacturer:
  description: "The manufacturer of your device. The list is built from product profiles shipped in the `esp-weaver-profiles` package."
Product:
  description: "The product that matches your device. Only products whose entities are supported in this release are listed."
Device:
  description: "The device to add from those discovered on the local network that are not already configured. Devices that advertise a matching model are listed by product and model; devices that do not advertise a model are listed as **Other device**."
PoP:
  description: "The local control Proof of Possession (PoP) from the device's **Node Info** page in the ESP RainMaker app. This step is skipped for devices that use no local security (Sec0)."
{% endconfiguration_basic %}

When setup finishes, Home Assistant creates a {% term device %} and {% term light %} {% term entity entities %} according to the selected product profile.

## Supported functionality

### Lights

Depending on the product profile and the parameters the device reports, a light {% term entity %} can support:

- On and off
- Brightness
- Color (hue and saturation)
- Color temperature

ESP-Weaver maps ESP RainMaker parameters to Home Assistant attributes using YAML product profiles from the `esp-weaver-profiles` package.

## ESP-Weaver automation examples

You can use ESP-Weaver light entities in Home Assistant automations just like any other light.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on a light at sunset

Turn on an ESP-Weaver light automatically at sunset with a set brightness.

- **Trigger**: Sun: Sunset
- **Action**: Turn on light
  - **Target**: Your ESP-Weaver light (`light.desk_lamp_lightbulb`)
  - **Brightness**: 80%

{% details "YAML example for turning on a light at sunset" %}

{% example %}
automation: |
  alias: "Turn on ESP-Weaver light at sunset"
  triggers:
    - trigger: sun
      event: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.desk_lamp_lightbulb
      data:
        brightness_pct: 80
{% endexample %}

{% enddetails %}

## Data updates

ESP RainMaker firmware does not push state changes to Home Assistant. ESP-Weaver uses {% term polling %} to read each device on the local network about every 60 seconds. Commands you send from Home Assistant are written directly to the device, while changes made elsewhere (for example, in the ESP RainMaker app) can take up to about a minute to appear in Home Assistant.

If a device goes offline, its entities become unavailable and ESP-Weaver retries the connection automatically. When the device is reachable again, mDNS is used to locate its current network address.

## Troubleshooting

{% details "No devices appear when selecting a product" %}

### Symptom: No devices appear in the device list

After you select a manufacturer and product, no matching devices are listed or setup stops with a message that no devices were found.

#### Description

ESP-Weaver discovers devices over mDNS (`_esp_local_ctrl._tcp`) on the local network. Discovery fails if the device is offline, on another subnet, or does not have local control enabled.

#### Resolution

1. Make sure the device is powered on, connected to the same network as Home Assistant, and running firmware with local control enabled.
2. Check that your router does not block mDNS traffic between Home Assistant and the device (for example, through AP isolation, a guest network, or separate VLANs).
3. If several similar devices are powered on at the same time, power off the others so you can identify the right device in the list.

{% enddetails %}

{% details "The PoP is rejected" %}

### Symptom: "The PoP is invalid. Check it and try again."

Entering the Proof of Possession during setup fails with an invalid PoP error.

#### Description

ESP RainMaker devices can have two different PoP values: a provisioning PoP used during initial Wi-Fi setup and a local control PoP used on the local network.

#### Resolution

Open the device's **Node Info** page in the ESP RainMaker app and enter the local control PoP shown there, not the provisioning PoP from the setup QR code.

{% enddetails %}

{% details "The device is not added after selecting it" %}

### Symptom: Setup aborts after selecting a device

Setup stops after you choose a device with a model mismatch or connection message.

#### Description

The device may still be booting, unreachable on the local network, or reporting a model that does not match the selected product profile.

#### Resolution

1. Wait for the device to finish starting, then try adding it again.
2. Verify that you selected the product that matches your device. If the device reports a different model, start again and choose the matching product.
3. Confirm that Home Assistant can reach the device directly on the local network without guest network or AP isolation.

{% enddetails %}

{% details "The light does not update when changed in the app" %}

### Symptom: State changes made in the ESP RainMaker app do not appear immediately

Toggling or adjusting the light in the ESP RainMaker app is not reflected right away in Home Assistant.

#### Description

ESP-Weaver polls devices over the local network rather than receiving push updates.

#### Resolution

Wait up to about 60 seconds for the next poll cycle to synchronize the updated state into Home Assistant.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
