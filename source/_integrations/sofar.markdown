---
description: Instructions on how to integrate a Sofar solar inverter with Home Assistant over Modbus TCP or a serial RS485 connection.
ha_release: 2026.9
ha_domain: sofar
---

The **Sofar** {% term integration %} connects Home Assistant to a Sofar Solar inverter over Modbus. You can reach the inverter over the network (Modbus TCP), either directly or through a Modbus TCP bridge, or over a serial port wired to its RS485 terminals (Modbus RTU).

## Use cases

The **Sofar** integration brings your inverter's own measurements into Home Assistant, so the solar system becomes something you can build automations on rather than something you check in a vendor app:

- Putting your solar production on the [Energy dashboard](/docs/energy/). Feed the inverter's own production, import, export, and battery energy totals into Home Assistant's Energy dashboard, measured at the inverter rather than estimated.
- Running appliances on surplus solar. Start the dishwasher or washing machine once the inverter reports more production than the house is using, and raise or lower a car charger's rate as production rises and falls.
- Automating around the battery. Use the battery's state of charge to decide when to run heavy loads, when to hold charge back for the evening, and when to warn that the reserve is nearly gone. On a hybrid inverter, you can also turn on charging from the grid when electricity is cheap.
- Noticing problems the same day they happen. The fault binary sensors, the fault event, and the system state sensor turn a silent underperforming string or a tripped inverter into a notification, instead of something you find weeks later in the monthly yield.
- Keeping an eye on the hardware. Inverter, heatsink, and module temperatures, plus battery state of health and charge cycles, show how the installation is aging.
- Stopping and resuming the inverter remotely. Put the inverter into its waiting state for grid work or an export ban, then bring it back, without going to the unit.

## Supported devices

The integration supports Sofar inverters that use the current-generation Modbus register map, including HYD hybrid inverters and KTL-X and KTLM PV inverters. During setup, the integration reads the inverter's serial number to detect its type and the registers that apply to it.

The integration recognizes these serial-number prefixes directly:

- `SP1`, `SP2`, `ZP1`, and `ZP2` for three-phase HYD hybrid models.
- `SM2E` and `ZM2E` for single-phase HYD hybrid models.
- `SH1` for HYD5-8KTL-3P hybrid models.
- `SH3E`, `SS2E`, `ZS2E`, `SQ1ES1`, and `SS1` for KTL-X, KTLM, and related PV models.
- `SA1`, `SB1`, `SC1`, `SD1`, `SF4`, `SL1`, and `SJ2` for additional current-generation PV models.

If the serial number starts with another prefix, the integration asks the inverter which registers it serves instead. From that answer, it works out whether the inverter is single-phase or three-phase, whether it's a hybrid or PV-only model, and how many PV strings it has. This means you can usually set up current-generation models that aren't on the list above, too.

Some serial-number prefixes are also used by older Sofar models, so the marketed model name or serial prefix alone does not always identify the register generation. If the inverter answers but neither its serial number nor the registers it serves identify a supported model, setup fails.

### Older-generation PV inverters

The integration also supports the older-generation (G1) Sofar PV inverters from 1 to 40 kW, such as the KTL-X and TL-G3 series.
These use an older Modbus register map.
You don't need to choose the generation: during setup, the integration first tries the current-generation register map.
If the inverter doesn't answer it, the integration tries the older one.

The integration recognizes an older-generation inverter by the second and third characters of its serial number, which name its family.
The first character is the brand, such as `S`, or `Z` and `T` for rebadged models:

- `A1`, `A3`, `B1`, `H1`, and `K1` for single-phase models
- `C1`–`C4`, `D1`, `D3`, `D4`, `F1`–`F4`, `G1`, `G3`, `G4`, `I1`, `J1`, `J2`, `L1`, and `N1` for three-phase models

For example, `SF4` can be a three-phase KTL-X, and `SA3` a single-phase TL-G3.
Some prefixes, such as `SF4` and `SA1`, are used by both generations.
The integration tells them apart by the register map the inverter answers.

