---
description: Instructions on how to integrate Peblar Rocksolid EV Charger with Home Assistant.
ha_release: 2025.1
ha_domain: peblar
---

The **Peblar** {% term integration %} integrates the [Peblar Rocksolid EV Charger] into your smart home ecosystem. It enables real-time monitoring of charging status, tracking energy consumption, controlling charging behavior, and integrating EV charging data into the Home Assistant energy dashboard.

[Peblar Rocksolid EV Charger]: https://peblar.com/

## Use cases

The Peblar integration connects your EV charger to Home Assistant, providing comprehensive data and control capabilities. Here's how you can benefit from this integration in your smart home:

- **Monitor your EV charging in real time** - Track charging status, current power draw, and session energy consumption directly from your dashboard.
- **Optimize your home energy management** - Add your charger to the Home Assistant energy dashboard to integrate EV charging into your overall energy monitoring system.
- **Create smart charging automations** such as:
  - Receiving notifications when your vehicle completes charging
  - Automatically adjusting charging modes based on solar production forecasts
  - Getting alerts when the charger detects errors or issues
  - Scheduling charging during off-peak electricity hours
  - Optimizing charging based on electricity prices and your travel schedule
- **Stay up to date with software** - Receive notifications when firmware or customization updates are available for your Peblar charger.
- **Control charging remotely** - Start, stop, or adjust charging parameters from anywhere using the Home Assistant app.

## Supported devices

The following Peblar Rocksolid EV chargers are supported by this integration:

- Peblar Home
- Peblar Home Plus
- Peblar Business

## Prerequisites

Before setting up the Peblar integration, make sure:

- Your Peblar charger is connected to your home network
- You know the hostname or IP address of the charger on your network
- You have the password used to access the charger's local web interface

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Host:
  description: The hostname or IP address of your Peblar charger on your home network.
Password:
  description: The password used to log in to the Peblar device's local web interface.
{% endconfiguration_basic %}

The above configuration can also be adjusted later via {% my integrations title="**Settings** > **Devices & services**" %}, click {% icon "mdi:dots-vertical" %} and select **Reconfigure**.

## Supported functionality

Below is a complete overview of the entities this integration provides.

### Binary sensors

The following binary sensors are available:

- **Active error**: Indicates if the charger has detected an error. If this sensor is on ({% term state %}: `on`) an error has been detected, otherwise, it is off ({% term state %}: `off`). Disabled by default.
- **Active warning**: Indicates if the charger has raised a warning. If this sensor is on ({% term state %}: `on`) a warning has been raised, otherwise, it is off ({% term state %}: `off`). Disabled by default.
- **Socket lock**: Indicates whether the cable is currently locked in the charger. When this sensor is on ({% term state %}: `on`), the cable is unlocked; when it is off ({% term state %}: `off`), the cable is locked. This follows the Home Assistant convention for lock sensors, where on means open.

If the **Active error** or **Active warning** binary sensor is on, you should
check the charger's local web interface for more information about the error
or warning.

