---
title: "Integrating your heat usage"
description: "Learn how to add information about your heat usage to Home Assistant home energy management."
---

Some homes are connected to a district heating network instead of having their own boiler.
A central plant heats water and sends it to your home, where it heats your rooms and often your tap water.
A heat meter measures how much heat your home takes from the network.

Home Assistant allows you to track your heat usage and its costs on the Energy dashboard.
Heat gets its own **Heat** tab, so you can compare it against your electricity, gas, and water usage for the same period of time.

## Requirements

To track heat, you need a sensor that measures the total amount of heat your home has used.
The sensor needs the following attributes:

- `device_class: energy`
- `state_class: total` or `state_class: total_increasing`
- An energy unit, such as kWh, MWh, or GJ

Heat meters often report in MWh or GJ.
The Energy dashboard converts these to kWh for you.

## Adding heat to the Energy dashboard

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. In the **Heat consumption** section, select **Add heat source**.
3. Under **Heat consumption**, select the sensor that measures your heat usage.
4. Optional: Under **Heat power**, select a sensor that measures the heat power supplied to your home, in W or kW.
5. Optional: Enter a **Display name**.
6. Under **Cost tracking**, select how Home Assistant should track the costs of the heat you use:
   - **Do not track costs**
   - **Use an entity tracking the total costs**: Select an entity that reports your total heat costs.
   - **Use an entity with current price**: Select an entity that reports the current price. The price can use any energy unit, such as EUR/kWh or EUR/GJ. Home Assistant converts it for you.
   - **Use a static price**: Enter a fixed price per kWh.
7. Select **Save**.

If your bill also has costs that don't depend on how much heat you use, such as a yearly connection fee, add them as [fixed costs](/docs/energy/faq/#adding-fixed-costs-like-a-standing-charge).

## Individual heat devices

Similar to tracking individual energy devices, Home Assistant supports tracking the heat usage of individual devices.
This lets you see how much of your heat goes to specific parts of your home, such as a radiator or an underfloor heating circuit that has its own heat meter.

You can create hierarchies of heat devices by setting one device as the upstream device of another.
This prevents double-counting when, for example, one heat meter measures a group of radiators that you also track individually.
For more details, see [upstream devices and hierarchies](/docs/energy/individual-devices/#upstream-devices-and-hierarchies).

If you add heat power sensors to your heat source or devices, the **Now** tab of the Energy dashboard shows the current heat flow in your home.

## Adding an individual heat device

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %} and open the **Heat** tab.
2. Under **Individual heat devices**, select **Add device**.
3. Under **Device heat consumption**, select the sensor that measures the heat usage of the device.
4. Optional: Enter a **Display name**.
5. Optional: Under **Device heat power**, select a sensor that measures the current heat power of the device, in W or kW.
   - If the device only has a heat power sensor, Home Assistant can [create the consumption sensor for you](/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor).
6. Optional: If another device already counts the heat of this device, select it under **Upstream device**.
7. Select **Save**.

To show heat devices on your own dashboards, see the [heat cards](/dashboards/energy/#heat-devices-detail-graph).

## Hardware

How you read your heat meter depends on the meter model and your heating supplier.

### Read the heat meter through its optical port

Many heat meters have an optical (infrared) port on the front.
The [Landis+Gyr Heat Meter](/integrations/landisgyr_heat_meter/) integration reads Landis+Gyr Ultraheat meters this way, using an IR read head.

### Read the heat meter using Wireless M-Bus

Many heat meters send their readings over [Wireless M-Bus](https://en.wikipedia.org/wiki/Meter-Bus).
The [wmbusmeters project](https://github.com/wmbusmeters/wmbusmeters/) can receive and decode these readings and send them to Home Assistant using MQTT.
Some suppliers encrypt the readings. In that case, ask your supplier for the decryption key.
