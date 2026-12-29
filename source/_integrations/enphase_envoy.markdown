---
description: Instructions on how to set up Enphase Envoy with Home Assistant.
ha_release: 0.76
ha_domain: enphase_envoy
published: false
---

The **Enphase Envoy** {% term integration %} is used to integrate with the [Enphase IQ Gateway](https://enphase.com/installers/communication), a communication device for [Enphase](https://enphase.com/homeowners) solar inverters and batteries. In this documentation, as well as in integration entity names, the Enphase IQ Gateway is commonly referred to as `Envoy`, a name from the conception times of this integration and retained for its compact format.

## Supported devices

The actual model and installed components will determine the available [capabilities](#capabilities) and which data can be provided to the [Energy dashboard](#energy-dashboard). The Envoy firmware has [known issues](#known-issues-and-limitations) that may come and go as versions change.

This integration works with:

- Older and newer <abbr title="IQ Gateway">Envoy</abbr> models that only have production metrics (such as Envoy-R (LCD), Envoy-S (not metered))
- Newer <abbr title="IQ Gateway">Envoy</abbr> models that offer both production and consumption metrics (such as Envoy-S Metered equipped with <abbr title="current transformers">CT</abbr>).
- Various Enphase IQ Combiner products that have an embedded <abbr title="IQ Gateway">Envoy</abbr>, it will show-up in the same way as the stand-alone one.
- Envoy installations without solar inverters and only batteries or other non-solar features. See the [No Solar](#no-solar-mode) topic.

## Unsupported devices

This integration does not work with:

- Older Envoy models running firmware before 3.9 which lack a REST API.

## Prerequisites

- The <abbr title="IQ Gateway">Envoy</abbr> must be configured and commissioned.
- The <abbr title="IQ Gateway">Envoy</abbr> must be on your local network with IPV4 connectivity from Home Assistant. (Also See troubleshooting, [periodic network connection issues](#periodic-network-connection-issues))
- <abbr title="IQ Gateway">Envoy</abbr> firmware version 3.9 or newer.
- With <abbr title="IQ Gateway">Envoy</abbr> firmware 7 and greater:
  - An Enphase cloud username and password.
  - Home Assistant 2023.9 or newer.

{% note %}
If you have multi-factor authentication enabled on your Enphase account, make sure to read the [required manual input](#required-manual-input) and [credentials and/or token configuration](#credentials-andor-token-configuration) for manual token entry.
{% endnote %}

{% include integrations/config_flow.md %}

### Required Manual input

The configuration of an individual Envoy requires you to enter the following information:

{% configuration_basic %}

Host:
  description: "The name or IP address of the Envoy to configure. <br> Will be pre-filled if the Envoy was auto-discovered"
Username:
  description: "For firmware version 7.0 and later, enter your Enphase cloud username. The Enphase cloud username and password are used to obtain a one-year token from the Enphase website when first configured or when the token expires.<br>If your Enphase account uses multi-factor authentication, you must enter the access token manually instead of entering your username and password.<br>For firmware before 7.0, enter username *installer* without a password."
Password:
  description: "For firmware version 7.0 and later, enter your Enphase cloud password.<br>For firmware before 7.0, with username *installer*, leave blank."
Enter the Envoy access token manually:
  description: "If you want to enable or disable entering a token manually, select or clear this option and select **Submit**. The form will switch between username/password entry and token entry modes. Use manual token entry mode if your Enphase cloud account has multi-factor authentication enabled. See [credentials and/or token configuration](#credentials-andor-token-configuration)."
Envoy access token:
  description: "Enter the access token retrieved from the [Enphase token portal](https://entrez.enphaseenergy.com). The description text below the field includes the link to the portal and the current token lifetime. This field is only available when **Enter the Envoy access token manually** is enabled."
Envoy has no solar inverters:
  description: "If your Envoy has no solar inverters installed, select this option. When selected, the integration will not collect the missing solar production data. This avoids significant response delays in the Envoy which may result in integration startup failures or data collection delays. See [NO SOLAR mode](#no-solar-mode) below."
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

Options to enable/disable are listed below. Neither of these are set by default nor need to be set for proper functioning of the integration. Setting these options is only required in described circumstances.

{% configuration_basic %}
Collect test fixture data in diagnostics report:
  description: "No/Yes <br> When new features are requested or firmware is upgraded, it can happen that existing test fixtures no longer cover all test cases and new ones are needed. You may be requested to provide data for such test fixtures. If so, and you are willing to provide the data, setting this option enables the collection of test data as part of the [diagnostics report](#fixtures)."
Always use a new connection when requesting data from the Envoy:
  description: "No/Yes <br> Some older Envoy firmware may exhibit connection issues when using the default keep-alive connection and report failures. When set, this option disables the use of keep-alive and builds a new connection at each data request. This makes the communication more reliable for these firmware versions. Reported for the Envoy-R, but may apply to other older firmware versions as well."
{% endconfiguration_basic %}

## Credentials and/or token configuration

When configuring an Envoy, a form appears that prompts you for the [required manual input](#required-manual-input). In all cases the Envoy IP address needs to be specified. In most cases the IP address will be pre-filled by the detection mechanism. If this is not the case, enter it as it is a required field.

{% details "Configuration form in automatic token retrieval mode" %}
<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_automatic_token.png" alt="Example screenshot of Envoy configuration form in automatic token retrieval mode.">
  <figcaption>Envoy configuration form in automatic token retrieval mode.</figcaption>
</figure>
{% enddetails %}

For firmware before 7.0, the username *installer* without a password can be used to configure the Envoy. Enter these in the form and select **Submit**.

For firmware version 7.0 and later, you need to enter your Enphase cloud username and password. Home Assistant stores these credentials in the configuration and uses them to retrieve an access token from the Enphase token portal. Token retrieval happens initially during the configuration process and again 30 days before the one-year token expires. The Enphase token portal must be reachable during configuration. If it is not, the configuration fails, and you need to retry it later. If the Enphase token portal is unreachable during a token refresh attempt 30 days before expiry, Home Assistant retries the refresh on subsequent days until it succeeds.

If you have multi-factor authentication enabled on your Enphase cloud account, automatic token retrieval will not work. You will have to obtain a token manually and enter it in the form. If this is the case, you have to switch the configuration method to manual token entry. Do this by selecting the option `Enter the Envoy access token manually` and select **Submit**. This will change the form to only prompt for host and token. Enter the access token retrieved from the [Enphase token portal](https://entrez.enphaseenergy.com). The description below the form field includes the link to the portal for easy access and shows the number of days until the token expires.

{% details "Configuration form in manual token entry mode" %}
<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_manual_token_entry.png" alt="Example screenshot of Envoy configuration form in manual token entry mode.">
  <figcaption>Envoy configuration form in manual token entry mode.</figcaption>
</figure>
{% enddetails %}

If you prefer not to have your Enphase cloud username and password stored by Home Assistant for this integration, you can use the manual token entry mode as well. In this mode, only the token is stored by Home Assistant for the integration.

To switch back from manual token entry to automatic token retrieval use the reverse process. Deselect the option `Enter the Envoy access token manually` and select **Submit** to switch to the username/password entry mode.

### Token expiry repair

When in manual token entry mode, you will have to take care of timely token update. To alert you in time, the integration will display a repair note in **Settings**. The repair will show when the token expiry is within the next 30 days. Use the [reconfigure](#reconfigure) menu option for the Envoy integration to update the token. If you opt to ignore the repair, it will show again the next day. The repair will disappear when the token is updated and valid again.

## Reconfigure

This integration supports updating the Envoy configuration through a `reconfigure` menu option for the Enphase Envoy integration in {% my integrations title="**Settings** > **Devices & services** > **Integrations** " %}. The reconfiguration allows for changing the Envoy IP address, username, password, manual token entry mode, the token and/or Envoy has no solar inverters setting. The `reconfigure` menu will show the form as described in [Credentials and/or token configuration](#credentials-andor-token-configuration) and [Required manual input](#required-manual-input) with current configured information.

Use this menu when:

- You changed your Enphase cloud credentials.
- You need to change the IP address of the Envoy, even though a changed device IP address is typically automatically detected and updated.
- You enable multi-factor authentication on your Enphase account and need to switch the configuration to manual token entry.
- In manual token entry mode you need to update the manual token before expiry.
- In case of an Envoy firmware upgrade requiring to switch from local Envoy username/password to token-based authentication with Enphase username/password.

## Re-authenticating the Envoy

The Envoy requires re-authentication if the automatic token refresh fails to update the token, or the manually entered token is not updated before it expires. Home Assistant shows this state, and when you resolve it, the process is the same as described in [Credentials and/or token configuration](#credentials-andor-token-configuration). There is one difference: the IP address is not shown in the re-authentication form.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

## Capabilities

This integration offers various entities depending on the configuration of your Enphase system. The Envoy can communicate with Enphase IQ micro-inverters, Enphase ACB and IQ batteries, Enphase Ensemble Enpower switch and load shedding relays, Enphase compatible generators and the IQ Meter Collar.

{% note %}

- You may know referred product names under other names from the past or future.
- In this documentation, the term SN is used for a device serial-number placeholder. Entities will contain the actual serial-number of the device.
{% endnote %}

### Solar production data

All Envoy models with solar inverters, with or without installed production <abbr title="current transformers">CT</abbr>, for all firmware versions, report solar current and historical production data.

#### Aggregated production data

The Envoy device reports aggregated data for all connected micro-inverters.

##### Production sensor entities

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current power production**: Current aggregated inverter power production in W.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy production last seven days**: Energy produced in previous 7 days, not including today's, in Wh, display scaled to kWh. (See known limitations [Energy Incorrect](#energy-incorrect)). This entity is not logged in statistics.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy production today**: Energy produced since midnight in Wh, default display scaled to kWh. (See known limitations [Late reset](#late-reset), [Energy Incorrect](#energy-incorrect)).
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy production**: Lifetime energy production in Wh, default display scaled to MWh. (See known limitations [Lifetime reset](#lifetime-reset)).

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_solar_production.png" alt="Envoy device">
  <figcaption>Envoy device with solar production entities.</figcaption>
</figure>

When used with [multiphase CT phase data](#ct-aggregate-and-phase-data), disabled phase entities are available as well.

{% note %}
For Envoy non-metered, the production data is read from an endpoint described in the [API](#enphase-api-reference). For Envoy-metered the data is read from an endpoint not listed in the API. The data quality of the used endpoint was fine in older firmware versions, but reportedly varies with recent firmware versions. As an alternative consider using the [Production CT](#current-transformers) entities.
{% endnote %}

#### Individual micro-inverter production data

The Envoy reports individual micro-inverter device production data. SN is the micro-inverter serial-number.

##### Sensor entities

- **Inverter <abbr title="micro-inverter serial number">SN</abbr>**: Current power generated by the inverter in W.
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> last reported**: Time when Envoy last received a data update from the inverter. Typical update rate for an inverter to the Envoy is every 5 to 15 minutes. This entity is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) for all inverters.
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Lifetime maximum power**: Maximum power production measured by the inverter (W). This entity is disabled by default for all inverters.

Based on the Envoy firmware version, the Envoy may provide inverter device data as well. If that is the case, additional entities are available. These are disabled by default for all inverters. Enable these as desired.

- **Inverter <abbr title="micro-inverter serial number">SN</abbr> DC voltage**: DC voltage measured by the inverter (V).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> DC current**: DC current measured by the inverter (A).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> AC voltage**: AC voltage measured by the inverter (V).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> AC current**: AC current measured by the inverter (A).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Frequency**: Frequency measured by the inverter (Hz).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Temperature**: Temperature measured by the inverter (°C).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Energy produced**: Energy produced by the inverter during last report cycle (mWh).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Energy today**: Energy produced today by the inverter (Wh).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Lifetime energy**: Total energy produced during inverter lifetime (Wh).
- **Inverter <abbr title="micro-inverter serial number">SN</abbr> Report duration**: Time in seconds covered by the last report data.

{% note %}
Due to a limitation in the Envoy firmware, the inverter device data is only available when 49 or fewer inverters are configured. When more than 49 inverters are configured, only the 3 power production entities are available for each inverter.
{% endnote %}

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_inverter_device.png" alt="micro-inverter device">
  <figcaption>Micro-inverter device with solar production entities.</figcaption>
</figure>

### House consumption data

House consumption data requires an Envoy Metered equipped and configured with at least 1 consumption <abbr title="current transformers">[CT](#current-transformers)</abbr>, net- or total-consumption. The Envoy calculates the house consumption values in one of its endpoint reports. The used endpoint is not in the official [API](#enphase-api-reference) documentation and data quality has varied / may vary with firmware evolutions. If a total-consumption CT is installed , consider using the [total-consumption CT](#current-transformers) entities as an alternative.

#### Consumption Sensor Entities

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current power consumption**: Current power consumption in W.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy consumption**: Lifetime energy consumption in Wh, default display scaled to MWh.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy consumption last seven days**: Energy consumption in previous 7 days, not including today's, in Wh, display scaled to kWh. (See known limitations [Energy Incorrect](#energy-incorrect)) This entity is not logged in statistics.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Energy consumption today**: Energy consumption since midnight in Wh, default display scaled to kWh. (See known limitations [Energy Incorrect](#energy-incorrect))

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_consumption.png" alt="consumption entities">
  <figcaption>Envoy metered with CT reporting production and consumption entities.</figcaption>
</figure>

When used with [multiphase CT phase data](#ct-aggregate-and-phase-data), disabled phase entities are available but not shown. Enable as needed.

### Current Transformers

The Envoy Metered can be equipped with up-to 6 <abbr title="current transformers">CT</abbr>. These can be assigned to production, consumption and/or storage measurements in single or multiple phase setups.

The below diagram shows CT installation positions and how they are referred to. When used with an IQ Combiner more CT may be installed and visible. For more detail on combiner configuration see the [IQ Combiner reference](#iq-combiner-reference).

- The production CT measures the energy exchange between Solar production and the switchboard.
- If the consumption CT is installed as **Load only** a.k.a.  **total-consumption** it measures energy exchange from the switchboard to the loads/house.
- If the consumption CT is installed as **Load with Solar** a.k.a. **net-consumption**, it measures energy exchange between the switchboard and the grid.
- The storage CT measures the energy exchange between the battery storage and the switchboard.

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_ct_model.png" alt="ct model">
  <figcaption>Envoy current transformers.</figcaption>
</figure>

{% note %}
This in no way represents a configuration direction, as actual configuration is driven by local rules, installer designs and Enphase installation guidelines. Variations may exist, based on specific needs or rules. This merely describes a simplified view and naming conventions used in this documentation to clarify integration operation. Refer to [Enphase documentation](https://enphase.com/installers/resources/documentation/communication) for more information.
{% endnote %}

When an Envoy Metered is equipped with a production CT, the CT data will be used to provide the [aggregated solar production data](#aggregated-production-data). Likewise, the installed consumption CT will be the source for the [house consumption data](#house-consumption-data).

Either a net-consumption or a total-consumption CT is installed. The Envoy will calculate the data for the other one.

#### CT Aggregate and phase data

When using <abbr title="current transformers">[CT](#current-transformers)</abbr> in multiphase enabled configurations, both aggregated and individual phase data is available. If only 1 phase is configured, phase data is the same as the aggregated data and no phase entities are created. If more than 1 phase is configured, disabled phase entities for each phase are created, enable them as needed.

Phase entity names are the names used for the aggregated entities, with the phase name in the post-fix. Phase names are **L1**, **L2**, **L3**. For example, once enabled, [**lifetime energy production**](#solar-production-data) on phase 3 is available as **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy production L3**.

#### Current transformer entities

CT measure multiple properties of the energy exchange which are available as Envoy device entities. Some are enabled by default, others not, enable the latter as desired.

The CT entity names use format: **Envoy <abbr title="Envoy serial number">SN</abbr> <abbr title="CT Entity name part from table">CT Entity</abbr>**. SN is the envoy serial number as with all other entities. The CT Entity part contains the actual CT name in the description, shown as \<type\> in the table below.

| CT Entity | Enabled | Description |
| ----------------------------------------- | - | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **\<type\> CT energy delivered**          | Y | Accumulated energy delivered to the switchboard in Wh.                                                                                    |
| **\<type\> CT energy received**           | Y | Accumulated energy received from the switchboard in Wh.                                                                                   |
| **\<type\> CT power**                     | Y | Power in W. Positive to the switchboard                                                                                                   |
| **Frequency \<type\> CT**                 | N | Frequency in Hz.                                                                                                                          |
| **Voltage \<type\> CT**                   | N | Voltage in V. (see limitations [Summed voltage](#summed-voltage)).                                                                        |
| **\<type\> CT current**                   | N | Current in A.                                                                                                                             |
| **Powerfactor \<type\> CT**               | N | Powerfactor, ratio of active to apparent power.                                                                                           |
| **Metering status \<type\> CT**           | N | Status of the metering process: `normal`, `not-metering`, `check-wiring`.                                                                 |
| **Meter status flags active \<type\> CT** | N | Count of CT status flags active. See troubleshooting [CT Active flag count is non-zero](#ct-active-flag-count-is-non-zero) when non-zero. |

For example, the Production CT Voltage entity name for Envoy 1234 would be **Envoy 1234 Voltage production CT**.

From the past, some name exceptions exist and are maintained for backward compatibility. These are listed in below table showing supported CT. For example, energy delivered by the net-consumption ct is named **Envoy 1234 lifetime net energy consumption** rather then the standard **Envoy 1234 net consumption CT energy delivered**.

| CT Type | Description | entity name exceptions |
| --- | --- | --- |
| Production | solar to switchboard |  |
| Net-consumption | [grid to switchboard](#grid-sensor-entities) | energy delivered: **lifetime net energy consumption** <br> energy received: **lifetime net energy production** <br> power: **current net power consumption** |
| Total-consumption | House load to switchboard |  |
| Storage | [Batteries to switchboard](#battery-storage-data) | energy delivered: **Lifetime battery energy discharged:** <br> energy received:**Lifetime battery energy charged** <br> power: **Current battery discharge** |
| Backfeed | combiner to switchboard | |
| Load | backup load to switchboard | |
| EVSE | Combiner to EV | |
| PV3P | 3th party PV to switchboard | |

### Grid sensor entities

When the Envoy Metered is equipped with a [net-consumption CT](#current-transformers), entities for Grid import and export are available. See Limitations, [Grid Import/Export values incorrect](#grid-importexport-values-incorrect) when using these. These are the net-consumption CT entities, but use a non-standard CT naming scheme.

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current net power consumption**: Current power exchange from (positive) / to (negative) the grid in W, default display in kW.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy consumption**: Lifetime energy consumed / imported from the grid in Wh, default display in MWh.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy production**: Lifetime energy produced / exported to the grid in Wh, default display in MWh.

When using an IQ Metered Collar, the net-consumption CT's are integrated in the collar.

When used with [multiphase CT phase data](#ct-aggregate-and-phase-data), disabled phase entities are available as well.

#### Grid Balanced import/export sensor entities

When the Envoy Metered is equipped with a [total-consumption CT](#current-transformers) instead of a [net-consumption CT](#current-transformers), no grid import and export measurements are available. The Envoy calculates a balance of grid import and export in one of its endpoint reports. These balanced power and energy entities are available, disabled by default.

The used endpoint is not in the official API documentation and data quality has varied / may vary with firmware evolutions.

- **Envoy <abbr title="Envoy serial number">SN</abbr> balanced net power consumption**: Current power exchange from (positive) / to (negative) the grid in W, default display in kW.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime balanced net energy consumption**: Lifetime energy balance (difference) of imported and exported grid energy in Wh, default display in kWh.

When used with [multiphase CT phase data](#ct-aggregate-and-phase-data), disabled phase entities are available as well.

### Battery Storage data

Enphase battery systems of multiple generations and configurations can provide integration entity data.

- **AC-Batteries**: first generation battery setup, no longer in production.
- **IQ Batteries**: current Enphase battery models.

The batteries can be implemented in stand-alone configuration or as part of Enphase Ensemble systems with the Enpower/IQ System Controller.  

#### IQ battery data

##### Aggregated IQ battery sensor entities

Aggregated IQ battery data includes all installed IQ Batteries.

- **Envoy <abbr title="Envoy serial number">SN</abbr> Battery**: Current aggregated state of charge in %
- **Envoy <abbr title="Envoy serial number">SN</abbr> Available battery energy**: Current aggregated IQ battery energy content in Wh
- **Envoy <abbr title="Envoy serial number">SN</abbr> Battery capacity**: Aggregated maximum IQ battery energy content in Wh
- **Envoy <abbr title="Envoy serial number">SN</abbr> Reserve battery level**: Configured aggregated IQ Battery backup state of charge in %
- **Envoy <abbr title="Envoy serial number">SN</abbr> Reserve battery energy**: Configured aggregated IQ battery backup energy content in Wh

If a [storage <abbr title="current transformers">CT</abbr>](#current-transformer-entities) is installed below entities are available. These are the storage CT entities, but use a non-standard CT naming scheme.

- **Envoy <abbr title="Envoy serial number">SN</abbr> Current battery discharge**: Current power in/out of the battery in W.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy discharged**: Lifetime energy discharged from the battery in Wh, default display format MWh.
- **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy charged**: Lifetime energy charged in the battery in Wh, default display format MWh.

<figure id="aggregated-iq-battery-data">
  <img src="/images/integrations/enphase_envoy/enphase_envoy_aggr_iq_battery.png" alt="aggregated iq battery">
  <figcaption>Envoy Aggregated IQ battery Sensor entities with no <a href="#current-transformers">storage CT</a> nor <a href="#enpower-data">Enpower</a> installed.</figcaption>
</figure>

{% note %}
If an Enpower device is installed, then **Charge from grid**, **Reserve battery level**, and **Storage mode** are available as [Enpower device entities](#enpower-binary-sensor-entities) instead of Envoy device entities.
{% endnote %}

#### Individual IQ battery data

For each IQ Battery, an Encharge device is created, linked to the Envoy parent device. Each encharge devices offers individual battery sensors.

##### Individual IQ battery sensor entities

- **Encharge <abbr title="Encharge serial number">SN</abbr> Battery**: Current state of charge of the battery in %
- **Encharge <abbr title="Encharge serial number">SN</abbr> Power**: Current power in W
- **Encharge <abbr title="Encharge serial number">SN</abbr> Apparent Power**: Current apparent power in VA
- **Encharge <abbr title="Encharge serial number">SN</abbr> Temperature**: Current temperature in degrees C or F, based on your localization.
- **Encharge <abbr title="Encharge serial number">SN</abbr> Last reported**: Time when Envoy received last update from the battery.
- **Encharge <abbr title="Encharge serial number">SN</abbr> Communication level 2.4 GHz**: Communication level of the wireless 2.4 GHz channel on a scale from 0 to 5. This diagnostic entity is disabled by default.
- **Encharge <abbr title="Encharge serial number">SN</abbr> Communication level sub-GHz**: Communication level of the sub-GHz channel on a scale from 0 to 5. This diagnostic entity is disabled by default.

##### Individual IQ battery binary sensor entities

- **Encharge <abbr title="Encharge serial number">SN</abbr> Communicating**: Communication status of encharge battery, Connected / Disconnected. This is a diagnostic entity.
- **Encharge <abbr title="Encharge serial number">SN</abbr> DC Switch**: DC Switched off status of encharge battery, On / Off. This is a diagnostic entity.

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_encharge.png" alt="iq battery">
  <figcaption>Envoy Encharge IQ battery sensor entities.</figcaption>
</figure>

#### AC-battery data

Both aggregated AC-battery data (for all AC-batteries combined) and individual AC-battery data are available. An ACB aggregate device holds the combined values and the sleep/wake controls. Each AC-battery also has its own device, nested under the ACB aggregate device.

##### Aggregated AC-battery sensor entities

The ACB aggregate device holds the combined values for all AC-batteries.

- **ACB <abbr title="Envoy serial number">SN</abbr> Battery**: Current aggregated AC-battery state of charge in %
- **ACB <abbr title="Envoy serial number">SN</abbr> Battery state**: Aggregated AC-battery state: charging, idle, discharging, full
- **ACB <abbr title="Envoy serial number">SN</abbr> Power**: Current aggregated AC-battery power in W
- **ACB <abbr title="Envoy serial number">SN</abbr> Sleep state**: Aggregated sleep state across all AC-batteries: awake, going to sleep, asleep, waking, or mixed when the batteries report different states
- **Envoy <abbr title="Envoy serial number">SN</abbr> Available ACB battery energy**: Current AC-battery energy content in Wh. This aggregate entity is on the Envoy device.

{% note %}
The **ACB <abbr title="Envoy serial number">SN</abbr> Power** value is not updated in real time and may lag behind the actual power flow in or out of the AC-batteries. If you convert this power into energy, for example with a Riemann sum integral helper, be aware that the result may not accurately reflect the actual energy going in or out of the batteries. For a more accurate view of the stored energy, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Available ACB battery energy** entity, which reports the current AC-battery energy content.
{% endnote %}

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_acb_battery.png" alt="acb battery">
  <figcaption>Envoy aggregated AC-battery sensor entities.</figcaption>
</figure>

##### Individual AC-battery sensor entities

For each AC-battery a device is created, nested under the ACB aggregate device. SN is the AC-battery serial number.

- **AC Battery <abbr title="AC-battery serial number">SN</abbr> State of charge**: State of charge of the battery in %
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Power**: Power reported by the battery in W
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Charge status**: Battery charge status: charging, discharging, idle, unknown
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Sleep state**: Battery sleep state: awake, going to sleep, asleep, waking
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Temperature**: Maximum cell temperature in degrees C or F, based on your localization. This is a diagnostic entity.
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Last reported**: Time when Envoy last received an update from the battery. This is a diagnostic entity.
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Sleep SOC target**: State of charge band the battery is configured to sleep within. This is a diagnostic entity.

##### Individual AC-battery binary sensor entities

- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Communicating**: Communication status of the AC-battery, Connected / Disconnected. This is a diagnostic entity.
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Operating**: Operating status of the AC-battery, On / Off. This is a diagnostic entity.
- **AC Battery <abbr title="AC-battery serial number">SN</abbr> Producing**: Producing status of the AC-battery, On / Off.

##### AC-battery sleep and wake controls

The ACB aggregate device provides controls to put all AC-batteries to sleep or to wake them.

- **ACB <abbr title="Envoy serial number">SN</abbr> Battery sleep SOC target**: The state of charge band, in 5% steps, applied when putting the AC-batteries to sleep. This selection is kept in memory and is not persisted across restarts.
- **ACB <abbr title="Envoy serial number">SN</abbr> Sleep**: Put all AC-batteries to sleep using the selected sleep SOC target. Pressing the button, in the UI or in an [action](#action-buttonpress), sends the request to the Envoy.
- **ACB <abbr title="Envoy serial number">SN</abbr> Wake**: Wake all AC-batteries.

{% note %}
It can take several minutes for the Envoy to reflect a sleep or wake request in the AC-battery states.
{% endnote %}


<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_acb_battery_individual.png" alt="acb battery">
  <figcaption>Envoy individual AC-battery sensor entities.</figcaption>
</figure>

##### Using sleep and wake to control the AC-battery

The Envoy local API does not expose a storage mode or a direct charge/discharge control for AC-batteries, and the Enphase app offers no AC-battery controls (the Enlighten web interface only offers very limited ones). The sleep and wake controls can be used as a workaround to influence charge and discharge behavior:

- **Charge or discharge to a target level, then hold**: while the AC-batteries are awake, set the **Battery sleep SOC target** to the desired band and press **Sleep**. The batteries charge or discharge toward that state of charge and then go to sleep, holding at that level. If the target is lower than the current state of charge, the batteries discharge at maximum power to reach it, regardless of whether that causes an energy export, unlike self-consumption, which only discharges to match house load.
- **Return to normal (self-consumption) operation**: press **Wake**. The batteries resume normal operation and discharge only to cover house consumption, maximizing self-consumption. If a solar system is fitted and exporting, they also charge from the excess.
- **Prevent unwanted discharge**: keeping the AC-batteries asleep until you want them to discharge stops them from discharging when you would rather they did not.

##### Aggregated IQ and AC battery sensor entities

If both IQ and AC batteries are used, aggregated battery data for all installed IQ batteries and AC batteries is available.

- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Battery SOC**: Overall aggregated battery state of charge in %
- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Available battery energy**: Overall aggregated battery energy content in Wh
- **Envoy <abbr title="Envoy serial number">SN</abbr> Aggregated Battery capacity**: Overall aggregated maximum battery energy content in Wh

The below figure shows the 3 aggregated entities along with the [AC-battery energy](#ac-battery-sensor-entities) and 3 of the [IQ Battery aggregate](#aggregated-iq-battery-sensor-entities) values.

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_aggr_acb_iq_battery.png" alt="aggregated acb iq battery">
  <figcaption>Envoy aggregated ACB and IQ battery sensor entities.</figcaption>
</figure>

### Enpower data

Data for an installed Enphase Enpower off-grid enabling switch is available in various entities for an Enpower device.

#### Enpower binary sensor entities

- **Enpower <abbr title="Enpower serial number">SN</abbr> Communicating**: Communication status of the Enpower switch: connected or disconnected. This is a diagnostic entity.
- **Enpower <abbr title="Enpower serial number">SN</abbr> Grid status**: status of the grid.

#### Enpower number entities

- **Enpower <abbr title="Enpower serial number">SN</abbr> Reserve battery level**: reserve battery level to maintain for outages in %. Changing the value, on the UI or in an [action](#action-numberset_value), will update the setting in the Envoy. Also see limitations, [No battery controls](#no-battery-controls).

#### Enpower select entities

- **Enpower <abbr title="Enpower serial number">SN</abbr> Storage mode**: Current configured storage mode, `Full backup`, `Self consumption`, `Savings mode`. Changing the selection, in the UI or in an [action](#action-selectselect_option), will update the setting in the Envoy. Also see limitations, [No battery controls](#no-battery-controls).

#### Enpower sensor entities

- **Enpower <abbr title="Enpower serial number">SN</abbr> Temperature**: Current temperature in degrees C or F, based on your localization.
- **Enpower <abbr title="Enpower serial number">SN</abbr> Last reported**: Time when Envoy received last update from the enpower device.

- **Enpower <abbr title="Enpower serial number">SN</abbr> Communication level 2.4 GHz**: Communication level of the wireless 2.4 GHz channel on a scale from 0 to 5. This diagnostic entity is disabled by default.
- **Enpower <abbr title="Enpower serial number">SN</abbr> Communication level sub-GHz**: Communication level of the sub-GHz channel on a scale from 0 to 5. This diagnostic entity is disabled by default.

#### Enpower switch entities

- **Enpower <abbr title="Enpower serial number">SN</abbr> Charge from grid**: Allow or disallow charging Encharge/IQ batteries from grid when a charge schedule is active. Changing the switch, in the UI or in an [action](#action-switchturn_onswitchturn_offswitchtoggle), will update the setting in the Envoy. If no charge schedule is active, changing the setting will not have an immediate effect. Also see limitations, [No battery controls](#no-battery-controls).
- **Enpower <abbr title="Enpower serial number">SN</abbr> Grid enabled**: Enable or disable grid connection. Note that the Enpower has a slight delay built-in between receiving these commands and actually switching the system on or off grid.

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_enpower.png" alt="envoy enpower">
  <figcaption>Envoy Enpower entities.</figcaption>
</figure>

{% note %}
If no Enpower is installed, then **Charge from grid**, **Reserve battery level**, and **Storage mode** are available as [Envoy device entities](#aggregated-iq-battery-data) instead of Enpower device entities.
{% endnote %}

### Enpower load shedding relays

With the Enpower/IQ System Controller installed, entities for the state and control of the Enpower's four load-shedding relays are available. In battery installations without load-shedding and off-grid functionality, used in many EU countries, these sensors and switches are not available.

The Enphase Enpower has 4 load shedding relays (volt-free contacts, often referred to as dry-contacts) that can be used to control non-essential loads in your home. These have two main modes of operation:

- **Standard**: When the mode entity is set to standard, you can simply set the state of the relay to be powered or not powered for each mode of operation: on grid, off grid, and on generator.

- **Battery level**: When the relay mode is set to battery level, the relays will turn on and off based on the remaining battery level of your Encharge IQ batteries. Two number entities are available to control the cutoff and restore levels for the relays. When the battery level drops below the cutoff level, the relays will turn off, removing power from attached loads. When the battery level rises above the restore level, the relays will turn back on and restore power to attached loads.

The names of entities and devices are derived from the load_name configured in the Enpower device.

#### Dry-contact number entities

- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> cutoff battery level**: battery level below which relay will turn off when in `Battery level` mode.
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> restore battery level**: battery level above which the relay will turn back on when in `Battery level` mode.

#### Dry-contact select entities

- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> mode**: dry-contact operational mode: `standard` or `battery`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Grid action**: dry-contact on grid action: `Powered`, `Not powered`, `Follow schedule`, `None`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Micro-grid action**: dry-contact on micro-grid action: `Powered`, `Not powered`, `Follow schedule`, `None`
- **<abbr title="dry_contacts.load_name">LOAD_NAME</abbr> Generator action**: dry-contact on generator action:  `Powered`, `Not powered`, `Follow schedule`, `None`

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_dry_contact.png" alt="envoy dry-contact">
  <figcaption>Envoy Enpower dry-contact entities.</figcaption>
</figure>

### Standby generator

If a standby generator is connected to an Enphase IQ System Controller (Enpower), the integration adds it as a separate device, named **Generator** followed by the Envoy serial number. The device shows the generator's manufacturer and model when the Envoy reports them. For details about supported generators, refer to the [Enphase generator integration tech brief](#generator-integration-with-enphase-system).

Which entities are available depends on the generator brand and model, and on the data your Envoy reports for generator status, configuration, and mode.

{% note %}
Generator support is new to the integration. Some sensors can report values that are not listed below.
{% endnote %}

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_stand_by_generator.png" alt="envoy standby generator">
  <figcaption>Envoy standby generator entities.</figcaption>
</figure>

#### Generator sensor entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Admin state**: The administrative state of the generator, for example `open`, `auto`, `standby`, or `on`.
- **Generator <abbr title="Envoy serial number">SN</abbr> Operating state**: The operating state of the generator, for example `open`, `auto`, `standby`, or `on`.
- **Generator <abbr title="Envoy serial number">SN</abbr> Start battery level**: The battery level at which the generator starts. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Stop battery level**: The battery level at which the generator stops. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Nameplate rating**: The power rating of the generator, in kW. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Maximum continuous current**: The maximum continuous current of the generator, in A. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Start method**: How the generator starts, `manual` or `auto`. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Generator type**: The type of generator, typically `Standby`. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Warm-up time**: How long the generator warms up, in minutes. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Cool-down time**: How long the generator cools down, in minutes. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Requested mode**: The mode requested for the generator, for example `open`, `auto`, `standby`, or `on`.

#### Generator binary sensor entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Present**: Shows **Connected** when a generator is present in the system. This is a diagnostic entity.
- **Generator <abbr title="Envoy serial number">SN</abbr> Schedule enabled**: On when the generator has an exercise schedule enabled.

#### Generator number entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Exercise interval**: Time between generator exercise executions, in weeks. This is a configuration entity that can be changed between 1 and 4 weeks in steps of 1 week.
- **Generator <abbr title="Envoy serial number">SN</abbr> Exercise duration**: How long the generator exercise should run, in minutes. This is a configuration entity that can be changed between 10 and 60 minutes in steps of 10 minutes.

#### Generator select entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Exercise day**: Day of the week the generator exercise should run. This is a configuration entity that can be changed by selecting a day from a list of weekdays.

#### Generator switch entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Charge from generator**: When on, the generator can be used to charge the batteries. This is a configuration entity that can be set to `on` or `off`.

#### Generator time entities

- **Generator <abbr title="Envoy serial number">SN</abbr> Exercise start time**: Time of day the generator exercise should run, in hours and minutes. This is a configuration entity that can be changed.

### IQ Meter Collar data

The IQ Meter Collar has the net-consumption CT integrated. The CT data is reported in the [net-consumption data](#current-transformers) and [grid sensors](#grid-sensor-entities). In addition the status of the collar is available in entities.

#### Collar status entities

- **Collar <abbr title="Collar serial number">SN</abbr> Admin state**: Collar admin status, on grid / off grid.
- **Collar <abbr title="Collar serial number">SN</abbr> Grid state**: Grid connection status, on grid / off grid / synchronizing to grid / manual override active.
- **Collar <abbr title="Collar serial number">SN</abbr> MID State**: Status of enphase Microgrid Interconnection Device, open / closed.
- **Collar <abbr title="Collar serial number">SN</abbr> Temperature**: Current temperature in degrees C or F, based on your localization.
- **Collar <abbr title="Collar serial number">SN</abbr> Last reported**: Time when Envoy received last update from the collar device.
- **Collar <abbr title="Collar serial number">SN</abbr> Communicating**: Communication status of the collar, Connected / Disconnected. This is a diagnostic entity.

{% note %}
Practical use learned that "Grid state" does not seem to reflect actual grid state changes. Off/On grid state rather seems to be reflected in Admin state values on grid / off grid. Be aware when using these entities. With time, more accurate details for these Collar entities may become available.
{% endnote %}

### C6 Combiner Controller data

The Enphase C6 combiner controller (C6CC) provides some status information to the Envoy which are available in entities.

#### C6CC status entities

- **C6CC <abbr title="C6CC serial number">SN</abbr> Last reported**: Time when Envoy received last update from the combiner device.
- **C6CC <abbr title="C6CC serial number">SN</abbr> Communicating**: Communication status of C6 Combiner, Connected / Disconnected. This is a diagnostic entity.

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_collar_and_ccc_data.png" alt="envoy collar and c6cc">
  <figcaption>Envoy IQ Metered Collar and C6 Combiner Controller entities.</figcaption>
</figure>

## No solar mode

Originally the enphase_envoy integration and the Envoy device configurations were solar centric. It started with solar inverters and the Envoy as a gateway device for control. With the advent of battery installations, the landscape has changed. In many cases same brand batteries are added to an existing Enphase solar array. In other cases Enphase batteries are added to an existing solar installation of a different brand. The latter comes with an Envoy device that does not control the solar side, but only the batteries.

The Envoy without inverters has issues with requests for solar production data. These requests hang in the Envoy and lead to timeouts and retries. This is significantly delaying the integration startup to the extent that it may even fail off and on. And even when successfully started, data collection incurs delays. All this while there is no data to use in the first place.

In this situation the integration can be [configured to run in NO SOLAR mode](#envoy-has-no-solar-inverters). It will not attempt to collect the solar production data which mitigates these issues. All other data, like for batteries or current transformers, is collected if these are available.

The old envoy non-metered production data is still collected and used for production values. At the moment it is unclear what these values represent.

## Data polling interval

All data is collected in a single coordinated collection cycle and sourced from a limited set of endpoints on Envoy. For example, three different values sourced from the same endpoint are not pulled in three separate requests but are provided in a single request. This method minimizes the number of requests to the Envoy. The local REST API of the Envoy is used. The Enphase cloud is only used when configuring an Envoy and when the one-year-valid token is about to expire. 30 days before the expiry date, a new token is requested from the Enphase website.

The integration collects data for all entities by default every 60 seconds. To customize the collection interval, refer to [defining a custom polling interval](/common-tasks/general/#defining-a-custom-polling-interval). Specify one single entity from the envoy device as target of the action using the `+ choose entity` button. Updating one entity will update all entities of the Envoy and the related devices like the inverters; there is no need to specify multiple or all entities or add (all) inverter entities. When using multiple Envoys, add one entity for each envoy as targets or create separate custom polling intervals with a single entity as needed.

Envoy installations without installed <abbr title="current transformers">CT</abbr>, collect individual solar inverter data every 5 minutes. This collection does not occur for each inverter at the same time in the 5-minute period. Shortening the collection interval will at best show updates for individual inverters quicker, but not yield more granular data.

With installed <abbr title="current transformers">CT</abbr>, data granularity increases and shortening the collection interval can provide more details. The Envoy, however, has no unlimited resources and shortening the collection interval may result in dropped connections, Envoy freeze or restarts. It will require some step-wise tuning for each individual situation.

## Firmware updates

The firmware version is read from the envoy when the configuration entry is loaded. The firmware version is then used in the process of determining capabilities and required authorization methods. The firmware version is available as the `sw_version` attribute of the configuration entry and shown on the device view of the envoy.

Every 4 hours, the actual firmware version in the Envoy is compared to the known one. If the actual version differs, the configuration entry is reloaded to effect any needed configuration changes. If the moment of the firmware update is known, a manual reload on the envoy configuration entry can be done to achieve the same.

The firmware version is not available as an entity, but rather as an attribute of the envoy. To use the firmware in automation, scripts or templates, use below example with any envoy entity.

```jinja2
{{device_attr(device_id('sensor.envoy_SN_current_power_production'),'sw_version')}}
```

### Firmware update alert

To receive a notification when the firmware is updated, use this [Enphase Envoy Firmware update notification](https://community.home-assistant.io/t/enphase-envoy-firmware-update-notification/983651) automation [blueprint](/docs/blueprint/) from the community blueprints exchange.

Import the blueprint using the **import blueprint to** button. This will install the blueprint as `/config/blueprints/automation/catsmanac/Track_envoy_firmware.yaml`. Use the [automation example](https://community.home-assistant.io/t/enphase-envoy-firmware-update-notification/983651#p-3741023-example-10) shown in the blueprint exchange to implement an automation that will create a notification when the firmware changes.

## Energy dashboard

This integration provides several entities suitable for the energy dashboard.

### Solar panels

For **Solar production**, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime energy production** entity. Overall this has proven to be more stable as the daily value reported by the Envoy. (See known limitations [Late reset](#late-reset), [Energy Incorrect](#energy-incorrect)).

### Electricity grid

Whether there is data available to use with the electricity grid depends on the installed <abbr title="current transformers">CT</abbr>, if any. Also, see Limitations, [Grid Import/Export values incorrect](#grid-importexport-values-incorrect) and [Balancing grid meter](#balancing-grid-meter).

#### Electricity grid with net-consumption CT

With a [net-consumption CT](#grid-sensor-entities) installed, both grid consumption and return to grid data is available. (Also, see [Limitations](#grid-importexport-values-incorrect))

- For **Grid consumption**, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy consumption** entity.
- For **Return to grid**, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime net energy production** entity.

#### Electricity grid with balanced consumption entities

With a [total-consumption CT](#grid-balanced-importexport-sensor-entities), the balanced grid import-export energy value is available. This value is not suited for direct use with the energy dashboard. It will require some templating to split the value into an import and export value.

To split the balanced energy value **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime balanced net energy consumption** into import-export values, a sensor [blueprint template](/integrations/template/#using-blueprints) named [`Filter positive or negative value changes in a sensor entity`](https://community.home-assistant.io/t/943919) is available in the community blueprints exchange.

Import the blueprint using the **import blueprint to** button. This will install the blueprint as `/config/blueprints/template/catsmanac/Filter_positive_or_negative_value_changes_in_sensor_entity.yaml`. Use the directions and templates in the blueprint exchange topic to implement such a split.

Alternatively, creating 2 split energy sensors can be done by splitting the **Envoy <abbr title="Envoy serial number">SN</abbr> balanced net power consumption** into power import and export using [filter range](/integrations/filter/#range) helpers. These are then the source for two Riemann sum integral helpers to calculate energy from the power values.

### Home battery storage

Whether there is data available to use with the electricity grid depends on the installed storage <abbr title="current transformers">CT</abbr>, if any.

#### Home battery storage with storage CT

With a [storage CT](#aggregated-iq-battery-sensor-entities) installed, data for both Energy coming out and going into the battery is available.

- For **Energy going into the battery**, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy charged** entity.
- For **Energy coming out of the battery**, use the **Envoy <abbr title="Envoy serial number">SN</abbr> Lifetime battery energy discharged** entity.

#### Home battery storage without storage CT

Without a [storage CT](#aggregated-iq-battery-sensor-entities) installed, only the current Power in and out of individual batteries, or the current aggregated battery energy content is available. These values are not suited for direct use with the energy dashboard. It will require some templating to split the value into an import and export values.

##### Home battery storage data using battery power

Battery power is the current power flow in or out of an individual battery. Using the summed Power values of all batteries, the result needs to be split in 2 entities, representing total power in and power out.

This can be done using the [filter range](/integrations/filter/#range) helper. Next, each entity needs to be integrated into energy, using two Riemann sum integral helpers. The resulting data can be used for Energy going into the battery and Energy coming out of the battery.

If desired, this can also be done in a similar way for individual batteries.

##### Home battery storage data on the available battery energy

Changes in the Available battery energy are a result from Energy going in or out of the battery. Splitting these energy changes into 2 entities, one tracking positive changes, one the negative changes, results in data that can be used for Energy going into the battery and Energy coming out off the battery. This method does not account for conversion losses as Energy content changes do not exactly match actual energy flow in and out of the battery.

To split the changes in Available battery energy into charge-discharge values, a sensor [blueprint template](/integrations/template/#using-blueprints) named [`Filter positive or negative value changes in a sensor entity`](https://community.home-assistant.io/t/filter-positive-or-negative-value-changes-in-a-sensor-entity/943919/1) is available in the community blueprints exchange.

Import the blueprint using the **import blueprint to** button. This will install the blueprint as `/config/blueprints/template/catsmanac/Filter_positive_or_negative_value_changes_in_sensor_entity.yaml`. Use the directions and templates in the blueprint exchange topic to implement such a split using the **Envoy <abbr title="Envoy serial number">SN</abbr> available battery energy** entity as source entity. Add positive changes to a battery_charge entity and add negative changes to a battery_discharge entity.

### Individual devices

Although not a replacement for individual energy or power measurement devices, with multiphase CT installed, [energy consumption for phases](#ct-aggregate-and-phase-data) is available. These can be used for individual devices, if of interest.

## Actions

Available actions are: `switch.turn_on`, `switch.turn_off`, `switch.toggle`, [`number.set_value`](#action-numberset_value), [`select.select_option`](#action-selectselect_option), [`time.set_value`](#action-timeset_value) and [`button.press`](#action-buttonpress).

### Action `switch.turn_on`/`switch.turn_off`/`switch.toggle`

These actions turn on, off or toggle:

- the [Enpower device switches](#enpower-switch-entities) `grid_enabled`, `charge_from_grid`
- the [Enpower load shedding relays](#enpower-load-shedding-relays) switch.
- the [Standby generator](#generator-switch-entities) `charge_from_generator` switch

| Data attribute | Optional | Description |
| - | - | - |
| `entity_id` | no | Name(s) of entities. For example, `switch.enpower_12345678901001_grid_enabled`. |

Example:

```yaml
action: switch.toggle
target:
  entity_id:
    - switch.enpower_12345678901001_grid_enabled
data: {}

action: switch.turn_on
data: {}
target:
  entity_id:
    - switch.no2
    - switch.nc2
```

### Action `number.set_value`

This action changes the value for:

- the [Enpower](#enpower-number-entities) `reserve_battery_level`.
- the [Standby generator](#generator-number-entities) `exercise_interval`.
- the [Standby generator](#generator-number-entities) `exercise_duration`.

| Entity | Data attribute | Optional | Description |
| - | - | - | - |
| All | `entity_id` | no |Name(s) of entities. For example, `number.enpower_12345678901001_reserve_battery_level`. |
| Enpower reserve battery level | `value` | no | The target value between 0 and 100 |
| Standby generator exercise_interval | `value` | no | Number of weeks between exercises ranging from 1 to 4. |
| Standby generator exercise_duration | `value` | no | Time in minutes the exercise should run, ranging from 10 to 60 and rounded to multiples of 10 minutes. |

Example:

```yaml
action: number.set_value
target:
  entity_id: number.enpower_12345678901001_reserve_battery_level
data:
  value: "25"
```

### Action `select.select_option`

This action changes the following:

- the [Relays](#dry-contact-select-entities) relay_mode, grid_action, micro_grid_action or generator_action
- the [Battery](#enpower-select-entities) storage mode
- the [Standby generator](#generator-select-entities) `exercise_day`.

| Entity | Data attribute | Optional | Description |
| - | - | - | - |
| All | `entity_id` | no | Name(s) of entities. For example, `select.nc2_generator_action`. |
| relay modes | `option` | no | `powered`, `not_powered`, `schedule`, `none` |
| battery storage modes | `option` | no | `backup`, `self_consumption`, `savings` |
| standby generator exercise days | `option` | no | `sun`, `mon`, `tue`, `wed`, `thu`, `fri`, `sat` |

Example:

```yaml
action: select.select_option
target:
  entity_id:
    - select.nc2_generator_action
data:
  option: not_powered

action: select.select_option
target:
  entity_id:
    - select.enpower_12345678901001_storage_mode
data:
  option: backup
```

{% note %}
Technically `select.first`, `select.last`, `select.previous`, `select.next` are available as well, but as there's no logical sequence in the values to select, their use is not advocated.
{% endnote %}

### Action `button.press`

This action presses:

- the ACB [Sleep or Wake controls](#ac-battery-sleep-and-wake-controls), putting all AC-batteries to sleep (using the selected sleep SOC target) or waking them.

| Data attribute | Optional | Description |
| - | - | - |
| `entity_id` | no | Name(s) of entities. For example, `button.acb_1234_sleep`. |

Example:

```yaml
action: button.press
target:
  entity_id:
    - button.acb_1234_sleep
data: {}
```

### Action `time.set_value`

This action changes the [time value](/actions/time.set_value/) of:

- the [Standby generator](#generator-time-entities) `exercise_start_time`.

| Data attribute | Optional | Description |
| - | - | - |
| `entity_id` | no | Name(s) of entities. For example, `time.generator_1234_exercise_start_time`. |
| `time` | no | Time to set in 24-hour `HH:MM:SS` format. |

Example:

```yaml
action: time.set_value
target:
  entity_id:
    - time.generator_1234_exercise_start_time
data:
  time: "14:15:00"
```

## Envoy replacement

When the physical Envoy needs to be replaced, some preparation is needed to assure data continuation from the old one. This description assumes that the new Envoy replaces the old one in the existing installation and is connected in the same way. The new Envoy will have a different serial number and probably a different IP address.  

### Background

In the Home Assistant configuration, the Envoy entities are identified by their unique identification. The Envoy serial number is part of this unique_id. For micro-inverters, Enpower and/or Encharge devices, the unique_id contains the serial number of these devices instead of the Envoy serial number.

The actual data stored in states, short- and long-term statistics, is identified by an entity identifier. This entity_id is registered in the entity configuration as well. Using the entity_id, the data in the data stores is connected to the entity. Similar to the unique_id, this entity_id contains the serial number of the Envoy, micro-inverters, Enpower, and/or Encharge devices.

When adding the new Envoy, new entities are created, each containing the new Envoy's serial number in unique_id and entity_id. For the Envoy data, this results in states and short- and long-term statistics starting from that point in time. Data from the old Envoy cannot be seen in the new Envoy. For the micro-inverters and Enpower/Encharge device data, the serial numbers remain the same, and data will continue from the old data.

To 'chain' the data of the old Envoy to the new Envoy, the entities of the new Envoy should connect to the existing data. To do so, we need to make sure the existing data can be found when using the new entity_id that contains the new Envoy serial number. This can be done by updating the entity_id of the old Envoy entities and replacing their old serial numbers with the new Envoy serial number. See [customizing entities](/docs/configuration/customizing-entities/) for how to change the entity_id. This should be done **before** the new Envoy is configured in Home Assistant.

### Replacement process

Do not add the new Envoy to Home Assistant yet, even if it shows as discovered. First, complete the steps below.

1. Find all entities for the old Envoy.
   1. Go to {% my entities title="**Settings** > **Devices & services** > **Entities**" %}.
   2. Use the filter to filter the Enphase_envoy integration. Also include disabled entities.
2. For each entity inspect the entity ID field ([customizing entities](/docs/configuration/customizing-entities/)) and replace the old Envoy serial number by the new Envoy serial number.
3. Update any actions, cards, scripts, automations, dashboards, and other tools that use the original entity_id to use the new entity_id.
4. Once completed, remove the old Envoy from Home Assistant
5. Only now add the new Envoy to Home Assistant. The data from the old Envoy should now be visible in the new Envoy.

### Post replacement awareness

Even though the data continues from the old envoy, there will be a discontinuity in time and/or value for entities. The lifetime values for Envoy and/or connected devices will most likely start from zero again, unless they were transferred between the old and new physical Envoy, if possible. Such discontinuity will be visible in trends and may affect any automations, calculations, and more.

When used with the energy dashboard, it may result in a peak at the start of the new data. Although the energy dashboard probably handles any reset to zero well. If any peaks occur, correct the first statistics entry of new data in {% my tools_statistics title="**Settings** > **Tools** > **Statistics**"%} and set the value to zero. (See [Statistics Tab](/docs/tools/dev-tools/#statistics-tab))

## Known issues and limitations

### Reported issues

For reported issues in GitHub, refer to [issues list for the Enphase Envoy integration](https://github.com/home-assistant/core/issues?q=label%3A%22integration%3A+enphase_envoy%22).

For topics in the Home Assistant community, use this [filter of topics that contain the text Enphase](https://community.home-assistant.io/search?q=enphase%20order%3Alatest).

### Firmware changes

[Envoy firmware](https://enphase.com/installers/resources/documentation/communication?&f[0]=document%3A217) versions come with changing behavior, features, and potential issues. Firmware is pushed to the Envoy by Enphase, while 'not always communicated in detail upfront'. This may result in sudden changes in the Envoy behavior and is always accompanied by an outage while Envoy is being updated.

### No battery controls

As of Envoy firmware 8.2.4225, the Envoy no longer supports the following operations through the local REST API used by Home Assistant:

- Setting battery modes
- Enabling/disabling charging from the grid
- Changing reserve battery level

Until a resolution is found, you must use the Enphase App to control these features.

### Late reset

Not all firmware versions reset `Energy production today` or `Energy consumption today`, `Energy production last seven days` and `Energy consumption last seven days` at midnight. A 1 hour delay is reported. In this case, best use a utility meter with the 'Lifetime' entity for daily reporting. This seems to be daylight savings time change related and surfaced in recent firmware versions. Some older firmware versions would reset up to 15 minutes late, even outside daylight saving periods.

### Energy incorrect

When using Envoy Metered with <abbr title="current transformers">CT</abbr>

- Not all firmware versions report `Energy production today` and/or `Energy consumption today` correctly. Zero data, changes to a lower value, unexpected spikes, or the same value as the lifetime value have been reported. Use a utility meter with the `Lifetime energy production` or `Lifetime energy consumption` entity for daily reporting.
- Not all firmware versions report `Energy production last seven days` and/or `Energy consumption last seven days` correctly. Zero data, unexpected values, or the same value as the lifetime value have been reported.
- `Energy production today` and `Energy consumption today` have been reported not to reset to zero. Instead, it resets to a non-zero value that seems to gradually increase over time, although other values have been reported as well. This issue has also been reported as starting suddenly overnight. For daily reporting, it is recommended to use a utility meter with the `Lifetime energy production` or `Lifetime energy consumption` entity.

{% details "History examples for Today's energy production value not resetting to zero" %}

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_production_non_zero_reset.png" alt="envoy today non zero reset">
  <figcaption>Envoy Today's energy production value exhibits a daily reset to an ever increasing non-zero value.</figcaption>
</figure>

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_production_non_zero_reset_step_change.png" alt="envoy today step change">
  <figcaption>Envoy Today's energy production value exhibits a sudden onset of non-zero resets.</figcaption>
</figure>
{% enddetails %}

These issues may result in log entries like:

```txt
Entity sensor.envoy_123456789012_energy_consumption_today from integration enphase_envoy has state class total_increasing, but its state is not strictly increasing. Triggered by state 12.345 (12.543) with last_updated set to 2025-09-05T18:00:23.432536+00:00. Please create a bug report at ...
```

If these entries occur frequently and are a nuisance then disable the entity. Its data is at best doubtful.

When using Envoy non-metered with firmware 8.3.5422 or newer, `Energy production today` and `Energy production last seven days` are both zero.

### Lifetime reset

Envoy Metered without installed CT, running older firmware versions, reportedly resets **Lifetime energy production** to 0 when reaching 1.2 MWh. For use with the energy dashboard, the reset is not an issue. In a recent firmware version 8.x.x the reset is solved, but results in a one-time step change to the full lifetime value. This has impact on the energy dashboard, it can be solved by setting the statistics value for that moment to 0 in the [Statistics tab](/docs/tools/dev-tools/#statistics-tab) of **Settings** > **Tools**.

{% details "History example for Envoy Lifetime energy production value reset" %}

<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_production_reset.png" alt="envoy dry-contact">
  <figcaption>Envoy Lifetime energy production value reset.</figcaption>
</figure>

{% enddetails %}

### Lifetime energy production decreases by 1.2 MWh

The envoy, as of firmware 8.2.4264, reportedly decreases the **Lifetime energy production** value by 1.2 MWh at irregular times. The current hypothesis is that the step change occurs when one of the inverters exceeds an internal lifetime joules counter of 32 bit, which is 1.19 MWh, and resets to zero. This leads to a decrease of 1.2 MWh in the aggregated value for all inverters.

{% details "History example for Envoy Lifetime energy production value decrease" %}

The example below shows decreases when multiple inverters reach a 1.2 MWh lifetime value over time. This would typically occur after some year(s) lifetime and then spread over some months based on individual solar panel production variations.
<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_production_decrease.png" alt="envoy lifetime energy production decrease">
  <figcaption>Envoy Lifetime energy production value decrease.</figcaption>
</figure>

{% enddetails %}

To correct for this issue, a sensor [blueprint template](/integrations/template/#using-blueprints) named [`Correct Envoy lifetime production energy`](https://community.home-assistant.io/t/942918) is available in the community blueprints exchange.

Import the blueprint using the **import blueprint to** button. This will install the blueprint as `/config/blueprints/template/marcelhoogantink/correct_envoy_lifetime_production_energy.yaml`. Use the templates shown in the blueprint exchange to implement an entity with a corrected lifetime value.

### Missing inverter data

If you are not seeing all your installed [inverters](#sensor-entities), and you have more than 49 inverters installed, and you are running HA 2025.7, 2025.7.1, or 2025.7.2, then upgrade HA to 2025.7.3 or newer. Due to a limitation in the Envoy firmware. Only the inverter details for 49 inverters are available. In the mentioned releases, any more inverters got dropped. The 2025.7.3 version fixed this by only using the inverter base data, which does not have this limitation.

### Missing inverter details

If you are not seeing [inverters](#sensor-entities) detail data, verify if you have more than 49 inverters installed. Due to a limitation in the Envoy firmware, the inverter device detail data is only available when 49 or fewer inverters are configured. When more than 49 inverters are configured, only the 3 power production entities are available for each inverter.

### Summed Voltage

The Envoy Metered in multiphase setup, sums the voltages of the phases measured on the CT for the aggregated data. This may be valid for split-phase, but for 3-phase systems, use the individual phases rather than the summed value.

### Grid Import/Export values incorrect

Envoy Metered with a net-consumption CT measures current and energy exchange between switchboard and grid. Mismatches with other grid-meters and/or the Enphase web-site have been reported. It's not clear if this is related to a recent firmware version or longer existing. When using these values best validate if they are correct in your specific case.

### Balancing grid meter

In multiphase installations with batteries, in countries with phase-balancing grid meters, the battery will export to the grid on one phase the amount it lacks on another phase. This other phase pulls the missing amount from the grid, as if it is using the grid as a 'transport' between phases. Since the grid meter will balance the amount imported and exported on the two phases, the net result is zero. The Envoy multiphase net-consumption CTs, however, will report the amounts on both phases, resulting in too high export on one and too high import on the other. One may consider using the `lifetime balanced net energy consumption` which is the sum of grid import and export to eliminate this effect. This would require some templating to split these values into import and export values. Alternatively, use the `current net power consumption` or `balanced net power consumption` with a Riemann integral sum helper.

### Data outage around 11 PM

Shortly after 11 PM, data requests to the Envoy may fail. This has been reported for various firmware versions and at different times. The Envoy is reportedly recycling internal processes or performing cleanup tasks. While this activity is ongoing, data requests may fail. The issue is typically observed as log entries and gaps in historical data. These gaps may last until a new value comes in. For some entities, this may not happen until the next sunrise, when solar generation resumes.

{% details "History example for Envoy Lifetime energy production with gaps at 11 PM" %}

The example below shows data gaps starting at 11 PM on multiple, but not all, days.
<figure>
  <img src="/images/integrations/enphase_envoy/enphase_envoy_11pm_outages.png" alt="envoy lifetime energy production 11 PM outages">
  <figcaption>Envoy Lifetime energy production data gaps at 11 PM.</figcaption>
</figure>

{% enddetails %}

## Troubleshooting

### Enphase authentication issues

If you experience authentication errors during the (re-)configuration of the Envoy, verify if multi-factor authentication (MFA) is enabled for your Enphase account. When using MFA, automatic token retrieval will fail, and you need to use manual token entry as described in [Credentials and/or token configuration](#credentials-andor-token-configuration). Disabling MFA is not required if manual token entry mode is used. Any of the errors below indicate that MFA is enabled on your Enphase cloud account.

- Before HA version 2026.1.2: KeyError: 'is_consumer'
- As of Home Assistant version 2026.1.2
  - KeyError: 'session_id'
  - EnvoyAuthenticationError: No session id in Enphase login reply, disable multi-factor authentication
    - Although the error mentions to disable multi-factor authentication, in the current HA version the resolution is to switch to manual token entry.

These errors may also appear in the log upon token refresh, 11 months after initial token collection.

### Periodic network connection issues

If you experience periodic connection issues, ensure the Envoy is connected to only one interface (either Ethernet OR Wi-Fi, not both). The Envoy should not be both on your local LAN (Ethernet) and local Wi-Fi simultaneously. Having both connections active can cause auto-discovery to alternate between interfaces, resulting in connection interruptions approximately every 30 minutes.

### CT Active flag count is non-zero

The **CT active flag count** value shows the number of CT status flags that are raised. In a normal state, the value of **CT active flag count** is zero. If the value is non-zero, consult the [diagnostic](#diagnostics) report of the Envoy and look for `raw_data` - `/ivp/meters` - `statusFlags` for set flags, one or more from  (`production-imbalance` | `negative-production` | `power-on-unused-phase` | `negative-total-consumption`). Their somewhat descriptive names may be an indication of installation issues.

### Log entry for state is not strictly increasing

The log shows an entry like below for energy consumption today or energy production today. See the [energy incorrect](#energy-incorrect) topic for a description of this issue.

```txt
Entity sensor.envoy_123456789012_energy_consumption_today from integration enphase_envoy has state class total_increasing, but its state is not strictly increasing. Triggered by state 12.345 (12.543) with last_updated set to 2025-09-05T18:00:23.432536+00:00. Please create a bug report at ...
```

### Debug logs and diagnostics

This integration provides debug log and {% term diagnostics %} report as described in the [Home Assistant troubleshooting pages](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics).

#### Debug log

When experiencing issues during the use of the integration, enable the debug log for the <abbr title="IQ Gateway">Envoy</abbr>. Then restart the integration. This will add details on the data collection to the Home Assistant log file. Leave the debug log enabled long enough to capture the occurrence of the issue. If the issue is intermittent, this may take a while and it may grow the log file quite a bit.

If you're expecting features to show but they are not shown, make sure to reload the integration while debug logging is enabled.
When this integration is loaded, it will scan the <abbr title="IQ Gateway">Envoy</abbr> for available features and configure these as needed. Following this initial scan, only data for the found features is collected. Performing a reload with debug enabled results in the debug log containing the initial full scan to assist with analyzing any missing features. Some features are disabled by default, and you need to enable them if you want them to show. Verify this before starting a debug session.

Once the issue occurred, stop the debug logging again (*download of debug log file will start automatically*). When reporting the issue, include the debug log file as well as a [{% term diagnostics %}](#diagnostics) file.

The debug log will show all communication with the Envoy / IQ Gateway. Lines starting with below examples are log entries for the integration:

```txt
2024-03-07 11:20:11.897 DEBUG (MainThread) [homeassistant.components.enphase_envoy
2024-03-07 11:20:11.898 DEBUG (MainThread) [pyenphase
```

Below a typical data request / reply sequence in the log file. These lines will contain the data details received from the <abbr title="IQ Gateway">Envoy</abbr>.

```txt
... [pyenphase.envoy] Requesting https://192.168.1.2/ivp/meters with timeout ...
... [pyenphase.envoy] Request reply from https://192.168.1.2/ivp/meters status 200:...
```

The end of a collection cycle is marked by:

```txt
... [homeassistant.components.enphase_envoy.coordinator] Finished fetching Envoy 123456 data in 1.234 seconds (success: True)
```

#### Diagnostics

The {% term diagnostics %} data file is a JSON file and includes a `data` section with the details for this integration. The file can be viewed with any text editor. The data section has up to 6 major subsections which reflect how the integration is set up and data is used. Include the file when reporting issues.

Below the 6 subsections, each collapsed.

```JSON
  "data": {
    "config_entry": { ...
    },
    "envoy_properties": { ...
    },
    "raw_data": { ...
    },
    "envoy_model_data": { ...
    },
    "envoy_entities_by_device": [ ...
    ],
    "fixtures" : { ...
    }
  }
}    
```

##### Config entry

Shows the integration configuration created when the integration was added.

##### Envoy properties

Shows the conclusions of the initial data scan and what features were identified, including the detected firmware version in the Envoy.

##### Raw data

Shows the data collected from the Envoy during the last data scan when the diagnostic report was created. If in doubt about data shown in the dashboards, consult this section to find the raw data sent by the Envoy. The integration is not modifying this data, it's just providing the data to the entities.

##### Envoy model data

Shows the data of the Envoy extracted from the raw_data into Envoy class data used by the Home Assistant integration. This is a subset of the full raw dataset.

##### Envoy entities by device

Shows all entities created by the integration based on the findings of the initial scan, grouped by device. Entity state based on the last data collection cycle is included. State values here come from the Envoy model data and are the values visible in the dashboards.

##### Fixtures

The data to build test fixtures from. This section is only available when the option to Collect test fixture data is enabled in the integration [options](#options).

___

## References

### Enphase API reference

[EB-00060-2.0-EN, June 2025](https://enphase.com/download/accessing-iq-gateway-local-apis-or-local-ui-token-based-authentication)

### IQ Combiner reference

[TEB-00269-2.0-EN, March 2025](https://enphase.com/it-it/media/26097)

### Generator integration with Enphase system

[TEB-00003-4.0, May 2023](https://enphase.com/download/generator-integration-enphase-energy-system-tech-brief)

### Enphase token portal

Obtain a token from the [Enphase token portal](https://entrez.enphaseenergy.com)
___
