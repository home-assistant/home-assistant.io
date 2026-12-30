---
description: Instructions on how to integrate Autarco solar system within Home Assistant.
ha_release: 2024.8
ha_domain: autarco
---

The **Autarco** {% term integration %} allows you to gather data from the cloud API of [Autarco](https://www.autarco.com) and use it in Home Assistant.

Autarco is a Dutch company that provides solar panels, inverters and batteries. They have their own cloud platform where you can monitor the performance of your system.

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Email:
  description: The email address of your Autarco account.
Password:
  description: The password of your Autarco account.
{% endconfiguration_basic %}

## Data updates

The integration will update its information by polling Autarco every
5 minutes. This ensures the data in Home Assistant is up to date.

## Actions

This integration does not provide additional actions.

## Supported functionality

The Autarco platform mainly provides sensors that you can use in your [energy dashboard](/energy).

### Solar

Gain insight into how much solar energy your site produces.

- Power production (W)
- Energy production today (kWh)
- Energy production this month (kWh)
- Energy production total (kWh)

### Inverters

Gain insight into how much energy an inverter produces. The integration will create a device for each inverter linked to your account.

- AC output power (W)
- AC output energy total (kWh)

### Battery

If you have a battery connected to your system, you can monitor the battery status and see how much energy it charges or discharges.

- Power flow (W) - Positive values indicate charging, negative values indicate discharging
- State of charge (%)
- Discharged energy today (kWh)
- Discharged energy this month (kWh)
- Discharged energy total (kWh)
- Charged energy today (kWh)
- Charged energy this month (kWh)
- Charged energy total (kWh)

## Autarco automation examples

Use the Autarco sensors to get notified about your solar system. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Act when solar production is high

Send a notification when solar power production remains above 2 kW for two minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Autarco Power production (`sensor.autarco_power_production`)
  - **Above**: `2000`
  - **For at least**: 2 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: Autarco solar production has remained above 2 kW for two minutes.

{% details "YAML example for high solar production" %}

Replace the entity IDs with the ones of your Autarco system and notification device.

{% example %}
automation: |
  alias: "Autarco high solar production"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.autarco_power_production
      above: 2000
      for:
        minutes: 2
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Autarco solar production has remained above 2 kW
          for two minutes.
{% endexample %}

{% enddetails %}

### Automation: Act when battery charge is low

Send a notification when the battery state of charge drops below 20%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Autarco Battery state of charge (`sensor.autarco_battery_state_of_charge`)
  - **Below**: `20`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The Autarco battery state of charge is below 20%.

{% details "YAML example for a low battery notification" %}

Replace the entity IDs with the ones of your Autarco system and notification device.

{% example %}
automation: |
  alias: "Autarco low battery charge"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.autarco_battery_state_of_charge
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Autarco battery state of charge is below 20%."
{% endexample %}

{% enddetails %}

## Known limitations

The integration does not show data about your self-sufficiency or CO2 savings.

## Troubleshooting

There are no commonly known issues with this integration.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
