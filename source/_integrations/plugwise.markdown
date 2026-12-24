---
description: Plugwise Gateway platform integration.
ha_release: 0.98
ha_domain: plugwise
---

[Plugwise](https://www.plugwise.com) provides smart home devices that allow you to monitor and control your climate, energy (including gas) consumption, and energy production. The energy information can be used for the [energy dashboard](/home-energy-management).

This integration supports one or multiple Plugwise Gateways connected to your network. You can connect to these gateways using your browser, the Plugwise App, or Home Assistant. There are 4 [supported](#supported-devices) types of gateways:

- Full zonecontrol using the [Adam](https://www.plugwise.com/zone-control/) using [additional devices](#adam) such as zone thermostats, smart valves and smart-plugs.
- A stand-alone smart thermostat called [Anna](https://www.plugwise.com/product/anna/).
- For power and gas-usage monitoring there is a device simply called the [P1](https://www.plugwise.com/smile-p1).
- Although no longer sold, there also is support for Stretch, a gateway to create network connectivity for their older power products.

## Pre-requisites

Plugwise gateways on your network are automatically discovered and displayed on the integrations dashboard. Each gateway requires its unique 8-character ID, found on a sticker at the bottom, as its password. Repeat this process for each gateway.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your gateway. For example: `192.168.1.25`. You can find it in your router or in the Plugwise app using the **Settings** icon (&#9776;) > **System** > **Network**. In the Plugwise App, to locate a specific device, select **Gateways** on the main screen, choose your desired gateway, and then follow the previous instructions. Normally, the gateway(s) are automatically discovered, and you don't have to provide the hostname or IP address."
Username:
  description: "Username to log in to the gateway. This should be 'smile' for most devices, or 'stretch' for a Stretch."
Password:
  description: "Each gateway requires its unique 8-character ID, found on a sticker at the bottom, as its password."
{% endconfiguration_basic %}

### Schedule Management

1. **Initial Setup**: First, use the Plugwise app or the local web interface to create a schedule, and then activate it for one or more thermostats.
2. **Changing schedules**: Use the **Thermostat schedule** select entity (see [Selects](#selects)):
    - The select shows the available schedule names plus the **Off** option.
    - To deactivate the schedule for a thermostat, select **Off**.
    - If you haven't created any schedules yet, only **Off** is available.
3. **Control via Home Assistant**:
    - Use the climate card to activate/deactivate schedules.
    - **Auto** mode indicates the schedule is active.
    - **Heat**, **Cool** or **Heat/Cool** modes signify the schedule is inactive.

{% note %}
Only schedules with two or more schedule points will appear as options.
{% endnote %}

## Supported functionality

This integration displays all Plugwise devices in your configuration, including hardware devices, multi-thermostat climate zones, and virtual switch groups. Additionally, a device representing your Plugwise gateway (e.g., Adam, Smile-T, or P1) will be visible.

For example, if you have an Adam setup with a Lisa named 'Living' and a Tom named 'Bathroom', these will show up as individual devices. The heating/cooling device connected to your gateway will be shown as 'OpenTherm' or 'OnOff', depending on how the gateway communicates with the device. If you have Plugs (as in, pluggable switches connecting to an Adam) or Aqara Smart Plugs, those will be shown as devices as well.

Each device will list entities such as `binary sensors` or `sensors`, depending on its capabilities: for instance, centralized measurements such as `power` for a P1, `outdoor_temperature` on Anna or Adam will be assigned to your gateway device. Heating/cooling device measurements such as `boiler_temperature` will be assigned to the OpenTherm/OnOff device.

### Climate entities

#### Binary sensors

Depending on your setup, one or more binary sensors will provide the state of your connected elements. Examples include:

- **Cooling** & **Heating** 
  - **Description**: Indicates if your system is actively cooling or heating.
- **DHW State**
  - **Description**: Indicates active heating of domestic hot water.
- **Flame State** 
  - **Description**: If gas is being consumed by your heater, that is, firing for space or DHW-heating.

#### Numbers

Modifying specific number-based settings allows you to fine-tune your setup.

- **Maximum boiler temperature setpoint**
  - **Description**: Adjust the temperature setpoint for the space heating function.
- **Temperature offset**
  - **Description**: Fine-tune the perceived temperature.

#### Sensors

A generous number of sensors is provided for your climate setup. Examples include:

- **Setpoint**
  - **Description**: The setpoint for the current zone (Adam) or generic (Anna).
- **Indoor temperature**
  - **Description**: For Anna, Lisa or Jip this will show the temperature measured at the specific thermostat.
- **Outdoor temperature**
  - **Description**: The temperature your climate gateway retrieves online.
- **Outdoor air temperature**
  - **Description**: The temperature reported by the sensor present in the outdoor unit of your HVAC system, such as a heat pump.

#### Heater sensors

Many heaters share extra information over OpenTherm, such as usage counters and status codes. Not every heater provides this information, so these sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). They are only created when your heater reports them. You can find most of them on the **OpenTherm** device.

- **DHW flow rate**
  - **Description**: The current flow of domestic hot water, in liters per minute.
- **Burner starts**, **Heating pump starts**, **DHW burner starts**, and **DHW pump starts**
  - **Description**: The total number of times the burner or pump has started. The heating pump is the pump that circulates water through the heating circuit, not the compressor of a heat pump.
- **Failed burner starts** and **Failed burner flame ignitions**
  - **Description**: The total number of burner starts or flame ignitions that failed.
- **Burner operation time**, **Heating pump operation time**, **DHW burner operation time**, and **DHW pump operation time**
  - **Description**: The total time, in hours, that the burner or pump has been running.
- **OEM fault code**
  - **Description**: A fault code defined by the manufacturer of your heater, exactly as your heater reports it. To find out what a code means, check the manual of your heater. Many heaters report `255` when there is no fault code to report, so `255` does not always mean there is a fault.
- **Application-specific fault code**
  - **Description**: A set of standard OpenTherm fault flags, combined into one number. `0` means no flag is set. Each flag adds its own value to the number:
    - `1`: Service required
    - `2`: Lockout-reset enabled
    - `4`: Low water pressure
    - `8`: Gas or flame fault
    - `16`: Air pressure fault
    - `32`: Water over-temperature

    For example, `12` means low water pressure (`4`) and a gas or flame fault (`8`).
- **OEM diagnostic code**
  - **Description**: A diagnostic or service code defined by the manufacturer of your heater. Depending on your heater, this code can also show normal operating states, so a value other than `0` does not always mean there is a problem. To find out what a code means, check the manual of your heater.
- **Maximum modulation level**
  - **Description**: The maximum modulation level set on a connected OpenTherm thermostat. You can find this sensor on the thermostat device.

#### Selects

- **DHW mode**
  - **Description**: Select from available DHW modes.
- **Gateway mode**
  - **Description**: Select from available Adam gateway modes.
- **Regulation mode**
  - **Description**: Select from available Adam regulation modes.
- **Thermostat schedule**
  - **Description**: Select from available schedules, generic (Anna) or for the current zone (Adam).
  - **Remark**: Please check the [further configuration](#further-configuration) for requirements on configuring schedules.
- **Zone profile**
  - **Description**: Select for the available Adam zone profiles.

#### Switches

- **Cooling**
  - **Description**: Toggle if cooling should be enabled.

#### Water heaters

- **Domestic hot water**
  - **Description**: Adjust the temperature setpoint for the domestic hot water function.

### Power and gas entities

#### Sensors

A generous number of sensors is provided. Examples include:

- **Electricity consumed point**
  - **Description**: Electricity (in Watt) consumed currently by a phase (P1) or a plug.
  - **Gateways**: Adam, P1 or Stretch.
- **Gas Consumed Interval**
  - **Description**: The gas consumed since the last interval.
  - **Gateways**: P1.
- **P1 Net Electricity Point**
  - **Description**: Your netto electricity use at this time, can be negative when producing energy, for example, through solar panels.
  - **Gateways**: P1.
- **P1 Electricity Produced off-peak cumulative**
  - **Description**: The total produced electricity during off-peak.
  - **Gateways**: P1.

#### Switches

- **Relay**
  - **Description**: Switch a plug on or off
  - **Gateways**: Adam, P1 or Stretch.

## Data updates

The interval at which the integration fetches data from the gateway depends on the device-type.

|Device-type|Interval|
--- | ---
| Climate entities |60 seconds|
| Energy and gas entities |10 seconds|
| Stretch entities |60 seconds|

## Actions

### Climate control actions

For information on how to use the available actions, please refer to the [climate](/integrations/climate#list-of-actions) integration.

Available actions to all climate gateways: `climate.set_temperature`, `climate.set_hvac_mode`, and `climate.set_preset_mode`.

Additional actions available for Adam: `climate.turn_on`, `climate.turn_off`, and `climate.toggle`.

{% note %}
The additional actions will change Adam's **regulation mode** (the HVAC system mode) to either on or off, affecting the operation of **all** connected thermostats. Turning on activates the previously selected heating or cooling mode.
{% endnote %}

### Schedule select action

Available action: `select.select_option`

{% tip %}
The available schedules depend on the [schedules](#schedule-management) you have configured.
{% endtip %}

### HVAC modes

The following HVAC modes are available:

- `auto`: Thermostat schedule active – The thermostat changes presets/setpoints according to the user-created schedule.
- `cool or heat`: No active schedule – The system is manually set to cooling or heating mode, activating based on room temperature relative to the thermostat setpoint.

For Adam:

- `off`: Regulation is set to off – The HVAC system does not heat or cool, but the domestic hot water heating function (if available) remains active.

If you have an Anna with Elga:

- `heat_cool`: No active schedule – The system is in automatic cooling or heating mode, using the active preset or manually set temperature to control the HVAC system.

{% note %}
The last schedule that was active is determined the same way long-tapping the top of an Anna works.
{% endnote %}

## Gateway Modes

The Adam Gateway supports multiple operational modes that provide flexibility in managing your heating and cooling systems, allowing you to tailor your system's behavior to your needs.

- Normal Mode
  - **Description**: This is the default operational mode, operating based on the active schedules and presets configured. Ideal for day-to-day operations, ensuring optimal comfort and energy efficiency.
  - **Remarks**: Smart thermostats and zone controls continue their self-regulating behavior, including pre-heating or cooling based on their forecasted requirements.
- Pause Mode
  - **Description**: Pause mode temporarily halts the heating or cooling operations, disabling all schedules and temperature control.
  - **Remarks**: Useful for scenarios where no climate control is needed, such as extended periods when doors or windows are open for ventilation or maintenance work is ongoing. The system remains idle until switched back to Normal mode or another operational state.
- Vacation Mode
  - **Description**: Vacation mode optimizes the system for prolonged absence, reducing energy consumption while maintaining basic functionality. Heating or cooling is set to a minimal level to prevent freezing (in winter) or excessive heat (in summer).
  - **Remarks**: Ideal for extended trips or holidays when the house will be unoccupied. Active schedules are overridden until the mode is switched back to Normal.

{% tip %}
For best results, ensure your schedules and presets are appropriately configured for Normal mode and align Vacation mode settings with your energy-saving goals.
{% endtip %}

## Plugwise automation examples

Use the Plugwise climate and energy entities to automate your heating, cooling, and energy use.

A great example of automating charging your car from the energy data the P1 provides can be found in the [Energy Management System for Car Charging](https://community.home-assistant.io/t/744069) blueprint.

When using smart zone controls or thermostats, relying heavily on additional automations may interfere with their ability to accurately predict warm-up or cool-down times. Instead, leverage their preset modes to optimize energy efficiency and reduce environmental impact, as well as your energy bills.

For advanced customization and full manual control, consider using a blueprint like [Advanced Heating Control](https://community.home-assistant.io/t/469873). If you choose this route, we recommend disabling your Plugwise schedules to ensure the blueprint takes full control.

Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Setting the climate to away when nobody is home

Change the active preset to away when nobody has been home for 15 minutes, to avoid unnecessary heating or cooling. For instance, if you unexpectedly head to the office on a work-from-home day, the system conserves energy. The active schedule later overrides the away preset, or you can create a complementary automation to activate another preset when someone returns home.

- **Trigger**: Zone occupancy cleared
  - **Zone**: Home (`zone.home`)
  - **For at least**: 15 minutes
- **Condition**: State
  - **Entity**: Anna (`climate.anna`)
  - **Attribute**: Preset
  - **State**: Home
- **Action**: Set thermostat preset mode
  - **Target**: Anna (`climate.anna`)
  - **Preset mode**: Away

{% details "YAML example for setting the climate to away when nobody is home" %}

Replace the entity ID with the one of your Plugwise thermostat.

{% example %}
automation: |
  alias: "Set climate to away when nobody is home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
        for:
          minutes: 15
  conditions:
    - condition: state
      entity_id: climate.anna
      attribute: preset_mode
      state: "home"
  actions:
    - action: climate.set_preset_mode
      target:
        entity_id: climate.anna
      data:
        preset_mode: "away"
{% endexample %}

{% enddetails %}

### Automation: Switching to vacation mode during a calendar event

Change the gateway mode of your Adam to vacation mode when an event starts in a [calendar](/integrations/calendar) that you use for the times when nobody is at home.

- **Trigger**: Calendar
  - **Event**: Event start
  - **Entity**: Vacancy (`calendar.vacancy`)
- **Action**: Select option
  - **Target**: Adam Gateway mode (`select.adam_gateway_mode`)
  - **Option**: Vacation

{% details "YAML example for switching to vacation mode during a calendar event" %}

Replace the entity IDs with the ones of your calendar and Adam gateway mode.

{% example %}
automation: |
  alias: "Set Adam to vacation mode"
  triggers:
    - trigger: calendar
      event: start
      entity_id: calendar.vacancy
  actions:
    - action: select.select_option
      target:
        entity_id: select.adam_gateway_mode
      data:
        option: "vacation"
{% endexample %}

{% enddetails %}

### Automation: Switching back to normal mode before the calendar event ends

Change the gateway mode of your Adam back to normal mode 4 hours before the event in your vacancy calendar ends. This gives the system time to heat or cool your home before you return.

- **Trigger**: Calendar
  - **Event**: Event end
  - **Offset**: 4 hours before
  - **Entity**: Vacancy (`calendar.vacancy`)
- **Action**: Select option
  - **Target**: Adam Gateway mode (`select.adam_gateway_mode`)
  - **Option**: Normal

{% details "YAML example for switching back to normal mode before the calendar event ends" %}

Replace the entity IDs with the ones of your calendar and Adam gateway mode.

{% example %}
automation: |
  alias: "Set Adam back to normal mode"
  triggers:
    - trigger: calendar
      event: end
      entity_id: calendar.vacancy
      offset: "-04:00:00"
  actions:
    - action: select.select_option
      target:
        entity_id: select.adam_gateway_mode
      data:
        option: "full"
{% endexample %}

{% enddetails %}

## Supported devices

### Adam

A complete zone control system also known as [Adam HA](https://www.plugwise.com/zone-control), supporting:

- On/Off, OpenTherm heating and cooling support.
- Running firmwares v3.x or v2.3.
- Additional devices:
  - Zone thermostats such as Anna, Emma, Lisa or Jip (see warning below on Anna connected to Adam),
  - Valve controllers called Floor or Tom, can also function as a zone thermostat
  - An under-floor heating controller Koen (note: a Koen always comes with a Plug, which is the active part),
  - Smart switches, either Plug or Aqara Smart Plug.

{% note %}
You can also use the Adam SA (Stand-alone, no Zigbee stick present) to make your regular OpenTherm thermostat smart.
{% endnote %}

### Anna

A [smart thermostat](https://www.plugwise.com/product/anna/), supporting:

- On/Off, OpenTherm heating and cooling support.
- Running firmware v4.x, v3.x or v1.x.

### P1 (DSMR)

A [P1](https://www.plugwise.com/smile-p1) smart meter monitor for the single- or multi-phase grid power connection to your home including gas usage monitoring. Running firmware v4.x, v3.x or v2.x.

#### Anna P1

A smart thermostat [combined](https://www.plugwise.com/product/anna-p1/) with an energy monitor can transform the way you manage energy. If your solar setup generates surplus energy and you're charged for it, this combination ensures that excess solar power is redirected efficiently. Powering your heat pump for instance to make the most of renewable energy. Do you have a setup like this? We’d love to hear your experience!

### Stretch (end-of-sale)

For controlling and monitoring legacy power switches, such as the Circles or Stealths, with v3.x or v2.x Stretch firmware.

### Unsupported devices

#### Stick

Plugwise formerly sold power-based products comprised of a USB stick, as the controller, and smart plugs (amongst a few other items). This integration does not support the USB-stick. Reuse of the these products, such as Circles and Stealths using a Stretch or an Adam is supported. Work for USB support is in development by the community, but not ready to become a formal Home Assistant integration just yet.

 - v3.x
 - v2.x

## Troubleshooting

### Accessing the local device

If you need to configure the gateway directly, without using the Plugwise App, you can find the link to your device by:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration.
2. If you have more than one Plugwise gateway, select the one to configure.
3. Select the gateway device, this should be called 'Adam', 'Stretch' or contain 'Smile' in its name.
4. On the integration entry, choose to open the configuration URL left of the {% icon "mdi:dots-vertical" %} icon.
5. A new window/tab will open, enter 'smile' (or 'stretch') as the username and the ID, from the sticker on the back, as the password.
6. Consult the manual or click the 'search' button on the [Plugwise Support](https://plugwise.com/support/) page for interactive help.

### Adjusting the update interval

The [default intervals](#data-updates) are considered best practice and according to how Plugwise normally updates their data. Updating too frequently may induce considerable load on your gateway(s) resulting in unexpected results or missing data.

{% include common-tasks/define_custom_polling.md %}

### Diagnostic data

If you need to create an issue to report a bug or want to inspect diagnostic data, use the below method to retrieve diagnostics:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration.
2. If you have more than one Plugwise gateway, select the gateway that is experiencing issues.
3. Select the gateway device, this should be called 'Adam', 'Stretch' or contain 'Smile' in its name.
4. On the integration entry, select the {% icon "mdi:dots-vertical" %}.
   - Then, select **Download diagnostics** and a JSON file will be downloaded.
5. You can inspect the downloaded file or, when requested, upload it to your issue report.

### Rebooting your gateway

For each gateway, there will be a reboot button available in your integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration.
2. If you have more than one Plugwise Smile, select the gateway that is experiencing issues.
3. Select the gateway device, this should be called 'Adam', 'Stretch' or contain 'Smile' in its name.
4. On the integration entry, look for the 'Reboot' button to press in the **Configuration** section.

## Known limitations

### Schedule configuration and pre-requisites

Creation, modification or deleting of climate schedules is not supported through this integration. We recommend using the Plugwise App or visit the local device to configure schedules. See [accessing the local device](#accessing-the-local-device) above on how to access the local device from Home Assistant.

To display your schedule as a valid `select` option for this integration, ensure that the schedule has a minimal of two schedule points.

### Anna connected to Adam

If you are using your Anna as part of your Adam zone control system, it becomes a zone thermostat, and cannot be configured as a smart thermostat. The integration will not discover your Anna or allow manual configuration.

### Anna with Elga

The cooling mode can only be toggled via a **physical switch** on the device (not through a toggle in the Plugwise App or using Home Assistant).

The change in cooling mode should be detected by Home Assistant. If not, please try to **reload** the Plugwise integration as indicated below and report your findings.

1. Create an issue including your [diagnostic data](#diagnostic-data).
2. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration.
3. On the "**Hubs**" page, use the {% icon "mdi:dots-vertical" %} icon next to your Anna and choose "**Reload**".

### Vacation preset

The `vacation` preset is only available on an Anna. Adam has a vacation-mode (called Action in the Plugwise App) that disables the active schedule and sets the vacation-preset for all zones.

Also, there's a pause-mode that disables the active schedule and sets the away-preset for all zones.

### Idling climate actions

You can only stop climate actions on an Adam, see [turn on / turn off](#turn-on--turn-off). An alternative could be to adjust your [preset mode](#set-preset-mode) to `no_frost` to stop any heating actions.

## Removing the integration

This integration follows standard integration removal. No extra steps are required within Home Assistant or on your Plugwise devices.

{% include integrations/remove_device_service.md %}

This will also remove all connected Adam devices (such as Anna, Tom or Lisa) or connected Adam/Stretch plugs.
