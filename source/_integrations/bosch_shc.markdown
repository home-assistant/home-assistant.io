---
description: Integrate Bosch SHC.
ha_release: 2021.6
ha_domain: bosch_shc
---

The **Bosch SHC** {% term integration %} allows you to connect your [Bosch Smart Home Controller](https://www.bosch-smarthome.com) to Home Assistant to control and monitor your Bosch Smart Home devices.
Use case: combine your door and window contacts with your covers and switches to build a home security and comfort setup that reacts to what's actually happening in your home.

## Supported devices

The integration supports devices connected to a Bosch Smart Home Controller, including:

- Door/Window Contacts and Door/Window Contact II
- Motion Detectors
- Smoke Detectors
- Thermostats and Room Thermostats
- Twinguard
- Smart Plugs and Smart Plug Compact
- Light Switches
- Shutter Controls
- Micromodule Shutter Controls and Micromodule Blinds
- Light Control micromodule dimmers
- Light/Shutter Control II, light channels
- Bosch Smart Home cameras (selected controls only)

The entities available for a device depend on the capabilities reported by the controller.

## Prerequisites

Before setting up the integration:

1. Make sure the Bosch Smart Home Controller and Home Assistant are on the same local network.
2. Have the system password of your controller available. This is the password created during the initial setup of the controller.
3. When Home Assistant asks for the password, press and hold the button on the controller until the LED starts flashing to allow client registration.

During registration, Home Assistant generates a client certificate and key and registers them with the controller.

{% include integrations/config_flow.md %}

## Supported functionality

### Alarm control panel

The Intrusion Detection System of your Smart Home Controller is exposed as an alarm control panel. It supports **Arm away** (full protection), **Arm home** (partial protection), **Arm custom bypass** (individual protection), and **Disarm**. No code is required.

### Binary sensors

The binary sensor platform allows you to monitor the states of your shutter contact and battery sensors. Binary sensor devices are added for each of the following devices:

- Shutter Contact
- Shutter Contact II
- Battery powered devices

A room climate control also gets **Call for heat**, **Schedule override active**, **Heating break**, and **Sustainable ventilation** binary sensors.

A Twinguard also gets a **Smoke** binary sensor. It turns on while that Twinguard is the source of an active smoke alarm and turns off when the alarm ends.

An Outdoor Siren gets **Acoustic alarm** and **Visual alarm** binary sensors that turn on while the siren sounds or flashes, and a **Tamper** diagnostic binary sensor.

Outdoor Sirens that report their power supply also get diagnostic **AC/DC error**, **Battery defect**, **Battery temperature abnormal**, and **Primary power supply outage** binary sensors that turn on while the fault is present.

A Motion Detector II gets an **Occupancy** binary sensor and a **Tamper** diagnostic binary sensor that turns on when the device was tampered with.

A Shutter Contact II Plus gets a **Vibration** binary sensor that turns on while the contact detects vibration.

A Shutter Control, Micromodule Shutter Control, or Micromodule Blinds gets a **Calibration required** diagnostic binary sensor. It turns on while the device doesn't know its fully open and fully closed positions yet. To fix this, calibrate the device in the Bosch Smart Home app.

A Smoke Detection System gets a **Smoke** binary sensor. It turns on while the system reports a smoke alarm, including a pre-alarm or a muted alarm, and turns off when the alarm ends.

### Buttons

- A Smoke Detector gets a **Test alarm** button that starts the device's self-test.
- A Motion Detector II that supports it gets a **Reset tamper** button that confirms the device is back in place and clears an active tamper alarm.
- An Outdoor Siren gets a **Test alarm** button that fires a short alarm at the configured sound level.
- A Smart Plug or Smart Plug Compact gets a **Reset consumption value** button that resets the accumulated energy consumption.
- A Micromodule Dimmer with a dimmer configuration gets **Preview max brightness** and **Preview min brightness** configuration buttons that flash the connected load at that brightness, to help with calibration. They are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
- A Motion Detector II that supports it gets **Start function test** and **Stop function test** buttons that start and stop the detector's walk test.
- The water alarm system gets a **Mute alarm** button that mutes a triggered water alarm.
- The alarm system gets a **Mute alarm** button that mutes a triggered intrusion alarm.

### Climate

The climate platform lets you monitor and control each room's climate control. The entity is named after the room and shows the current and target temperature.

- **Modes**: **Auto** follows the schedule in the Bosch Smart Home app, **Heat** holds the manual target temperature, and **Off** switches the room off. **Cool** is only available in rooms that support cooling.
- **Presets**: **Boost** and **Eco** override the current mode temporarily. A preset is only available if the room supports it.

Setting a target temperature while a room is off has no effect. Turn the room on first, or set the mode in the same action.

A heating circuit also gets a climate entity named after the circuit. It shows the target temperature and whether the circuit is heating or idle, but no current temperature. **Auto** follows the schedule in the Bosch Smart Home app and **Heat** holds the manual target temperature. The target temperature range follows the limits set on the circuit.

### Covers

The cover platform allows you to control shutters, awnings, and blinds.

Shutter Control and Micromodule Shutter Control devices support opening, closing, stopping, and setting the position. Micromodule Blinds additionally support opening, closing, and setting the tilt position.

### Event

- A Motion Detector or Motion Detector II gets an event entity that fires whenever the device detects motion.
- A Smoke Detector gets an event entity that fires whenever its alarm state changes.
- A Universal Switch or Universal Switch II gets an event entity for each key that fires short, long, and long-released presses.

### Light

- A Light Control micromodule dimmer gets a light entity that supports turning on and off and setting the brightness.
- Each light channel of a Light/Shutter Control II gets a light entity that supports turning on and off.
- A Motion Detector II gets an **Orientation light** entity that supports turning on and off and setting the brightness.
- A Hue or LEDVANCE light paired with the controller gets a light entity that supports turning on and off and setting the brightness.

### Number

The number platform lets you fine-tune numeric device settings:

- A Micromodule Relay configured in impulse-switch mode gets a **Pulse length** value, controlling how long the relay stays closed for each trigger.
- A Shutter Contact II gets a **Break function timeout** value (1 to 15 minutes), controlling how long an active break function stays in effect before it expires automatically. It has no effect while the break function is set to never expire.
- A Smart Plug or Smart Plug Compact that supports energy-saving mode gets an **Energy-saving power threshold** value (0 to 3680 W), controlling the power draw below which the plug switches off automatically.
- A Smart Plug or Smart Plug Compact gets an **Energy-saving enter duration** value (1 to 3600 seconds), controlling how long the plug stays below the power threshold before energy-saving mode is entered.
- A Thermostat, Wall Thermostat, or Room Thermostat II that supports it gets a **Temperature offset** value, letting you correct the measured temperature within the range and step the device allows.
- A Smart Plug or Smart Plug Compact that supports it gets an **LED brightness** value (0 to 100 %), controlling the brightness of the plug's status LED.
- A Micromodule Dimmer that supports calibration gets a **Dimming speed** value (1 to 10), controlling how quickly the dimmer changes brightness.
- A Thermostat II or Room Thermostat II that supports display configuration gets a **Display brightness** value (0 to 100 %) and a **Display on-time** value (0 to 3600 seconds), controlling how bright the display is and how long it stays on after a button press.
- A Micromodule Dimmer that supports calibration gets a **Minimum brightness** and a **Maximum brightness** value (0 to 100 %), setting the lowest and highest brightness the dimmer outputs.
- A Heating circuit gets an **Eco temperature** and a **Comfort temperature** value, setting the temperatures used by the eco and comfort levels within the range the controller allows.
- An Outdoor Siren gets configuration values for the **Siren alarm duration** and **Flashing light alarm duration** (1 to 15 minutes), and the **Siren alarm delay** and **Flashing light alarm delay** (0 to 180 seconds).

### Select

The select platform lets you choose between a set of predefined options. Select entities are added for the following devices:

- Outdoor Siren: a **Siren volume** select, letting you choose between reduced, medium, or loud
- Motion Detector II that supports it: a **Motion sensitivity** select, letting you choose between **high**, **medium**, or **low**. In YAML, the medium option is `middle`.
- Door/Window Contact II Plus: a **Vibration sensitivity** select, letting you choose between **very high**, **high**, **medium**, **low**, or **very low**. In YAML, the options are `very_high`, `high`, `medium`, `low`, and `very_low`.
- Smoke Detector that supports it: a **Smoke sensitivity** select, letting you choose between **high**, **medium**, or **low**. In YAML, the medium option is `middle`.
- Thermostat II and Room Thermostat II: a **Display orientation** select, letting you choose between **Normal** and **Rotated by 180°**, and a **Displayed temperature** select, letting you choose between **Set temperature** and **Measured**. In YAML, the display orientation options are `normal` and `reversed`, and the displayed temperature options are `setpoint` and `measured`.
- Smart Plug and Smart Plug Compact that support it: a **State after power outage** select, letting you choose between **Off**, **On**, or **Last state**. In YAML, the options are `off`, `on`, and `last_state`.
- Micromodule Relay that supports it: a **Switch type** select, letting you choose between **None**, **Push button**, **Rocker switch**, or **No switch**. In YAML, the options are `none`, `pushbutton`, `switch`, and `no_switch`.
- Thermostat II that supports it: a **Valve type** select (**normally closed** or **normally open**) and a **Heater type** select (**underfloor heating**, **underfloor heating low energy**, **radiator**, **passive convector**, **active convector**, or **central heating**).
- Room Thermostat II that supports it: a **Sensor connection** select, letting you choose how an external sensor on the terminal is used: **Not used**, **Floor sensor connected**, **Floor sensor used for regulation**, **Cable temperature sensor (without regulation)**, **Cable temperature sensor (with regulation)**, **Volt-free sensor connected**, **Potential-free contact**, or **Outdoor temperature sensor**. In YAML, the options are `not_connected`, `floor_sensor_connected`, `floor_sensor_used_for_regulation`, `floor_sensor_displayed`, `floor_sensor_displayed_and_used_for_regulation`, `volt_free_sensor_connected`, `volt_free_sensor_connected_and_used_for_operation`, and `outdoor_sensor_connected`.
- Micromodule Relay that supports it: an **Actuator type** select, letting you choose between **Normally closed**, **Normally open**, or **Unsupported**. In YAML, the options are `normally_closed`, `normally_open`, and `unsupported`.
- Micromodule Relay that supports it: an **Output mode** select, letting you choose between **Coupled**, **Disconnected on any key press**, **Disconnected on short press**, **Disconnected on long press**, or **Unsupported**. In YAML, the options are `attached`, `detached`, `detached_short_press`, `detached_long_press`, and `unsupported`.
- Motion Detector II that supports it: a **Sensitivity for alarm system** select and a **Sensitivity for other cases** select, each letting you choose between **High**, **Medium**, or **Low**. In YAML, the medium option is `middle`.
- Micromodule Dimmer that supports it: a **Dimmer phase control** select, letting you choose between **Trailing edge phase cut** and **Leading edge phase cut**. In YAML, the options are `trailing` and `leading`.
- Motion Detector II: an **Orientation light response time** select, letting you choose between **Long** and **Short**. In YAML, the options are `long` and `short`.
- A Motion Detector II, Micromodule Relay, Smart Plug, or Smart Plug Compact that advertises installation profiles gets a **Purpose of use** configuration select (for example **Standard** or **Outdoors**). Changing it reloads the integration, because a different profile can add or remove entities of the device.

### Sensors

The sensor platform allows you to monitor the states of your temperature, humidity, purity, air quality, power, energy, and valve motor status sensors. Sensor devices are added for each of the following devices:

- Thermostat
- Wall Thermostat
- Room Thermostat II
- Twinguard
- Motion Detector II
- Smart Plug
- Smart Plug Compact
- Light Switch
- Micromodule Light Control
- Micromodule Shutter Control
- Micromodule Blinds
- Shutter Control, Micromodule Shutter Control, and Micromodule Blinds: **Reference moving time top to bottom** and **Reference moving time bottom to top** diagnostic sensors.

Outdoor Sirens that support it also provide diagnostic **Siren battery**, **Siren power source** (**Battery**, **Solar**, **12 V**, **230 V**, or **Unknown**), and **Siren solar charging** (**Bad**, **Medium**, **Good**, or **Unknown**) sensors.

Smart Plug Compact, Micromodule Shutter Control, Micromodule Blinds, and Shutter Contact II devices also provide a communication quality sensor. Thermostats provide diagnostic valve position and valve motor status sensors; the legacy raw valve position sensor is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) because the valve entity provides the position directly.

