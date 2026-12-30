---
description: Track fuel and electric vehicle charging prices in Denmark using the Fuelprices.dk API.
ha_release: 2026.8
ha_domain: fuelprices_dk
related:
  - url: https://fuelprices.dk
    title: Fuelprices.dk
---

The **Fuelprices.dk** {% term integration %} uses the [Fuelprices.dk API](https://fuelprices.dk) to track fuel and electric vehicle charging prices in Denmark.

## Companies currently supported

- [Fuel companies](https://fuelprices.dk/selskaber)
- [Charging providers](https://chargeprices.dk/lade-selskaber)

## Prerequisites

To set up the integration, you need a valid [Fuelprices.dk](https://fuelprices.dk) API key.

1. Go to [Fuelprices.dk](https://fuelprices.dk).
2. Select **Registrering**.
3. Enter your `name` and `email address`.
4. Select **Opret bruger**.
5. Check your email and copy your API key.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Price type:
  description: Choose **Fuel prices** for petrol or diesel stations or **Charging prices** for electric vehicle charging stations. **Fuel prices** is selected by default.
API key:
  description: Your personal API key from the Fuelprices.dk registration email.
Select company:
  description: Choose a fuel company or charging provider to show its stations in the station list.
Select station:
  description: Choose the first station you want Home Assistant to create price sensors for. The station list shows the address when available and the station ID otherwise.
{% endconfiguration_basic %}

### Add another station

You can add both fuel and charging stations to the same Fuelprices.dk entry using its existing API key.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Select **Fuelprices.dk**.
3. On the integration page, select **Add fuel station** or **Add charging station**. If prompted, select the entry you want to add the station to.
4. In **Select company**, choose the fuel company or charging provider and select **Submit**.
5. In **Select station**, choose the station you want to add and select **Submit**.

On the integration page, stations are labeled **Fuel station** or **Charging station**.

## Supported functionality

### Sensors

For each station you add, Home Assistant creates one sensor for each fuel or charging price reported by the API.

- Fuel prices are shown in Danish kroner per liter (DKK/L).
- Charging prices use the unit reported by the API for each price, such as Danish kroner per kilowatt-hour (DKK/kWh).

Long-term price statistics are available for fuel prices.

## Data updates

The integration {% term polling polls %} [Fuelprices.dk](https://fuelprices.dk) every hour for the stations you configured.

## Known limitations

- Data availability and freshness depend on [Fuelprices.dk](https://fuelprices.dk), fuel companies, and charging providers.
- The available fuel products and charging prices vary by station.

## Troubleshooting

{% details "Invalid API key provided" %}

### Symptom

The setup or reauthentication form shows "Invalid API key provided".

#### Description

Fuelprices.dk rejected the API key. The key may have been entered incorrectly or may have expired.

#### Resolution

Copy your active API key from Fuelprices.dk and enter it again in Home Assistant.

{% enddetails %}

{% details "Failed to connect" %}

### Symptom

The setup form shows "Failed to connect" when you try to load companies or stations.

#### Description

Home Assistant could not load the list from Fuelprices.dk. A network problem or a temporary service outage can cause this.

#### Resolution

Check your Home Assistant instance's internet connection and try again.

{% enddetails %}

{% details "Too many requests to the API" %}

### Symptom

The setup form shows "Too many requests to the API. Please try again later."

#### Description

Fuelprices.dk has temporarily limited requests.

#### Resolution

Wait before retrying setup.

{% enddetails %}

{% details "Missing prices" %}

### Symptom

A price sensor is missing or shows an unknown or unavailable value.

#### Description

Fuelprices.dk may have no current price for that product or station.

#### Resolution

Check the selected station on [Fuelprices.dk](https://fuelprices.dk) for fuel prices or [Chargeprices.dk](https://chargeprices.dk) for charging prices. If the price is listed there, check the sensor again after Home Assistant's next hourly update.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
