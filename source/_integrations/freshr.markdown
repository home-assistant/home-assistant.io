---
description: Instructions on how to integrate Fresh-r ventilation solutions within Home Assistant.
ha_release: 2026.4
ha_domain: freshr
---

The **Fresh-r** {% term integration %} connects to the [fresh-r.me](https://www.fresh-r.me/) cloud dashboard, letting you monitor all Fresh-r ventilation devices linked to your account. It polls the Fresh-r cloud to keep your data up to date. Use it to keep an eye on your indoor air quality and ventilation performance, or to trigger automations when CO2 or humidity levels need attention.

## Supported devices

The following Fresh-r devices are supported:

- **Fresh-r**: The main heat recovery ventilation unit.
- **Forward**: A Fresh-r ventilation unit that forwards air to the main heat recovery ventilation unit.
- **Monitor**: A standalone indoor air quality monitor.

## Prerequisites

- A Fresh-r account on [fresh-r.me](https://www.fresh-r.me/).
- At least one Fresh-r ventilation unit connected to your Fresh-r account.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
  description: The email address you use to sign in to your Fresh-r account.
Password:
  description: The password for your Fresh-r account.
{% endconfiguration_basic %}

## Supported functionality

### Sensors

The integration provides the following sensors:

- **Inside temperature**
  - **Description**: Temperature of the air leaving the ventilation unit, in °C.
  - **Available for**: Fresh-r, Forward

- **Outside temperature**
  - **Description**: Temperature of the incoming fresh air, in °C.
  - **Available for**: Fresh-r, Forward

- **CO2**
  - **Description**: CO2 concentration of the indoor air, in ppm.
  - **Available for**: All devices

- **Humidity**
  - **Description**: Relative humidity of the indoor air, in %.
  - **Available for**: All devices

- **Air flow rate**
  - **Description**: Air flow rate through the ventilation unit, in m³/h.
  - **Available for**: Fresh-r, Forward

- **Dew point**
  - **Description**: Dew point temperature of the indoor air, in °C.
  - **Available for**: All devices
  - **Remarks**: [Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

- **Temperature**
  - **Description**: Indoor temperature, in °C.
  - **Available for**: Forward, Monitor

## Tracking ventilation performance

Use the **Air flow rate** sensor to verify that your ventilation unit is delivering the expected amount of fresh air. A sudden drop can indicate a dirty filter or a blocked duct.

## Fresh-r automation examples

Use the Fresh-r sensors to keep an eye on your indoor air. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Get notified when indoor CO₂ is high

Send a notification when the Fresh-r CO₂ sensor rises above 1000 ppm.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Fresh-r CO2 (`sensor.freshr_co2`)
  - **Above**: `1000`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Fresh-r reports an indoor CO2 level above 1000 ppm.`

{% details "YAML example for a high CO2 notification" %}

Replace the entity IDs with the ones of your Fresh-r CO2 sensor and notification device.

{% example %}
automation: |
  alias: "Fresh-r high CO2 notification"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.freshr_co2
      above: 1000
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Fresh-r reports an indoor CO2 level above 1000 ppm."
{% endexample %}

{% enddetails %}

### Automation: Get notified when indoor humidity is high

Send a notification when the Fresh-r humidity sensor rises above 70%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Fresh-r Humidity (`sensor.freshr_humidity`)
  - **Above**: `70`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Fresh-r reports indoor humidity above 70%.`

{% details "YAML example for a high humidity notification" %}

Replace the entity IDs with the ones of your Fresh-r humidity sensor and notification device.

{% example %}
automation: |
  alias: "Fresh-r high humidity notification"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.freshr_humidity
      above: 70
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Fresh-r reports indoor humidity above 70%."
{% endexample %}

{% enddetails %}

## Data updates

The **Fresh-r** integration {% term polling polls %} sensor readings from the Fresh-r cloud every 10 minutes. The list of connected devices is refreshed every hour.

## Known limitations

- The integration is read-only. It is not possible to control the ventilation unit — such as changing the fan speed or operating mode — from Home Assistant.
- Some Fresh-r systems include an air quality sensor, which is not yet supported by this integration.
- Because data is {% term polling polled %} every 10 minutes, sensor values may be slightly behind real-time readings.
- The integration depends on the Fresh-r cloud service. If the service is unavailable, data will not update until the connection is restored.

## Troubleshooting

### Authentication failed

If the integration shows an authentication error, make sure the username (email address) and password match what you use to sign in to [fresh-r.me](https://www.fresh-r.me/). If you recently changed your password, Home Assistant will prompt you to reauthenticate. Select the notification to re-enter your updated credentials without having to remove and re-add the integration.

### Cannot connect to Fresh-r

If the integration cannot connect or sensor values stop updating, check that your Home Assistant instance has access to the internet. You can verify whether [fresh-r.me](https://www.fresh-r.me/) is reachable from a browser on the same network. If the Fresh-r cloud service is temporarily unavailable, the integration will resume updating automatically once the service is restored.

### No devices appear after setup

If the integration is set up successfully but no devices or sensors appear in Home Assistant, make sure at least one Fresh-r ventilation unit is connected and visible in your [fresh-r.me](https://www.fresh-r.me/) dashboard before setting up the integration. Devices added to or removed from your Fresh-r account are picked up automatically within an hour.

## Removing the integration

{% include integrations/remove_device_service.md %}
