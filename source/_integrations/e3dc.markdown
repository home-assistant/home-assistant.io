---
description: Instructions on how to integrate an E3/DC home power station with Home Assistant over Modbus TCP.
ha_release: "2026.12"
ha_domain: e3dc
---

The **E3/DC** {% term integration %} connects Home Assistant to an E3/DC home power station from HagerEnergy over Modbus TCP. It reads the power flows between solar, battery, house, grid and wallboxes, and it controls E3/DC wallboxes.

## Use cases

- Seeing where your power goes. Solar production, battery charging and discharging, house consumption and grid import and export are all live sensors.
- Running appliances on surplus solar. Start a heavy load once the solar power exceeds what the house uses.
- Charging the car from the sun. Switch an E3/DC wallbox to solar mode, or pause charging, from an automation.
- Knowing when the house runs on backup power. The emergency power sensor shows when the power station supplies the house during a grid failure.
- Noticing when backup power is not ready. The **Emergency power ready** binary sensor shows whether the power station can switch to emergency power. How long it can then supply the house depends on the battery's charge, which the **Battery** sensor shows.

## Supported devices

The integration supports E3/DC home power stations whose Modbus interface uses the E3/DC protocol ("Simple Mode"), such as the S10 E, S10 E PRO, S10 X, S20 X PRO and E3/DC one, and the systems running the Q10 and P10 firmware lines.

Newer firmware releases add registers: the failsafe timeouts from release 2025_06, the inverter mode from release 2025_43, and the battery's limits and stored energy from release 2026_04. The inverter values also depend on the firmware. The SG Ready status comes with the 32-bit power meter values. The integration checks which of these your firmware serves during setup and adds only the matching entities. After a firmware update, reload the integration.

## Unsupported devices

The SunSpec protocol mode of the Modbus interface is not supported. E3/DC systems reached only over the RSCP protocol are not supported either.

## Prerequisites

1. On the power station, go to **Main menu** > **Smart Functions** > **Smart Home** > **Modbus**.
2. Turn **Modbus** on, and set **Protocol** to **E3DC**.
3. Note the port. The default is `502`.

The power station answers Modbus requests only from devices in its own subnet.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the power station."
Port:
  description: "The Modbus TCP port set in the power station's Smart Home menu. The default is `502`."
{% endconfiguration_basic %}

A discovered power station is set up on the default port `502`. If you set a different port, add the integration manually.

{% note %}
Home Assistant can share a Modbus connection between integrations. Another integration that already talks to the same power station shares the connection instead of opening a second one.
{% endnote %}

## Reconfiguration

If the power station gets a new IP address or you change its Modbus port, you can update the entry without removing the integration:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **E3/DC** integration.
2. Next to the power station entry, select the three-dot menu {% icon "mdi:dots-vertical" %} and choose **Reconfigure**.
3. Update the **Host** and **Port**, then select **Submit**.

The integration reads the serial number again and accepts the new settings only if they lead to the same power station.

When Home Assistant discovers the power station at a new IP address, it updates the host by itself.

## Supported functionality

### Sensors

The power station device has these sensors:

- **PV power**, **Battery power**, **House power** and **Grid power**, in watts. Battery power is positive while discharging and negative while charging. Grid power is positive while importing and negative while feeding in.
- **Battery**: the battery's state of charge.
- **Self-sufficiency** and **Self-consumption**, in percent.

These sensors depend on the installed hardware:

- **Wallbox power** and **Wallbox solar power**, in watts, if a wallbox is configured.
- **Additional feeder power**, in watts, if a power meter measures an additional feeder, such as a second PV inverter.
- **Grid power L1**, **Grid power L2** and **Grid power L3**, the power per phase at the grid connection point, if a power meter measures it. They are disabled by default.
- **Emergency power**, if the power station supports emergency power. It shows whether emergency power is active, inactive or not available. On the S10 E and S10 E PRO, **Motor switch off** means the emergency power motor switch is not in its on position.

These sensors appear as soon as the power station reports the hardware.

These sensors depend on the firmware:

