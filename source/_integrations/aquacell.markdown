---
description: Instructions on how to integrate AquaCell with Home Assistant.
ha_release: 2024.7
ha_domain: aquacell
---

AquaCell is a water-softening device made by [Culligan](https://culliganinternational.com). The [AquaCell](https://www.aquacell-waterontharder.nl/) {% term integration %} allows you to monitor your AquaCell device in Home Assistant.
You will need your Aquacell account information as used in the **AquaCell** app.

This integration also supports other [Culligan brands](https://culliganinternational.com/brands) of water softener, such as [Harvey](https://www.harveywatersofteners.co.uk/) and [TwinTec](https://www.twintec.com/) (made by Harvey) softeners.

## Supported devices

This integration only works for softener models which have an **i-Lid** and are configured through the 'Mijn AquaCell' or 'myHarvey' mobile app.
These models are also recognizable by the required curved salt blocks.

- [AquaCell](https://www.aquacell-waterontharder.nl/aquacell)
- [HarveyArc Water Softener](https://www.harveywatersofteners.co.uk/products/water-softeners/harveyarc-water-softener)
- [TwinTec Cobalt](https://www.twintec.com/our-products/tt-cobalt/)

The Mijn AquaCell app can be found on the [Apple App Store](https://apps.apple.com/app/id1632415201) or on [Google Play](https://play.google.com/store/apps/details?id=com.aquacell.sws).

The myHarvey app can be found on the [Apple App Store](https://apps.apple.com/app/id1551338436) or on [Google Play](https://play.google.com/store/apps/details?id=com.harvey.sws).

## Prerequisites

The softener needs to be set up with the official app before being able to integrate it in Home Assistant.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email address:
  description: The email address used to log in to the mobile app used to monitor the softener.
  required: true
  type: string
Password:
  description: The password used to log in to the mobile app used to monitor the softener.
  required: true
  type: string
{% endconfiguration_basic %}

## Sensors

This integration provides {% term sensors %} for the following information from the softener device:

- Percentage of salt remaining.
- Time remaining until 0% salt level is reached.
- i-Lid battery level.
- Wi-Fi signal strength.
- Last update time. The time the softener last reported data to the cloud.

## Use cases

The integration provides sensors to monitor the salt level of the softener. You can use this information to create automations, for example, to notify you when the salt level is low and a refill is needed.

You can also easily plot the history of the salt level sensors over time, which can give you more insight into usage.

## AquaCell automation examples

Use the AquaCell sensors to know when your softener needs new salt. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send a notification when salt is running out

Send a notification to your mobile device when the salt is running out on either side.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: My softener Salt left side percentage (`sensor.my_softener_salt_left_side_percentage`) and My softener Salt right side percentage (`sensor.my_softener_salt_right_side_percentage`)
  - **Below**: `10`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: Softener is almost out of salt
  - **Message**: Place new salt blocks in the softener.

{% details "YAML example for a low salt notification" %}

Replace the entity IDs with the ones of your softener and notification device.

{% example %}
automation: |
  alias: "Notify when salt is running low"
  triggers:
    - trigger: numeric_state
      entity_id:
        - sensor.my_softener_salt_left_side_percentage
        - sensor.my_softener_salt_right_side_percentage
      below: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Softener is almost out of salt"
        message: "Place new salt blocks in the softener."
{% endexample %}

{% enddetails %}

## Data updates

The device does not update frequently, the integration is {% term polling %} new data every day from the cloud.

## Known limitations

There are no known limitations for this integration.

## Troubleshooting

There are no commonly known issues with this integration.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
