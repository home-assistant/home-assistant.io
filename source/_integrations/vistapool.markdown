---
description: Monitor and control Vistapool-compatible pool controllers via the Vistapool cloud API.
ha_release: 2026.6
ha_domain: vistapool
---

The **Vistapool** integration connects Home Assistant to **Vistapool-compatible pool controllers**, including AquaRite, Vistapool, Sugar Valley, Poolwatch, Kripsol, and Dagen devices.

It communicates with the official Vistapool cloud API using real-time push updates (no polling), giving you instant visibility and control over your pool equipment.

### Use case

Vistapool turns your pool controller into a live source of data and a remote that you can tie into the rest of your home. Once set up, you can keep an eye on water chemistry, get notified when something needs attention, and automate routine tasks. Typical things you can do with it:

- Watch water temperature, pH, ORP (redox), and chlorine production from a dashboard.
- Get a notification when pH or chlorine drift outside the healthy range.
- Cycle the pool light through its built-in color shows from any automation.
- Combine pool state with the rest of your home, such as turning off the filtration pump while a high-load appliance is running.

When your pool controller's Wi-Fi module joins your network, Home Assistant detects it automatically and offers to set up the integration for you. You only need to enter your Vistapool cloud account credentials to finish.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Vistapool Username:
  description: "The email address of your Vistapool cloud account. All pools linked to this account are added automatically."
Password:
  description: "The password of your Vistapool cloud account."
{% endconfiguration_basic %}

## Prerequisites

- A supported Vistapool-compatible pool controller
- A Wi-Fi module connected to the internet
- The controller must already be linked to your Vistapool cloud account

## Supported devices

Any pool controller compatible with the Vistapool cloud platform, including:

- AquaRite
- Vistapool
- Sugar Valley
- Poolwatch
- Kripsol
- Dagen

## Supported functionality

The **Vistapool** integration provides the following entities.

### Switches

The integration provides the following switch {% term entities %}, grouped by what they control.

#### Pool equipment

- **Filtration**: toggle the filtration pump on or off.
- **Relay 1**, **Relay 2**, **Relay 3**, **Relay 4**: toggle the four generic relay outputs on the controller. The switch reads as on when the controller is currently driving the relay, even if the toggle was last set the other way. This is useful for automations that need to reflect the actual relay state, not just the last command sent.

#### Electrolysis / hydrolysis cell

These are available if your controller has a hydrolysis or electrolysis module installed.

- **Electrolysis cover**: enable cover-mode production reduction (lowers cell output while the pool cover is closed).
- **Electrolysis boost**: enable boost dosing for shock chlorination.

#### Mode toggles

- **Heating climate**: switch heating into climate mode. Available only if your controller supports Heat mode.
- **Smart mode freeze**: enable freeze protection in Smart filtration mode. Available only if your controller supports Smart mode.

### Buttons

The integration provides the following buttons.

- **Sync time**: set the controller's clock to Home Assistant's current local time. The controller runs its filtration intervals and light schedule on its own clock, which drifts over time, so your schedules can start and stop a few minutes off. Select this button to put the clock back in step. It appears under the **Configuration** section of the device page.
- **LED next color**: advance the LED fixture to its next color. The integration briefly toggles the pool light off and back on (or just turns it on if it was off). The physical fixture interprets the power cycle as the color-advance signal, just as the **Next** button under **LED Color** does in the Vistapool app's **Illumination** screen. Available only if your controller reports an LED fixture.

