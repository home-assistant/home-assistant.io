---
description: Instructions on how to integrate IAMMETER sensor within Home Assistant.
ha_release: 0.107
ha_domain: iammeter
related:
  - docs: /docs/configuration/
    title: Configuration file
---

[IAMMETER](https://www.iammeter.com/) provides both a bi-directional single-phase energy meter([WEM3080](https://www.iammeter.com/products/single-phase-meter)) and a bi-directional three-phase energy monitor ([WEM3080T](https://www.iammeter.com/products/three-phase-meter)). Both of them can be integrated into Home Assistant.
The [WEM3050T](https://www.iammeter.com/products/3phase-meter-3050t) is the latest three-phase/split-phase meter, released by IAMMETER on Nov 2023.
The WEM3050T provides nearly all of the features the WEM3080T provides, with the exception of the cloud service.
The WEM3050T can be integrated into Home Assistant by [all of the methods](https://community.home-assistant.io/t/485520) that WEM3080T supports.
Because there is no cloud service by default, the WEM3050T is much cheaper than the WEM3080T.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of your meter on your local network.
Port:
  description: The HTTP port of your meter. Leave it at 80 unless you changed the port on the meter.
{% endconfiguration_basic %}

### If you previously configured your meter in YAML

Home Assistant imports your existing IAMMETER configuration when it can reach the meter.
Check that the meter appears under **Settings** > **Devices & services** and that its sensors update.
Then remove only the corresponding `platform: iammeter` entry from the `sensor` section of your `configuration.yaml` file and restart Home Assistant.
If the meter is offline, leave the entry in place until the import succeeds.

## Sensors

Sensors available in the library:

### Single-phase energy meter (WEM3080/WEM3162)

| name                 | Unit | Description                  |
| -------------------- | ---- | :--------------------------- |
| wem3080_voltage      | V    | Voltage.                     |
| wem3080_current      | A    | current.                     |
| wem3080_power        | W    | active power.                |
| wem3080_importenergy | kWh  | Energy consumption from grid |
| wem3080_exportgrid   | kWh  | Energy export to grid        |

### Three-phase energy meter (WEM3080T)

| name                    | Unit | Description           |
| ----------------------- | ---- | :-------------------- |
| wem3080t_voltage_a      | V    | A phase voltage       |
| wem3080t_current_a      | A    | A phase current       |
| wem3080t_power_a        | W    | A phase active power  |
| wem3080t_importenergy_a | kWh  | A phase import energy |
| wem3080t_exportgrid_a   | kWh  | A phase export energy |
| wem3080t_frequency_a    | Hz   | A phase frequency     |
| wem3080t_pf_a           |      | A phase power factor  |
|                         |      |                       |
| wem3080t_voltage_b      | V    | B phase voltage       |
| wem3080t_current_b      | A    | B phase current       |
| wem3080t_power_b        | W    | B phase active power  |
| wem3080t_importenergy_b | kWh  | B phase import energy |
| wem3080t_exportgrid_b   | kWh  | B phase export energy |
| wem3080t_frequency_b    | Hz   | B phase frequency     |
| wem3080t_pf_b           |      | B phase power factor  |
|                         |      |                       |
| wem3080t_voltage_c      | V    | C phase voltage       |
| wem3080t_current_c      | A    | C phase current       |
| wem3080t_power_c        | W    | C phase active power  |
| wem3080t_importenergy_c | kWh  | C phase import energy |
| wem3080t_exportgrid_c   | kWh  | C phase export energy |
| wem3080t_frequency_c    | Hz   | C phase frequency     |
| wem3080t_pf_c           |      | C phase power factor  |