- **Stored energy**, **Battery capacity**, **Maximum charge power** and **Maximum discharge power**, if the power station reports its battery capacity. Maximum discharge power is negative. All but stored energy are diagnostic sensors.
- **Inverter mode**, a diagnostic sensor. It shows normal operation, or the idle, off-grid power save mode.
- **Active power failsafe timeout** and **Reactive power failsafe timeout**, diagnostic sensors that are disabled by default. They show how long an active or reactive power setpoint holds. A timeout of 0 turns the failsafe off.
- **SG Ready status**, a diagnostic sensor that is disabled by default. It shows the SG Ready operating state: **Blocked**, **Normal operation**, **Switch-on recommended** or **Forced on**. Any other value shows as unknown.

### Binary sensors

The power station device has these binary sensors:

- **Charging locked** and **Discharging locked**: the energy management system has blocked the battery.
- **Emergency power ready**: emergency power is available once the battery is charged.
- **Charging limited by forecast**: the weather forecast holds back charging capacity for the expected sunshine. This shows whether that is happening right now, not whether the forecast setting is on.
- **Feed-in limited**: output is throttled because the maximum feed-in was reached.
- **Charging lockout period** and **Discharging lockout period**: a lockout time from **Smart Charge** is active. Disabled by default.

### Wallboxes

Each E3/DC wallbox the power station reaches gets its own device, connected through the power station. The devices are numbered by their slot in the power station's wallbox setup, starting with **Wallbox 1**. Each wallbox has these binary sensors:

- **Charging**: a vehicle is charging.
- **Type 2 plug**: the Type 2 plug is plugged in. The Multi Connect I, Multi Connect II, and efy report it only while the plug is also connected to a vehicle.

Each wallbox also has these switches:

- **Allow charging**: turn it off to stop charging. Turn it on again to let the wallbox charge.
- **Solar mode**: charge from solar power only. While it's off, the wallbox uses hybrid mode, which can also draw power from the grid. With too little solar power, charging slows down and can stop.
- **Single-phase charging**: charge on one phase instead of three. A change interrupts charging briefly.

The efy has a **Phases** setting on the power station's screen, with the options **1**, **3** and **Auto**. **Single-phase charging** only keeps its state if this setting is **1** or **3**. With **Auto**, the power station chooses the number of phases itself and can change the switch back.

The switches have only been tested with the efy so far. Other wallbox models may behave differently.

Wallboxes appear as soon as the power station reports them, and their entities become unavailable when it no longer reaches them. If the E3/DC app shows a wallbox that Home Assistant doesn't, check that the IP address in the power station's wallbox settings is the wallbox's current address.

### Power meters and inverters

Each configured power meter gets its own device, connected through the power station. The meter at the grid connection point is the exception: the power station's grid sensors cover it. Each power meter device has these sensors:

- **Meter type**, a diagnostic sensor. It shows what the meter measures, such as **External production** or **External consumption**.
- **Power**, the meter's total power in watts.
- **Power L1**, **Power L2** and **Power L3**, the power per phase. They are disabled by default.

The power station's own inverter gets its own device, **Inverter 1**, as a part of the power station's device. Each additional inverter that reports a grid voltage gets its own device, connected through the power station. Each inverter has these sensors:

- **Active power L1** to **L3**, and **DC power 1** to **3** for its DC trackers, in watts.
- The apparent power, reactive power, voltage and current per phase, the frequency, and the voltage and current of each DC tracker. They are disabled by default.

Power meters appear as soon as the power station reports them, including ones you add later. An additional inverter that you connect later appears within 10 minutes.

If the power station no longer reports a power meter or an additional inverter, its sensors become unavailable.
An additional inverter also stops reporting while it sleeps, for example, at night. Its sensors come back when it wakes up.

### Deleting devices

If you removed a power meter, an additional inverter, or a wallbox for good, you can delete its device:

1. Go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select the device.
2. Select the three-dot {% icon "mdi:dots-vertical" %} menu, and then select **Delete**.

You can only delete the device while the power station doesn't report the part. You can't delete the power station device or **Inverter 1**.
If the power station reports the part again later, its device comes back.

## Using the power station in the Energy dashboard

The power station reports power, but no energy totals. The **Energy** dashboard can create the energy sensors from the power sensors. Those sensors start counting when you create them.

**PV power** is never negative, so the dashboard can use it directly:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Solar panels**, select **Add solar production**.
3. Select **PV power** as the power sensor, and select **Save**.
4. Select **Create** to create the energy sensor.