Room Thermostat II devices provide a humidity sensor if the device supports it and a **Floor temperature** sensor if a floor sensor is connected.

Battery-powered devices also provide a diagnostic **Battery level** sensor (**OK**, **Low**, or **Critically low**; unknown if the device reports nothing). It is disabled by default because the **Battery** binary sensor already reports when the battery is low; [enable it](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) if you need the finer levels.

Room Climate Control devices provide diagnostic sensors for the next scheduled change: **Next setpoint temperature** (the target temperature), **Next setpoint change** (when it applies), and **Next operation mode** (**Auto** or **Manual**).

A Smart Plug or Smart Plug Compact in Mini-PV mode also provides an **Energy yield** sensor.

In addition, a single **Open doors and windows** sensor is added for the whole home, not tied to a specific device. Its state is the total number of currently open doors, windows, and other openings, with the name of each open item listed in the `open_doors`, `open_windows`, and `open_others` state attributes.

### Switches

The switch platform allows you to control your outlets, light switches, and select camera functions. Switches are added for each of the following devices:

- Light Switch
- Smart Plug
- Smart Plug Compact
- Camera Eyes
- Camera 360
- Camera Outdoor Gen2

Some devices also get an additional, device-specific switch. These are configuration entities, so they appear under the device's configuration controls rather than with the main controls:

