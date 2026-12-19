---
description: Instructions on how to integrate devolo Home Network devices with Home Assistant.
ha_release: '2021.12'
ha_domain: devolo_home_network
---

The **devolo Home Network** {% term integration %} allows you to monitor and control your [devolo](https://www.devolo.global) PLC network. Depending on the device you add to Home Assistant, different use cases are possible. Roughly you can categorize the devices into Wi-Fi and non-Wi-Fi devices. Non-Wi-Fi devices are more or less limited in monitoring your PLC network. The Wi-Fi devices, however, can help with presence detection and remote control of your guest Wi-Fi. For details, please continue reading about the [entities](#entities) and look at the [supported devices](#supported-devolo-devices).

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "IP address of your devolo Home Network device. This can be found in the devolo Home Network App on the device dashboard."
{% endconfiguration_basic %}

## Entities

Currently, the following entities within Home Assistant are supported.

### Binary sensors

- Device attached to the router
  - Updates every 5 minutes
  - Is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) because it typically rarely changes

### Buttons

- Identify a PLC device by making its LED blink for 2 minutes
- Start pairing on a PLC device
- Restart the device
- Start WPS

### Images

- QR code of your guest Wi-Fi credentials
  - Updates every 15 seconds if changes are detected
  - Is enabled by default

### Presence detection

- Detect presence of devices connected to the main or the guest Wi-Fi
  - Updates every 15 seconds
  - Automatically adds new devices as disabled entities unless disabled via system option

### Sensors

- Number of connected Wi-Fi clients
  - Updates every 15 seconds
  - Is enabled by default
- Number of neighbored Wi-Fi networks
  - Updates every 5 minutes
  - Is disabled by default because it runs quite long
- Number of PLC devices in the same PLC network
  - Updates every 5 minutes
  - Is disabled by default because it typically rarely changes
- PLC PHY rates
  - Updates every 5 minutes
  - PHY rates to/from the device attached to the router are enabled by default. PHY rates between all other devices are disabled by default.
- Last restart of the device
  - Updates every 15 seconds
  - Is disabled by default because it's of lower interest to most users.

### Switch

- Turn on/off guest Wi-Fi
  - Is enabled by default
- Turn on/off the device LEDs
  - Is enabled by default

### Update

- Update the firmware of a device.
  - Is enabled by default but will only give a result if regular checks are enabled on the device.

## Supported devolo Devices

The list of supported devolo devices depends on the device firmware and the device features. The following devices were tested running firmware 5.6.0:

- Magic 2 WiFi 6 next
- Magic 2 WiFi 6
- Magic 2 WiFi next
- Magic 2 WiFi 2-1
- Magic 1 WiFi mini
- Magic 1 WiFi 2-1
- WiFi 6 Repeater 5400
- WiFi 6 Repeater 3000
- WiFi Repeater+ ac
- dLAN 1200+ WiFi ac
- dLAN 550+ Wifi
- dLAN 550 WiFi

Since firmware 7.10 also the following device without Wi-Fi can be used as long as the corresponding entities are supported:

- Magic 2 LAN triple
- Magic 2 DinRail
- Magic 2 LAN 1-1
- Magic 1 LAN 1-1
- Gigabridge

## devolo Home Network automation examples

Use the devolo sensors, buttons, and switches to keep your network running smoothly. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Restart the PLC device on loss of pairing

PLC networks are sometimes flaky. To restore a network's state, it can help to restart the PLC device attached to the router when the number of PLC devices is lower than expected. If you use this automation, keep in mind that some devices might be on standby. In this example, the expected number of devices is 3.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: devolo 001 Connected PLC devices (`sensor.devolo_001_connected_plc_devices`)
  - **Below**: `3`
  - **For at least**: 10 minutes
- **Action**: Press button
  - **Target**: devolo 001 Restart device (`button.devolo_001_restart_device`)

{% details "YAML example for restarting the PLC device" %}

Replace the entity IDs with the ones of your devolo device.

{% example %}
automation: |
  alias: "PLC feeder restart"
  description: >
    Restart the device connected to the router if the number of PLC devices
    is unexpectedly low
  triggers:
    - trigger: numeric_state
      entity_id: sensor.devolo_001_connected_plc_devices
      below: 3
      for:
        minutes: 10
  actions:
    - action: button.press
      target:
        entity_id: button.devolo_001_restart_device
{% endexample %}

{% enddetails %}

### Automation: Notify on data rate drop

Noise on the electric wire can significantly disturb PLC data rates. A notification close to a drop can help you find what caused it. This example uses a drop of more than 25% as the threshold.

- **Trigger**: State changed
  - **Entity**: devolo 001 PLC downlink PHY rate (devolo 002) (`sensor.devolo_001_plc_downlink_phy_rate_devolo_002`) and devolo 001 PLC uplink PHY rate (devolo 002) (`sensor.devolo_001_plc_uplink_phy_rate_devolo_002`)
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the new value is less than 75% of the previous value
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: PLC data rate dropped
  - **Message**: The sensor name, new data rate, and unit, using the template from the YAML example

{% details "YAML example for a data rate drop notification" %}

Replace the entity IDs with the ones of your devolo devices and notification device.

{% example %}
automation: |
  alias: "PLC data rate"
  description: "PLC data rate dropped more than 25%"
  triggers:
    - trigger: state
      entity_id:
        - sensor.devolo_001_plc_downlink_phy_rate_devolo_002
        - sensor.devolo_001_plc_uplink_phy_rate_devolo_002
  conditions:
    - >
      {{ (trigger.to_state.state | float(0)
          / trigger.from_state.state | float(1)) < 0.75 }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "PLC data rate dropped"
        message: >
          PLC data rate of {{ trigger.to_state.name }} dropped to
          {{ trigger.to_state.state }}
          {{ trigger.to_state.attributes.unit_of_measurement }}
{% endexample %}

{% enddetails %}

### Automation: Turn the guest Wi-Fi on and off at set times

You might want to offer your guest Wi-Fi only during the day and turn it off at night. Toggle the guest Wi-Fi at 08:00 and at 17:00.

- **Trigger**: Time
  - **At time**: `08:00` and `17:00`
- **Action**: Toggle switch
  - **Target**: devolo 001 Enable guest Wi-Fi (`switch.devolo_001_enable_guest_wifi`)

{% details "YAML example for toggling the guest Wi-Fi" %}

Replace `switch.devolo_001_enable_guest_wifi` with the entity ID of your guest Wi-Fi switch.

{% example %}
automation: |
  alias: "Toggle guest Wi-Fi"
  description: "Turn guest Wi-Fi on and off"
  triggers:
    - trigger: time
      at:
        - "08:00:00"
        - "17:00:00"
  actions:
    - action: switch.toggle
      target:
        entity_id: switch.devolo_001_enable_guest_wifi
{% endexample %}

{% enddetails %}

## Known limitations

This integration only supports using the API the devolo Home Network App uses. The device website usually offers additional features. However, these features are not available via API and thus cannot be supported until devolo adds them to the API.

## Troubleshooting

### Gigabridge

The devolo Gigabridge is the only device that comes with a default password. However, it seems that in factory default the password works for the device website but not for the API. If you give the device a new password via the website, it is applied to both and the integration starts working. Even using the same password again works.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
