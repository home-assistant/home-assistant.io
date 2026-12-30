---
title: "Integrating your electricity grid"
description: "Learn how to add information about your electricity grid to Home Assistant home energy management."
---

Energy management is all about knowing how much energy you’re consuming, where it’s coming from and where it’s going.

Almost all houses are connected to the electricity grid which provides the energy your home will need. The energy usage is being tracked by your energy meter and is billed to you by your energy provider. Energy prices can differ based on a schedule or change according to market price.

<img src='/images/docs/energy/grid.png' alt='Graphic showing energy flowing from the grid to Home Assistant.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## Tariffs

It has become popular for energy utilities to split the price of energy based on time of the day; this is done in order to incentivise consumers to shift their power needs towards times where the grid has lower loads. These periods of time are commonly referred to as Peak and Off-Peak. They match periods when everyone is consuming energy (Peak) and periods when energy is abundant, but no one is using it (Off-Peak). Therefore, Peak energy is more expensive than Off Peak energy.

If you want to split energy usage into multiple tariffs, [read this](/docs/energy/faq/#split-consumption-by-tariffs).

## Hardware

Home Assistant will need to know the amount of energy flowing through your meter. This data can be tracked in various ways.

### Connect to your meter

The best way to get this data is directly from your electricity meter that sits between your house and the grid. In certain countries these meters contain standardized ways of reading out the information locally.

#### Connect using a P1 port

The P1 port is a standardized port in the Netherlands, Belgium, Luxembourg, Sweden and Norway. A P1 reader can connect to this port and receive real-time information.

We have worked with creator [Marcel Zuidwijk](https://www.zuidwijk.com) to develop [SlimmeLezer+](https://www.zuidwijk.com/product/slimmelezer-plus/). It's an affordable P1 reader powered by [ESPHome](https://esphome.io) that will seamlessly integrate this information in Home Assistant. It is being sold on [his website](https://www.zuidwijk.com/product/slimmelezer-plus/) and the firmware is open source [on GitHub](https://github.com/zuidwijk/dsmr).

For specific information about connecting to meters in Norway and Sweden, see [hanporten.se](https://hanporten.se/).

![Photo of SlimmeLezer attached to a smart electricity meter](/images/docs/energy/slimmelezer.jpg)

#### Connect via Zigbee Energy Profile

The Zigbee Energy Profile is a wireless energy standard to provide real-time information about electricity usage. This standard is available in some meters in the US, UK, Canada, and Australia. This is not "normal" Zigbee as implemented by Home Assistant but requires special certified hardware and often requires that the Zigbee connection be provisioned by your utility. As such, your utility, assuming they support this at all, will have a list of currently supported hardware.

The [Rainforest Automation Eagle](/integrations/rainforest_eagle) is one such device that implements this which supports a local API and is compatible with Home Assistant.

#### Reading the meter via a pulse counter

Many meters, including older ones, have an LED that will flash whenever energy passes through it. For example, each flash is a 1/1000th kWh. By monitoring the time between flashes it’s possible to determine the energy consumption.

We have developed [Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow), an open source solution powered by ESPHome's [pulse meter sensor](https://esphome.io/components/sensor/pulse_meter/). You put it on top of the activity LED of your electricity meter and it will bring your consumption into Home Assistant.

![Photo of Home Assistant Glow attached to an electricity meter](/images/docs/energy/home-assistant-glow.jpg)

#### Reading the meter via IEC62056-21

The IEC62056-21 is a common protocol not only for electric meters. It uses an infrared port to read data.
[Aquaticus](https://github.com/aquaticus) has created an [ESPHome component](https://community.home-assistant.io/t/555236) for reading this data. [PiggyMeter](https://aquaticus.info/meter.html) is a complete project that allows easy installation.
![Photo of PiggyMeter attached to an electricity meter](https://aquaticus.info/_images/meter_and_probe.png)

#### Using (Smart Message Language) interface

In countries like Germany, SML (Smart Message Language) is used typically. ESPHome's [SML (Smart Message Language)](https://esphome.io/components/sml/) is one way to integrate it. If you prefer to integrate it via MQTT, [sml2mqtt](https://github.com/spacemanspiff2007/sml2mqtt) is another open source option.

#### Read the meter using an AI-on-the-edge-device

[AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) is a project running on an ESP32-CAM and can be fully integrated into Home Assistant using the Home Assistant discovery functionality of MQTT. It digitalizes your gas/water/electricity meter display and provides its data in various ways.

![Photo of the AI-on-the-edge-device Workflow](/images/docs/energy/ai-on-the-edge-device.jpg)

#### Reading the meter wirelessly via RTL-SDR

{% include energy/rtl_sdr.md %}

### Using a CT clamp sensor

{% include energy/ct_clamp.md %}

### Data provided by your energy provider

Some energy providers offer integrations that provide real-time or historical energy usage data to Home Assistant.

Historical usage data can arrive with a delay of a few days, depending on your provider. If the Energy dashboard has no data for today, select an earlier date for which your provider has released data.

### Manual integration

If you manually integrate your sensors, for example, using the [MQTT](/integrations/mqtt) or [Template](/integrations/template) integrations: Make sure you set and provide the `device_class`, `state_class`, and `unit_of_measurement` for those sensors.

### Creating an energy sensor from a power sensor

A grid connection needs energy sensors, measured in kWh.
If your meter or CT clamp only reports power, measured in W or kW, you can calculate energy from it with the [Integration (Riemann sum integral)](/integrations/integration/#energy) integration.

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper**.
2. Select **Integral sensor**.
3. For **Input sensor**, select your power sensor.
4. Set **Metric prefix** to **k** and **Time unit** to **Hours**, so the result is in kWh.
5. Select **Submit**, then add the new sensor to your grid connection.

The new sensor starts counting when you create it, so earlier values are not included.

Each energy sensor needs a power sensor that only reports positive values.
If your power sensor is positive when importing and negative when exporting, first split it into two positive power sensors, for example with [template sensors](/integrations/template/).
Then create one energy sensor for energy consumed from the grid and one for energy returned to the grid.
For details on the sign, see [power measurement sign conventions](/docs/energy/faq/#power-measurement-sign-conventions).

## Add the data to the Energy dashboard

Once your energy data is available in Home Assistant, add it to the Energy dashboard:

1. Go to **Settings** > **Dashboards** > **Energy**.
2. Under **Electricity grid**, select **Add grid connection**.
3. Select the statistic that represents the energy consumed from the grid.
4. If applicable, also select the statistic for energy returned to the grid.
5. Optional: enter a **Display name** for the grid connection. If you leave it empty, each selected statistic is shown with its own name.
6. Optional: to show real-time power on the dashboard, set **Type of power measurement** and select your power sensor or sensors. If you select **Two sensors**, select one sensor for **Power imported from grid** and one for **Power exported to grid**.
   For details, see [power measurement sign conventions](/docs/energy/faq/#power-measurement-sign-conventions).
7. Save the grid connection.

Only compatible statistics are available for selection. These can come from sensor entities or be provided directly by an integration. Statistics provided directly by an integration do not appear as sensor entities on its integration page, but you can select them in the Energy dashboard configuration.

For integrations that provide historical usage statistics, select the consumption statistic described in the integration's documentation. Billing summaries and usage forecasts shown on the integration page serve a different purpose.

The power sensor adds real-time and historical power views to the dashboard. The energy totals work without it.

If your energy provider uses multiple tariffs, add one grid connection per tariff, each with its own energy consumed statistic and, if applicable, energy returned statistic. Because a power sensor measures your whole meter, you only need to add it to one of the connections. The same power sensor can't be used on more than one grid connection.

### Troubleshooting

If you are unable to select your energy or power sensor in the grid consumption drop-down, make sure that its value is being recorded in the Recorder settings.

[Energy integrations](/integrations/#energy)

_Disclaimer: Some links on this page are affiliate links helping support the Home Assistant project._