**Grid power** and **Battery power** change sign with the direction of the flow. The dashboard needs one power sensor per direction, so split each of them in two first:

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper** > **Template** > **Sensor**.
2. Create one sensor for each template below. Set the unit to **W**, the device class to **Power** and the state class to **Measurement**. Replace the entity IDs with those of your power station.
   - Grid import: {% raw %}`{{ max(states('sensor.e3_dc_s10_x_grid_power') | float(0), 0) }}`{% endraw %}
   - Grid export: {% raw %}`{{ max(-(states('sensor.e3_dc_s10_x_grid_power') | float(0)), 0) }}`{% endraw %}
   - Battery charging: {% raw %}`{{ max(-(states('sensor.e3_dc_s10_x_battery_power') | float(0)), 0) }}`{% endraw %}
   - Battery discharging: {% raw %}`{{ max(states('sensor.e3_dc_s10_x_battery_power') | float(0), 0) }}`{% endraw %}
3. In each form, under **Additional options**, set **Availability** to {% raw %}`{{ has_value('sensor.e3_dc_s10_x_grid_power') }}`{% endraw %} for the grid sensors, or to {% raw %}`{{ has_value('sensor.e3_dc_s10_x_battery_power') }}`{% endraw %} for the battery sensors. The sensors are then unavailable while the power station is unreachable. Without this, the energy sensors count that time as 0 W.
4. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
5. Under **Electricity grid**, select **Add grid connection**. Set **Type of power measurement** to **Two sensors**, select the grid import and export sensors, and select **Save**. Then select **Create** to create the energy sensors.
6. Under **Home battery storage**, select **Add battery system**. Under **What does your battery measure?**, select **Only total in and out**. Set **Type of power measurement** to **Two sensors**, select the battery discharging and charging sensors, and select **Save**. Then select **Create** to create the energy sensors.

If you have a wallbox, you can add it as an individual device to see how much energy it uses:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Individual electrical devices**, select **Add device**.
3. Under **Device power consumption**, select **Wallbox power**, and select **Save**.
4. Select **Create** to create the energy sensor.

If you have more than one wallbox, they count as one device, because **Wallbox power** is their total.

{% important %}
**House power** doesn't include the power of the wallbox. If you have a wallbox, don't use **House power** for **Home consumption**. If you leave **Home consumption** empty, the dashboard calculates it from the grid, solar, and battery sensors, and the wallbox is included.
{% endimportant %}

## E3/DC automation examples

Use the E3/DC sensors to react to power outages and to use surplus solar power. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify about a power outage

If the power station supports emergency power, its **Emergency power** sensor changes to **Active** when the grid fails. Send a notification to your phone at that moment, and another one when the grid is back.

- **Trigger**: State changed
  - **Entity**: E3/DC S10 X Emergency power (`sensor.e3_dc_s10_x_emergency_power`)
  - **To**: Active
  - **Trigger ID**: `outage`
- **Trigger**: State changed
  - **Entity**: E3/DC S10 X Emergency power (`sensor.e3_dc_s10_x_emergency_power`)
  - **From**: Active
  - **To**: Inactive
  - **Trigger ID**: `restored`
- **Action**: If-then
  - **If**: Triggered by `outage`
  - **Then**: Send a notification via mobile_app_your_phone, with the message `Power outage. The house runs on the battery.`
  - **Else**: Send a notification via mobile_app_your_phone, with the message `The grid is back.`

{% details "YAML example for a power outage notification" %}

Replace the entity ID with the one of your power station, and `notify.mobile_app_your_phone` with your own notify action.

{% example %}
automation: |
  alias: "Notify about a power outage"
  triggers:
    - trigger: state
      entity_id: sensor.e3_dc_s10_x_emergency_power
      to: "active"
      id: outage
    - trigger: state
      entity_id: sensor.e3_dc_s10_x_emergency_power
      from: "active"
      to: "inactive"
      id: restored
  actions:
    - if:
        - condition: trigger
          id: outage
      then:
        - action: notify.mobile_app_your_phone
          data:
            message: "Power outage. The house runs on the battery."
      else:
        - action: notify.mobile_app_your_phone
          data:
            message: "The grid is back."
{% endexample %}

{% enddetails %}

### Automation: Use surplus solar power