- Camera Eyes: a **Camera light** switch to turn its built-in light on or off
- Camera 360: a **Notifications** switch to turn its notifications on or off
- Camera Eyes: a **Notifications** switch to turn its notifications on or off
- Outdoor Camera Gen2: **Ambient light** and **Front light** switches to turn its ambient light and front light on or off
- Motion Detector II: **Pet immunity**, and **Sabotage detection**
- Motion Detector II that supports it: **Automatic sensitivity**
- Door/Window Contact II Plus: **Vibration detection**
- Shutter Contact II: two **Break function** switches, one to exclude the contact from the intrusion alarm, and one to prevent that exclusion from expiring automatically
- Smoke Detector II: **Intrusion alarm**, to sound or clear its own alarm
- Thermostat that supports silent operation: **Whisper mode**
- Thermostat Gen2 or Room Thermostat 2 that supports this feature: **Humidity warning**
- Smart Plug or Smart Plug Compact that supports energy-saving mode: **Energy-saving mode**
- Twinguard that supports this feature: **Heartbeat**, which enables or disables its nightly self-test notification
- Micromodule Relay that supports switch configuration: **Swap inputs** and **Swap outputs**
- Smart Plug or Smart Plug Compact that supports this feature: **RCD warning**, which controls whether the Bosch Smart Home app warns that the residual current device (RCD) may trip when you switch off a plug connected to a mini PV system
- Smoke Detector or Twinguard that supports smoke sensitivity: **Pre-alarm**, which enables or disables the pre-alarm

