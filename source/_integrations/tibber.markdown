---
description: Instructions on how to integrate Tibber within Home Assistant.
ha_release: 0.8
ha_domain: tibber
---

The **Tibber** {% term integration %} provides a sensor with the current electricity price if you are a [Tibber](https://tibber.com/) customer.
If you have a [Tibber Pulse](https://tibber.com/no/store/produkt/pulse) or [Watty](https://tibber.com/se/store/produkt/watty-smart-energimatare) it will also show the electricity consumption in real-time. You get a sensor for monthly consumption, monthly cost, and monthly peak hour. If you do have a real-time meter it is updated once every hour, otherwise it is updated once per day. Statistics with hourly consumption and cost data is generated that can be used in the [Energy Dashboard](/docs/energy/) (the ids are `tibber:energy_consumption_HOMEID` and `tibber:energy_totalcost_HOMEID`). If you produce energy there are also statistics with hourly production and profit data generated which can also be used there (the ids are `tibber:energy_production_HOMEID` and `tibber:energy_profit_HOMEID`).

There is currently support for the following device types within Home Assistant:

- [Binary sensor](#binary-sensor)
- [Notifications](#notifications)
- [Sensor](#sensor)

## Setup

Go to [developer.tibber.com/settings/accesstoken](https://developer.tibber.com/settings/accesstoken) to get your API token.


## Client ID and client secret (Tibber Data API)

1. Go to the Tibber developer portal at https://data-api.tibber.com/clients/manage.
2. Create a new client.
3. Add a redirect URI for Home Assistant:
   - `https://my.home-assistant.io/redirect/oauth`

4. Save the application.
5. Copy the **client ID** and **client secret**.
6. Go to {% my application_credentials title="**Settings** > **Devices & services** > **Application credentials**" %}, add Tibber credentials, and paste your client ID and client secret.

{% include integrations/config_flow.md %}

## Notifications

Tibber can send a notification by calling the [`notify.send_message` action](/integrations/notify/). It will send a notification to all devices registered in the Tibber account.

To use notifications, please see the [getting started with automation page](/getting-started/automation/).

### Send message

```yaml
actions:
  - action: notify.send_message
    data:
      entity_id: notify.tibber
      title: "Your title"
      message: "This is a message for you!"
```

## Sensor

The `tibber` sensor provides the current electricity price if you are a [Tibber](https://tibber.com/) customer.
You also get sensors for monthly consumption, monthly cost, and monthly peak hour
If you have a Tibber Pulse it will also show the electricity consumption in real time.

## Available sensors

- Accumulated cost since midnight (requires active Tibber power deal)
- kWh consumed since midnight
- net kWh produced since midnight
- net kWh produced since last hour shift
- Current on L1, L2 and L3
- Estimate of kWh consumption current hour
- kWh consumed since last hour shift
- Average consumption since midnight (Watt)
- Last meter active import register state (kWh)
- Last meter active export register state (kWh)
- Peak consumption since midnight (Watt)
- Min consumption since midnight (Watt)
- Consumption at the moment (Watt)
- Consumption at the moment (Watt)
- Net production (A-) at the moment (Watt)
- The total price (energy + taxes)
- Device signal strength (Pulse - dB; Watty - percent)
- Voltage on phase 1, 2 and 3
- Monthly cost
- Monthly net consumption
- Monthly peak hour
- Time of max hour consumption
- Storage state of charge
- Storage target state of charge
- Remaining range
- Maximum charging current
- Offline fallback charging current

## Binary sensor

The Tibber integration provides binary sensors.

## Available binary sensors


### Charger sensors

- Charging: Indicates whether the charger is currently charging a vehicle
- Plug: Indicates whether a vehicle is plugged into the charger

### EV sensors

- Charging: Indicates whether the EV is currently charging
- Plug: Indicates whether the EV is plugged in

### Heaters

- Power: Indicates whether the smart plug or thermostat is powered on

## Actions

The energy prices are exposed using an action that returns [response data](/docs/automation/action/#action-response-data) with the price data.

{% include integrations/actions.md %}

## Tibber automation examples

Use the Tibber electricity price sensor to react to changing energy prices. The sensor has a `max_price` and `min_price` attribute, with the maximum and minimum price for the current day. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the electricity price is high

Send a notification when the electricity price is above 90% of the maximum price for the day. The automation checks the price every hour, at 1 minute past the hour.

- **Trigger**: Time pattern
  - **Minutes**: `1`
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the price is above 90% of the maximum price for the day
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Electricity price`
  - **Message**: The current price, using the template from the YAML example

{% details "YAML example for a notification when the electricity price is high" %}

Replace the entity IDs with the ones of your Tibber electricity price sensor and notification device.

{% example %}
automation: |
  alias: "Electricity price"
  triggers:
    - trigger: time_pattern
      minutes: 1
  conditions:
    - >
      {{ states('sensor.hamretunet_10_electricity_price') | float
         > 0.9 * state_attr('sensor.hamretunet_10_electricity_price',
                             'max_price') | float }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Electricity price"
        message: >
          The electricity price is now
          {{ states('sensor.hamretunet_10_electricity_price') }}.
{% endexample %}

{% enddetails %}
