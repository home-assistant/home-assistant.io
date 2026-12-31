---
description: Instructions on how to integrate a Satel Integra alarm panel with Home Assistant using an ETHM network extension from Satel.
ha_release: 0.54
ha_domain: satel_integra
---

The **Satel Integra** {% term integration %} allows you to connect your [Satel Integra alarm system](https://www.satel.pl/en/product-category/intruder-alarms/integra/) to Home Assistant to control and monitor your alarm system.

There is currently support for the following device types within Home Assistant:

- Binary sensor: Reports on zone or output statuses, and on the alarm panel's service mode and system troubles
- Switch: allows for setting states of selected outputs
- Alarm control panel: represents the zones (in Polish: "strefa"). Reports its status, and can be used to arm/disarm the partition
- Sensor: Reports zone temperatures for zones that have temperature support 

The module communicates via Satel's open TCP protocol published on their website. It subscribes for new events coming from alarm system and reacts to them immediately.

## Supported devices

The integration only supports the **ETHM-1 Plus**, with firmware version 2.00 or greater. Only the Integra line of alarm systems is supported.

## Prerequisites

1. Open the [DLOADX](https://www.satel.eu/nl/product/343/DLOADX,INTEGRA-en-VERSA-Alarmsysteem-installatie-programma) installer program.
2. Open your existing project file.
3. Open the **System and hardware structure** tab.
4. Navigate to the **Hardware** section, expand the tree and select the **ETHM-1 Plus** module.
5. Select the **Integration** checkbox.
6. Configure encryption:
    - If you want to use an unencrypted connection, clear the **Encrypted integration** checkbox.
    - If you want to use an encrypted connection, select the **Encrypted integration** checkbox and note the
     integration encryption key you configured in the **Keypads** module from the navigation tree.

{% note %}
If you do not have access to the DLOADX program or your project file, ask your installer to adjust the settings for you.
{% endnote %}

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Host:
  description: The IP address of the Satel Integra ETHM module.
Port:
  description: The port on which the ETHM module listens for clients using the integration protocol.
Integration encryption key:
  description: Encryption key to use if an encrypted connection is used, as configured in DLOADX
    for the ETHM-1 Plus module. Leave empty if not using an encrypted connection.
{% endconfiguration_basic %}

### Automatic discovery

During initial setup, Home Assistant checks the connection and then scans for configured partitions, zones assigned to a partition, and configured outputs.

- **Partitions** are added as alarm control panel entities.
- **Zones** are added as generic binary sensors, with temperature sensing turned off.
- **Outputs** are added as switches for the **MONO Switch**, **BI Switch**, **Shutter Up**, and **Shutter Down** functions. Other outputs are added as read-only binary sensors.

Home Assistant shows scan progress and, when the scan succeeds, adds all results as subentries. It uses the names reported by the panel when available. If the scan fails or finds nothing, the **Continue without discovery results** step lets you finish setup without adding any resources from the scan.

{% include integrations/option_flow.md %}

{% configuration_basic %}
Code:
  description: The 4- to 16-digit user code configured on the alarm panel. The integration uses this code to toggle switchable outputs and to set the panel clock. Leave the field empty if you do not need either.
{% endconfiguration_basic %}

## Configuring partitions, zones, and outputs

If discovery didn't find a resource or you add resources to the panel after setup, run rediscovery or add the resource manually.

### Rediscovering resources

1. Open the {% my integration domain="satel_integra" title="**Satel Integra**" %} integration page.
2. On the integration entry, open the three dots {% icon "mdi:dots-vertical" %} menu and select **Reconfigure**.
3. Select **Rediscover resources**.

Home Assistant scans for the same resources as during initial setup and adds only those that are not already configured. Existing names and settings are preserved, including whether an output is configured as a switch or a read-only binary sensor. Resources that are no longer found are not removed.

If new resources are added, the integration reloads to make them available. If the scan fails or all resources are already configured, no changes are made.

If Home Assistant can't connect to the alarm panel, check the connection settings and try again.

To update the host, port, or integration encryption key instead, select **Change connection settings** from the **Reconfigure** menu.

### Adding resources manually

On the {% my integration domain="satel_integra" title="**Satel Integra**" %} integration page, select **Add partition**, **Add zone**, **Add output**, or **Add switchable output** and follow the on-screen instructions. You can look up the partition, zone, or output number in DLOADX.

Result: Each partition has its own alarm panel. Each zone has a main binary sensor for its violation state, plus **Tamper**, **Bypass**, **Alarm**, **Alarm memory**, **Tamper alarm**, and **Tamper alarm memory** binary sensors that are disabled by default. Each output has a binary sensor, and each switchable output has a switch. Each zone with temperature sensor support enabled also gets a sensor.

Having configured the zones and the outputs, you can use them in automations, such as to react to movement in your bedroom. For an example, see the [Satel Integra automation examples](#satel-integra-automation-examples).

## Supported functionality

### Binary sensors

#### Zone sensors

Each configured zone has a main binary sensor named after the zone. It reports whether the panel detects a zone violation, such as motion or an open door. If you select a sensor type when configuring the zone, Home Assistant uses that type to display its state. A zone violation is not the same as a triggered alarm.

Each zone also has the following additional binary sensors:

- **Tamper**: Whether the panel reports a tamper condition for the zone.
- **Bypass**: Whether the panel reports that the zone is bypassed. This sensor only reports the bypass status; it cannot bypass or unbypass the zone.
- **Alarm**: Whether the zone is currently causing an alarm. Use it to tell which zone triggered the alarm.
- **Alarm memory**: Whether the panel remembers an alarm from the zone. It stays on after the alarm ends, until the panel clears its alarm memory.
- **Tamper alarm**: Whether the zone is currently causing a tamper alarm. Use it to tell which zone triggered a tamper alarm.
- **Tamper alarm memory**: Whether the panel remembers a tamper alarm from the zone. It stays on after the tamper alarm ends, until the panel clears its alarm memory.

{% tip %}
The **Tamper**, **Bypass**, **Alarm**, **Alarm memory**, **Tamper alarm**, and **Tamper alarm memory** sensors are disabled by default. See [Enabling and disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) to enable them.
{% endtip %}

#### System status sensors

- **Service mode**: Whether the panel is in service mode, activated during maintenance. Use it to pause automations while the panel is under maintenance.
- **System trouble**: Whether any system trouble is active on the alarm panel.

#### Individual trouble sensors

{% tip %}
The individual trouble sensors are disabled by default. See [Enabling and disabling entities](/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity) to enable them.
{% endtip %}

{% details "Individual trouble sensors" %}

- **Panel AC trouble**: Whether the panel has lost its AC power supply.
- **Panel battery trouble**: Whether there is a fault with the panel backup battery.
- **Panel battery missing**: Whether no backup battery is connected to the panel.
- **Output {number} trouble**: Whether there is a trouble condition on the specified output (outputs 1–4).
- **Keypad power supply trouble**: Whether there is a fault with the keypad power supply.
- **Expander power supply trouble**: Whether there is a fault with an expander module power supply.
- **DT1 trouble**: Whether there is a trouble on the first expander bus data line.
- **DT2 trouble**: Whether there is a trouble on the second expander bus data line.
- **DTM trouble**: Whether there is a trouble on the keypad bus data line.
- **RTC trouble**: Whether there is a real-time clock fault on the panel.
- **EEPROM or RTC access trouble**: Whether there is a fault accessing the panel's EEPROM or RTC memory.
- **RAM trouble**: Whether there is a RAM memory fault on the panel.
- **Panel restart memory trouble**: Whether there is a fault with the panel's restart memory.
- **External device DTR trouble**: Whether the panel detects no DTR (Data Terminal Ready) signal from an external device.
- **External modem initialization trouble**: Whether there is a failure during external modem initialization.
- **External modem command trouble**: Whether there is a command failure to the external modem.
- **Telephone line bad signal trouble**: Whether there is a poor signal quality on the telephone line.
- **Telephone line no signal trouble**: Whether there is no signal detected on the telephone line.
- **Telephone line voltage or auxiliary processor trouble**: Whether there is a telephone line voltage fault or an auxiliary processor fault, depending on the panel model.
- **Monitoring station {number} trouble**: Whether there is a trouble communicating with the specified monitoring station (stations 1–2).

{% enddetails %}

{% include integrations/actions.md %}

## Satel Integra automation examples

Use your alarm zones and outputs to react to what happens in your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on a helper when there is movement in the bedroom

Turn on a toggle {% term helper %} when the bedroom zone detects movement. This example uses a zone with the **Motion** zone type. The **Movement detected** toggle is a helper that you create separately under {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}.

- **Trigger**: State changed
  - **Entity**: Bedroom (`binary_sensor.bedroom`)
  - **To**: Detected
- **Action**: Turn on input boolean
  - **Target**: Movement detected (`input_boolean.movement_detected`)

{% details "YAML example for turning on a helper when there is movement in the bedroom" %}

Replace the entity IDs with the ones of your zone and toggle helper.

{% example %}
automation: |
  alias: "Flick the input switch when movement in bedroom detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom
      to: "on"
  actions:
    - action: input_boolean.turn_on
      target:
        entity_id: input_boolean.movement_detected
{% endexample %}

{% enddetails %}

### Automation: Keeping the panel clock in sync

The clock of an alarm panel can drift over time, and the panel uses it for the times in its event log. This automation sets the panel clock to your Home Assistant time every night.

- **Trigger**: Time
  - **At time**: `04:00`
- **Action**: Set date & time
  - **Config entry**: Your Satel Integra alarm panel

{% details "YAML example for syncing the panel clock every night" %}

{% example %}
automation: |
  alias: "Sync Satel alarm panel clock"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: satel_integra.set_date_time
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. Once the integration is removed, consider disabling the communication ability to the ETHM-1 Plus module using DLOADX to reduce security risks.

{% include integrations/remove_device_service.md %}
