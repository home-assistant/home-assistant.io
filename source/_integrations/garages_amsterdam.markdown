---
description: Instructions on how to integrate Garages Amsterdam within Home Assistant.
ha_release: 2021.6
ha_domain: garages_amsterdam
---

The **Garages Amsterdam** {% term integration %} uses an API provided by the municipality of Amsterdam, to measure the occupancy of Amsterdam parking garages in the Netherlands. You can track multiple garages by adding the integration multiple times.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Garage name:
  description: The name of the parking garage you want to monitor.
{% endconfiguration_basic %}

## Data updates

The integration will poll the API of Amsterdam every 10 minutes to update the data in Home Assistant.

### Sensor

When you add a parking garage, 4 sensors are created in your configuration by default:

- **Free space long** - Number of free parking spaces for cardholders or reserved spaces
- **Free space short** - Number of free parking spaces for regular paid parking
- **Long capacity** - Total of parking spaces for cardholders or reserved spaces
- **Short capacity** - Total of parking spaces for regular paid parking

{% note %}
Some parking garages don't have long-term parking spaces, in which case the 2 specific **Long** sensors will not be created.
{% endnote %}

### Binary sensor

Each parking garage also has a binary sensor, which indicates whether there are problems in the data provision from the API. When it indicates `ok` everything is fine. If the state changes to `problem`, the upstream data might not be up to date or reliable and will remain in this state until new data is coming in.

## Garages Amsterdam automation examples

Use the parking garage sensors to know when a garage is filling up or its data is unreliable. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Act when parking availability is low

Send a notification when fewer than 25 short-term parking spaces are available.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Short parking free space (`sensor.garage_free_space_short`)
  - **Below**: `25`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Fewer than 25 short-term parking spaces are available.`

{% details "YAML example for a low parking availability notification" %}

Replace the entity IDs with the ones of your garage sensor and notification device.

{% example %}
automation: |
  alias: "Parking garage availability is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.garage_free_space_short
      below: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Fewer than 25 short-term parking spaces are available."
{% endexample %}

{% enddetails %}

### Automation: Act when garage data has a problem

Send a notification when the garage data problem sensor turns on.

- **Trigger**: State changed
  - **Entity**: State (`binary_sensor.garage_data_problem`)
  - **To**: Problem
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The parking garage data may be outdated or unreliable.`

{% details "YAML example for a garage data problem notification" %}

Replace the entity IDs with the ones of your garage binary sensor and notification device.

{% example %}
automation: |
  alias: "Parking garage data problem"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garage_data_problem
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The parking garage data may be outdated or unreliable."
{% endexample %}

{% enddetails %}

## Removing the integration

You can remove each parking garage instance by following the default removal process.

{% include integrations/remove_device_service.md %}
