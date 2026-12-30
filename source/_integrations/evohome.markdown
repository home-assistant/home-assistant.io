---
description: Instructions on how to integrate a Honeywell Evohome/TCC system with Home Assistant.
ha_release: '0.80'
ha_domain: evohome
---

The **Evohome** {% term integration %} links Home Assistant with all _non-US_ [Honeywell Total Connect Comfort (TCC)](https://international.mytotalconnectcomfort.com/Account/Login) CH/DHW systems, such as:

- the Honeywell Evohome CH/DHW system, and
- the Honeywell Mobile Access Kit with a Round Thermostat

It does not support the home security functionality of TCC.

It uses the [evohome-async](https://github.com/zxdavb/evohome-async) client library.

## Prerequisites

1. Make sure you can sign in to your system at [international.mytotalconnectcomfort.com](https://international.mytotalconnectcomfort.com/).
   - Note the _international_ in the address. Accounts that use the US Total Connect Comfort website are not supported.
2. Make sure your account has at least one location with a heating system.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "The email address that you use to sign in to the Total Connect Comfort website or app."
Password:
  description: "The password of your Total Connect Comfort account."
{% endconfiguration_basic %}

Home Assistant adds every location of your account that has a heating system.
You can only add one Total Connect Comfort account.

### Changing the account credentials

If the email address or password of your Total Connect Comfort account changes, you can update them without removing the integration:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select **Honeywell Total Connect Comfort (Europe)**.
2. On the integration entry, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Reconfigure**.
3. Enter the new email address and password, and then select **Submit**.

The new credentials must be for the same account. To use a different account, remove the integration, and then add it again.

## Locations and zones

TCC systems are implemented as a _location_, which consists of 1-12 _zones_ and, optionally, a DHW controller:

- The system location (for example, a house) is used for operating modes such as **Auto**, **AutoWithEco**, and **Away**.
- Heating zones (for example, rooms) are used for the target temperature.

Each location that has a heating system gets its own controller entity, zones, and buttons.

### Evohome

Each heating zone is represented as a **Climate** entity that exposes the zone's operating mode, current temperature, and setpoint. Due to limitations with the vendor's public API, there is no cooling functionality.

Each zone also provides a **Button** entity to clear any override and return the zone to Evohome's **FollowSchedule** mode, and **Binary sensor** entities for its [low batteries](#low-batteries), [connections](#connections), and [problems](#problems).

The Evohome controller is also represented as a **Climate** entity that exposes the system's current operating mode. A controller has neither a current temperature nor a setpoint, but all **Climate** entities in Home Assistant are required to report a temperature, so this value is calculated as the average of all zones.

The controller also provides a **Button** entity to reset the system mode. This returns the system to **AutoWithReset** when supported, or **Auto** when **AutoWithReset** is unsupported, and resets all zones and DHW to **FollowSchedule**. It also has **Binary sensor** entities for the system's [connections](#connections) and [problems](#problems).

The DHW controller is represented as a **WaterHeater** entity which will report its current temperature and can be turned on or off. Due to limitations with the vendor's RESTful API, the setpoint is not reported and cannot be changed.

If present, it also provides a **Button** entity to clear any DHW override and return the DHW controller to Evohome's **FollowSchedule** mode, and **Binary sensor** entities for a [low battery](#low-batteries), its [connections](#connections), and its [problems](#problems).

Note that support for schedules is limited. They cannot be changed, and there is no way to back up or restore that data. For that functionality, refer to the [evohome-async documentation](https://github.com/zxdavb/evohome-async).

### Round thermostat

These systems use an internet gateway rather than an Evohome controller. They usually have only one Round Thermostat, although they can have two. Systems with one such thermostat will still appear as two **Climate** entities, one for system mode (Away, AutoWithEco, and similar modes), and another for the zone setpoint.

## Low batteries

Low batteries are reported by these diagnostic **Binary sensor** entities:

- **Actuator battery** (zones): the battery of the zone's actuator, such as a radiator controller.
- **Sensor battery** (zones and DHW): the battery of the device that measures the temperature.

If one device is both the actuator and the sensor of a zone, such as a radiator controller, a low battery turns on both entities.

The controller has no battery entity.

A battery is shown as normal unless the vendor reports that it is low. If a device has lost its connection, for example because its battery is empty, its battery may still be shown as normal.

## Connections

Lost connections are reported by these diagnostic **Binary sensor** entities:

- **Gateway connection** (controller): the connection of the internet gateway.
- **Controller connection** (controller): the connection of the controller.
- **Boiler connection** (controller): the connection of the boiler's relay.
- **Heating valve connection** (controller): the connection of the central heating valve.
- **Actuator connection** (zones and DHW): the connection of the actuator, such as a radiator controller.
- **Sensor connection** (zones and DHW): the connection of the device that measures the temperature.

A connection is shown as connected unless the vendor reports that it is lost, which can take some time. The vendor does not report which systems have a boiler relay or a heating valve, so these two entities are also shown as connected if your system does not have the device.

The other devices are reached through the gateway, and then through the controller:

- If the gateway has lost its connection, the state of all the other connections is unknown.
- If the controller has lost its connection, the state of all the other connections, except the gateway's, is unknown.

In both cases, the vendor keeps reporting the last known values. The climate and water heater entities stay available, but their temperatures may be out of date.

## Problems

Any other faults, such as a sensor failure or a boiler that needs a service, are reported by these diagnostic **Binary sensor** entities:

- **Gateway problem** (controller): the internet gateway has a fault.
- **Controller problem** (controller): the controller, or a device that it controls, such as the boiler, has a fault.
- **Problem** (zones and DHW): the zone or the DHW has a fault.

These entities are on while the vendor reports a fault that is not a low battery or a lost connection with its own entity. The vendor does not publish a list of the possible faults, so the entities do not say which fault it is. To find out, look at the `status` attribute of the climate or water heater entity: the faults are listed under `activeFaults`, or `activeSystemFaults` for the controller and the gateway.

If the gateway has lost its connection, the state of all the other problem entities is unknown. If the controller has lost its connection, the state of the problem entities of the zones and the DHW is unknown.

## Temperature precision

Note that TCC devices may well measure temperatures with very high precision, but the vendor API will report temperatures rounded _towards_ the setpoint (that is, either up or down) with a precision of 0.5 °C; this is a proxy for the deadband as used by other climate systems. Where possible, this integration will leverage an older vendor API to obtain current temperatures with a precision of 0.01 °C.

Therefore, depending upon the above, Home Assistant will display/record current temperatures with a precision of either 0.5 °C or 0.1 °C (its highest supported precision).

## System modes, zone overrides and inheritance

TCC systems can support up to six distinct operating modes: **Auto**, **AutoWithEco**, **Away**, **DayOff**, **HeatingOff**, and **Custom**. Not all systems support all modes.

Zones support three setpoint modes: **FollowSchedule**, **TemporaryOverride**, and **PermanentOverride**, but 'inherit' an operating mode from their system (the actual algorithm for this is a little more complicated than indicated below - please see the vendor's documentation).

For **FollowSchedule**, a zone's `setpoint` (target temperature) is a function of its scheduled target temperature and its inherited mode:

- **Auto** setpoints are scheduled temperatures (the default)
- **AutoWithEco** setpoints are scheduled temperatures, less 3 °C

If the zone's target temperature is changed then it will either be a **TemporaryOverride** or a **PermanentOverride**, depending. A **TemporaryOverride** will revert to **FollowSchedule** after some specified time. A **PermanentOverride** is a persistent change until some subsequent intervention is made. Zones can be switched between the two override modes without changing the target temperature.

For some system modes all zones will have a setpoint enforced upon them, regardless of their own mode:

- **Away** setpoints to 12 °C
- **HeatingOff** setpoints to a minimum, usually 4 °C

For **Away**, the DHW controller will also be turned off.

Some locations have a hidden mode, **AutoWithReset**, that will behave as **Auto**, and will reset all zones to **FollowSchedule**.

In the Home Assistant schema, all this is done via a combination of `HVAC_MODE` and `PRESET_MODE` (but also see the state attributes `system_mode_status` and `setpoint_status`, below).

{% include integrations/actions.md %}

## Useful Jinja templates

The actual operating mode of Evohome entities can be tracked via their state attributes, which includes a JSON data structure for the current state called `status`.

For the system (controller), see `system_mode_status`:

{% raw %}

```text
{% if state_attr('climate.my_home', 'status').system_mode_status.mode == "Away" %}
  The system is in Away mode
{% else %}
  The system is not in Away mode
{% endif %}
```

{% endraw %}

For the Zones, it is `setpoint_status`:

{% raw %}

```text
{{ state_attr('climate.kitchen', 'status').setpoint_status.setpoint_mode }}
```

{% endraw %}

The Zones will expose the current/upcoming scheduled `setpoints`:

{% raw %}

```text
{{ state_attr('climate.kitchen', 'status').setpoints.next_sp_temp }}
```

{% endraw %}

All Evohome entities may have faults, and these can be turned into sensors, or:

{% raw %}

```text
{% if state_attr('climate.bedroom', 'status').active_faults %}
  {% if state_attr('climate.bedroom', 'status').active_faults[0].faultType == 'TempZoneActuatorLowBattery' %}
    There is a low battery
  {% endif %}
    There is a Fault!
{% else %}
  Yay, everything is OK :)
{% endif %}
```

{% endraw %}

## Data updates

The integration {% term polling polls %} the vendor's cloud service for updates every 5 minutes.
After you make a change, such as setting a zone override or a system mode, the integration requests an update. Some changes only show at the next poll, after the vendor has applied them.

{% include common-tasks/define_custom_polling.md %}

Polling much more often than every 3 minutes can cause the vendor to rate-limit your account.

{% details "Home Assistant asks you to reauthenticate" %}

### Symptom: Home Assistant asks you to reauthenticate

#### Description

Total Connect Comfort refused the password of your account. This usually happens after you change the password in the Total Connect Comfort website or app.

#### Resolution

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the request to reauthenticate **Honeywell Total Connect Comfort (Europe)**, and open it.
3. Enter the current password of your account, and then select **Submit**.

{% enddetails %}

{% details "The account has no location with a heating system" %}

### Symptom: The account has no location with a heating system

#### Description

The account signed in, but none of its locations has a heating system that the integration can control.

#### Resolution

1. Sign in to the [Total Connect Comfort website](https://international.mytotalconnectcomfort.com/).
2. Check that your heating system is listed under a location of that account.
   - If the system was shared with you, ask the account owner to check that it is still shared.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
