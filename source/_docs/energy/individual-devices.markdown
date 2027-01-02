---
title: "Integrating individual device energy usage"
description: "Learn how to add information about individual device energy usage to Home Assistant home energy management."
---

Home Assistant can integrate the energy usage of individual devices into Home Assistant. That way you can see the impact of individual devices on your total energy consumption. In addition to energy usage, Home Assistant also supports tracking individual water, gas, and heat device usage, allowing you to monitor water, gas, and heat consumption of specific devices in your home.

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

## Hardware for heat monitoring

To track individual heat devices, you need a sensor that measures thermal energy, such as a heat meter on a radiator or a heating circuit.

For more information on heat metering hardware and integrations, see the [heat usage documentation](/docs/energy/heat/).

## Devices with power (W) sensors

Some smart devices, such as air conditioning units and boilers, only provide a power sensor, measured in watts. You can add such a device to the **Energy** dashboard with its power sensor and create an energy sensor that calculates the energy from it. For details, refer to [Using a power sensor or a flow rate sensor](/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor). If you want to choose the settings of that sensor yourself, create it first with the [Integration (Riemann sum integral) integration](/integrations/integration/#energy), and then add it as an individual device. For information on setting up an entity for use in the **Energy** dashboard, refer to [troubleshooting missing entities](/docs/energy/faq/#symptom-the-sensor-doesnt-appear-in-the-selection-list).

<img src='/images/docs/energy/devices.png' alt='Graphic showing energy flowing from the home to individual devices.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## Upstream devices and hierarchies

You can create a hierarchy of devices by setting one device as an "upstream device" of another. This means you can now establish parent-child relationships between devices within your energy configuration. This works for energy, water, gas, and heat devices.

For example, imagine having a breaker monitoring the total energy consumption of a circuit, but also separately tracking individual devices connected to that circuit.

For water usage, you might have a main water line meter and individual meters for appliances like washing machines or dishwashers. Without setting the device hierarchies, Home Assistant might double-count this usage. By setting the hierarchy, it understands these relationships and accurately shows the individual device usage without duplication.
To set up an upstream device relationship:

1. Add an energy, water, gas, or heat consumption entity as an individual device.
2. Then, when configuring other individual devices, you can select the previously added individual entity as their upstream device.

This hierarchical view helps you understand which devices are consuming energy, water, gas, or heat from which sources and prevents usage from being counted multiple times.

{% important %}
To set up a hierarchy, you must first add all related entities as individual devices in the energy dashboard. Only devices that are already listed under individual devices can be selected as "upstream device" for other devices.
{% endimportant %}

## Names of individual devices

On the Energy dashboard, an individual device is shown with the name of the device its sensor belongs to.
For a [child device](/docs/configuration/customizing-entities/#parent-and-child-devices), such as an outlet on a power strip, the name of the parent device comes first, unless the child device has its own area.
If two individual devices would get the same name, for example, because you added two sensors of the same device, the entity name is added to tell them apart.
A sensor that doesn't belong to a device is shown with its entity name. A statistic provided directly by an integration is shown with the statistic's name.

To show a different name on the Energy dashboard, set a display name:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Individual electrical devices**, **Individual water devices**, **Individual gas devices**, or **Individual heat devices**, select the device.
3. Enter a **Display name**.
   - If the field is empty, it shows the name that is used by default.
4. Select **Save**.

The display name doesn't rename the device or its entities.
