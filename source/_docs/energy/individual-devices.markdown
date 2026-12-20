---
title: "Integrating individual device energy usage"
description: "Learn how to add information about individual device energy usage to Home Assistant home energy management."
---

Home Assistant can integrate the energy usage of individual devices into Home Assistant. That way you can see the impact of individual devices on your total energy consumption. In addition to energy usage, Home Assistant also supports tracking individual water and gas device usage, allowing you to monitor water and gas consumption of specific devices in your home.

## Hardware for energy monitoring

### Smart plugs

Smart plugs sit between the device and the outlet and measure the energy flowing through the device.

Depending on what protocols you use at home, you can use Zigbee, Z-Wave or Wi-Fi based plugs.

### Smart relays

Smart relays sit behind your "normal" switches and make them smart. It allows you to control the devices via Home Assistant and via the connected buttons/switches.

## Hardware for water monitoring

For tracking individual water devices, you can use:

- Smart water meters with device-level monitoring capabilities.
- Inline flow meters that measure water flowing to specific appliances.
- Smart appliances (such as washing machines and dishwashers) that report their own water consumption.

For more information on water metering hardware and integrations, see the [water usage documentation](/docs/energy/water/).

## Hardware for gas monitoring

Many smart appliances (such as heat pumps) that use gas report their consumption to Home Assistant.

For more information on gas metering hardware and integrations, see the [gas usage documentation](/docs/energy/gas/).

## Devices with power (W) sensors

Some smart devices, such as air conditioning units and boilers, only provide a power sensor, measured in watts. You can add such a device to the **Energy** dashboard with its power sensor and create an energy sensor that calculates the energy from it. For details, refer to [Using a power sensor or a flow rate sensor](/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor). If you want to choose the settings of that sensor yourself, create it first with the [Integration (Riemann sum integral) integration](/integrations/integration/#energy), and then add it as an individual device. For information on setting up an entity for use in the **Energy** dashboard, refer to [troubleshooting missing entities](/docs/energy/faq/#symptom-the-sensor-doesnt-appear-in-the-selection-list).

<img src='/images/docs/energy/devices.png' alt='Graphic showing energy flowing from the home to individual devices.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## Upstream devices and hierarchies

You can create a hierarchy of devices by setting one device as an "upstream device" of another. This means you can now establish parent-child relationships between devices within your energy configuration. This works for energy, water and gas devices.

For example, imagine having a breaker monitoring the total energy consumption of a circuit, but also separately tracking individual devices connected to that circuit.

For water usage, you might have a main water line meter and individual meters for appliances like washing machines or dishwashers. Without setting the device hierarchies, Home Assistant might double-count this usage. By setting the hierarchy, it understands these relationships and accurately shows the individual device usage without duplication.
To set up an upstream device relationship:

1. Add an energy, water or gas consumption entity as an individual device.
2. Then, when configuring other individual devices, you can select the previously added individual entity as their upstream device.

This hierarchical view helps you understand which devices are consuming energy, water or gas from which sources and prevents usage from being counted multiple times.

{% important %}
To set up a hierarchy, you must first add all related entities as individual devices in the energy dashboard. Only devices that are already listed under individual devices can be selected as "upstream device" for other devices.
{% endimportant %}

## Tracking electricity use by floor

You can assign one meter per floor. The meter stays in its original area.

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Open the **Electricity** tab.
3. Under **Individual electrical devices**, edit the meter that measures the whole floor.
4. Clear **Upstream device** before assigning a floor.
5. Select **Metered floor** and choose the floor.
6. Select **Save**.

Add a power sensor to the meter to also show the floor total in the live power flow.

The dashboard counts devices on that floor toward the meter’s total unless they already have an upstream device.