**Grid power** is negative while the power station feeds power into the grid. Turn on a device, such as a pool pump or a heater on a smart plug, after the power station has fed in more than 1500 W for 10 minutes. Turn the device off again after the house has drawn power from the grid for 5 minutes. Set the 1500 W to about the power the device needs.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: E3/DC S10 X Grid power (`sensor.e3_dc_s10_x_grid_power`)
  - **Below**: `-1500`
  - **For at least**: 10 minutes
  - **Trigger ID**: `surplus`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: E3/DC S10 X Grid power (`sensor.e3_dc_s10_x_grid_power`)
  - **Above**: `0`
  - **For at least**: 5 minutes
  - **Trigger ID**: `import`
- **Action**: If-then
  - **If**: Triggered by `surplus`
  - **Then**: Turn on switch, with the target Pool pump (`switch.pool_pump`)
  - **Else**: Turn off switch, with the target Pool pump (`switch.pool_pump`)

{% details "YAML example for using surplus solar power" %}

Replace the entity IDs with the ones of your power station and your device.

{% example %}
automation: |
  alias: "Run the pool pump on surplus solar power"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.e3_dc_s10_x_grid_power
      below: -1500
      for:
        minutes: 10
      id: surplus
    - trigger: numeric_state
      entity_id: sensor.e3_dc_s10_x_grid_power
      above: 0
      for:
        minutes: 5
      id: import
  actions:
    - if:
        - condition: trigger
          id: surplus
      then:
        - action: switch.turn_on
          target:
            entity_id: switch.pool_pump
      else:
        - action: switch.turn_off
          target:
            entity_id: switch.pool_pump
{% endexample %}

{% enddetails %}

## Data updates

The integration polls the power station every 5 seconds. Every 10 minutes, it also looks for additional inverters that you connected after the integration started.

## Known limitations

- The integration can't control the battery. The wallbox switches are the only settings it can change.
- The power station reports no energy counters. To track energy, for example in the Energy dashboard, create an [Integral](/integrations/integration/) helper from a power sensor.
- **Wallbox power** and **Wallbox solar power** are the totals of all wallboxes. The power station reports no power per wallbox.
- The power station only reports E3/DC's own wallboxes. A wallbox from another manufacturer doesn't show up.
- Some firmware, such as H20_2026_44 on the E3/DC One, reports a battery capacity of 0. The integration then creates no **Stored energy**, **Battery capacity**, **Maximum charge power**, or **Maximum discharge power** sensors.

## Troubleshooting

{% details "Setup reports that the device is not an E3/DC power station" %}

### Symptom: "The device answered, but it is not an E3/DC power station in E3/DC protocol mode"

When you add the integration, the form shows this error. An integration that was already set up stops with "The device is not an E3/DC power station in E3/DC protocol mode."

#### Description

The integration checks register 40001 for the E3/DC identifier. The power station reports it only while its Modbus interface uses the E3/DC protocol.

#### Resolution

1. On the power station, go to **Main menu** > **Smart Functions** > **Smart Home** > **Modbus**.
2. Set **Protocol** to **E3DC**, not **SUN_SPEC**.
3. Add the integration again, or reload it.

{% enddetails %}

{% details "Setup fails to connect" %}

### Symptom: "Failed to connect"

When you add the integration, the form shows this error. An integration that was already set up keeps retrying, and its sensors are unavailable.

#### Description

Home Assistant got no answer from the power station at the host and port you entered.

#### Resolution

1. Check that Modbus is turned on in the power station's **Smart Home** menu, and that the port matches.
2. Check that Home Assistant is in the same subnet as the power station. The power station answers Modbus requests only from devices in its own subnet.
3. Check that the host is the power station's current IP address. If it changed, [reconfigure](#reconfiguration) the entry with the new address. To keep it from changing, give the power station a fixed IP address in your router.

{% enddetails %}

{% details "Setup reports a different serial number" %}

### Symptom: "The device at this address has serial number …, not …"

An integration that worked before stops with this error.

#### Description

Home Assistant recognizes your power station by the serial number it read when you added the integration. A different power station now answers at the host and port of this entry. For example, your router gave the IP address to another E3/DC power station.

#### Resolution

1. If the power station of this entry moved to a new IP address, [reconfigure](#reconfiguration) the entry with that address. A fixed IP address in your router keeps it from moving again.
2. To use the power station that answers now instead, add it as a new entry and delete this one.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After removing the integration, turn Modbus off in the power station's **Smart Home** menu if nothing else uses it.
