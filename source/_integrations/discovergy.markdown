---
description: Instructions on how to integrate inexogy smart meters within Home Assistant.
ha_release: '2023.7'
ha_domain: discovergy
---

The **inexogy** {% term integration %} allows users to integrate their [inexogy](https://inexogy.com/) smart meters into Home Assistant.
The integration is using the [official REST API](https://api.inexogy.com/docs/#/) by inexogy.

The integration supports the following meter types within Home Assistant:

- [Electricity meter](#electricity-meter)
- [Gas meter](#gas-meter)

## Prerequisites

For this {% term integration %}, you need an inexogy smart meter, an [inexogy account](https://my.inexogy.com/) and your credentials.

{% include integrations/config_flow.md %}
{% configuration_basic %}
"Email address":
  description: "Email address to connect Home Assistant to your inexogy account"
Password:
  description: "Password for the account to connect Home Assistant to inexogy"
{% endconfiguration_basic %}

## Electricity meter

Sensor {% term entities %} are being added for current active power usage and the all-time total consumption.
By default, the sensors for phase-specific current active power usage are disabled but can be enabled in the entity settings.

In case you have a bidirectional meter for consumption and production, the all-time total production is added as well.

## Gas meter

A Sensor {% term entity %} is being added for total gas consumption.

## Provided sensors

Depending on your meter type, different sensors are available:

### Electricity - Main sensors
- `sensor.electricity_<street>_<number>_total_power`: Current power consumption in watts
- `sensor.electricity_<street>_<number>_total_consumption`: Total energy consumption in kWh
- `sensor.electricity_<street>_<number>_total_production`: Total energy production in kWh (bidirectional meters only)

### Electricity - Optional sensors (disabled by default)
- `sensor.electricity_<street>_<number>_phase_1_power`: Power consumption phase 1 in watts
- `sensor.electricity_<street>_<number>_phase_2_power`: Power consumption phase 2 in watts
- `sensor.electricity_<street>_<number>_phase_3_power`: Power consumption phase 3 in watts
- `sensor.electricity_<street>_<number>_phase_1_voltage`: Voltage phase 1 in volts
- `sensor.electricity_<street>_<number>_phase_2_voltage`: Voltage phase 2 in volts
- `sensor.electricity_<street>_<number>_phase_3_voltage`: Voltage phase 3 in volts

### Gas
- `sensor.gas_<street>_<number>_total_gas_consumption`: Total gas consumption in cubic meters

## Data update

The sensors are updated every 30 seconds. This pulls the latest data available from the inexogy API.
Note that this doesn't mean the meter data itself is new every 30 seconds. The frequency at which your meter sends new data to inexogy depends on your meter model and measurement concept.

## Energy dashboard

The total consumption and production sensors provided by this integration are fully compatible with the [Home Assistant Energy Dashboard](/docs/energy/).

- `sensor.electricity_example_street_11_total_consumption` (total consumption) can be added to the "Grid consumption" field.
- `sensor.electricity_example_street_11_total_production` (total production) can be added to the "Return to grid" field.

## inexogy automation examples

Use the current power sensor (`sensor.electricity_example_street_11_total_power`) to react to your electricity usage. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify on high power consumption

Send a notification when power consumption stays above 3000&nbsp;W for 5 minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Electricity Example Street 11 Total power (`sensor.electricity_example_street_11_total_power`)
  - **Above**: `3000`
  - **For at least**: 5 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The power consumption, using the template from the YAML example

{% details "YAML example for a high power consumption notification" %}

Replace the entity IDs with the ones of your meter and notification device.

{% example %}
automation: |
  alias: "High power consumption detected"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.electricity_example_street_11_total_power
      above: 3000
      for:
        minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          High power consumption detected:
          {{ states('sensor.electricity_example_street_11_total_power') }} W
{% endexample %}

{% enddetails %}

### Automation: Turn off high-power devices when solar production is too low

Turn off a high-power device when you use power from the grid, because your solar panels do not produce enough. This works with bidirectional meters, where a positive value means grid consumption.

- **Trigger**: State changed
  - **Entity**: Electricity Example Street 11 Total power (`sensor.electricity_example_street_11_total_power`)
- **Condition**: Numeric state
  - **Entity**: Electricity Example Street 11 Total power (`sensor.electricity_example_street_11_total_power`)
  - **Above**: `0`
- **Action**: Turn off switch
  - **Target**: High power device (`switch.high_power_device`)

{% details "YAML example for consumption control based on solar output" %}

Replace the entity IDs with the ones of your meter and high-power device.

{% example %}
automation: |
  alias: "Consumption control based on PV output"
  triggers:
    - trigger: state
      entity_id: sensor.electricity_example_street_11_total_power
  conditions:
    # Positive value means grid consumption
    - condition: numeric_state
      entity_id: sensor.electricity_example_street_11_total_power
      above: 0
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.high_power_device
{% endexample %}

{% enddetails %}

## Troubleshooting

### No data or stale sensors

If your sensors are not showing data or values are stale, check the following:

1. **inexogy Portal**: Log in to the [inexogy web portal](https://my.inexogy.com/) and check if it shows current data from your meter. If not, there might be an issue with your meter or connection to inexogy.

2. **Home Assistant Logs**: Check the Home Assistant logs for error messages related to the `inexogy` integration. Authentication errors (`Authentication failed`) mean your email address or password is incorrect.

3. **API Rate Limits**: The inexogy API has rate limits. Although the integration is designed to stay within these limits, frequent Home Assistant restarts or other tools using the API might lead to temporary blocks.

### Missing sensors

- **Production sensors**: The electricity production sensor is only available for bidirectional meters. If you have such a meter but don't see it, check your data in the inexogy portal.
- **Phase sensors**: Per-phase power and voltage sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) and not available for all meters. You can enable them on the integration page under "Entities".

### Network issues

If you see connection errors, ensure that Home Assistant has a stable internet connection. The integration needs access to `api.inexogy.com` over HTTPS (port 443).

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
