---
description: Monitor dynamic energy prices from Essent Netherlands
ha_release: 2025.12
ha_domain: essent
---

The **Essent** {% term integration %} monitors dynamic energy prices for Essent customers in the Netherlands with Dynamic Contracts.

Price data is fetched from Essent's public API and requires no authentication. The integration provides real-time electricity and gas pricing information.

{% note %}
This is a community integration using Essent's public API, not officially provided by Essent.
{% endnote %}

{% include integrations/config_flow.md %}

## Sensors

The integration provides the following sensors:

### Electricity

The following sensors are created for electricity prices:

- **Current electricity price** - Current hourly electricity price per kWh including VAT
- **Next electricity price** - Next hour's electricity price per kWh ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))
- **Average electricity price today** - Average of all hourly electricity prices for today
- **Lowest electricity price today** - Minimum electricity price for today (disabled by default)
- **Highest electricity price today** - Maximum electricity price for today (disabled by default)
- **Current electricity price excl. VAT** - Current hourly price excluding VAT (disabled by default)
- **Current electricity VAT** - VAT component of the current price (disabled by default)
- **Current electricity market price** - Spot market component of the current price (disabled by default)
- **Current electricity purchasing fee** - Supplier purchasing fee component (disabled by default)
- **Current electricity tax** - Tax component of the current price (disabled by default)

### Gas

The following sensors are created for gas prices:

- **Current gas price** - Current daily gas price per m³ including VAT
- **Next gas price** - Next day's gas price per m³ (disabled by default)
- **Current gas price excl. VAT** - Current daily price excluding VAT (disabled by default)
- **Current gas VAT** - VAT component of the current price (disabled by default)
- **Current gas market price** - Spot market component of the current price (disabled by default)
- **Current gas purchasing fee** - Supplier purchasing fee component (disabled by default)
- **Current gas tax** - Tax component of the current price (disabled by default)

## Essent automation examples

Use the Essent price sensors to run your appliances when electricity is cheapest. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Smart EV charging

Charge your electric vehicle when electricity prices are lowest.

- **Trigger**: Template
  - **Value template**: The template from the YAML example, which is true when the current electricity price equals today's lowest price
- **Action**: Turn on switch
  - **Target**: EV charger (`switch.ev_charger`)

{% details "YAML example for charging your EV at the lowest price" %}

Replace the entity IDs with the ones of your Essent price sensors and EV charger switch.

{% example %}
automation: |
  alias: "Charge EV at lowest price"
  triggers:
    - trigger: template
      value_template: >
        {{ states('sensor.essent_current_electricity_price') ==
        states('sensor.essent_lowest_electricity_price_today') }}
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ev_charger
{% endexample %}

{% enddetails %}

## Data updates

The API is polled every hour to fetch price data. Each call fetches all hourly prices for today and tomorrow (when available). Tomorrow's prices typically appear after 12:00 CET for electricity and 19:00 CET for gas.

Sensors update on the hour using cached API data, so they advance to the current price without additional API calls between polls.

## Troubleshooting

### Sensors show "Unavailable" or "Unknown"

If your sensors are showing unavailable or unknown states, check the following:

1. **Network connectivity**: Verify that Home Assistant can reach `essent.nl`
   - Check your network and firewall settings
   - Verify internet connectivity

2. **API service status**: Essent's API may be temporarily unavailable
   - Check {% my logs title="Settings → System → Logs" %} for error messages
   - Wait and check if data returns within an hour

### Prices don't match my Essent account

The integration displays base prices from Essent's public API. Your actual billing may differ due to:

- Individual contract adjustments
- Additional fees specific to your account
- Rounding differences

For billing-accurate prices, refer to your Essent customer portal.

## Removing the integration

{% include integrations/remove_device_service.md %}
