---
description: Instructions on how to integrate Vodafone Station routers into Home Assistant.
ha_release: 2023.9
ha_domain: vodafone_station
---

The **Vodafone Station** {% term integration %} allows you to control your [Vodafone Station](https://www.vodafone.it/privati/area-supporto/assistenza-dispositivi/vodafone-station.html) based router.

The integration provides information about your internet connection and the connected devices.

## Supported devices

The integration supports models from the following brands: Sercomm, Technicolor, UltraHub.

### Tested models

This {% term integration %} was tested against the following models:

Homeware (custom OpenWrt):

- Vodafone Ultra Hub Pro II (DGM4980VDF) - United Kingdom
- Vodafone Vox30 WiFi Hub (THG3000) - United Kingdom

Sercomm:

- Vodafone Power Station (SHG3000) - Italy
- Vodafone Power Station WiFi 6 (SHG3060) - Italy
- Vodafone WiFi 6 Station (RHG3006) - Italy
- Vodafone Gigabox (SHG3000) - Ireland (supplied by [Vodafone Ireland](https://deviceguides.vodafone.ie/vodafone/gigabox-windows-10/))
- Vodafone H300S - Greece

Technicolor:

- Vodafone Power Station (THG3000) - Germany
- Vodafone WiFi 6 Station (CGA6444VF) - Germany

UltraHub:

- Vodafone Ultra Hub 7 Fibre - FG4278VF

{% include integrations/config_flow.md %}

{% configuration_basic %}
  host:
    description: The IP address of the Vodafone Station router.
  username:
    description: The username of the Vodafone Station router.
  password:
    description: The password of the Vodafone Station router.
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
  consider home:
    description: Number of seconds that must elapse before considering a disconnected device "not at home".
{% endconfiguration_basic %}

## Supported functionality

There is support for the following platform types within Home Assistant:

- **Button** - restart router, dsl/fiber/internet key connections.
- **Device tracker** - presence detection by looking at connected devices.
- **Image** - generate QR code for Guest Wi-Fi.
- **Sensor** - external IP address, uptime, firmware, resources and network monitors.
- **Switch** - enable/disable main and guest Wi-Fi.

## Vodafone Station automation examples

Use the Vodafone Station entities to manage your router and the devices connected to it. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Reconnecting the fiber connection every night

Reconnect the fiber connection every night at 05:00, for example to get a new IP address.

- **Trigger**: Time
  - **At time**: `05:00`
- **Action**: Press button
  - **Target**: Vodafone Station (xxxx) Fiber reconnect (`button.vodafone_station_xxxx_fiber_reconnect`)

{% details "YAML example for reconnecting the fiber connection every night" %}

Replace the entity ID with the one of your Vodafone Station Fiber reconnect button. In the entity ID, `xxxx` is the serial number of your Vodafone Station.

{% example %}
automation: |
  alias: "Reconnect Vodafone Station (Fiber)"
  triggers:
    - trigger: time
      at: "05:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.vodafone_station_xxxx_fiber_reconnect
{% endexample %}

{% enddetails %}

### Automation: Notifying when a device disconnects

Send a notification when your Apple TV is no longer connected to the Vodafone Station.

- **Trigger**: State changed
  - **Entity**: Your Apple TV (`device_tracker.appletv`)
  - **To**: Away
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `TV lost network connection.`

{% details "YAML example for a notification when a device disconnects" %}

Replace the entity IDs with the ones of your device tracker and notification device.

{% example %}
automation: |
  alias: "Apple TV disconnect"
  triggers:
    - trigger: state
      entity_id: device_tracker.appletv
      to: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "TV lost network connection."
{% endexample %}

{% enddetails %}

### Automation: Notifying when the router CPU usage is high

Send a notification when the CPU usage of the router rises above 80%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Vodafone Station (xxxx) CPU usage (`sensor.vodafone_station_xxxx_cpu_usage`)
  - **Above**: `80`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Router CPU above 80%.`

{% details "YAML example for a notification when the router CPU usage is high" %}

Replace the entity IDs with the ones of your Vodafone Station CPU usage sensor and notification device. In the entity ID, `xxxx` is the serial number of your Vodafone Station.

{% example %}
automation: |
  alias: "Vodafone Station high CPU usage"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.vodafone_station_xxxx_cpu_usage
      above: 80
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Router CPU above 80%."
{% endexample %}

{% enddetails %}

## Data updates

This integration {% term polling polls %} data from the device every 30 seconds by default.

## Additional info

### Device tracker

**Note**: If you don't want to automatically track newly detected devices, disable the {% term integration %} system option `Enable new added entities`.

## Troubleshooting

### Can’t set up the device

#### Symptom: "User already logged-in"

When trying to set up the integration, the form shows the message "User already logged-in".

##### Description

This means that there is already a logged session to the Vodafone Station router.

##### Resolution

To resolve this issue, log out from all active sessions, or, if the session was abruptly closed, wait for the router timeout (usually 60 seconds).

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
