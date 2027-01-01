---
description: Instructions on how to integrate ecosmart wholesale electricity prices into Home Assistant.
ha_release: 2026.11
ha_domain: ecosmart
related:
  - url: https://www.ecosmart.co.nz/electricity/api/home-assistant/
    title: ecosmart API documentation
---

[ecosmart](https://www.ecosmart.co.nz/) is a New Zealand electricity retailer that passes the half-hourly wholesale (spot) price of electricity straight through to its customers.

The **ecosmart** {% term integration %} brings that price into Home Assistant, so you can move consumption into the cheap half hours. For example, you can:

- Turn on the water heater, the pool pump, or an electric vehicle charger when electricity is cheap.
- Get a message when the price spikes, so you can run the clothes dryer later.
- Look up the cheapest upcoming half hour, so you know when to charge a battery or run the dishwasher.

ecosmart publishes the price signal. It never controls your inverter, battery, or charger.

## Prerequisites

You need an ecosmart electricity account with at least one connected property, and an API key that you create yourself.

To create a key, open the ecosmart app and go to **More** > **Settings** > **Advanced** > **API keys**.

{% important %}
Creating a new key disables the previous one. If you already use your ecosmart API key somewhere else, creating a key for Home Assistant stops that other tool working. If you create another key later, Home Assistant asks you for it; see [Replacing the API key](#replacing-the-api-key).
{% endimportant %}

If your switch to ecosmart has not completed yet, a key can already exist while no connection point is attached to it. Setup then reports that the key has no connection points. Try again once the property is live.

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "The API key you created in the ecosmart app under **More** > **Settings** > **Advanced** > **API keys**."
{% endconfiguration_basic %}

## Replacing the API key

Creating a new key in the ecosmart app disables the one Home Assistant is using. You do not need to remove the integration. Give Home Assistant the new key in either of these ways:

If Home Assistant has already noticed that the old key was rejected, the ecosmart entry shows under **Needs attention**. This happens within about five minutes. Select **Reconfigure** there and enter the new key.

To enter the new key straight away:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **ecosmart**.
2. Next to the entry, select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Reconfigure**.
3. Enter the new key and select **Submit**.

The new key must belong to the same ecosmart account. A key for a different account is refused and the old key stays in place. To add another account, add the integration again.

## Supported functionality

The integration creates one service device for every <abbr title="Installation Control Point">ICP</abbr> the API key can reach. An ICP is the fifteen-character number that identifies a New Zealand electricity connection, and it appears on your bill. If you have several properties, you get one device per property, each named by its ICP and modeled by its grid exit point, which is the substation where the local network draws power off the national grid.

Every device carries one sensor. It reports cents per kWh including <abbr title="goods and services tax">GST</abbr>, the unit New Zealand power bills are written in. This is the wholesale energy price, not the complete retail rate; network losses, lines charges, metering, levies, and the ecosmart service fee are not included. Prices can be negative when the market is oversupplied. That is genuine, and the sensor passes it straight through.

### Sensors

- **Spot price**
  - **Description**: The wholesale price at your grid exit point right now.

{% include integrations/actions.md %}

## ecosmart automation examples

Use the spot price to run appliances when electricity is cheap, and the price forecast to plan ahead. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turn on the water heater when electricity is cheap

Heat water when the spot price drops below 10 cents per kWh. The same automation works for a pool pump or any other device on a switch. It runs at the moment the price drops below that level, and it doesn't turn the switch off when the price rises again.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Spot price (`sensor.0000123456ab123_spot_price`)
  - **Below**: `10`
- **Action**: Turn on switch
  - **Target**: Water heater (`switch.water_heater`)

{% details "YAML example for turning on the water heater when electricity is cheap" %}

Replace `sensor.0000123456ab123_spot_price` with the entity ID of your spot price sensor, and `switch.water_heater` with the entity ID of your switch.

{% example %}
automation: |
  alias: "Turn on the water heater when electricity is cheap"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.0000123456ab123_spot_price
      below: 10
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.water_heater
{% endexample %}

{% enddetails %}

### Automation: Send a notification when the price spikes

Get a message when the spot price stays above 40 cents per kWh for 10 minutes, so you can run the clothes dryer later. A single short spike doesn't send a message.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Spot price (`sensor.0000123456ab123_spot_price`)
  - **Above**: `40`
  - **For at least**: 10 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: {% raw %}`The spot price is {{ states('sensor.0000123456ab123_spot_price') }} c/kWh.`{% endraw %}

{% details "YAML example for a price spike notification" %}

Replace `sensor.0000123456ab123_spot_price` with the entity ID of your spot price sensor, and `notify.my_device` with your own notification entity.

{% example %}
automation: |
  alias: "Send a notification when the price spikes"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.0000123456ab123_spot_price
      above: 40
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The spot price is
          {{ states('sensor.0000123456ab123_spot_price') }} c/kWh.
{% endexample %}

{% enddetails %}

### Automation: Send the cheapest half hour every evening

Get a message every evening with the cheapest half hour in the price forecast, so you know when to charge a battery or run the dishwasher. No message is sent if no forecast is published. Add the condition under **Then do**, between the two actions, because it uses the forecast.

- **Trigger**: Time
  - **At**: `18:00`
- **Action**: Get price forecast
  - **Connection point**: Your connection point
  - **Response variable**: `forecast`
- **Condition**: Template
  - **Value template**: {% raw %}`{{ forecast.forecasts | count > 0 }}`{% endraw %}
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The start and price of the cheapest half hour, using the template from the YAML example

{% details "YAML example for sending the cheapest half hour" %}

Replace `YOUR_DEVICE_ID` with the device ID of your connection point, and `notify.my_device` with your own notification entity. The easiest way to get the device ID is to pick the connection point in the visual editor and then switch to YAML.

{% example %}
automation: |
  alias: "Send the cheapest half hour every evening"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: ecosmart.get_forecasts
      data:
        device_id: YOUR_DEVICE_ID
      response_variable: forecast
    - condition: template
      value_template: "{{ forecast.forecasts | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set cheapest = forecast.forecasts | min(attribute='price') %}
          {% set start = cheapest.start_time | as_datetime | as_local %}
          The cheapest half hour starts on {{ start.strftime('%A at %H:%M') }}
          and is forecast at {{ cheapest.price | round(1) }} c/kWh.
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} the ecosmart API for each grid exit point rather than for each ICP, so several properties behind the same substation share one request.

The market republishes the spot price roughly every five minutes, and the integration polls on the same cadence.

## Known limitations
### Price availability

The sensor does not guess. When it does not have a value it can stand behind, it reports `unavailable`, and your automations should handle that.

- The spot price is unavailable when the most recent published price is stale, or carries no value. A price more than about fifteen minutes old must never be what tells a battery to charge.
- The spot price is unavailable while the ecosmart API cannot be reached, and it recovers on the next successful poll.

### Energy dashboard costs

The spot price is in cents per kWh, and it is the wholesale price only. Don't use it as the electricity price in the [Energy dashboard](/docs/energy/). The dashboard would treat the value as dollars per kWh, so costs would come out 100 times too high, and they would still leave out line charges, losses, and fees.

### Adding or removing a property

New properties on your ecosmart account are added when you reload the integration. A property that leaves your account keeps its device in Home Assistant until you remove the integration and add it again.

## Troubleshooting

{% details "Setup reports that the key has no connection points" %}

### Symptom: The API key has no connection points

During setup, the form reports that the key has no connection points yet. The key is valid, but no property is attached to it. This is normal while a switch to ecosmart is still in progress.

#### Resolution

Try again once the property is live.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

Removing the integration does not revoke the API key. To revoke it, create a new key in the ecosmart app, which disables the old one.
