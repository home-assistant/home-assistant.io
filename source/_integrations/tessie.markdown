---
description: Instructions on how to integrate Tessie within Home Assistant.
ha_release: 2024.1
ha_domain: tessie
---

The **Tessie** {% term integration %} exposes various commands and sensors from the Tesla vehicles and energy products connected to your [Tessie](https://tessie.com/) subscription.

## How you can use this integration

This integration provides comprehensive control and monitoring of your Tesla vehicles and energy products through Home Assistant:

### Vehicle control

- Monitor battery level, range, charging status, and location
- Control climate (heating, cooling, seat heaters, steering wheel heater)
- Lock/unlock doors and control windows, trunk, frunk, and charge port
- Start/stop charging and set charge limits
- Enable Sentry mode, valet mode, and defrost mode
- Keep accessory power on for the USB ports and 12V outlets
- Flash lights, honk horn, and trigger HomeLink
- Track vehicle location and navigation destination
- Send a navigation destination to the vehicle
- Install software updates

### Energy product monitoring and control

- Monitor battery power, grid power, solar power, and load consumption
- View energy reserves and state of charge
- Control backup reserve and operating modes
- Manage charging from grid and storm watch settings
- Monitor grid services and virtual power plant (VPP) participation

## Supported devices

This integration supports all Tesla vehicle models and energy products:

### Vehicles

- Model 3
- Model Y
- Model S
- Model X
- Cybertruck

### Energy products

- Powerwall 2/3
- Powerwall+
- Solar Inverters

## Prerequisites

You must have an active [Tessie](https://my.tessie.com/) subscription, generate a [Tessie Access Token](https://my.tessie.com/settings/api) and grant Tessie access to your Tesla vehicle by generating a [Tesla Virtual Key](https://www.tesla.com/_ak/tessie.com).

{% include integrations/config_flow.md %}

## Data updates

The {% term integration %} {% term polling polls %} vehicle data every 10 seconds using cached responses from Tessie.

For energy sites, live and site information is refreshed every 30 seconds, and energy history is refreshed every 60 seconds.

## Troubleshooting

Once the integration is set up, all connected Tesla vehicles and energy products will be automatically added to Home Assistant. Note that reconfiguration through the UI is not currently supported. If you need to change your API token or reconnect your account, you will need to remove and re-add the integration.

## Vehicle entities

### Binary sensor

The integration will create binary sensor entities for a variety of metrics related to your vehicles:

#### Charge state

- Battery charging
- Battery heater
- Preconditioning enabled
- Scheduled charging enabled
- Trip charging enabled

#### Climate state

- Auto seat climate left
- Auto seat climate right
- Auto steering Wheel climate
- Overheat protection enabled
- Overheat protection running

#### Vehicle state

- Dashcam recording
- Front driver window
- Front passenger door
- Front passenger window
- Rear driver door
- Rear driver window
- Rear passenger door
- Rear passenger window
- Tire pressure warning front left
- Tire pressure warning front right
- Tire pressure warning rear left
- Tire pressure warning rear right
- User present

### Button

The integration will create button entities to control various aspects of the vehicle:

- Disable keep accessory power mode
- Enable keep accessory power mode
- Flash lights
- HomeLink
- Honk horn
- Keyless driving
- Play fart
- Wake

Keep accessory power mode continues powering the USB ports and 12V outlets while the vehicle is parked and nobody is inside. It requires vehicle firmware 2025.38 or later, and it increases energy usage even when nothing is plugged in.

### Climate

The integration will create a climate entity to control the vehicle's climate control system. This entity can:

- Change the driver's set temperature
- Change to one of the three keep modes: Keep, Pet, and Camp
- Turn on and off

The **Passenger climate** entity, disabled by default, controls the front passenger temperature. Its **Sync with driver** preset sets the passenger temperature to the driver temperature, and its **Split** preset lets you set a separate passenger temperature. Tesla does not report whether the front temperatures are synced, so the preset shows **Sync with driver** whenever both temperatures are equal. While the passenger temperature is split, changing the **Climate** temperature keeps the passenger temperature.

### Cover

The integration will create a cover entity to control various aspects of your vehicles:

- Open/Close trunk
- Open/Close charge port
- Open frunk
- Vent/Close windows
- Vent/Close sunroof

### Device tracker

The integration will create device tracker entities for the vehicle's current location and navigation destination.

### Lock

The integration will create lock entities to lock and unlock the vehicle, and to control:

- Charge cable
- Speed limit

### Media Player

The integration will create media player entities to show what each vehicle is currently playing.

### Number

The integration will create number entities to control:

- Charge current
- Charge limit
- Speed limit

### Select

The integration will create a select entity to control each of the seat heaters. It allows you to set each seat heater to Off, Low, Medium, or High.

For vehicles equipped with cooled (ventilated) seats, a select entity will also be added to control each cooled seat.

Heated seats:

- Front left
- Front right
- Rear center (if installed)
- Rear left (if installed)
- Rear right (if installed)
- Third row left (if installed)
- Third row right (if installed)

Cooled seats:

- Front left
- Front right

### Sensor

The integration will create sensor entities for a variety of metrics related to your vehicles:

#### Battery health state

- Battery module temperature max
- Battery module temperature min
- Battery pack current
- Battery pack voltage
- Lifetime energy used
- Phantom drain

#### Charge state

- Battery charging
- Battery level
- Battery range
- Battery range estimate (disabled)
- Battery range ideal (disabled)
- Charge cable (disabled)
- Charge energy added
- Charge port latch (disabled)
- Charge rate
- Charger current
- Charger power
- Charger voltage
- Energy remaining

#### Climate state

- Driver temperature setting
- Inside temperature
- Outside temperature
- Passenger temperature setting

#### Drive state

- Destination
- Distance to arrival
- Power
- Shift state
- Speed
- State of charge at arrival
- Time to arrival
- Traffic delay

#### Vehicle state

- Odometer
- Online
- Tire pressure front left
- Tire pressure front right
- Tire pressure rear left
- Tire pressure rear right

### Switch

The integration will create switch entities to control various aspects of your vehicles:

- Charge
- Defrost mode
- Sentry mode
- Steering wheel heater
- Valet mode

### Text

The integration will create a text entity to send a navigation destination to the vehicle:

- Navigation destination

### Update

The integration will show vehicle software updates and their installation progress. Updates can only be installed from Home Assistant after they have finished downloading.

## Energy entities

### Binary sensor

- Backup capable
- Grid services enabled
- Grid services active
- Grid status
- Storm watch active

### Number

- Backup reserve
- Off grid reserve

### Select

- Allow export
- Operation mode

### Sensor

- Battery power
- Energy left
- Generator power
- Grid power
- Grid services power
- Island status
- Load power
- Percentage charged
- Solar power
- Total pack energy
- Version
- Vehicle
- <abbr title="Virtual power plant">VPP</abbr> backup reserve
- Fault state code
- Power
- State code

#### Energy history

- Battery charged from generator (disabled)
- Battery charged from grid (disabled)
- Battery charged from solar (disabled)
- Battery discharged (disabled)
- Energy consumed from battery (disabled)
- Energy consumed from generator (disabled)
- Energy consumed from grid (disabled)
- Energy consumed from solar (disabled)
- Generator exported (disabled)
- Grid exported from battery (disabled)
- Grid exported from generator (disabled)
- Grid exported from solar (disabled)
- Grid imported
- Grid services exported (disabled)
- Grid services imported (disabled)
- Solar exported (disabled)
- Total battery charged
- Total battery discharged
- Total grid exported
- Total home usage
- Total solar generated

### Switch

- Allow charging from grid
- Storm watch

## Energy dashboard

The energy history sensors provide cumulative energy values (kWh) that can be used directly on the [energy dashboard](/docs/energy/).

Alternatively, energy flows can be calculated from `Battery power` and `Grid power` sensors using a [Template Sensor](/integrations/template/) to separate the positive and negative values into positive import and export values.
The `Load power`, `Solar power`, and the templated sensors can then use a [Riemann Sum](/integrations/integration/) to convert their instant power (kW) values into cumulative energy values (kWh),
which then can be used within the energy dashboard.

## Tessie automation examples

Use the Tessie entities to control your Tesla vehicle together with the rest of your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Preconditioning the vehicle before departure

Precondition your Tesla to 21 degrees on weekdays at 07:45, 15 minutes before a scheduled departure time.

- **Trigger**: Time
  - **At time**: `07:45`
- **Condition**: Time
  - **Days of the week**: Monday, Tuesday, Wednesday, Thursday, and Friday
- **Action**: Set thermostat target temperature
  - **Target**: My Tesla Climate (`climate.my_tesla_climate`)
  - **Target temperature**: `21`
  - **HVAC mode**: Heat/Cool

{% details "YAML example for preconditioning the vehicle before departure" %}

Replace the entity ID with the one of your vehicle's climate.

{% example %}
automation: |
  alias: "Precondition Tesla before work"
  triggers:
    - trigger: time
      at: "07:45:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.my_tesla_climate
      data:
        temperature: 21
        hvac_mode: heat_cool
{% endexample %}

{% enddetails %}

### Automation: Starting to charge during off-peak hours

Start charging at 23:00, when electricity rates are lowest, if the battery is below 80% and the vehicle is not charging yet.

- **Trigger**: Time
  - **At time**: `23:00`
- **Condition**: Numeric state
  - **Entity**: My Tesla Battery level (`sensor.my_tesla_battery_level`)
  - **Below**: `80`
- **Condition**: State
  - **Entity**: My Tesla Charging (`binary_sensor.my_tesla_charging`)
  - **State**: Not charging
- **Action**: Turn on switch
  - **Target**: My Tesla Charge (`switch.my_tesla_charge`)

{% details "YAML example for starting to charge during off-peak hours" %}

Replace the entity IDs with the ones of your vehicle.

{% example %}
automation: |
  alias: "Charge Tesla during off-peak hours"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.my_tesla_battery_level
      below: 80
    - condition: state
      entity_id: binary_sensor.my_tesla_charging
      state: "off"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.my_tesla_charge
{% endexample %}

{% enddetails %}

### Automation: Stopping charging when the battery reaches the target

Stop charging when the battery level rises above 79%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: My Tesla Battery level (`sensor.my_tesla_battery_level`)
  - **Above**: `79`
- **Condition**: State
  - **Entity**: My Tesla Charging (`binary_sensor.my_tesla_charging`)
  - **State**: Charging
- **Action**: Turn off switch
  - **Target**: My Tesla Charge (`switch.my_tesla_charge`)

{% details "YAML example for stopping charging when the battery reaches the target" %}

Replace the entity IDs with the ones of your vehicle.

{% example %}
automation: |
  alias: "Stop Tesla charging at 80%"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tesla_battery_level
      above: 79
  conditions:
    - condition: state
      entity_id: binary_sensor.my_tesla_charging
      state: "on"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.my_tesla_charge
{% endexample %}

{% enddetails %}

### Automation: Opening the garage door when arriving home

Open your garage door when your Tesla arrives home.

- **Trigger**: Zone entered
  - **Target**: My Tesla Location (`device_tracker.my_tesla_location`)
  - **Zone**: Home (`zone.home`)
- **Action**: Open cover
  - **Target**: Garage door (`cover.garage_door`)

{% details "YAML example for opening the garage door when arriving home" %}

Replace the entity IDs with the ones of your vehicle's location and your garage door.

{% example %}
automation: |
  alias: "Open garage when Tesla arrives"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: device_tracker.my_tesla_location
      options:
        zone: zone.home
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.garage_door
{% endexample %}

{% enddetails %}

### Automation: Notifying when charging is complete

Send a notification when the vehicle stops charging after reaching at least 80% state of charge.

- **Trigger**: State changed
  - **Entity**: My Tesla Charging (`binary_sensor.my_tesla_charging`)
  - **From**: Charging
  - **To**: Not charging
- **Condition**: Numeric state
  - **Entity**: My Tesla Battery level (`sensor.my_tesla_battery_level`)
  - **Above**: `79`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The battery level, using the template from the YAML example

{% details "YAML example for a notification when charging is complete" %}

Replace the entity IDs with the ones of your vehicle and notification device.

{% example %}
automation: |
  alias: "Notify when Tessie charging is complete"
  triggers:
    - trigger: state
      entity_id: binary_sensor.my_tesla_charging
      from: "on"
      to: "off"
  conditions:
    - condition: numeric_state
      entity_id: sensor.my_tesla_battery_level
      above: 79
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Tesla charging is complete at
          {{ states('sensor.my_tesla_battery_level') }}%.
{% endexample %}

{% enddetails %}

## Troubleshooting

### Actions return errors

If a vehicle action returns an error in Home Assistant, you should first try to perform the same action in the Tessie app. The app will guide you through the steps to fix common issues like command signing or scopes.

### Command signing

Most Tesla vehicles manufactured in 2021 or later require command signing for security. Command signing ensures that commands sent to your vehicle are cryptographically signed and verified.

To enable command signing:

1. Open the Tessie app on your mobile device.
2. Navigate to your vehicle settings.
3. Follow the prompts to set up a [Tesla Virtual Key](https://www.tesla.com/_ak/tessie.com).
    - This installs Tessie's unique encryption fingerprint on your vehicle.

Once configured, all commands from Tessie (including those sent through Home Assistant) will be signed with Tessie's private key. The vehicle verifies each command before execution, preventing unauthorized access even if your API token is compromised.

Command signing is compatible with:

- Model 3 and Model Y (all years)
- Model S and Model X (2021 or newer)

### Missing scopes or permissions

Tessie requires specific Tesla account permissions to function properly. If certain features aren't working, you may need to verify your account has granted the necessary scopes:

- **Vehicle Information** - Required to retrieve vehicle data (such as battery level or climate status)
- **Vehicle Location** - Required to track vehicle location
- **Vehicle Commands** - Required to control the vehicle (such as lock/unlock or climate)
- **Vehicle Charging Management** - Required to control charging
- **Energy Product Information** - Required to retrieve energy product data
- **Energy Product Commands** - Required to control energy products (Powerwall, Solar)

To verify or update permissions:

1. Log in to your [Tessie account](https://my.tessie.com/)
2. Check your Tesla account connection settings
3. Re-authenticate if necessary to grant missing permissions

If you're still experiencing issues, try removing and re-adding the integration in Home Assistant.

### Data not updating

If vehicle data is not updating as expected, this may be related to your Tessie field configuration. Certain vehicle fields may not update frequently depending on your subscription tier and field settings. You can adjust these settings in your [Tessie account settings](https://my.tessie.com/settings).

Energy product data should update regularly without restrictions.

## Known limitations

- **Passenger climate sync state**: Tesla does not report whether the front temperatures are synced, so the **Passenger climate** entity shows the **Sync with driver** preset whenever the driver and passenger temperatures are equal.
- **Field update frequency**: Some vehicle data fields may not update frequently depending on your Tessie subscription tier and field configuration settings.
- **No reconfiguration**: The integration cannot be reconfigured through the UI. To change your API token or settings, you must remove and re-add the integration.
- **Software updates**: Vehicle software updates can only be installed from Home Assistant after they have finished downloading to the vehicle.
- **Keep accessory power state**: Tessie does not report whether keep accessory power mode is currently active, so it is exposed as separate enable and disable buttons rather than a switch. Automations can turn it on or off, but cannot check its current state.

## Diagnostics

The Tessie integration supports [diagnostic data collection](/docs/configuration/troubleshooting/#download-diagnostics) to help troubleshoot issues. If you're experiencing problems with the integration, you can download diagnostic information to include when reporting issues.

The diagnostic data contains a complete copy of all API data received from Tessie for your devices. This information can be helpful for developers when investigating issues.

## Removing the integration

{% include integrations/remove_device_service.md %}