### Update

The Bosch Smart Home Controller gets a **Software update** entity. It shows the installed and the available firmware version and lets you start the installation when an update is offered.

### Valve

The valve platform provides a diagnostic entity showing the current valve position of each Thermostat, from fully closed (0%) to fully open (100%).

## Bosch SHC automation examples

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when a door or window is left open

Get a reminder if a shutter contact stays open for too long, so an open window doesn't go unnoticed.

- **Trigger**: State changed
  - **Entity**: Front door (binary sensor)
  - **To**: On
  - **For at least**: `00:10:00`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The front door has been open for 10 minutes.`

{% details "YAML example for an open-door reminder" %}

{% example %}
automation: |
  alias: "Front door left open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door has been open for 10 minutes."
{% endexample %}

{% enddetails %}

### Automation: Close covers automatically at sunset

Combine the cover platform with a sun trigger to close your shutters as it gets dark.

- **Trigger**: Sunset
- **Action**: Close cover
  - **Target**: Living room shutter

{% details "YAML example for closing covers at sunset" %}

{% example %}
automation: |
  alias: "Close shutters at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_shutter
{% endexample %}

{% enddetails %}

## Data updates

The Bosch Smart Home Controller pushes state changes to Home Assistant as they happen, over a persistent local connection. This means entities update in near real time and Home Assistant doesn't need to regularly check in with the controller for most of them.

Camera-related switches and the **Open doors and windows** sensor are the exception: they're checked periodically instead, since the controller doesn't push their state changes.

If the connection to the controller drops, for example because of a network hiccup or a controller restart, Home Assistant reconnects automatically once the controller is reachable again.

## Known limitations

- The Bosch Smart Home Controller communicates with Home Assistant over the local network. The controller itself does not need to be reachable from the internet.
- Devices you pair with the controller after setting up the integration don't appear automatically. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select **Bosch SHC**, and select **Reload** to pick up new devices.
- If authentication with the controller fails, Home Assistant starts reauthentication so the controller can be registered again. If the controller's IP address changes and it is discovered through Zeroconf, Home Assistant updates the configured address automatically.

## Troubleshooting

### The integration can't connect to the controller

#### Symptom

Setup reports that Home Assistant cannot connect to the controller.

#### Description

Home Assistant cannot establish a connection to the Bosch Smart Home Controller over the local network.

#### Resolution

Make sure the controller is powered on and reachable from your Home Assistant instance over the local network. If you entered the address manually, verify that the IP address or hostname is correct.

### Setup fails with a pairing error

#### Symptom

Setup reports a pairing or registration error after entering the system password.

#### Description

The Bosch Smart Home Controller only accepts new client registrations while it is in pairing mode.

#### Resolution

Press and hold the button on the controller until the LED starts flashing, then try again.

### Setup fails with an authentication error

#### Symptom

Setup reports that authentication failed after entering the system password.

#### Description

Home Assistant could not authenticate with the Bosch Smart Home Controller using the provided credentials.

#### Resolution

Verify that you entered the system password configured for the Bosch Smart Home Controller. If an existing integration needs new credentials, follow the reauthentication flow shown by Home Assistant to register the controller again.

## Removing the integration

{% include integrations/remove_device_service.md %}

Removing the integration doesn't delete the client certificate and key files it created on your Home Assistant instance. If you no longer need them, remove them from the `bosch_shc` folder in your Home Assistant configuration directory.
