---
title: BLE Battery Management System
description: The BLE Battery Management System integration allows to monitor Bluetooth Low Energy (BLE) battery management systems (BMS).
ha_release: 2027.1
ha_categories:
  - energy.solar_batteries
  - energy.meters_monitoring
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@patman15'
ha_domain: bms_ble
ha_integration_type: device
related:
  - url: https://github.com/patman15/aiobmsble/
    title: Asynchronous Library to Query Battery Management Systems via Bluetooth LE
  - url: https://esphome.io/components/bluetooth_proxy/
    title: ESPHome Bluetooth Proxy
  - url: https://github.com/piitaya/lovelace-mushroom
    title: Mushroom template card
  - docs: /integrations/bluetooth/
    title: Bluetooth integration
  - docs: /integrations/shelly/#bluetooth-support
    title: Shelly Bluetooth proxy support
  - docs: /integrations/template/#sensor
    title: Template sensors
  - docs: /docs/glossary/
    title: Glossary
---

<!--- Use this template together with the developer documentation, under [Documentation standard](https://developers.home-assistant.io/docs/documenting/standards) and the documentation rules of the [Integration Quality Scale](https://developers.home-assistant.io/docs/core/integration-quality-scale/rules/). -->

The **BLE Battery Management System** {% term integration %} is used to integrate with Bluetooth Low Energy (BLE) battery management systems (BMS) of [various brands](#supported-devices). The integration automatically detects compatible batteries, so no manual configuration is required. You can monitor any number of batteries in parallel. You can use an [ESPHome Bluetooth proxy](https://esphome.io/components/bluetooth_proxy) to extend the Bluetooth coverage range. The integration exposes [basic information](#sensors) from the BMS, e.g. voltage, current, power, and individual cell voltages. By using standard dashboard cards, you can easily visualize the current state of remote batteries.

<a name="safety"></a>
{% caution %}
The **BLE Battery Management System integration** (including Home Assistant) shall not be used for safety relevant operations! The correctness or availability of data cannot be guaranteed (see [warranty section of the license](/developers/license)), since the implementation is mostly based on openly available information or non-validated vendor specifications.
Further, issues with the Bluetooth connection, e.g. disturbances, can lead to unavailable or incorrect values.

**Do not rely on the reported values** to control actions that prevent battery damage, overheating (fire), or similar.
{% endcaution %}

## Supported devices

The following devices are known to be supported by the integration:

- ABC/SOK BMS (show up as `ABC-`&#x2026;, `SOK-`&#x2026;)
- Allpowers power station
- 123\\SmartBMS gen3 (show up as `123\\SmartBMS`)
- ANT BMS (show up as `ANT-BLE`&#x2026;)
- Buknuwo batteries (show up as `CDZG`&#x2026;), MEYULMOL batteries (show up as `MEY-`&#x2026;)
- CBT Power BMS, Creabest batteries
- D-powercore BMS (show up as `DXB-`&#x2026;), Fliteboard batteries (show up as `TBA-`&#x2026;)
- Daly BMS (show up as `DL-`&#x2026;)
  - 100Balance BMS
  - Bulltron batteries
- Daren BMS (show up as `DWF`&#x2026;), JBD with modified FW
- Dometic Büttner Tempra batteries
- E&J Technology BMS (show up as `libatt`&#x2026;)
  - AG Automotive batteries (show up as `AG...L`&#x2026;)
  - Chins batteries (show up as `G-..V...Ah`&#x2026;)
  - Elektronicx batteries (show up as `LT-`&#x2026;)
  - Lithtech batteries (show up as `LT-12V-`&#x2026; or `L-12V`&#x2026;)
  - Meritsun, PowerBoozt, Supervolt v1 (show up as `SV12V`&#x2026;), and Volthium (show up as `V-12V`&#x2026;) batteries
- ECO-WORTHY + BW02 adapter (show up as `ECO-WORTHY`&#x2026;)
  - DCHOUSE batteries (show up as `DCHOUSE`&#x2026;)
- Ective, Startcraft, Topband batteries (show up as `$PFLAC`&#x2026;, `NWJ20`&#x2026;, `ZM20`&#x2026;)
- EG4 LL BMS
  - Sungold batteries
- E&J Pro BMS (show up as `EJ`&#x2026;)
- Eleksol batteries
- Epoch Pro BMS
- Felicity ESS (show up as `F10`&#x2026;) and FLB batteries (show up as `F07`&#x2026;)
- Gobel Power BMS (show up as `BMS-`&#x2026;)
  - Dyness AR1.2, Dyness AR2.5
- HumsiENK Smart BMS (show up as `HS`&#x2026;)
  - ECO-WORTHY (show up as `ECO....`)
- JBD BMS, Jiabaida, Xiaoxiang (show up as `JBD-`&#x2026;)
  - accurat batteries, Aolithium batteries, BasenGreen, Bulltron, CHINS, Cloud Energy, DCHOUSE, ECO-WORTHY, Epoch batteries
  - Eleksol, Elfhub, Fritz Berger, JavaEnegy, LANPWR, Liontron, Lossigy, Norström, OGRPHY, Perfektium, RVPOWER, Ultimatron batteries
  - SBL batteries (show up as `SBL-`&#x2026;), Supervolt v3 batteries (show up as `SX1`&#x2026;), Supervolt Jumbo (show up as `SJ-`&#x2026;), Titan batteries (show up as `TITAN-`&#x2026;)
  - Vanvolt batteries (show up as `Vanvolt+`&#x2026;), Vatrer batteries
- JK BMS, Jikong, (HW version &ge; 6 required)
- KS48x00 series BMS (show up as `BL-`&#x2026;, `HSKS-`&#x2026; or `KS-`&#x2026;)
  - BEMORY, Braun Power batteries
  - Docan Energy/power, Vanvolt Arctic Pro, VoltPolska batteries
- Lithionics NeverDie smart BMS (show up as `Li.-`&#x2026;)
- LiPower BMS
  - Ective batteries, Ective BM X monitor
- NEEY balancer (4th gen) (show up as `GW-24S`&#x2026;), NEEY BMS v2
- Offgridtec LiFePo4 Smart Pro: type A & B (show up as `SmartBat-A`&#x2026; or `SmartBat-B`&#x2026;)
- PaceEX BMS (show up as `PC-`&#x2026;)
- Pro BMS Smart Shunt
  - Foxwell BT630
  - Leagend CM100
- Redodo BMS
  - ECO-WORTHY (show up as `T-12`&#x2026; or `T-24`&#x2026;), LiTime, Power Queen, Starry Sea batteries `S-*`&#x2026; or `SS-*`&#x2026;
- Renogy BMS, Renogy Pro BMS
- Rolls VB series BMS
- RoyPow (Fish) batteries
  - Lion Energy Safari
- Pylontech RT series batteries (show up as `RT12`&#x2026;, `RT24`&#x2026;, `RT48`&#x2026;)
- Saftkiste BMS
- Saihang BMS (show up as `SH`&#x2026;)
  - Anenji, Aninerel, SANDISOLAR (show up as `HL`&#x2026;) batteries
- Seplos v2 (show up as `BP[0-2]?`)
- Seplos v3 (show up as `SP[00-199]B`&#x2026; or `CSY`&#x2026;)
  - CEG Carmine Energia Gratis (show up as `XZHX`&#x2026;)
- SOK BMS (show up as `SK12V`&#x2026; or `SK24V`&#x2026;)
- Super-B Epsilon BMS (show up as `Epsilon-`&#x2026;)
- Super-B Epsilon v2 BMS (show up as `Epsilon`&#x2026;)
- TDT BMS
  - Wattcycle batteries, Wattcycle Super Mini batteries, Enerdrive B-TEC
- Topband BMS
  - Ective, Enerdrive B-TEC, KiloVault, LiFeBlue, Noovi, Startcraft, Wattstunde batteries
  - PowerXtreme batteries
- TianPower BMS (show up as `TP_`&#x2026;)
- Vatrer BMS (show up as `YYMMDDVVVAAAAxx` (date, V, Ah))
  - C4S100 batteries (show up as `C4S100IE`&#x2026;)
- Volta Power Systems myVolta CAN BLE adapter (show up as `VPS-`&#x2026;)
- Wattstunde Nova Core

If your battery or BMS is not supported yet, consider a [contribution to aiobmsble](https://github.com/patman15/aiobmsble?tab=contributing-ov-file) following the contribution guidelines. You can also [open a feature request](https://github.com/patman15/aiobmsble/issues/new?template=feature_request.yml) with your BMS or battery type in the title. Provide the information requested by the template (see *additional context*).

## Prerequisites

- The [Bluetooth integration](/integrations/bluetooth/) must be enabled and functional.

{% include integrations/config_flow.md %}

## Supported functionality

The **BLE Battery Management System** {% term integration %} provides the following {% term entities %}.

{% note %}
Some of this integration's sensors are disabled by default to reduce storage
overhead for Home Assistant. These are marked with an asterisk (**\***). To use a
disabled sensor, you need to enable them first. See the [enabling or disabling
entities](/common-tasks/general/#enabling-or-disabling-entities)
documentation for information on how to do this.
{% endnote %}

### Sensors

- **battery level [%]**: state of charge (SoC), range 100% (full) to 0% (battery empty)
- **battery health [%]**: state of health (SoH), range 100% to 0%, when provided by the BMS
- **charge cycles [#]**: lifetime number of charge cycles
- **current [A]**: positive while charging, negative while discharging
- **power [W]**: positive while charging, negative while discharging
- **runtime [h]** (native: s): remaining discharge time till SoC 0%, unavailable while idle or charging
- **stored energy [Wh]**: currently stored energy
- **temperature [°C]**: average cell temperature, or the average of all temperatures if no cell temperatures are reported
- **voltage [V]**: overall battery voltage

### Diagnostic sensors

- **delta cell voltage [V]**: maximum difference between any two cell voltages
- **highest cell voltage [V]\***: overall maximum cell voltage in the system
- **lowest cell voltage [V]\***: overall minimum cell voltage in the system
- **link quality [%]\***: successful BMS queries over the last 100 update periods
- **RSSI [dBm]\***: Bluetooth received signal strength indicator

### Attributes

Some {% term sensors %} provide additional attributes giving details about the {% term state %}. These attributes are optional and are not available for all devices.

{% details "Optional sensor attributes" %}

Sensor | Attribute | Description
-- | -- | --
**battery level** | `pack_battery_levels` | array of pack battery levels
**current** | `balance_current` | overall balance current
**current** | `pack_currents` | array of battery pack currents
**cycles** | `pack_cycles` | array of battery pack cycles
**delta cell voltage** | `cell_voltages` | array of individual cell voltages
**highest cell voltage** | `cell_number` | number of the cell with the highest voltage
**lowest cell voltage** | `cell_number` | number of the cell with the lowest voltage
**temperature** | `temperature_sensors` | array of temperature sensor values
**voltage** | `pack_voltages` | array of pack voltages

{% enddetails %}

## Data updates

The **BLE Battery Management System** {% term integration %} {% term polling polls %} data from the device every 30 seconds by default. It is discouraged to change that value for stability reasons. If you still want to do so, see the default way to define a [custom interval](/common-tasks/general/#defining-a-custom-polling-interval). Note that Bluetooth discoveries can take up to a minute in the worst case. Expect side effects when changing the default of 30 seconds.

After startup, it can take a few minutes for the integration to detect the battery and query the sensors. After that, data is available.

The integration maintains a permanent connection by default. This improves data availability and avoids constant reconnects, which some BMSs do not appreciate. Because of this, Home Assistant only measures the `RSSI` value when a device is not connected. You see `RSSI` updates only when a connection is lost or after a restart.

## Known limitations

{% note %}
The integration does not provide the ability to change settings of the device. For controlling the BMS, use the manufacturer's app instead (see [safety notice](#safety)). The integration focuses on monitoring only. Control functions are not implemented, because vendors do not publish official documentation for them, and several manufacturers have expressed concerns about third-party applications interfering with their products.
{% endnote %}

{% details "Batteries with JBD BMS" %}

JBD BMS detection relies mainly on name patterns. If you renamed your battery, it most likely is not detected. To help add support for new vendor naming schemes, follow the steps in [Device is not recognized](#device-is-not-recognized).

Some JBD boards are matched by MAC OUI. If the config flow reports no devices while the pack is idle at 0 A, Bluetooth may not be advertising, similar to Elektronicx and Lithtech batteries. Close the phone app, wake the pack briefly, and retry while it appears connectable in the [advertisement monitor](https://my.home-assistant.io/redirect/bluetooth_advertisement_monitor/).
{% enddetails %}

{% details "Dometic Büttner batteries" %}

The device requires a password or token. You can retrieve it with these [instructions](https://github.com/MartinusTech/ESP32-BLE-Reader-for-Buettner-Dometic-Tempra-TLB150-BMS/blob/main/docs/find-aen-token.md).
{% enddetails %}

{% details "Dyness Junior Box" %}

Although the box advertises via Bluetooth, an [investigation](https://github.com/patman15/BMS_BLE-HA/issues/633#issuecomment-6382939524) found no way to extract BMS data from that connection. Because of this, the box cannot be supported.
{% enddetails %}

{% details "Elektronicx, Lithtech batteries" %}

Bluetooth is turned off when there is no current. Because of this, the device becomes unavailable and cannot be added.
{% enddetails %}

{% details "JK BMS firmware 19.30 and later" %}

Newer firmware of JK BMS seems to have a bug that causes [incompatibility with the Linux Bluetooth stack BlueZ](https://github.com/patman15/BMS_BLE-HA/issues/766#issuecomment-5337915104).
{% enddetails %}

{% details "Liontron, MOBILEKTRO batteries" %}

These batteries need a shorter interval between queries. Be patient to get them added. Set a [custom interval](/common-tasks/general/#defining-a-custom-polling-interval) of about 9 seconds for Liontron batteries to keep a stable connection. For MOBILEKTRO batteries, about 7 seconds is required.
{% enddetails %}

{% details "LiTime batteries" %}

Some versions of these batteries support a "Bluetooth encryption" feature. When enabled, you cannot connect using this integration. Remove the 6-digit Bluetooth password to get them working.
{% enddetails %}

{% details "Seplos v2" %}

The internal Bluetooth adapter issues `AT` commands in regular intervals, which can interfere with BMS messages causing them to be corrupted. This impacts data availability (`link quality`).
{% enddetails %}

## Troubleshooting

{% important %}
A lot of transient issues are due to problems with Bluetooth adapters. Most prominent example is the performance limitation of the [internal Raspberry Pi BT adapter](/integrations/bluetooth/#cypress-based-adapters), resulting in, e.g., sometimes wrong data, when you have multiple devices connected. Check the Home Assistant [Bluetooth integration](/integrations/bluetooth) page for known issues, and consider using a [recommended high-performance adapter](/integrations/bluetooth/#known-working-high-performance-adapters).
{% endimportant %}

### Device is not recognized

#### Symptom: “No supported devices found via Bluetooth.”

When trying to set up the integration, the form shows the message “No supported devices found via Bluetooth.”.

#### Description

This means the integration could not find a [supported device](#supported-devices) among the current Bluetooth devices in range.

#### Resolution

To resolve this issue, try the following steps:

1. Verify that your BMS type is listed as [supported device](#supported-devices).
2. If a name detection pattern is listed (*show up as*), make sure your device matches it by renaming the device in the vendor app.
3. Check the [known limitations](#known-limitations) for an entry for your BMS.
4. Make sure that no other device is connected to the BMS, for example, an app on your phone.
5. Make sure that you are running the latest release of Home Assistant.
6. Go to the [advertisement monitor](https://my.home-assistant.io/redirect/bluetooth_advertisement_monitor/) and verify that your device shows up there. Also, make sure that your `RSSI` value is `-75 dBm` or higher. If your device is missing or the `RSSI` value is `-80 dBm` or worse, check your Bluetooth setup. Is the device in range?
7. If you use a Bluetooth proxy, make sure that you set `active: true`. Check the logs of the proxy to see whether the device is recognized. Note: The [Bluetooth proxy of Shelly devices](/integrations/shelly/#bluetooth-support) does not support active connections and thus cannot be used.
8. Go to **Settings > Devices & services > Bluetooth** (the [Bluetooth integration](https://my.home-assistant.io/redirect/integration/?domain=bluetooth)). Select **Configure** {% icon "mdi:cog" %} on the relevant adapter, and verify that you do not exceed the number of connections your adapter supports.
9. Set your adapter to [active scanning mode](/integrations/bluetooth/#scanning-modes), as some BMSs do not correctly advertise information otherwise. Note that active scanning affects power consumption when you switch away from **Auto**.
10. If the steps above do not help, see [Get help](#get-help).

### The device goes unavailable temporarily or permanently

In case sensors are reported `unavailable`:

1. Enable the diagnostic sensors, that is, `RSSI` and `link quality`.
2. Check your connection quality for about 24 hours. The value of `link quality` results from (temporarily) bad `RSSI` values, which are impacted by disturbances of the Bluetooth communication. Your quality should be at least *fair* according to the following reference.
3. Verify that you have a proper Bluetooth setup according to the recommendations for the [Bluetooth integration](/integrations/bluetooth).

{% details "Link quality reference" %}
<table>
<thead>
<tr><th>Quality</th><th>link quality [%]</th><th>RSSI [dBm]</th></tr>
</thead>
<tbody>
<tr><td>excellent</td><td>98 to 100</td><td>-60 to high</td></tr>
<tr><td>good</td><td>90 to 98</td><td>-60 to -75</td></tr>
<tr><td>fair</td><td>80 to 90</td><td>-75 to -80</td></tr>
<tr><td>weak</td><td>60 to 80</td><td>-80 to -90</td></tr>
<tr><td>bad</td><td>0 to 60 </td><td>-90 to low</td></tr>
</tbody>
</table>
{% enddetails %}

If your `RSSI` level is *fair* or better, but the sensors still show `unknown`, see [Get help](#get-help).

### Device requires Bluetooth pairing

If your BMS requires a PIN, you need to pair the device first. This procedure is only required once for each device.

1. Open a [terminal to Home Assistant](/common-tasks/supervised/#installing-and-using-the-ssh-add-on).
2. Use the command `bluetoothctl devices` to check that your device is detected.
3. Run `bluetoothctl pair <MAC_of_BMS>` to start pairing the device.

Once pairing is done, the integration should automatically detect the BMS.

### Get help

If you cannot resolve an issue, collect the following information and open an issue:

1. Enable the [debug logs](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics) for the [BLE Battery Management System integration](https://my.home-assistant.io/redirect/integration/?domain=bms_ble).
2. Restart Home Assistant, and wait until it is fully started.
3. Reproduce the issue.
4. Disable the log. Home Assistant prompts you to download the log.
5. [Open an issue](https://github.com/patman15/BMS_BLE-HA/issues/new?assignees=&labels=question&projects=&template=support.yml) with a clear description of your question or issue, and attach the log. If you think the behavior is caused by the integration, [open a bug](https://github.com/patman15/BMS_BLE-HA/issues/new?assignees=&labels=Bug&projects=&template=bug.yml) instead, with a clear description of what happened, what you expected, and the log.

If your device is not recognized, open the [advertisement monitor](https://my.home-assistant.io/redirect/bluetooth_advertisement_monitor/), select the device, and select **Copy to clipboard** to copy the information in JSON format. Include it in your issue, along with your BMS or battery type in the title.

If the `RSSI` level is *fair* or better, but the sensors still show `unknown`, attach the following to your issue:

- the debug log as a file
- the diagnosis data as a file
- a 24-hour graph of the `RSSI` and `link quality` sensors

## Example sensor templates

### Runtime in human readable format

Use a [template sensor](/integrations/template/#sensor) or a card to show templates, for example, with the [Mushroom template card](https://github.com/piitaya/lovelace-mushroom) and the following template:

{% raw %}

```yaml
{{ timedelta(seconds=int(states("sensor.smartbat_runtime"), 0)) }}
```

{% endraw %}
This results in, for example, `4 days, 4:20:00`.

### Individual cell voltage sensors

The individual voltages are available as [attribute](/docs/configuration/state_object/#about-entity-state-attributes) of the `delta cell voltage` sensor. Select the {% term sensor %}, and at the bottom of the graph, expand the `attribute` section. Alternatively, look them up in the [developer tools](/docs/tools/dev-tools/).

To create individual {% term sensors %}, go to [Settings > Devices & services > Helpers](https://my.home-assistant.io/redirect/helpers) and add a [template sensor](/integrations/template/#sensor) for each cell to monitor, using the state template:

{% raw %}

```yaml
{{ iif(has_value("sensor.smartbat_delta_cell_voltage"), state_attr("sensor.smartbat_delta_cell_voltage", "cell_voltages")[0], None) }}
```

{% endraw %}
The index `[0]` can be in the range from `0` to the number of `cells-1`, that is, `0-3` for a `4` cell battery. See [templating](/docs/configuration/templating/) for an overview and more functions.

Field | Content
-- | --
Unit of measurement | `V`
Device class | `Voltage`
State class | `Measurement`
Device | `smartbat`

{% details "Configuration via YAML"  icon="mdi:cursor-hand" %}
{% raw %}

```yaml
template:
  - sensor:
    - name: cell_voltage_0
      state: >-
        {{ state_attr('sensor.smartbat_delta_cell_voltage', 'cell_voltages')[0] }}
      unit_of_measurement: 'V'
      state_class: measurement
      device_class: voltage
      availability: >-
        {{ has_value('sensor.smartbat_delta_cell_voltage') }}
```

{% endraw %}
{% enddetails %}

### Identify a faulty cell

Set up a graph that shows the highest and lowest cell voltage over time. The `cell_number` attribute of these sensors shows which cell is at the highest or lowest voltage. This shows you over time which cell deviates the most, and when.

<p class='img'>
  <img src="/images/integrations/bms_ble/cell_history.png" alt="Graph of the highest and lowest cell voltage over time, with a timeline showing the cell number at the highest and lowest voltage" />
  Cell history graph showing the highest and lowest cell voltage and the cell number over time.
</p>

### Discharge sensor

Use a [threshold sensor](/integrations/threshold/) based on the current to or from the battery. Negative means discharging, positive means charging.

## Energy dashboard integration

If you want your battery to be integrated with the Home Assistant [energy dashboard](https://my.home-assistant.io/redirect/energy/), you need to integrate the reported power value separately for charge and discharge power into two energy values. Use the template examples in the following to generate the required sensors for the energy dashboard via {% term YAML %} in the `configuration.yaml` file. The same result can be achieved by configuring equivalent [template sensors](/integrations/template/#sensor) and [integration helper](/integrations/integration).

{% details "Add two template sensors for power in and out" %}

{% raw %}

```yaml
template:
  - sensor:
    - unique_id: smartbat_charge_power
      state: "{{ [states('sensor.smartbat_power') | float, 0] | max}}"
      unit_of_measurement: 'W'
      state_class: measurement
      device_class: power
      availability: "{{ has_value('sensor.smartbat_power') }}"
    - unique_id: smartbat_discharge_power
      state: "{{ [states('sensor.smartbat_power') | float, 0] | min | abs}}"
      unit_of_measurement: 'W'
      state_class: measurement
      device_class: power
      availability: "{{ has_value('sensor.smartbat_power') }}"
```

{% endraw %}

{% enddetails %}

{% details "Add two integration sensors for energy in and out" %}

{% raw %}

```yaml
sensor:
  - platform: integration
    name: energy_in
    source: sensor.template_charge_power
  - platform: integration
    name: energy_out
    source: sensor.template_discharge_power
```

{% endraw %}

{% enddetails %}

Then go to the [energy dashboard configuration](https://my.home-assistant.io/redirect/config_energy/), add a battery system, and set the two sensors `energy_in` and `energy_out`.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After deleting the integration, go to the app of the manufacturer and remove the Home Assistant integration from there as well.
