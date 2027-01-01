---
description: Instructions on how to set up SwitchBot Devices.
ha_release: 0.78
ha_domain: switchbot
works_with:
  - bluetooth
---

The **SwitchBot Bluetooth** {% term integration %} allows you to control SwitchBot [devices](https://www.switch-bot.com/) such as sensors, locks, shades, lights, plugs, robot vacuums, and hubs.

## How you can use this integration

The SwitchBot integration lets you do many things, such as switching devices on and off, changing device modes, monitoring sensor data and energy usage in the Home Assistant dashboards, and controlling device configurations manually or via automations.

## Prerequisites

To use this integration, it is required to have working [Bluetooth](/integrations/bluetooth) set up on the device running Home Assistant. A [SwitchBot Hub](https://switch-bot.com/pages/switchbot-hub-mini) is not required for this integration.

If you have multiple devices of the same type, you need to get the BTLE MAC address of your device to tell your devices apart. You can find the address for your device using the following steps:

1. Open the SwitchBot app.
2. Open device settings.
3. Click on "Device Info".
4. Write down the BTLE MAC address of your device.

Device names configured in the SwitchBot app are not transferred into Home Assistant.

Some SwitchBot devices need to be configured within the app before being controlled by Home Assistant, such as calibrating the cover open/close limits or pairing two covers to move together.

### Add mode

Before adding SwitchBot devices over Bluetooth, confirm whether your Bluetooth adapter is set to **Active** or **Passive** mode in the Bluetooth integration configuration.

- To open the Bluetooth integration settings, go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Integrations**, then find and open the **Bluetooth** integration to check the adapter mode.

- Active mode
  - Devices are normally discovered automatically.
  - If a device is not discovered automatically:
    - For devices with a physical button, press and hold the button to enter pairing mode.
    - For devices without a button, power-cycle the device to trigger pairing mode.
    - If the device still cannot be discovered, try syncing devices from your SwitchBot account by selecting  the **SwitchBot** integration and signing in.

- Passive mode
  - Devices cannot be discovered via local Bluetooth scanning and must be synchronized through your SwitchBot account.
  - To sync devices from your account, go to {% my integrations title="**Settings** > **Devices & services**" %}, open **Integrations**, select **SwitchBot**, select  the integration to open the login window, and sign in. If the local Bluetooth scan detects devices that are linked to your SwitchBot account and within range, you can add them after signing in.

When signing in, select **Sign in with SwitchBot OAuth (recommended)**. Home Assistant opens the SwitchBot authorization page. After you authorize access, Home Assistant downloads device information to help discover supported Bluetooth devices. The OAuth token is used only during setup and is not saved.

If you still cannot add a device, make sure it is powered on, within Bluetooth range, and not connected to another app. If necessary, follow the manufacturer's reset instructions or consult SwitchBot support.

### Adding encrypted SwitchBot devices

Some types of the SwitchBot devices are encrypted for improved security. More types and models will be added as encrypted devices in the future.

An encrypted SwitchBot device can be set up in Home Assistant in three different ways. You can authorize Home Assistant with SwitchBot OAuth, enter your SwitchBot username and password, or enter the key ID and encryption key manually.

#### SwitchBot OAuth (recommended)

Select **Sign in with SwitchBot OAuth (recommended)** to open the SwitchBot authorization page. After you authorize access, Home Assistant imports the encryption key for the device. The OAuth token is used only during setup and is not saved.

#### SwitchBot username and password

Using this option, you can provide your SwitchBot account login credentials, and Home Assistant imports the appropriate encryption key from your account. Your username and password are used only during setup and are not saved.

{% configuration_basic %}
Username:
  description: SwitchBot account username
Password:
  description: SwitchBot account password
{% endconfiguration_basic %}

{% important %}
Signing in with a username and password does not support single sign-on accounts, such as **Sign in with Google**. Use SwitchBot OAuth for these accounts.
{% endimportant %}

#### Enter the lock encryption key manually

This option is for those that would rather obtain the encryption key themselves, and/or want to know exactly where and how are their account credentials used.

{% configuration_basic %}
Key ID:
  description: Locks' encryption key ID
Encryption key:
  description: Locks' encryption key
{% endconfiguration_basic %}

For instructions on how to obtain the encryption key, see README in [PySwitchbot](https://github.com/Danielhiversen/pySwitchbot#obtaining-locks-encryption-key) project.

{% include integrations/config_flow.md %}

## Works with Home Assistant certified devices

SwitchBot is committed to making sure their products are up-to-date and ready to use in Home Assistant. The following devices are certified for Bluetooth. To see the list of SwitchBot Matter-certified devices, visit the [SwitchBot Matter](/integrations/switchbot_matter/) page.

{% include integrations/device_list.html brand="SwitchBot" protocol="Bluetooth" %}

## Other supported devices

In addition to the certified devices, the following devices are also supported:

### Plugs and switches

- [Bot (WoHand)](https://switch-bot.com/pages/switchbot-bot)
- [Plug Mini (WoPlug)](https://www.switch-bot.com/products/switchbot-plug-mini)
- [Plug Mini (HomeKit Enabled)](https://www.switch-bot.com/products/switchbot-plug-mini-homekit-enabled)
- [Relay Switch 1](https://www.switch-bot.com/products/switchbot-relay-switch-1)
- [Relay Switch 1PM](https://www.switch-bot.com/products/switchbot-relay-switch-1pm)
- [Plug Mini EU](https://www.switch-bot.com/products/switchbot-plug-mini-eu)
- Plug Mini IT (W1197)
- Outdoor Plug EU (W1186)
- [Relay Switch 2PM](https://www.switch-bot.com/products/switchbot-relay-switch-2pm)

### Cover

- [Curtain (WoCurtain)](https://switch-bot.com/pages/switchbot-curtain) (version 1 & 2)
- [Blind Tilt (WoBlindTilt)](https://switch-bot.com/pages/switchbot-blind-tilt)
- [Garage Door Opener](https://www.switch-bot.com/products/switchbot-garage-door-opener)

### Lights

- [Color Bulb (WoBulb)](https://switch-bot.com/pages/switchbot-color-bulb)
- [Light Strip (WoStrip)](https://www.switchbot.jp/products/switchbot-strip-light)
- [Smart Ceiling Light (WoCeiling)](https://www.switchbot.jp/products/switchbot-ceiling-light)
- [Strip Light 3](https://www.switch-bot.com/products/switchbot-led-strip-light-3)
- [Floor Lamp](https://www.switch-bot.com/products/switchbot-floor-lamp)
- [RGBICWW Strip Light](https://www.switch-bot.com/products/switchbot-rgbicww-strip-light)
- [RGBICWW Floor Lamp](https://www.switch-bot.com/products/switchbot-rgbicww-floor-lamp)
- RGBIC Neon Rope Light
- RGBIC Neon Wire Rope Light
- RGBICWW Light Bars
- [Permanent Outdoor Light](https://www.switch-bot.com/products/switchbot-permanent-outdoor-light)
- [Candle Warmer Lamp](https://www.switch-bot.com/products/switchbot-candle-warmer-lamp)

### Locks

- [Lock (WoLock)](https://switch-bot.com/pages/switchbot-lock)
- [Lock Lite (WoLockLite)](https://www.switchbot.jp/products/switchbot-lock-lite)
- Lock Ultra Max
- Lock Vision
- Lock Vision Pro
- Lock Pro Wifi
- Lock Nano

### Humidifiers

- [Humidifier (WoHumi)](https://www.switchbot.jp/products/switchbot-smart-humidifier)
- [Evaporative Humidifier](https://www.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill)

### Sensors

- [Meter Plus (WoSensorTH)](https://switch-bot.com/pages/switchbot-meter-plus)
- [Motion Sensor (WoPresence)](https://switch-bot.com/pages/switchbot-motion-sensor)
- [Remote (WoRemote)](https://www.switch-bot.com/products/switchbot-remote) (currently only supports battery level monitoring)
- [Climate Panel](https://www.switch-bot.com/products/switchbot-home-climate-panel) (currently only supports retrieving sensor data, does not yet support device control)
- [Presence Sensor](https://www.switch-bot.com/products/switchbot-presence-sensor)
- [Weather Station](https://www.switch-bot.com/products/switchbot-outdoor-weather-station) (currently only supports retrieving sensor data)

### Hubs

- [Hub 2 (WoHub2)](https://switch-bot.com/pages/switchbot-hub-2) (currently only supports retrieving sensor data, does not yet support device control)
- [Hub Mini Matter Enabled](https://www.switch-bot.com/products/switchbot-hub-mini-matter-enabled)(currently only supports retrieving sensor data, does not yet support device control)
- [Hub 3 (WoHub3)](https://www.switch-bot.com/products/switchbot-hub-3)(currently only supports retrieving sensor data, does not yet support device control)
- Hub 4 (W1213), sensor data only


### Fans

- [Circulator Fan](https://www.switch-bot.com/products/switchbot-battery-circulator-fan)
- [Circulator Fan Pro](https://www.switch-bot.com/products/switchbot-battery-circulator-fan-2-pro)
- Standing Fan (FAN2)

### Vacuums
- [K10+](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10)
- [K10+ Pro](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10-pro)
- [K10+ Pro Combo](https://www.switch-bot.com/products/switchbot-k10-pro-combo)
- [K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)
- [K20](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k20-pro)
- [S10](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s10)
- [S20](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20)

### Climates

- [Smart Radiator Thermostat](https://www.switch-bot.com/products/switchbot-smart-radiator-thermostat)

### Buttons

- [Art Frame](https://www.switch-bot.com/products/switchbot-ai-art-frame)
- Art Frame 2 (W1176)
- E Ink Photo Magnet (W1218)

### Keypads

- [Keypad Touch](https://www.switch-bot.com/products/switchbot-keypad) (currently only supports battery level monitoring)
- [Keypad Vision](https://www.switch-bot.com/products/switchbot-keypad-vision)
- [Keypad Vision Pro](https://www.switch-bot.com/products/switchbot-keypad-vision-pro)

## Supported functionality

### Common

#### Options
- `Retry count`: How many times to retry sending commands to your SwitchBot devices.

#### Attributes
- `last_run_success`: Returns `true` if the last action sent to the SwitchBot succeeded. This attribute is useful for error trapping when Bluetooth connectivity is intermittent. If `false`, see [the Home Assistant logs](/integrations/logger/#viewing-logs) for specific error messages.

### Plugs and switches

Switch entities are added for Bot, Plug Mini, and Relay Switch. A Bot can be added as a button entity instead. See the [Bot](#bot) options.

#### Bot

Password protection: You can set a device password in the SwitchBot app to prevent people nearby take control of your device. When a password is set, you need to enter the correct password to add it to the integrations.

Features:

- turn on or off
- press
- get battery level

Attributes:
- `Switch mode`: Specifies the mode of the device. If `true`, the device is in Pull/Retract mode for toggle switches otherwise the device is in momentary switch mode.

Options:

By default, the Bot is added as a switch entity. A Bot in press mode (momentary switch mode) has no on/off state, so the switch only shows the last command that was sent. For such a Bot, you can use a button entity that presses the Bot instead of the switch entity.

1. To use a button instead of a switch, go to {% my integrations title="**Settings** > **Devices & services**" %} and select **SwitchBot Bluetooth**.
2. Under **Integration entries**, find the Bot and select **Configure**.
3. In the **Options** dialog, enable **Use a button instead of a switch**. This option is disabled by default.

After you save the options, the integration reloads and the Bot has a button entity instead of a switch entity. The switch entity and the **Reverse on/off directions** entity are removed. Disabling the option removes the button entity and adds both entities again.

##### Reverse on/off directions

The **Reverse on/off directions** configuration switch changes the direction the Bot uses for on and off commands.
The setting is saved on the Bot itself. It doesn't just change how Home Assistant shows the state.

This entity is disabled by default.
To use it, [enable the entity](/common-tasks/general/#enabling-or-disabling-entities) for your Bot.
Turn it on to enable reversed directions, or off to restore normal directions.
If the Bot moves your switch the wrong way for on/off, turn this setting on.
Turn it off to go back to the default direction.

Changing this setting uses local Bluetooth and does not require the SwitchBot app, a hub, or a device reset.
The Bot's current operating mode and strength are preserved.
This setting is only available when the Bot is in switch mode (Pull/Retract mode). In momentary switch mode, the entity is unavailable.

#### Plug Mini

Features:

- turn on or off
- get power consumption readings

#### Plug Mini EU and IT

This is an encrypted device.

Features:

- turn on or off
- get power
- get voltage
- get current
- get electricity consumption

#### Outdoor Plug EU

This is an encrypted device with one switch and separate consumption and production measurements.

Features:

- Turn on or off
- Monitor voltage
- Monitor consumption current, power, and energy
- Monitor production current, power, and energy

#### Relay Switch 1

This is an encrypted device.

Features:

- turn on or off

#### Relay Switch 1PM

This is an encrypted device.

Features:

- turn on or off
- get power
- get voltage
- get current
- get electricity consumption

#### Relay Switch 2PM

This is an encrypted device, and it has two switch channels, you can set them independently.

Features:

- turn on or off
- get power
- get voltage
- get current
- get electricity consumption

### Cover

Cover entities are added for Curtain, Curtain 3, Blind Tilt, Roller Shade, and Garage Door Opener.

#### Curtain

Features:

- open/close/pause
- set position
- get position
- get light level
- get battery level
- get calibration state

#### Curtain 3

Features:

- open/close/pause
- set position
- get position
- get light level
- get battery level
- get calibration state
- set curtain movement speed

Curtain movement speed is configured from the device options. Curtain movement speed is primarily designed for Curtain 3 models. Older Curtain models may ignore the setting.

1. To set **Curtain movement speed**, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the SwitchBot integration and select the curtain device you want to configure.
3. Select **Configure** for that device.
4. In the **Options** dialog, set **Curtain movement speed** to a number between 0-255. The default is 255.

#### Blind Tilt

Features:

- close up/close down/pause
- set position
- get position
- get light level
- get battery level
- get calibration state

The blind tilt is exposed as a cover entity with control of the tilt position only:

| Tilt Position | Blind State |
| ------------- | ----------- |
| 100%          | Closed Up   |
| 50%           | Fully Open  |
| 0%            | Closed Down |

The close button will close the blinds to the closest closed position (either 0% or 100%), and defaults to closing down if the blinds are fully open. Because Home Assistant believes 100% is open, the default cards will disable the open button when the tilt is at 100%, but the action will still work and open the blind to 50%.

##### Simple cover template entity

Some integrations may expose your SwitchBot Blind Tilt to other actions which expect that 100% is open and 0% is fully closed. Using a [Cover Template](/integrations/template/#cover), a proxy entity can be created which will be open at 100% and closed at 0%. This template entity is limited to closing in one direction.

In this example, replace `cover.example_blinds` with the entity ID of your Blind Tilt.

```yaml
# Example configuration.yaml entry
template:
  - cover:
      - name: "Example blinds (simple down)"
        device_class: blind
        availability: "{{ has_value('cover.example_blinds') }}"
        open_cover:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: 50
        close_cover:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: 0
        # 0% and 100% tilt are both closed, 50% tilt is fully open
        position: >
          {% set tilt = state_attr('cover.example_blinds',
                                   'current_tilt_position') | int(0) %}
          {{ 100 - (tilt - 50) | abs * 2 }}
        set_cover_position:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.example_blinds
            data:
              tilt_position: "{{ position / 2 }}"
```

The `position` template shows both closed tilt positions as closed, so the template cover stays between 0% and 100%. The `position` variable in `set_cover_position` only exists while Home Assistant sets the position of the template cover. If you test this template in the template editor, it shows an error that `position` is undefined. This is expected.

#### Roller Shade
The Roller Shade is exposed as a cover entity with control of the position only:

| position | Roller Shade state |
| -------- | ------------------ |
| <=20%    | Open               |
| >20%     | Close              |

Features:

- open/close/pause
- set position
- get position
- get battery level
- select motor speed

The Roller Shade supports two motor speeds, which can be selected each time the shade is opened, closed, or moved to a position:

| Speed         | Description                                          |
| ------------- | ---------------------------------------------------- |
| `performance` | Moves the shade at full speed. This is the default.  |
| `quiet`       | Reduces motor noise, at the cost of slower movement. |

To use a speed other than the default, set the **Speed** option on the [Open cover](/actions/cover.open_cover/), [Close cover](/actions/cover.close_cover/), or [Set cover position](/actions/cover.set_cover_position/) action:

```yaml
action: cover.close_cover
target:
  entity_id: cover.roller_shade
data:
  speed: quiet
```

#### Garage Door Opener

Features:

- open/close

### Sensors

Sensor entities are added for thermometer and hygrometer devices, motion sensor, contact sensor, leak sensor, presence sensor, remote button, and climate panel.

#### Meter

Features:

- get temperature
- get humidity
- get battery level

#### Meter Plus

Features:

- get temperature
- get humidity
- get battery level

#### Indoor/Outdoor Meter

Features:

- get temperature
- get humidity
- get battery level

#### Meter Pro

Features:

- get temperature
- get humidity
- get battery level

#### Meter Pro CO2 Monitor

Features:

- get temperature
- get humidity
- get carbon dioxide
- get battery level
- set display time format (12h/24h)
- set display time offset
- sync the device date and time with Home Assistant

{% details "Setting display time offset" %} 

**Display time offset** entity shifts the time shown on the device display without altering the device's internal timekeeping. The offset can be negative and it is applied independently: for example, pressing the **Sync date and time** button will update the internal clock to match Home Assistant but will not change or reset your custom offset. This allows you to maintain a specific time offset while still using automations to prevent hardware time drift.

{% enddetails %}

{% details "Syncing the device date and time with Home Assistant automatically" %} 

The integration adds a **Sync date and time** button to the device's details page. You can set up your own automation that triggers that button regularly. That helps to mitigate the time drift on the device. For an example, see the [automation that syncs the date and time every night](#automation-syncing-the-date-and-time-every-night).
{% enddetails %}

#### Contact Sensor

Features:

- open or closed state
- motion detection state
- get battery level

#### Motion Sensor

Features:

- motion detection state
- get battery level

#### Presence Sensor

Note: Device battery data is stored in service data, not broadcast. This data can only be retrieved when Bluetooth is in active mode.

Feature

- get light level
- get battery
- get occupancy state

#### Water Leak Detector

This is an encrypted device.

Features:

- leak or dry state
- get battery level

#### Remote

Features:
- get battery level

#### Climate Panel

This is an encrypted device.

Features:

- get temperature
- get humidity
- get battery
- motion detection state
- light detection state
- on button press event
- off button press event

#### Keypad Touch

Home Assistant can't identify the keypad model, so it labels the Keypad Touch as **Keypad**, followed by the last characters of its Bluetooth address. For example, **Keypad EEFF**.
You don't need an encryption key for this device.

Features:

- get battery level

#### Keypad Vision (Pro)

This is an encrypted device. For testing, you can execute the actions that this device supports individually within the development tools.

Note: Users need to bind the device to the lock before the doorbell event can be triggered.

Features:
- get battery
- get tamper alarm
- get doorbell event

This device supports the [Add password](/actions/switchbot.add_password/) action.

### Lights

Light entities are added for Color Bulb, LED Strip Light, and Ceiling Light.

#### Ceiling Light

Features:

- turn on or off
- change brightness
- change color temperature

#### Color Bulb

Features:
- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### LED Strip Light

Features:

- turn on or off
- change brightness
- change color
- set effect

#### Strip Light 3

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### Floor Lamp

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### RGBICWW Strip Light

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### RGBICWW Floor Lamp

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### RGBIC Neon Rope Light and RGBIC Neon Wire Rope Light

These are encrypted devices. To set them up, follow [Adding encrypted SwitchBot devices](#adding-encrypted-switchbot-devices).

Features:

- Turn on or off
- Change brightness
- Change color
- Set effect

#### RGBICWW Light Bars

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### Permanent Outdoor Light

This is an encrypted device.

Features:

- turn on or off
- change brightness
- change color temperature
- change color
- set effect

#### Candle Warmer Lamp

This is an encrypted device.

Features:

- turn on or off
- change brightness

### Locks

Note: The integration currently only uses the primary lock state; in dual lock mode, not all things might work properly.

#### Lock Nano

This is an encrypted device. To set it up, follow [Adding encrypted SwitchBot devices](#adding-encrypted-switchbot-devices).

Lock Nano supports locking, unlocking, battery level, charging status, calibration status, the auto-lock paused status, and the unlocked timeout alarm. Its Bluetooth advertisements do not provide door open or closed status, so this model has no door sensor entity.

#### Lock

This is an encrypted device.

Features:

- Lock or unlock
- open or closed state
- auto-lock paused state
- calibration state
- get battery level

Options:

1. To enable nightlatch operation mode, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Under **Integration entries**, find the lock and select **Configure**.
3. In the **Options** dialog, configure the nightlatch operation mode.

#### Lock Pro (Wifi)

This is an encrypted device.

Features:

- Lock or unlock
- open or closed state
- auto-lock paused state
- calibration state
- get battery level

Options:

1. To enable nightlatch operation mode, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Under **Integration entries**, find the lock and select **Configure**.
3. In the **Options** dialog, configure the nightlatch operation mode.



#### Lock Ultra

This is an encrypted device. Half-lock is supported only on European Union (EU) models. To use it, you need to enable nightlatch operation mode. See the Options section below.

Features:

- Lock or unlock
- open or closed state
- auto-lock paused state
- calibration state
- get battery level
- half-lock
- enable or disable the Quick Key button
- set the Quick Key function (lock and unlock, lock only, unlock only)
- set the Quick Key trigger (single press or double press)

{% details "Quick Key settings" %}

The Quick Key is the physical button on the lock. The integration adds a **Quick Key** switch, a **Quick Key function** select, and a **Quick Key trigger** select. These settings can only be read over a Bluetooth connection, so the entities are disabled by default. After you enable them, they are read once after Home Assistant starts and then once a week, and again right after you change a setting. If the lock does not apply a change, Home Assistant shows an error. The raw setting, as the lock reports it, is included in the integration's [diagnostics](/integrations/diagnostics/).

{% enddetails %}

Options:

1. To enable nightlatch operation mode, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Under **Integration entries**, find the lock and select **Configure**.
3. In the **Options** dialog, configure the nightlatch operation mode.

#### Lock Ultra Max

This is an encrypted device. To set it up, follow [Adding encrypted SwitchBot devices](#adding-encrypted-switchbot-devices).

Features:

- Lock or unlock
- View the door open or closed state
- View the battery level

Options:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **SwitchBot Bluetooth**.
2. Find the lock and select the cogwheel {% icon "mdi:cog-outline" %}.
3. If your lock uses nightlatch operation mode, but Home Assistant does not detect it, turn on **Force Nightlatch operation mode**.
   - Result: Unlocking the lock no longer pulls back the latch. To also pull back the latch, use the [Open lock](/actions/lock.open/) action.
4. Select **Submit**.

#### Lock Lite

This is an encrypted device.

Features:

- Lock or unlock
- calibration state
- get battery level

#### Lock Vision

This is an encrypted device.

Features:

- Lock or unlock
- calibration state
- get battery level

Options:

1. To enable nightlatch operation mode, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Under **Integration entries**, find the lock and select **Configure**.
3. In the **Options** dialog, configure the nightlatch operation mode.

#### Lock Vision Pro

This is an encrypted device.

Features:

- Lock or unlock
- open or closed state
- auto-lock paused state
- calibration state
- get battery level

Options:

1. To enable nightlatch operation mode, go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Under **Integration entries**, find the lock and select **Configure**.
3. In the **Options** dialog, configure the nightlatch operation mode.

### Hubs

Some of the hubs can be served as a bridge while the sensor data can be retrieved via Bluetooth connection. Hub 2 displays temperature and humidity through a sensor cable. Without a digital display, Hub Mini Matter Enabled can also read from a sensor cable.

#### Hub 2

Features:

- get temperature
- get humidity
- get light level

#### Hub Mini Matter Enabled

Features:

- get temperature
- get humidity

#### Hub3

Features:

- get temperature
- get humidity
- get light level
- motion detection state

#### Hub4

Features:

- get temperature
- get humidity
- get light level (a level from 1 to 20, not a value in lux)
- motion detection state

### Fans

Fan entities are added for Battery Circulator Fan/Circulator Fan, Circulator Fan Pro, and Standing Fan.

#### Battery Circulator Fan/Circulator Fan

Features:
- turn on
- turn off
- set speed
- set mode
- oscillate left and right
- get battery level (Battery Circulator Fan only)

#### Circulator Fan Pro

This is an encrypted device. To set it up, follow [Adding encrypted SwitchBot devices](#adding-encrypted-switchbot-devices).

The Circulator Fan Pro combines a fan with a built-in night light. It adds the following entities:

- A fan that supports turning on or off, setting the speed, setting the mode (including hurricane), and oscillating.
- A light for the two-level (high and low) night light.
- A switch for vertical oscillation.
- A sensor for the battery level.

#### Standing Fan

Features:

- Turn on or off
- Set speed
- Set mode (Normal, Natural, Sleep, Baby, or Custom Natural)
- Control horizontal and vertical oscillation
- Set horizontal and vertical oscillation angles (30°, 60°, or 90°)
- Set the night light level (Off, Level 1, or Level 2)
- View the battery level

### Air Purifiers

Fan entities are added for Air Purifier, and Air Purifier Table.

The **Filter usage** diagnostic sensor shows the number of hours the filter has been used, as reported by the device.

After replacing the filter, use the **Reset filter usage** button under **Configuration** on the device page to reset the device counter. The sensor reports zero after the device confirms the reset.

Air purifier currently supports three speed levels, which you can adjust by setting the mode.

Note: Air purifiers are available as a US model and a JP model. When the light sensor is activated, turning the light on or off deactivates it.

#### Air Purifier

This is an encrypted device.

Features:

- turn on/off device
- turn on/off LED
- turn on/off child lock
- turn on/off light sensor
- set fan mode
- set fan speed
- set LED RGB
- set LED brightness
- get air quality level
- get filter usage in hours
- reset filter usage after replacing the filter
- get PM2.5 value (US model only). Concentration of fine particulate matter (PM2.5) in the air, measured in µg/m³.

#### Air Purifier Table

This is an encrypted device.

Features:

- turn on/off device
- turn on/off LED
- turn on/off child lock
- turn on/off wireless charging
- turn on/off light sensor
- set fan mode
- set fan speed
- set LED RGB
- set LED brightness
- get air quality level
- get filter usage in hours
- reset filter usage after replacing the filter
- get PM2.5 value (US model only). Concentration of fine particulate matter (PM2.5) in the air, measured in µg/m³.

### Vacuums

Vacuum entities are added for K10+, K10+ Pro, K10+ Pro Combo, K20, S10, K11+, S20.

Features:
- get states, including `cleaning`, `docked`, `idle`, `paused`, `returning`, and `error`; refer to Known limitations for more details
- start
- return to base
- get battery

### Humidifiers

Humidifier entities are added for Humidifier and  Evaporative Humidifier.

#### Humidifier

Features:

- turn on
- turn off
- set mode
- set humidity

#### Evaporative Humidifier

This is an encrypted device.
Note: Not all modes support unless you bind the temperature and humidity sensor.

Features:

- turn on
- turn off
- set mode
- set humidity

### Climates

climate entities are added for smart radiator thermostat

This is an encrypted device.

Features:

- turn on
- turn off
- set mode
- set target temperature

### Buttons

A Bot can also be added as a button entity. See the [Bot](#bot) options.

Art Frame, Art Frame 2, and E Ink Photo Magnet provide buttons to display the next, previous, or a random image.

These are encrypted devices.

Add images in the SwitchBot app before using the image buttons. For Art Frame 2 and E Ink Photo Magnet, the random image button selects from stored user images.

Features:
- next image
- previous image
- random image

{% include integrations/actions.md %}

## SwitchBot Bluetooth automation examples

You can create all sort of automations using sensors as triggers and switches, shades, and lights as actions.

- Turn on or turn off lights and switches when motion is detected.
- Turn on or turn off the Bot to control a fan, AC remote, or circulator when temperature or humidity are too low.
- Close the curtain when the temperature is too high.
- Turn off Relay Switch when power consumption is too high.
- Change the color of LED Strip Lights or Color Bulb or turn on the circulator using Bot or Relay Switch if carbon dioxide is too high.

Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Syncing the date and time every night

Press the **Sync date and time** button of your Meter Pro CO2 every night at 03:00. Syncing at night also puts the time right after a daylight saving time change.

- **Trigger**: Time
  - **At time**: `03:00`
- **Action**: Press button
  - **Target**: Your Meter Pro CO2 Sync date and time (`button.meter_pro_co2_sync_date_and_time`)

{% details "YAML example for syncing the date and time every night" %}

Replace the entity ID with the one of the **Sync date and time** button of your Meter Pro CO2. The entity ID starts with the name of your device.

{% example %}
automation: |
  alias: "Daily SwitchBot CO2 time sync"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.meter_pro_co2_sync_date_and_time
{% endexample %}

{% enddetails %}

## Data updates

SwitchBot devices use a [​​local push](/docs/configuration/iot-class/#local-push)​​ strategy to maintain real-time status updates. When devices detect state changes, they actively push updates to Home Assistant for immediate synchronization. For user-initiated actions through Home Assistant (for example, when turning a device on/off), the integration performs an additional proactive status fetch to ensure instant confirmation of the new state.
The integration connects locally to the devices without going via the SwitchBot Cloud.

The Bot's **Reverse on/off directions** setting is not included in its regular Bluetooth advertisements.
When the entity is enabled, Home Assistant reads the setting after startup and then once a week.
When you change the setting from Home Assistant, the new value shows right away.
If you change it elsewhere, like in the SwitchBot app, the new value may not appear until the next weekly update.

## Known limitations

### Slow connection times

Move the device closer, or replace the Bluetooth adapter with a faster one. See [Improving connection times](/connectivity/bluetooth/#improving-connection-times) for more information.

### Device names not synced

Device names configured in the SwitchBot app are not transferred into Home Assistant.

### Battery level

Due to firmware limitations, early models such as **Lock** and **Lock Lite** report the battery level in coarse ranges rather than an exact value:

- < 10 %  → 10  
- 10 % – 20 % → 20  
- 20 % – 60 % → 60  
- ≥ 60 % → 100

Refer to the latest version of the [OpenAPI doc](https://github.com/OpenWonderLabs/SwitchBotAPI) for precise definitions.

### Lock state

The integration currently only uses the primary lock state; in dual lock mode, not all things might work properly.

### Vacuum state

For robot vacuum K10+ and K10+ Pro, due to firmware implementation, it only returns these states, `cleaning` and `docked`

## Troubleshooting

The SwitchBot integration will automatically discover devices once the [Bluetooth](/integrations/bluetooth) integration is enabled and functional.

{% details "Config flow could not be loaded" %}
Possible custom integration conflict, using a different version of PySwitchbot; Try uninstalling the custom integration.
{% enddetails %}

{% details "No unconfigured devices found" %}
Make sure your devices are powered on and are in range.
{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
