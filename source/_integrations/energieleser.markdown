---
description: Instructions on how to integrate energieleser devices in Home Assistant.
ha_release: 2026.7
ha_domain: energieleser
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: Debug logs and diagnostics
---

The energieleser {% term integration %} fetches real-time consumption data reported by energieleser devices, such as stromleser.one, gasleser, gasleser.pulse, wasserleser, and wärmeleser, using local HTTP API.

[energieleser](https://energieleser.de/) is a brand by nineti GmbH, a German company offering smart readers for utility meters.

## Supported devices

The integration supports the following energieleser devices:

- **stromleser.one** (electricity meter reader)
- **gasleser** (gas meter reader)
- **gasleser.pulse** (gas meter reader, pulse-counting variant)
- **wasserleser** (water meter reader)
- **wärmeleser** (heat meter reader)

## Prerequisites

Ensure your energieleser device is connected to the same local network as your Home Assistant instance and its IP address is accessible.

For detailed hardware setup instructions, refer to the [energieleser documentation](https://docs.energieleser.de/).

{% include integrations/config_flow.md %}

## Configuration parameters

{% configuration_basic %}
IP address:
  description: "The IP address of your energieleser device. For example, `192.168.178.100`."
{% endconfiguration_basic %}

## Supported functionality

The energieleser integration primarily provides the following features based on the connected device type.

### stromleser.one

- **Imported energy**: Cumulative energy consumed (kWh)
- **Exported energy**: Cumulative energy exported to the grid (kWh)
- **Active power**: Current active power (W)
- **Phase power**: Current active power for Phase 1, Phase 2, and Phase 3 (W)

### gasleser

- **Total gas**: Total gas volume measured by the meter (m³)
- **Gas flow rate**: Current gas flow rate (m³/h)

#### Diagnostic sensors

- **Pulse count**: Total number of pulses detected by the meter.

### gasleser.pulse

- **Total gas**: Total gas volume measured by the meter (m³)
- **Gas flow rate**: Current gas flow rate (m³/h)

#### Diagnostic sensors

- **Pulse count**: Total number of pulses detected by the meter.

### wasserleser

- **Total water**: Total water volume measured by the meter (m³)
- **Water flow rate**: Current water flow rate in liters per hour (L/h)
- **Volume flow rate**: Current water flow rate in cubic meters per hour (m³/h)

#### Diagnostic sensors

- **Water today**: Cumulative water consumed today (m³)

### wärmeleser

- **Energy tariffs**: Cumulative heat energy for tariff 1, tariff 2, and tariff 3 (MWh)
- **Power**: Current thermal power (kW)
- **Total volume**: Total volume of heating medium measured by the meter (m³)
- **Volume flow**: Current flow rate of heating medium (L/h)
- **Temperatures**: Flow temperature and return temperature (°C)
- **Temperature difference**: Difference between flow and return temperature (K)

### Common diagnostic sensors

- **Signal strength**: Wi-Fi signal strength of the device (dBm). [Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

## Use cases

You can use the energieleser integration for a variety of smart home scenarios, such as:

- Monitoring your energy consumption: Add the sensors to the Home Assistant Energy dashboard to track your daily, monthly, and yearly consumption of electricity, gas, water, or heat.
- Automation based on usage: Trigger automations when electricity consumption goes above or below certain thresholds (for example, turn on appliances when excess solar power is being exported).
- Detection of leaks and anomalies: Create alerts for continuous water flow or unusual gas usage patterns to detect potential leaks.

## energieleser automation examples

Use the energieleser sensors to act on your energy consumption. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Alert on high power consumption

Send a notification when your active power consumption stays above 5 kW for 5 minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: stromleser.one Active power (`sensor.stromleser_one_active_power`)
  - **Above**: `5000`
  - **For at least**: 5 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `High power usage`
  - **Message**: `Your active power consumption has been above 5 kW for 5 minutes.`

{% details "YAML example for a high power consumption alert" %}

Replace the entity IDs with the ones of your stromleser.one and notification device.

{% example %}
automation: |
  alias: "High power consumption alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.stromleser_one_active_power
      above: 5000
      for:
        minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High power usage"
        message: >
          Your active power consumption has been above 5 kW for 5 minutes.
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} data from the device every 10 seconds over your local network.

## Known limitations

Rate limits: The energieleser devices can be overwhelmed by excessive HTTP requests. If you configure multiple apps or integrations to poll the same device simultaneously, the device may reach a rate limit or become temporarily unresponsive.

## Troubleshooting

### Cannot connect during setup

If you see a "Failed to connect" error during setup, verify that:

- The energieleser device is powered on and connected to your network.
- The IP address you entered is correct.
- Home Assistant can reach the device on the local network.

Most energieleser devices are discovered automatically via zeroconf, so manual setup is rarely needed. If the device is not discovered, check that zeroconf/mDNS traffic is not blocked on your network.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
