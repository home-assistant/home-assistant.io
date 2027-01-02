---
description: Instructions on how to integrate Comelit SimpleHome home automation devices into Home Assistant.
ha_release: '2023.9'
ha_domain: comelit
---

The **Comelit SimpleHome** {% term integration %} allows you to control your [Comelit home automation devices](https://comelitgroup.it/installatore/offerta/home-building-automation/).

The integration provides information on connected devices and enables control of the alarm system.

## Supported devices

There is support for the following devices within Home Assistant:

- **Comelit Serial Bridge**
- **Comelit VEDO System**

{% include integrations/config_flow.md %}

{% configuration_basic %}
  host:
    description: The IP address of the Comelit SmartHome device.
  port:
    description: The TCP port of the Comelit SmartHome device. The default is port 80 (standard for HTTP).
  pin:
    description: The PIN of the Comelit SmartHome device.
  type:
    description: The type of Comelit SmartHome device.
    keys:
      bridge:
        description: Comelit Serial Bridge.
      vedo:
        description: Comelit VEDO System.
{% endconfiguration_basic %}

## Configuration options

{% include integrations/option_flow.md %}

The device does not report how long a cover takes to fully open or close, so Home Assistant estimates its position based on the elapsed time since it started moving. You can set this travel time individually for each cover, since it depends on the type of cover, for example, a window opens and closes faster than a door-height shutter.

1. Select the cover you want to configure.
2. Enter the estimated time it takes for the cover to fully open or close.
3. Select **Submit** to save the changes.

{% configuration_basic %}
Cover:
  description: The cover {% term entity %} to set the travel time for.
Travel time:
  description: The estimated time, in seconds, for the cover to fully open or close. Enter a value between 1 and 120 seconds. The default is 25 seconds.
{% endconfiguration_basic %}

## Comelit SimpleHome automation examples

Use your Comelit alarm and covers to secure your home when you leave. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Activate the alarm when you leave home

Arm the alarm when everyone has left home.

- **Trigger**: Zone occupancy cleared
  - **Zone**: Home (`zone.home`)
- **Action**: Arm alarm away
  - **Target**: Home (`alarm_control_panel.home`)
  - **Code**: `12345`

{% details "YAML example for activating the alarm when you leave" %}

Replace `alarm_control_panel.home` with the entity ID of your alarm, and `12345` with your alarm code.

{% example %}
automation: |
  alias: "Arm alarm away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
      data:
        code: "12345"
{% endexample %}

{% enddetails %}

### Automation: Close the covers at sunset if you are not at home

At sunset, close all covers if nobody is at home.

- **Trigger**: Sunset
- **Condition**: Zone occupancy is not detected
  - **Zone**: Home (`zone.home`)
- **Action**: Close cover
  - **Target**: Group home covers (`cover.group_home_covers`)

{% details "YAML example for closing the covers at sunset" %}

Replace `cover.group_home_covers` with the entity ID of your covers.

{% example %}
automation: |
  alias: "Close covers at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.group_home_covers
{% endexample %}

{% enddetails %}

## Data updates

This integration {% term polling polls %} data from the device every 5 seconds by default.

## Supported functionality

The **Comelit SimpleHome** {% term integration %} provides the following entities:

### Comelit Serial Bridge

- Climate
- Cover - open, close, stop, and set position
- Dehumidifier
- Humidifier
- Light
- Sensor - power consumption
- Switch - irrigation and sockets (other)

### Comelit VEDO System

- Alarm control panel - per area
- Binary sensor - per zone presence detection
- Sensor - per zone status

## Troubleshooting

### Can’t set up the device

#### Symptom: "Cannot connect"

When trying to set up the integration, the form shows the message "Cannot connect".

##### Description

This means that the IP address or the port specified is wrong.

##### Resolution

To resolve this issue, verify the device’s IP address and port by navigating to them in a web browser.

### Can’t update data

#### Symptom: Device storage error

During data refresh, the device may fail to provide the expected data and logs the error above.
In most cases, the device web UI shows some or all pages as blank.

##### Description

This usually indicates that the SD card is failing and can no longer be read reliably.
One of the most commonly affected files is `DATA\BPAGES.BIN`.

##### Resolution

To resolve this issue, replace the SD card.
If a backup is not available, restore the configuration and firmware using [Comelit SimpleProg](https://pro.comelitgroup.com/it-it/downloads/domotica/software-3/simpleprog).

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