Older-generation inverters are read-only and provide [a smaller set of sensors](#older-generation-pv-inverter-entities).

## Unsupported devices

Older-generation Sofar storage and hybrid inverters, whose serial numbers name the `E1` or `M1` family, aren't supported.
They use another register map from both the current-generation inverters and the older-generation PV inverters.

## Prerequisites

Depending on how you connect the inverter, you need one of the following:

- **Modbus TCP**: The inverter has its own Modbus TCP port, or its RS485 port is wired to a Modbus TCP bridge or a data logger stick that speaks Modbus TCP.
- **Serial port (Modbus RTU)**: The inverter's RS485 terminals are wired to a USB-to-RS485 adapter on your Home Assistant host. Alternatively, an ESPHome serial proxy with an RS485 interface can share the port with Home Assistant over the network.

Modbus also needs to be enabled on the inverter, if it has a setting for this.

For help with each way to connect, such as setting up an ESPHome serial proxy, a Modbus gateway, or a serial device server, refer to [Setting up a device integration that uses Modbus](/connectivity/modbus/#setting-up-a-device-integration-that-uses-modbus).

{% include integrations/config_flow.md %}

When you add the integration, choose how the inverter is reached: **Modbus TCP** or **Serial port (Modbus RTU)**. The settings that follow depend on your choice.

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the inverter, or of the Modbus TCP bridge it's connected through. Only shown for a network connection."
Port:
  description: "The Modbus TCP port to connect to. The default is `502`. Only shown for a network connection."
Serial port:
  description: "The serial port the inverter's RS485 bus is wired to. Ports shared over the network by an ESPHome serial proxy are listed alongside the local ones. Only shown for a serial connection."
Baud rate:
  description: "The speed of the RS485 bus, as set on the inverter. The default is `9600`, which matches the Sofar default. Only shown for a serial connection."
Modbus unit ID:
  description: "The inverter's Modbus unit ID, also called its Modbus device address. The default is `1`."
{% endconfiguration_basic %}

{% note %}
Home Assistant can share a Modbus connection between integrations when their connection settings are compatible. If another integration already uses the same serial port or bridge with different settings, such as another baud rate, setup fails with a connection error.
{% endnote %}

During setup, the integration also detects whether the inverter has EPS (Emergency Power Supply) wiring for an off-grid backup output, and polls its registers only if it does. In the same way, it detects whether a hybrid inverter has a BTS battery tower. If the tower doesn't answer when the integration loads again later, for example after a restart, its battery packs are kept.

## Reconfiguration

You can update the connection settings without removing and adding the integration again. For example, in the following situations:

- The inverter gets a new IP address after a DHCP lease change.
- You replace the Modbus TCP bridge it's connected through.
- You rewire it to another serial port.
- You move it between a network and a serial connection.

To update the connection settings:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and find the **Sofar** integration.
2. Select the three-dot menu {% icon "mdi:dots-vertical" %} and choose **Reconfigure**.
3. Choose how the inverter is reached from now on: **Modbus TCP** or **Serial port (Modbus RTU)**.
4. Enter the connection settings. For a network connection, these are the **Host**, **Port**, and **Modbus unit ID**. For a serial connection, these are the **Serial port**, **Baud rate**, and **Modbus unit ID**. 
   - If you keep the same connection type, the current settings are filled in for you. 
   - If you switch, only the **Modbus unit ID** carries over.
5. Select **Submit** to save the new settings.

The integration reads the serial number again and only accepts the new settings if they lead to the same inverter, so reconfiguring can't accidentally point an entry at a different device and take its history with it.
If the inverter now answers as another register generation, reconfiguring stops.
In that case, remove the inverter and add it again.

## Supported functionality

The **Sofar** integration provides the following entities.

The inverter's power limits, its passive-mode setpoints, and its battery discharge and charge cut-offs each span several registers that it only accepts written together, so they are actions rather than entities. The one exception is the battery priority cut-off state of charge, which is a single value and is available as a [number](#numbers). All of them require an administrator.

### Binary sensors

- **Active power limit enabled**: Whether the inverter is currently applying the active power limit, rather than generating unrestricted. Set by the [Set active power limit](/actions/sofar.set_active_power_limit/) action, which still writes the limit while this is off, but the inverter ignores it until it's enabled again. Disabled by default.
- **Faults**: One diagnostic binary sensor per fault category, such as grid, battery, thermal, or communication. Each one turns on if any underlying fault bits in that category are currently active. Faults are grouped by category rather than by vendor register, since a single register can hold faults from more than one category at once. Combiner box, string fuse, input fuse, and AFCI (Arc-Fault Circuit Interrupter) faults are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity), since PV and hybrid inverters don't have that hardware. The integration's diagnostics download includes the complete, decoded list of every currently active fault.

### Buttons

- **RTC sync**: Writes the current date and time to the inverter's clock.
- **IV curve scan**: Starts a scan of the PV strings' I-V curves. Only shown for inverters with battery storage.

### Events

- **Fault**: Reports each fault the inverter records in its own fault log, by name, such as **Grid overvoltage** or **AC output hardware overcurrent**. You can use it to start an automation. Each fault shows its **Category**, its **Fault ID**, which is the fault code listed in your inverter's manual, and **Occurred at**, the time the inverter recorded it. It doesn't report when a fault clears. Only shown for inverters that keep a fault log.
  - The fault log is more detailed than the alarm history in the SofarCloud app. It also records brief faults that the inverter clears by itself, so you might see faults here that the app doesn't show.
  - Recent faults the inverter recorded while Home Assistant couldn't reach it are reported once the connection is back. Faults that were already in the log when you added the integration aren't reported.
  - **Occurred at** uses the inverter's own clock. If the time looks wrong, select the **RTC sync** button to correct the clock.

### Numbers

- **Battery priority cut-off state of charge**: The **Battery Priority Cut-off SOC** from the self-use settings in the SofarCloud app, from 10 to 100%. Only shown for inverters with battery storage that support it. Disabled by default.
  - The inverter stores this setting in one of its time-of-use rules and exposes only one rule at a time. Opening the **Time-of-Use** page in the SofarCloud app makes the inverter show a different rule. While that rule is shown, the state of this number is unknown. To restore the value, select **Read** in the app's **Self-use** view, or set a new value from Home Assistant.
  - Each change is written to the inverter's flash memory, which wears out with frequent writes. A value that's already set isn't written again. Only change it when something actually changes, and don't set it from automations that run often.

### Selects

- **Charger use mode**: The battery charger's operating mode, such as self use, time of use, or feed-in priority. Only shown for inverters with battery storage.
- **EPS mode**: Turns the EPS/backup output off and on, and whether it's allowed to cold-start from battery power alone. Only shown for inverters wired for EPS/backup power.

### Sensors

The **Sofar** integration reads a large number of sensors from the inverter. Only the sensors relevant to your inverter's type and configuration are added.

- **System state**: The inverter's operating state, including fault conditions.
- **Temperatures**: Inverter, heatsink, and module temperatures.
- **Device information**: The status of the last real-time clock sync.
- **Grid and output measurements**: Frequency, and active, reactive, and apparent power, both at the inverter's output and at the point of common coupling (PCC). Total household load and external solar production, as reported by the inverter, are also included. Per-phase voltage, current, power, and power factor are available for inverters with multiple phases.
- **Off-grid (EPS/backup) measurements**: The same kind of readings for the EPS/backup output. Only shown for inverters wired for EPS/backup power.
- **PV strings**: Power for each solar panel string, plus voltage and current if you need more detail. Each string the inverter supports gets its own device, connected via the inverter. Only shown for PV-capable inverters.
- **Battery**: Voltage, current, power, temperature, state of charge, state of health, and charge cycles for each battery connected to the inverter's battery inputs, as the inverter measures them, plus combined power, state of charge, and state of health totals. Each battery gets its own device, such as **Battery 1**, connected via the inverter, and is added once it reports a voltage. If Home Assistant starts while a battery is asleep at its discharge cut-off, it reads 0 V, and its sensors appear on their own when it wakes, without reloading the integration. The combined totals are always shown. Only shown for inverters with battery storage.
- **Battery packs**: Remaining capacity, full charge capacity, charge cycles, highest and lowest cell voltage, and MOSFET and internal temperatures for each pack in a BTS battery tower, such as the BTS 5K, as the tower reports them. The tower as a whole is a battery on one of the inverter's battery inputs, and each module stacked in it is a battery pack. Each pack gets its own device, connected via the inverter and named after its group and place in the tower, such as **Battery pack 2.1**. The device shows the pack's model, <abbr title="battery management system">BMS</abbr> version, and serial number. A pack's sensors are added once it first answers, and are unavailable while it doesn't answer. Only shown for hybrid inverters with a BTS battery tower.
  - Each cell's voltage and the pack's four cell temperatures are also available. Only the cells the pack has get a sensor.
- **Battery configuration**: The battery parameters configured on the inverter, such as capacity, protocol, cell type, and voltage and current limits. This includes the state of charge at which the battery stops charging, the levels at which it stops discharging on-grid and off-grid, and the level at which off-grid discharging resumes. Only shown for inverters with battery storage.
- **Energy totals**: Import, export, load consumption, solar generation, and battery charge/discharge energy, both for today and all-time.
- **Current settings**: The feed-in limit, the active power limit, and the passive-mode setpoints as they're currently stored on the inverter, so you can read back what the actions below have set.

The readings most people need are enabled by default. Per-phase detail, the reactive power totals, daily energy counters, the battery configuration, the battery pack cell sensors, and the current settings are disabled. To use one of them, enable it from the entity's settings.

### Switches

- **Inverter**: Named after the inverter itself, this switch stops and resumes its operation remotely. Turning it off puts the inverter into its waiting state rather than cutting power to it.
- **Battery priority**: The **Battery Priority** setting from the self-use settings in the SofarCloud app. See [Self-use settings](#self-use-settings).
- **Grid charging**: The **Charging From Grid** setting from the self-use settings in the SofarCloud app. While it's on, the inverter charges the battery from the grid at the charging power set in the app. See [Self-use settings](#self-use-settings). Disabled by default.

### Self-use settings

The **Battery priority** and **Grid charging** switches change the self-use settings that the SofarCloud app shows. They're only shown for inverters with battery storage that support them.

- The inverter keeps these settings as one of its time-of-use rules, and shows one rule at a time. Opening the **Time-of-Use** page in the SofarCloud app switches it to another rule. Until it switches back, these entities are unknown. Selecting **Read** in the app's **Self-use** view, or changing one of them from Home Assistant, brings them back.
- Each change is stored in the inverter's permanent memory. A change to a value that's already set isn't written again. Use these entities for settings you change now and then, rather than in automations that run often.

### Older-generation PV inverter entities

Older-generation PV inverters provide only sensors.
They have no binary sensors, buttons, events, numbers, selects, switches, or actions.

- **Run mode**: Whether the inverter is waiting, checking, running normally, or in a fault or permanent fault state.
- **Power**: PV power total, active power output, and reactive power output.
- **PV strings**: Power for up to two solar panel strings, plus voltage and current. Each string gets its own device, connected via the inverter. Models with one PV input, such as the TL-G3, get only one string.
- **Grid measurements**: Frequency, and voltage and current for each phase. Single-phase models get only L1.
- **Temperatures**: Inverter and module temperature.
- **Energy totals**: Solar generation, today and all-time.

The reactive power, the per-phase voltage and current, the PV string voltage and current, and today's solar generation are disabled by default.
To use one of them, enable it from the entity's settings.

The device information shows the inverter's firmware versions.
If Home Assistant starts while the inverter is off at night, the versions appear once the inverter first answers.

{% include integrations/actions.md %}

## Sofar automation examples

Your inverter measures far more about your solar production than any monthly report shows. Here are a few ideas to get you started.

The entity IDs below are named after the inverter, so replace `sofar` with your own inverter's name.

{% include docs/paste_yaml_tip.md %}

### Automation: get a notification when the inverter reports a fault

An installation on the roof is easy to forget about, and an inverter that has stopped producing costs you money every sunny hour. This automation sends a notification as soon as the inverter raises a fault or drops out of normal grid-connected operation, so you find out the same day instead of weeks later in the monthly yield.

- **Trigger**: State changed
  - **Entity**: Sofar grid fault sensor, Sofar pv fault sensor, Sofar battery fault sensor, Sofar thermal fault sensor
  - **From**: Off
  - **To**: On
- **Trigger**: State changed
  - **Entity**: Sofar system state sensor
  - **To**: Recoverable fault, Permanent fault
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a fault notification" %}

{% example %}
automation: |
  alias: "Sofar inverter fault"
  triggers:
    - trigger: state
      entity_id:
        - binary_sensor.sofar_grid_fault
        - binary_sensor.sofar_pv_fault
        - binary_sensor.sofar_battery_fault
        - binary_sensor.sofar_thermal_fault
      from: "off"
      to: "on"
    - trigger: state
      entity_id: sensor.sofar_system_state
      to:
        - "recoverable_fault"
        - "permanent_fault"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Sofar inverter fault"
        message: >
          The inverter reported a fault. Check the Fault entity's
          history, or download the integration's diagnostics, to see
          which fault it was.
{% endexample %}

{% enddetails %}

### Automation: run an appliance on surplus solar

Appliances that don't care when they run are the cheapest way to use your own production instead of selling it. This automation starts the dishwasher once the inverter has been producing more than the house is using for 10 minutes, which is long enough to know it isn't a passing gap in the clouds.

- **Trigger**: Template, true while **PV power total** stays more than 1.5 kW above **Active power load system** for 10 minutes
- **Action**: Turn on switch
  - **Target**: Dishwasher

{% details "YAML example for running an appliance on surplus solar" %}

{% example %}
automation: |
  alias: "Dishwasher on surplus solar"
  triggers:
    - trigger: template
      value_template: >
        {{ states('sensor.sofar_pv_power_total') | float(0)
           - states('sensor.sofar_active_power_load_system') | float(0)
           > 1.5 }}
      for:
        minutes: 10
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

### Automation: warn when the battery reserve runs low

The battery is worth the most in the evening, when the panels have stopped and the grid is expensive. This automation notifies you when the battery drops below a fifth of its capacity, so you can decide whether to hold the rest back or let heavy loads keep running.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Sofar battery state of charge total
  - **Below**: `20`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a low battery warning" %}

{% example %}
automation: |
  alias: "Sofar battery reserve low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.sofar_battery_state_of_charge_total
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Home battery is low"
        message: >
          The battery is below 20%. Heavy loads will start drawing
          from the grid.
{% endexample %}

{% enddetails %}

## Data updates

The **Sofar** {% term integration %} {% term polling polls %} the inverter's live readings every 5 seconds. Values that rarely change, such as the device information and the battery configuration, are polled every 60 seconds instead, so each poll stays short. The packs of a BTS battery tower are polled every 5 minutes, one pack at a time.

An older-generation PV inverter is polled every 5 seconds, with all its readings in a single request.

A PV inverter switches off when there's no sunlight, so its entities are unavailable at night. If Home Assistant starts while the inverter is off, the integration still loads as long as the Modbus TCP bridge or serial port is reachable. Its entities stay unavailable until the inverter answers again.

## Known limitations

- Serial connections use 8 data bits, no parity, and 1 stop bit (8N1), which is what Sofar inverters use on their RS485 port. Only the baud rate can be changed.
- Data logger sticks that speak Solarman V5 on port `8899` instead of Modbus TCP, such as the LSW-3 Wi-Fi stick shipped with many Sofar inverters, aren't supported. Instead, wire the inverter's RS485 terminals to a Modbus TCP bridge, a USB-to-RS485 adapter on your Home Assistant host, or an ESPHome serial proxy.
- Older-generation models in the `I1`, `J1`, and `J2` families can have a third PV input. The older register map only reports the first two, so the third string has no sensors, and **PV power total** leaves it out. **Active power output** still includes it.
- Older-generation inverters can miss requests when they share an RS485 bus with other Modbus devices. A request that comes right after another device's reply goes unanswered, so the sensors can become unavailable for a while. If this happens, connect the older-generation inverter to an RS485 bus of its own.

## Troubleshooting

If these steps don't help, [open an issue on GitHub](https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=Sofar&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Fsofar) and include the details listed for your symptom.

### Cannot connect to the inverter

1. Make sure the inverter is powered on. If it's connected through a Modbus TCP bridge or an ESPHome serial proxy, make sure that device is also powered on and reachable on your network.
2. For a network connection, confirm the host and port are correct, and that nothing else is holding open the same Modbus connection. A Solarman V5 data logger stick, such as the LSW-3, can't be used, as described under [Known limitations](#known-limitations).
3. For a serial connection, confirm the serial port is correct.
4. Check that Modbus is enabled on the inverter, if it has a setting for this.
5. If it still fails, include the connection type, the connection settings, and the Modbus unit ID in the issue report. If the integration is already added, also enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), reproduce the failure, and include the log.

### Inverter isn't answering

#### Description

If setup reports that the adapter is reachable but the inverter behind it didn't answer, Home Assistant reached the Modbus TCP bridge or serial port, but the inverter didn't reply.

#### Resolution

1. A PV inverter switches off when there's no sunlight. If you're setting it up after dark, try again in daylight.
2. Confirm the **Modbus unit ID** matches the one set on the inverter. The default is `1`.
3. For a serial connection, or a Modbus TCP bridge wired to the inverter's RS485 port, confirm the baud rate matches the one set on the inverter. Check the RS485 wiring: if A and B are swapped, the inverter doesn't answer.
4. Check that Modbus is enabled on the inverter, if it has a setting for this.
5. If it still doesn't answer, include the connection type, the connection settings, and the Modbus unit ID in the issue report.

### Inverter isn't recognized

#### Description

The integration identifies the inverter by its serial number or by the registers it reports it serves.
If setup fails with an unrecognized inverter error, neither matches a supported model.
The inverter might be an older-generation storage or hybrid model, or your model may not be supported yet.

#### Resolution

Because setup didn't finish, the integration isn't added yet, so the **Download diagnostics** option isn't shown. Include the first 10 characters of your inverter's serial number and the model name from its label in the issue report instead. Together, those identify which register map the inverter uses. The rest of the serial number isn't needed.

### Entities are missing for your inverter

#### Description

If the integration set up successfully but entities you expect aren't there, such as battery or EPS/backup sensors on a hybrid inverter, the inverter is reporting that it doesn't serve those registers.

#### Resolution

If battery sensors are missing after Home Assistant restarted at night, or show as no longer provided, the battery was probably asleep at its discharge cut-off when Home Assistant started. They come back on their own once the battery charges again, so check that first.

If entities are still missing, download the {% term diagnostics %} data and include it in the issue report. It lists which register blocks the inverter reports it supports, which shows whether the model genuinely lacks that hardware or the integration is reading it wrongly.

To download it, go to {% my integrations title="**Settings** > **Devices & services**" %} and find the **Sofar** integration. Select the three-dot menu {% icon "mdi:dots-vertical" %} and choose **Download diagnostics**.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

### To remove a battery or battery pack

Batteries and battery packs appear as separate devices under the inverter. One you physically remove stays listed until you delete its device. Batteries and packs the inverter still reports can't be deleted. A battery or battery pack you reconnect is added back on the next update. The inverter and its PV strings can't be deleted individually, since PV strings come from the inverter model rather than from a reading.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Sofar** integration card.
2. From the list of devices, find the battery or battery pack you want to remove.
3. Next to it, select the three dots {% icon "mdi:dots-vertical" %} menu. Then, select **Delete**.