To change the color automatically, see the [automation that cycles the pool light color at sunset](#automation-cycling-the-pool-light-color-at-sunset).

### Sensors

The integration provides the following sensors:

- **Water temperature**: current pool water temperature
- **pH**: current pH level (if pH module installed)
- **ORP / Rx**: redox potential in mV (if Rx module installed)
- **Chlorine (Cl)**: chlorine level (if Cl module installed)
- **CD**: conductivity level (if CD module installed)
- **UV**: UV module reading (if UV module installed)
- **Electrolysis / Hydrolysis**: current production level in gr/h
- **Filtration intel time**: daily runtime in Intel mode
- **Wi-Fi signal strength**: controller RSSI (diagnostic, [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))

### Binary sensors

The integration provides the following binary sensors, grouped by what they report.

#### State of pool equipment

- **Filtration**: whether the filtration pump is running
- **Backwash**: whether a backwash cycle is in progress
- **Heating**: whether the heating relay is on
- **pH acid pump**: whether the acid dosing pump is currently active (if pH module installed)
- **pH base pump**: whether the base dosing pump is currently active (if pH module installed)
- **Chlorine pump**: whether the chlorine dosing pump is currently active (if chlorine module installed)
- **Redox pump**: whether the redox dosing pump is currently active (if redox module installed)
- **Hidro cover reduction**: whether the cell is running at reduced output because the cover is closed (if hydrolysis/electrolysis module installed)

#### Alarms and faults

- **pH pump alarm**: pH pump dosing alarm (if pH module installed)
- **Hidro flow**: flow alarm on the cell (if hydrolysis/electrolysis module installed)
- **Hidro FL2**: secondary flow alarm reported by the chlorine module (if hydrolysis/electrolysis and chlorine modules are installed)
- **Electrolysis low** / **Hydrolysis low**: production has dropped below the configured threshold. The name reflects which cell technology your controller reports (if hydrolysis/electrolysis module installed)
- **Dosing tank**: at least one installed dosing tank reports a low level (if any chemical dosing module is installed)

#### Diagnostic entities

These {% term entities %} are disabled by default and let you template against which modules are installed on the controller.

- **Conductivity module**
- **Chlorine module**
- **Redox module**
- **pH module**
- **Hidro module**
- **IO module**

To use any of the diagnostic entities, enable them in {% my entities title="**Settings** > **Devices & services** > **Entities**" %}.

## Light

The integration exposes the pool light wired through the controller as a standard Home Assistant {% term entity %}, so you can switch it from any dashboard, voice assistant, or automation. The controller treats the light as a simple on/off output. Brightness and color are not reported by the API and aren't exposed.

- **Pool light**: turn the pool light on or off.

If your controller supports light scheduling, you can also let it run the light on a schedule. See **Light mode** under [Selects](#selects).

### Numbers

The integration provides the following adjustable values, grouped by what they configure. Each is exposed as a configuration {% term entity %}, so they appear under the **Configuration** section of the device page rather than in the main controls.

#### Chemical setpoints

- **Redox setpoint**: target redox potential in mV (500–800). Available if a redox module is installed.
- **pH minimum**: lower bound of the pH target window (6.00–8.00). Available if a pH module is installed.
- **pH maximum**: upper bound of the pH target window (6.00–8.00). Available if a pH module is installed.
- **Electrolysis setpoint**: target cell production in g/h. The maximum value is read from the cell's hardware-reported maximum, so the slider adapts automatically to different cell sizes. Available if a hydrolysis or electrolysis module is installed.

#### Temperature targets

- **Intel temperature**: target temperature used by INTEL filtration mode (5–40 °C).
- **Heating minimum temperature**, **Heating maximum temperature**: lower and upper bounds of the HEAT mode temperature range (5–40 °C each). Available only if your controller supports HEAT mode.
- **Smart minimum temperature**, **Smart maximum temperature**: lower and upper bounds of the SMART mode temperature range (5–40 °C each). Available only if your controller supports SMART mode.

### Selects

The integration provides the following select {% term entities %}, grouped by what they control. Each is exposed as a configuration {% term entity %}, so they appear under the **Configuration** section of the device page rather than in the main controls.

#### Filtration mode and speed

- **Pump mode**: how the filtration pump decides when to run. Options are `manual`, `auto`, `heat` (run while heating is active), `smart` (Smart filtration mode), and `intel` (Intel filtration mode).
- **Pump speed**: speed used when the pump is running in manual mode. Options are `slow`, `medium`, and `high`.

#### Timer speeds

The controller has three independent timer slots. Each slot lets you choose the speed the pump should use when that slot is active.

- **Filtration timer speed 1**: speed used for the first timer slot. Options are `slow`, `medium`, and `high`.
- **Filtration timer speed 2**: same, for the second slot.
- **Filtration timer speed 3**: same, for the third slot.

#### Light schedule

If your controller supports light scheduling, you can let it run the pool light on its own schedule instead of switching the light manually.

- **Light mode**: how the pool light is driven. Choose `off` or `on` to control it directly, or `auto` to hand control back to the controller's schedule.
- **Light schedule frequency**: how often the schedule repeats. Options are `daily` and `weekly`.

### Times

Each of the three timer slots described above runs between a start time and an end time. These time {% term entities %} let you adjust that filtration schedule directly from Home Assistant, so you can shift the slots around without opening the Vistapool app. Each is exposed as a configuration {% term entity %}, so they appear under the **Configuration** section of the device page rather than in the main controls.

- **Filtration interval 1 start**, **Filtration interval 1 end**: start and end time of the first timer slot.
- **Filtration interval 2 start**, **Filtration interval 2 end**: same, for the second slot.
- **Filtration interval 3 start**, **Filtration interval 3 end**: same, for the third slot.

If your controller supports light scheduling, two more time entities set the window the pool light runs in when **Light mode** is set to `auto`.

- **Light schedule start**, **Light schedule end**: start and end time of the light schedule. The window can cross midnight, for example from 22:00 to 01:00.

## Vistapool automation examples

Use the sensors and buttons of your pool controller to keep an eye on the water and to control your pool light. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples. Replace the entity IDs with the ones your controller exposes.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when chlorine production drops

Get a notification when chlorine production drops, which usually means the salt level or cell needs attention.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: My pool Electrolysis (`sensor.my_pool_electrolysis`)
  - **Below**: 5
  - **For at least**: 30 minutes
- **Action**: Send a persistent notification
  - **Title**: `Pool chlorine low`
  - **Message**: `The salt cell is producing less than 5 gr/h. Check salt level or clean the cell.`

{% details "YAML example for notifying when chlorine production drops" %}

{% example %}
automation: |
  alias: "Pool: low chlorine production"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_pool_electrolysis
      below: 5
      for:
        minutes: 30
  actions:
    - action: notify.persistent_notification
      data:
        title: "Pool chlorine low"
        message: >
          The salt cell is producing less than 5 gr/h.
          Check salt level or clean the cell.
{% endexample %}

{% enddetails %}

### Automation: Notifying when the pH is out of range

Get a notification when the pH drifts outside the healthy range.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: My pool pH (`sensor.my_pool_ph`)
  - **Below**: 7.0
- **Trigger**: Numeric state crossed threshold
  - **Entity**: My pool pH (`sensor.my_pool_ph`)
  - **Above**: 7.6
- **Action**: Send a persistent notification
  - **Title**: `Pool pH out of range`
  - **Message**: The template from the YAML example, which shows the current pH

{% details "YAML example for notifying when the pH is out of range" %}

{% example %}
automation: |
  alias: "Pool: pH out of range"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_pool_ph
      below: 7.0
    - trigger: numeric_state
      entity_id: sensor.my_pool_ph
      above: 7.6
  actions:
    - action: notify.persistent_notification
      data:
        title: "Pool pH out of range"
        message: >
          pH is {{ states('sensor.my_pool_ph') }}.
          Healthy range is 7.0 to 7.6.
{% endexample %}

{% enddetails %}

### Automation: Cycling the pool light color at sunset

Cycle the pool light to the next color at sunset every evening.

- **Trigger**: Sunset
- **Action**: Press button
  - **Target**: My pool LED next color (`button.my_pool_led_next_color`)

{% details "YAML example for cycling the pool light color at sunset" %}

{% example %}
automation: |
  alias: "Pool: advance LED color at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: button.press
      target:
        entity_id: button.my_pool_led_next_color
{% endexample %}

{% enddetails %}

## Data updates

Vistapool uses real-time **cloud push**. Home Assistant subscribes to the Vistapool cloud once and the controller streams every change as it happens, so dashboards and automations react within a second or two of the physical event, with no fixed polling interval.

When the connection drops, the integration reconnects automatically with exponential backoff. Entities go to **Unavailable** while the connection is down and recover as soon as the stream is back.

## Known limitations

- The integration requires an active internet connection as it communicates via the Vistapool cloud API
- Sensor availability depends on which modules are physically installed on your controller

## Troubleshooting

### Entities show "Unavailable"

Check your internet connection and verify the controller is online in the Vistapool app. The integration will automatically reconnect when the connection is restored.

### Reauth notification appears

Your stored password is no longer accepted by Vistapool. Select the notification to re-enter your password and restore the connection. Your username stays the same.

### Entities not updating

The integration uses real-time cloud push. If updates stop, try reloading the integration from {% my integrations title="**Settings** > **Devices & services**" %}.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