{% important %}
Some of these binary sensors are disabled by default. If you want to use them, you need
to enable them first. See the [enabling or disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
documentation for information on how to do this.
{% endimportant %}

{% note %}
The **Socket lock** binary sensor is only available on Peblar chargers that are equipped with a socket.
{% endnote %}

### Buttons

The buttons provided by this integration can be used to trigger an action on
the charger. The following buttons are available:

- **Identify**: This button can be used to identify the charger. This can be useful if you have multiple chargers and want to identify which one is which. Once pressed, the LED on the charger will start blinking for a few seconds. Disabled by default.
- **Restart**: This button can be used to restart the charger. This can be useful if the charger is not responding as expected. Disabled by default.
- **Unlock socket**: This button releases the cable from the charger, so you can unplug it by hand. This is useful when **Keep socket locked** is on and you want to take the cable with you. Only available on Peblar chargers that are equipped with a socket.

{% important %}
Some of these buttons are disabled by default. If you want to use them, you need
to enable them first. See the [enabling or disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
documentation for information on how to do this.
{% endimportant %}

### Events

This integration provides a single event entity: **Session authorization**.

It fires every time a charging session is started with an RFID card, and carries the following attributes:

- `token`: The name the card was given on the charger, so you can tell one person from another.
- `session_number`: The charger's own number for the session, counting up with every session.
- `started_at`: When the charger started the session, by its own clock.

{% note %}
The **Session authorization** entity is only available on Peblar chargers equipped with an RFID reader. When the charger is set to charge without authentication, it reports no new session authorization event because no card is shown.

Home Assistant doesn't report a session that was already running when it started. It was authorized before Home Assistant was watching, and reporting it then would give it the wrong time.
{% endnote %}

### Numbers

This integration provides the following number entities.

- **Charge limit**: Using this entity, you can set the maximum current the charger can provide to your electric vehicle. The value of this entity is in amperes (A). The minimum value for this entity is 6 A, and the maximum value is depending on your charger's configuration. The value can be set in increments of 1 A.

Two more number entities configure the **Custom solar** charging mode. Both are a power on your grid connection in watts (W), where a negative value means power going out to the grid:

- **Custom solar start threshold**: The net power at which charging starts. The charger's default is -1300 W, so charging begins once your house exports 1300 W, and stops again once it exports less than that. A value closer to zero starts earlier and takes some power from the grid. A positive value lets charging start while your house still draws from the grid, as long as that draw stays below the value you set.
- **Custom solar grid target**: What the charger aims for on your connection once it is charging. A target of 0 W comes down to charging on your surplus and little else, a negative value keeps some power going out to the grid, and a positive value draws extra from it to charge faster. It is a target rather than a guarantee: the charger never delivers less than 6 A while charging, so with little or no surplus it draws from the grid whatever you set here.

### Selects

This integration provides the following select entities.

#### Buzzer volume

The **Buzzer volume** select entity controls the volume level of the charger's built-in buzzer. The following options are available:

- **Off** ({% term state %}: `off`): The buzzer is disabled.
- **Low** ({% term state %}: `low`): The buzzer plays at a low volume.
- **Low medium** ({% term state %}: `low_medium`): The buzzer plays at a volume between low and medium. This level is not offered by the charger's own web interface.
- **Medium** ({% term state %}: `medium`): The buzzer plays at a medium volume.
- **High** ({% term state %}: `high`): The buzzer plays at a high volume.

{% note %}
The **Buzzer volume** select entity is only available on Peblar chargers that are equipped with a buzzer.
{% endnote %}

#### LED brightness

The **LED brightness** select entity controls the brightness of the status LED on the charger. The following options are available:

- **Automatic** ({% term state %}: `automatic`): The charger automatically adjusts the LED brightness based on ambient light conditions.
- **Bright** ({% term state %}: `bright`): The LED is set to its maximum brightness.
- **Medium** ({% term state %}: `medium`): The LED is set to a medium brightness.
- **Dim** ({% term state %}: `dim`): The LED is set to a low brightness.
- **Off** ({% term state %}: `off`): The LED is turned off.

{% note %}
The **LED brightness** select entity is only available on Peblar chargers that support LED brightness control.
{% endnote %}

#### Smart charging

The **Smart charging** select entity reflects the same smart charging state as is shown on the charger's local web interface, and allows you to control the charging behavior of the charger.

The following options are available:

- **Default** ({% term state %}: `default`): The charger will charge the electric vehicle as soon as it is connected.
- **Fast solar** ({% term state %}: `fast_solar`): The charger will fast charge the electric vehicle with the overproduction of solar energy, but will also use grid power if the solar production is not sufficient.
- **Smart solar** ({% term state %}: `smart_solar`): The charger will charge the electric vehicle with the overproduction of solar energy, but will also use grid power if the solar production is not sufficient.
- **Pure solar** ({% term state %}: `pure_solar`): The charger will only charge the electric vehicle with the overproduction of solar energy.
- **Custom solar** ({% term state %}: `custom_solar`): The charger will charge the electric vehicle on solar energy, following the start threshold and grid power target you set yourself in **Custom solar start threshold** and **Custom solar grid target**.
- **Scheduled** ({% term state %}: `scheduled`): The charger will charge the electric vehicle according to the local charging schedule.

{% note %}
**Custom solar** is only offered by chargers running firmware 1.10 or later, and only when the charger has a power meter configured. The settings it runs on are the **Custom solar** entities described in [numbers](#numbers) and [switches](#switches).
{% endnote %}

### Sensors

The Peblar integration provides a lot of sensors to Home Assistant.

{% tip %}
The ability to add your charger to the Home Assistant energy dashboard is
arguably the most useful feature of this integration. It is therefore
recommended to add your Peblar charger to the Home Assistant energy dashboard,
by adding the **Lifetime energy** sensor to the energy dashboard configuration
as a device.
{% endtip %}

- **Charging schedule**: The next scheduled change to the local charging schedule, shown as a timestamp. Its `monday` through `sunday` attributes contain the charging slots for each day, with a `start_time` and a `current_limit` in amperes. A limit of `0` means no charging. Only available on chargers that allow scheduled charging.
- **Current**: The present current (in amperes) the charger is consuming to charge your electric vehicle. This is a combined value for all your phases. Additionally, three phase-specific sensors are available if your charging is using multiple phases:
  - **Current Phase 1**\*\*: The current (in amperes) the charger is consuming on phase 1.
  - **Current Phase 2**\*\*: The current (in amperes) the charger is consuming on phase 2.
  - **Current Phase 3**\*\*: The current (in amperes) the charger is consuming on phase 3.
- **Lifetime energy**: The total energy (in kilowatt-hours) consumed by the charger since it was installed. **This is the recommended sensor to use in the Home Assistant energy dashboard.**
- **Limit source**: The source/origin of the current charging limit that is in effect. The source can be one of the following:
  - _Charging cable_ ({% term state %}: `charging_cable`): The current limit is the maximum current the charging cable can handle.
  - _Current limiter_ ({% term state %}: `current_limiter`): The current limit is set by the current limiter.
  - _Dynamic load balancing_ ({% term state %}: `dynamic_load_balancing`): The current limit is set by the dynamic load balancing feature.
  - _External power limit_ ({% term state %}: `external_power_limit`): The current limit is set by an external power limiter.
  - _Group load balancing_ ({% term state %}: `group_load_balancing`): The current limit is set by the group load balancing feature, which is a feature that allows multiple chargers to share the available power.
  - _Hardware limitation_ ({% term state %}: `hardware_limitation`): The current limit is limited by the hardware of the charger that can't provide more current.
  - _High temperature_ ({% term state %}: `high_temperature`): The current limit is limited due to high temperatures.
  - _Household power limit_ ({% term state %}: `household_power_limit`): The current limit is set by the household power limit feature, which is a feature that allows the charger to limit the current to prevent overloading the household power.
  - _Installer limitation_ ({% term state %}: `installer_limitation`): The current limit is set by the installer, for example, to prevent overloading the fuse of the house.
  - _Local Modbus API_ ({% term state %}: `local_modbus_api`): The current limit is set by software using the local Modbus API.
  - _Local REST API_ ({% term state %}: `local_rest_api`): The current limit is set by software using the local REST API. Home Assistant uses this API to set the current limit, so if you see this state, it means the current limit is likely set through Home Assistant.
  - _OCPP smart charging_ ({% term state %}: `ocpp_smart_charging`): The current limit is set by the OCPP smart charging feature.
  - _Overcurrent protection_ ({% term state %}: `overcurrent_protection`): The current limit is limited due to overcurrent protection.
  - _Phase imbalance_ ({% term state %}: `phase_imbalance`): The current limit is limited due to phase imbalance in the electrical installation.
  - _Power factor_ ({% term state %}: `power_factor`): The current limit is limited due to a low power factor in the electrical installation.
  - _Solar charging_ ({% term state %}: `solar_charging`): The current limit is set by the solar charging feature of the charger. This means the charger is awaiting an overproduction of solar energy to start charging.
- **Power**: The power consumption (in Watts) the charger is using to charge
  your electric vehicle. This is a combined value for all your phases.
  Additionally, three phase-specific sensors are available if your charging is
  using multiple phases:
  - **Power Phase 1**\*\*: The power consumption (in watts) on phase 1.
  - **Power Phase 2**\*\*: The power consumption (in watts) on phase 2.
  - **Power Phase 3**\*\*: The power consumption (in watts) on phase 3.
- **Session energy**: The total energy (in kilowatt-hours) consumed by the charger during the current charging session. This sensor resets when a new charging session starts. While possible, it is **not** recommended to use this sensor in the Home Assistant energy dashboard. Use the **Lifetime energy** sensor instead.
- **State**: The current state of the charger. The state can be one of the following:
  - _Charging_ ({% term state %}: `charging`): The charger is currently charging the electric vehicle.
  - _Error_ ({% term state %}: `error`): The charger has detected an error and is currently not charging the electric vehicle.
  - _Fault_ ({% term state %}: `fault`): The charger has detected a fault and is currently not charging the electric vehicle.
  - _No EV connected_ ({% term state %}: `no_ev_connected`): The charger is currently not connected to an electric vehicle.
  - _Suspended_ ({% term state %}: `suspended`): The charger is currently not charging the electric vehicle, but is ready to start charging when needed.
  - _Invalid_ ({% term state %}: `invalid`): The charger is in an invalid state.
- **Uptime**\*\*: The total time the charger has been running since the last restart. This sensor is reset when the charger is restarted.
- **Voltage**: The voltage the charger is using to charge. Only available if your charger is connected to a single-phase power source.
- **Voltage Phase 1**\*\*: The voltage on phase 1. Only available if your charger is connected to at least a two-phase power source.
- **Voltage Phase 2**\*\*: The voltage on phase 2. Only available if your charger is connected to at least a two-phase power source.
- **Voltage Phase 3**\*\*: The voltage on phase 3. Only available if your charger is connected to a three-phase power source.

{% important %}
The sensors marked with \*\* are disabled by default. If you want to use them,
you need to enable them first. See the [enabling or disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
documentation for information on how to do this.
{% endimportant %}

### Switches

This integration provides the following switch entities:

- **Charge**: This switch allows you to start or stop/pause the charging of your electric vehicle. This can be helpful if you want to temporarily stop charging your electric vehicle, for example, to avoid charging during expensive peak hours.
- **Force single phase**: This switch can be used to force the charger to use a single phase for charging your electric vehicle. This can be useful if you want to limit your current draw from the charger to a single phase, for example, to prevent overloading your electrical installation.
- **Keep socket locked**: When enabled, the cable stays locked in the charger. When disabled, the charger releases the cable once your vehicle is disconnected, so anyone can unplug it and take it with them. Turning this on while nothing is plugged in has no immediate effect: the charger locks the cable the next time one is inserted.
- **Custom solar always charge**: When enabled, the **Custom solar** mode ignores its start threshold. Charging begins as soon as you plug in and follows the grid power target from the first second, with a minimum of 6 A.

{% note %}
- The **Force single phase** switch is only available if your charger is connected to multiple phases. If your charger is connected to a single-phase power source, this switch will not be created.
- The **Keep socket locked** switch is only available on Peblar chargers that are equipped with a socket.
- The **Custom solar always charge** switch entity is only available on chargers that support the **Custom solar** mode, which needs firmware 1.10 or later and a configured power meter. It can be set at any time, and takes effect whenever that mode is selected.
{% endnote %}

### Updates

The Peblar integration provides two update entities for the Peblar charger:

- **Firmware**: Indicates if there is a firmware update available for the charger, and installs it. The firmware can be thought of as the operating system of the charger.
- **Customization**: Indicates if there is a customization update available for the charger, and installs it. The customization can be thought of as the user interface of the charger that you see when you log in to the charger's local web interface.

{% important %}
If both updates are available, install the customization update first. Home Assistant does not install a firmware update while a customization update is still available. The charger's own web interface installs them in the same order.
{% endimportant %}

Installing an update takes several minutes. The charger first downloads the package and then restarts itself. While it restarts, the charger is unavailable in Home Assistant.

Home Assistant does not show a progress percentage while an update installs, because the charger does not report one. The version numbers are updated once the charger is back online.

## Data updates

This integration uses local {% term polling %}, meaning it checks for changes to all entities by regularly communicating with the Peblar charger on your home network.

The integration uses three different polling frequencies:

- **Every 10 seconds**: Updates all sensors and binary sensors, providing you
  with the latest insights into your electric vehicle's charging status.
- **Every 5 minutes**: Checks for configuration changes to the charger,
  affecting all configuration entities such as smart charging mode and
  current limit, and refreshes the local charging schedule.
- **Every 2 hours**: Checks for updates to the charger itself, ensuring
  you're aware of any available updates for your Peblar charger.

Although this integration uses local polling, any configuration changes you make to the
Peblar charger from Home Assistant will appear on the charger almost
instantly.

{% include integrations/actions.md %}

## Peblar automation examples

Use the Peblar entities to get notified about your charger. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when a software update is available

Send a notification to your mobile device when a software update becomes available for your Peblar charger.

- **Trigger**: State changed
  - **Entity**: Peblar EV Charger Firmware (`update.peblar_ev_charger_firmware`)
  - **From**: Up-to-date
  - **To**: Update available
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Peblar charger update available!`
  - **Message**: `There is a software update available for your Peblar charger. Log in to the charger's local web interface to install the update.`

{% details "YAML example for a software update notification" %}

Replace the entity IDs with the ones of your Peblar firmware update entity and notification device.

{% example %}
automation: |
  alias: "Peblar software update available"
  triggers:
    - trigger: state
      entity_id: update.peblar_ev_charger_firmware
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Peblar charger update available!"
        message: >
          There is a software update available for your Peblar charger.
          Log in to the charger's local web interface to install
          the update.
{% endexample %}

{% enddetails %}

### Automation: Notifying who started charging

Send a notification naming the person whose card started the charging session. The card names come from the charger's own authorization list.

- **Trigger**: Event received
  - **Target**: Peblar EV Charger Session authorization (`event.peblar_ev_charger_session_authorization`)
  - **Event type**: Session authorized
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Charging started`
  - **Message**: The name of the card, using the template from the YAML example

{% details "YAML example for a notification about who started charging" %}

Replace the entity IDs with the ones of your Peblar session authorization event entity and notification device.

{% example %}
automation: |
  alias: "Peblar charging session started"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.peblar_ev_charger_session_authorization
      options:
        event_type:
          - session_authorized
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Charging started"
        message: >
          {{ state_attr('event.peblar_ev_charger_session_authorization',
             'token') }} started charging.
{% endexample %}

{% enddetails %}

### Automation: Notifying when an issue is detected

Send a notification when the charger detects an error or raises a warning.

- **Trigger**: State changed
  - **Entity**: Peblar EV Charger Active errors (`binary_sensor.peblar_ev_charger_active_errors`) and Peblar EV Charger Active warnings (`binary_sensor.peblar_ev_charger_active_warnings`)
  - **From**: OK
  - **To**: Problem
- **Trigger**: State changed
  - **Entity**: Peblar EV Charger State (`sensor.peblar_ev_charger_state`)
  - **To**: Error and Fault
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Peblar charger issue detected!`
  - **Message**: `An issue with your Peblar charger has been detected. Check the charger's local web interface for more information.`

{% details "YAML example for a notification when an issue is detected" %}

Replace the entity IDs with the ones of your Peblar entities and notification device.

{% example %}
automation: |
  alias: "Peblar issue detected"
  triggers:
    - trigger: state
      entity_id:
        - binary_sensor.peblar_ev_charger_active_errors
        - binary_sensor.peblar_ev_charger_active_warnings
      from: "off"
      to: "on"
    - trigger: state
      entity_id: sensor.peblar_ev_charger_state
      to:
        - "error"
        - "fault"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Peblar charger issue detected!"
        message: >
          An issue with your Peblar charger has been detected.
          Check the charger's local web interface for more information.
{% endexample %}

{% enddetails %}

## How this integration talks to your charger

The charger offers more than one way in, and this integration uses most of them.

The integration uses the local REST API to {% term polling poll %} the meter, system state, and EV interface, and to authorize charging sessions. It uses the charger's internal web interfaces for configuration, firmware versions and updates, RFID and vehicle lists, and meter history. A WebSocket connection reports charging-session state changes, which prompts the integration to refresh the relevant polled data.

The one thing it leaves alone is the Modbus API, which stays entirely yours to use.

## Known limitations

Not all functionality of the Peblar charger is available through this integration. The following limitations are known:

- The Peblar APIs currently don't communicate when the charger is awaiting authentication (for example, using an RFID card) before it can start charging. As a result, you will see a suspended charging status in Home Assistant when the charger is actually awaiting authentication.
- Home Assistant manages the charger's local REST API for you. If it is switched off, setting up this integration switches it on, and it stays on afterwards. You can keep using that API yourself alongside the integration.
- Peblar is also sold as white-label products, such as [CoolBlue BlueBuilt](https://www.coolblue.nl/en/charging-stations/our-charging-stations), [Eneco Connectric®](https://www.eneco.nl/campagnes/laadpalen/) and [Shell Recharge](https://www.shell.nl/bedrijven/shell-fleet-solutions/elektrisch-laden/charging-at-home-and-office.html#laadoplossingen-voor-thuis). Some of these run firmware that is locked by the reseller: they reject generic Peblar firmware and may stay on an older version. On a CoolBlue BlueBuilt charger, the integration works, with these exceptions:
  - On firmware 1.6.1+1+COOLBLUE-1:
    - The **Firmware** and **Customization** update entities are not created, because the charger does not report any available update.
    - The **Socket lock** binary sensor always shows the socket as unlocked, because this firmware reports the socket as unlocked even while the cable is locked in. The **Keep socket locked** switch does lock the cable.
    - The **List autocharge vehicles**, **Add autocharge vehicle** and **Delete autocharge vehicle** actions do not work, because this firmware does not provide the autocharge vehicle list.
    - The **Custom solar** smart charging mode is not offered, as it needs firmware 1.10 or later.
  - On firmware 1.9.2+1+COOLBLUE-1:
    - The **Socket lock** binary sensor shows whether the cable is locked, and the **Unlock socket** button releases the cable.
    - The **List autocharge vehicles** action works, but **Add autocharge vehicle** and **Delete autocharge vehicle** fail with the charger error "This endpoint is not available when PLC hardware is not present or enabled".
    - The other exceptions for firmware 1.6.1+1+COOLBLUE-1 still apply.

## Troubleshooting

If you're experiencing issues with your Peblar charger integration, try these general troubleshooting steps:

1. Make sure your Peblar charger is powered on and properly connected to your home network.
2. Verify that you can access the charger's local web interface directly using the same hostname or IP address configured in Home Assistant.
3. If the integration shows as unavailable, try restarting both your Peblar charger and Home Assistant.

## Removing the integration

This integration follows standard integration removal. No extra steps are
required.

{% include integrations/remove_device_service.md %}
