---
description: Instructions on how to set up Aqvify devices within Home Assistant.
ha_release: 2026.7
ha_domain: aqvify
related:
  - url: https://www.aqvify.com/
    title: Aqvify web
  - url: https://app.aqvify.com/
    title: Aqvify user account
---

The **Aqvify** {% term integration %} allows users to integrate their [Aqvify](https://www.aqvify.com) water well and tank sensors using the [official public API](https://public.aqvify.com/swagger/index.html).

## Use case

- Monitor the water level in a water well and trigger automations based on these sensor values.

{% include integrations/config_flow.md %}

## Supported functionality

The **Aqvify** {% term integration %} supports the following entities:

### Sensors

There is currently support for sensors measuring the well water level from different perspectives. Please refer to Aqvify's documentation for the exact interpretation of the values.

- **Meter value**: This metric typically represents the distance from the ground surface to the water surface in a well.
- **Water level**: This metric typically represents the distance from the bottom of a well or tank to the water surface.
- **Stored volume**: The available water volume in the well or tank.
- **Temperature**: Some sensor probes contain a temperature sensor in addition to the pressure sensor. This entity is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) in the UI.

## Aqvify automation examples

Use the water level sensor to keep an eye on your well. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send a notification when the water level in the well is below a limit

{% details "YAML example for sending a notification when the water level is low" %}

{% example %}
automation: |
  alias: "Notify when water level is below 15 meters from ground surface"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.well_level_from_top
      below: -15.0
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Low water level in well."
{% endexample %}

{% enddetails %}

## Data updates

The integration polls the API for device data every 5 minutes, and for the previous hour's aggregated values every 30 minutes. These polling intervals are designed to work within the rate limits of Aqvify APIs while providing timely updates.

## Troubleshooting

### Can’t set up the device

To resolve this issue, try the following steps:

1. Make sure your Home Assistant is connected to the internet.
2. Make sure that you have entered the correct API key.
3. Make sure the app of the manufacturer can see the device.

### The installation went smooth but I can't see my devices

Make sure the devices are visible and controllable via the manufacturer's app.
If they are not, check the device's power and network connection and refer to manufacturer's documentation.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
