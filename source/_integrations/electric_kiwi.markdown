---
description: Instructions on how to set up the Electric Kiwi service in Home Assistant.
ha_release: '2023.8'
ha_domain: electric_kiwi
---

[Electric Kiwi](https://www.electrickiwi.co.nz/) is an independent power and broadband company in New Zealand, offering variable rates for peak, shoulder, and off-peak pricing with a selectable hour of free power. 

This integration uses the official [Electric Kiwi API](https://developer.electrickiwi.co.nz) to provide account information, including balances and savings, and to show and select your hour of free power.

{% include integrations/config_flow.md %}

{% note %}
The configuration uses `client_id` and `client_secret` provided to Home Assistant, so all you need to do is install the integration and authenticate using your account credentials. 
{% endnote %}


## Supported functionality

The integration provides `sensor` entities with account balances, billing, and hour of free power start and end time. It also provides a `select` entity to change the hour of free power.

## Use cases

This integration can be used as part of an automation, for example, to turn on/off appliances automatically.

## Electric Kiwi automation examples

Use the hour of free power sensors to run your appliances when power is free. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turn on the heat pump when the hour of free power starts

Turn on the heat pump at the start of your hour of free power.

- **Trigger**: Time
  - **At time**: Hour of free power start (`sensor.hour_of_free_power_start`)
- **Action**: Turn on thermostat
  - **Target**: Heat pump (`climate.heat_pump`)

{% details "YAML example for turning on the heat pump" %}

Replace the entity IDs with the ones of your hour of free power start sensor and heat pump.

{% example %}
automation: |
  alias: "Turn on expensive heat pump"
  description: "Turn on the heat pump when the hour of free power starts"
  triggers:
    - trigger: time
      at: sensor.hour_of_free_power_start
  actions:
    - action: climate.turn_on
      target:
        entity_id: climate.heat_pump
{% endexample %}

{% enddetails %}

### Automation: Turn off the heat pump when the hour of free power ends

Turn off the heat pump again when your hour of free power ends.

- **Trigger**: Time
  - **At time**: Hour of free power end (`sensor.hour_of_free_power_end`)
- **Action**: Turn off thermostat
  - **Target**: Heat pump (`climate.heat_pump`)

{% details "YAML example for turning off the heat pump" %}

Replace the entity IDs with the ones of your hour of free power end sensor and heat pump.

{% example %}
automation: |
  alias: "Turn off expensive heat pump"
  description: "Turn off the heat pump when the hour of free power ends"
  triggers:
    - trigger: time
      at: sensor.hour_of_free_power_end
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.heat_pump
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} Electric Kiwi every 20 minutes for your hour of free power, and every 6 hours for your account balances.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
