---
title: "Integrating your solar panels"
description: "Learn how to add information about your solar panels to Home Assistant home energy management."
---

Gain insight into your energy production by integrating your solar panels into Home Assistant.

If you also set up [the Solar Forecast integration](/integrations/forecast_solar), you will be able to see expected solar production and automate based on planned production.

<img src='/images/docs/energy/solar.png' alt='Graphic showing energy flowing from the solar panels to Home Assistant and back to the grid.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## Hardware

Home Assistant will need to know the amount of energy that is being produced. This can be done in various ways.

### Using a CT clamp sensor

{% include energy/ct_clamp.md %}

### Connecting to your inverter

Some solar inverters have APIs that can be read by Home Assistant.

If you add a **Solar production power** sensor, use a single sensor that reports production as a positive value. Solar sources do not have a **Type of power measurement** setting.

### Creating an energy sensor from a power sensor

The Energy dashboard tracks solar production in kWh.
If your inverter or CT clamp only reports power, measured in W or kW, Home Assistant can create the energy sensor for you when you add the power sensor as your solar production.
For the steps, see [Using a power sensor or a flow rate sensor](/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor).

If you want to choose the sensor settings yourself, create it first with the [Integration (Riemann sum integral)](/integrations/integration/#energy) integration, then add it as your solar production.
[Energy integrations](/integrations/#energy)
