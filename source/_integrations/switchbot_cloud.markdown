---
description: Instructions on how to set up SwitchBot Devices.
ha_release: '2023.10'
ha_domain: switchbot_cloud
---

The **SwitchBot Cloud** {% term integration %} allows you to control SwitchBot [devices](https://www.switch-bot.com/) connected through the SwitchBot hub.

## Prerequisites

To use this integration, you will need at least a SwitchBot Hub and a SwitchBot account to get a token and secret key from the SwitchBot mobile app in **Profiles** > **Preferences** > **About** > **Developer Options**. If you don't see developer options, tap the version number 10 times. See also [SwitchBot's blog](https://blog.switch-bot.com/switchbot-x-home-assistant-the-official-setup-tips-guide-you-asked-for-3/#cloud-integration) for more information specific to the app.

Device names configured in the SwitchBot app are transferred into Home Assistant.

{% include integrations/config_flow.md %}


## Supported devices

### Plugs and switches

- [Bot (WoHand)](https://switch-bot.com/pages/switchbot-bot)
- [Relay Switch 2PM](https://www.switch-bot.com/products/switchbot-relay-switch-2pm)
- [Relay Switch 1](https://www.switch-bot.com/products/switchbot-relay-switch-1)
- [Relay Switch 1PM](https://www.switch-bot.com/products/switchbot-relay-switch-1pm)
- [Plug Mini (WoPlug)](https://www.switch-bot.com/products/switchbot-plug-mini)
- [Plug Mini (HomeKit Enabled)](https://www.switch-bot.com/products/switchbot-plug-mini-homekit-enabled)
- [Plug Mini (EU)](https://www.switch-bot.com/products/switchbot-plug-mini-eu)
- Plug (Wi-Fi only, only available in Japan)

### Cover

- [Curtain (WoCurtain)](https://switch-bot.com/pages/switchbot-curtain) (version 1 & 2)
- [Curtain 3 (WoCtn3)](https://switch-bot.com/pages/switchbot-curtain-3)
- Curtain 4
- [Blind Tilt (WoBlindTilt)](https://switch-bot.com/pages/switchbot-blind-tilt)
- [Roller Shade](https://www.switch-bot.com/products/switchbot-roller-shade)
- [Garage Door Opener](https://www.switch-bot.com/products/switchbot-garage-door-opener)

### Lights

- [LED Strip Light 3](https://www.switch-bot.com/products/switchbot-led-strip-light-3)
- [Floor Lamp](https://www.switch-bot.com/products/switchbot-floor-lamp)
- [Color Bulb (WoBulb)](https://switch-bot.com/pages/switchbot-color-bulb)
- [Light Strip (WoStrip)](https://www.switchbot.jp/products/switchbot-strip-light)
- [RGBICWW Floor Lamp](https://www.switch-bot.com/products/switchbot-rgbicww-floor-lamp)
- [RGBICWW Strip Light](https://www.switch-bot.com/products/switchbot-rgbicww-strip-light)
- [Ceiling Light / Ceiling Light Pro](https://www.switchbot.jp/pages/switchbot-ceiling-light) (Japan only)
- [RGBICWW Ceiling Light](https://www.switch-bot.com/products/switchbot-rgbicww-ceiling-light)
- [RGBIC Neon Rope Light](https://www.switch-bot.com/products/switchbot-rgbic-neon-rope-light)
- [RGBIC Neon Wire Rope Light](https://www.switch-bot.com/products/switchbot-rgbic-neon-wire-rope-light)
- [Candle Warmer Lamp](https://www.switch-bot.com/products/switchbot-candle-warmer-lamp)
- Permanent Outdoor Lights

### Locks

- [Lock (WoLock)](https://switch-bot.com/pages/switchbot-lock)
- [Lock Pro (WoLockPro)](https://www.switch-bot.com/pages/switchbot-lock-pro)
- Lock Pro Wifi
- Lock Lite
- Lock Nano
- UWB Lock
- [Lock Ultra](https://www.switch-bot.com/products/switchbot-lock-ultra)
- [Lock Ultra Max](https://www.switch-bot.com/products/switchbot-lock-ultra-max)
- [Lock Vision](https://www.switch-bot.com/products/switchbot-lock-ultra-vision-combo)
- [Lock Vision Pro](https://www.switch-bot.com/products/switchbot-lock-ultra-vision-pro-combo)

### Sensors

- [Meter](https://switch-bot.com/pages/switchbot-meter)
- [Meter Plus](https://switch-bot.com/pages/switchbot-meter-plus)
- [Indoor/Outdoor Meter (WoIOSensorTH)](https://switch-bot.com/pages/switchbot-indoor-outdoor-thermo-hygrometer) 
- [Meter Pro](https://www.switch-bot.com/products/switchbot-meter-pro)
- [Meter Pro CO2 Monitor](https://www.switch-bot.com/products/switchbot-meter-pro-co2-monitor)
- [Contact Sensor](https://www.switch-bot.com/products/contact-sensor)
- [Motion Sensor](https://www.switch-bot.com/products/motion-sensor)
- [Water Leak Detector](https://www.switch-bot.com/products/switchbot-water-leak-detector)
- [Climate Panel](https://www.switch-bot.com/products/switchbot-home-climate-panel)
- [Presence Sensor](https://www.switch-bot.com/products/switchbot-presence-sensor)
- Weather Station
- [Keypad Touch](https://www.switch-bot.com/products/switchbot-keypad)
- [Keypad Vision](https://www.switch-bot.com/products/switchbot-keypad-vision)
- [Keypad Vision Pro](https://www.switch-bot.com/products/switchbot-keypad-vision-pro)

### Hubs

- [Hub 2 (WoHub2)](https://switch-bot.com/pages/switchbot-hub-2) (currently only supports retrieving sensor data, does not yet support device control)
- [Hub 3](https://www.switch-bot.com/products/switchbot-hub-3) (currently only supports retrieving sensor data, does not yet support device control)
- [Hub 4](https://www.switch-bot.com/products/switchbot-hub-4) (supports retrieving sensor data)
- IR appliances exposed through the different hubs:
  - ON/OFF for all appliance types except for *Others*
  - Change temperature and mode for *Air Conditioner*
  
### Humidifiers

- [Humidifier (WoHumi)](https://www.switchbot.jp/products/switchbot-smart-humidifier)
- [Evaporative Humidifier](https://www.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill)

### Vacuums

- [K10+](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10)
- [K10+ Pro](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10-pro)
- [K10+ Pro Combo](https://www.switch-bot.com/products/switchbot-k10-pro-combo)
- [K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)
- [K11+ Pro](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11-pro)
- [K20+ Pro](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k20-pro)
- [S20](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20)
- [S10](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s10)
- [S1](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner?&variant=41850919420079)
- [S1 Plus](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner)

### Fans

- [Circulator Fan](https://www.switch-bot.com/products/switchbot-battery-circulator-fan)
- Battery Circulator Fan
- Battery Circulator Fan 2 Pro
- [Standing Fan](https://www.switch-bot.com/products/switchbot-standing-circulator-fan)
- [Air Purifier](https://www.switch-bot.com/products/switchbot-air-purifier)
- [Air Purifier Table](https://www.switch-bot.com/products/switchbot-air-purifier-table)

### Climate

- [Smart Radiator Thermostat](https://www.switch-bot.com/products/switchbot-smart-radiator-thermostat)

### Image

- [AI Art Frame](https://www.switch-bot.com/products/switchbot-ai-art-frame)

## Supported functionality

### Plugs and switches

#### Bot

Features:
- act as a button in `pressMode`
- act as a switch in `switchMode`
- expose two buttons, **Mode on** and **Mode off**, in `customizeMode` to trigger the configured actions
- get battery level in all three modes

#### Plug Mini

Features:
- turn on or off
- get power consumption readings

#### Relay Switch 2PM

Features:
displayed as two switches with the following properties or actions individually,
- turn on or off
- get power
- get voltage
- get current
- get daily used electricity or power consumption

#### Relay Switch 1

Features:
- turn on or off

#### Relay Switch 1PM

Features:
- turn on or off
- get power
- get voltage
- get current

#### Plug

Features:
- turn on or off

### Cover

#### Curtain

Features:
- open/close/pause
- set position
- get position
- get battery level
- get calibration state

#### Curtain 3

Features:
- open/close/pause
- set position
- get position
- get battery level
- get calibration state

#### Curtain 4

Features:
- open/close/pause
- set position
- get position
- get battery level
- get calibration state

Curtain 3 and Curtain 4 also support choosing a speed when you open, close, or set the position of the curtain using Home Assistant actions.
Select **Normal** or **Silent** in the **Speed** field.
If you leave the speed unspecified, the curtain uses its default speed.

#### Blind Tilt

Features:
- close up/close down
- set position
- get position
- get battery level
- get calibration state

#### Roller Shade

Features:
- open/close
- set position
- get position
- get battery level
- get calibration state

#### Garage Door Opener

Features:
- open or close
- get door open or closed state

### Sensors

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

#### Contact Sensor

Features:
- get motion detection state
- get light state
- get open state
- get battery level

#### Motion Sensor

Features:
- get motion detection state
- get battery level

#### Presence Sensor

Features:
- get motion detection state
- get light level
- get battery level

#### Water Leak Detector

Features:
- get leak state
- get battery level

#### Climate Panel

Features:
- get temperature
- get humidity
- get battery level
- light detect
- motion detect

#### Weather Station

Features:
- get temperature
- get humidity
- get battery level

#### Keypad Touch, Keypad Vision, and Keypad Vision Pro

Features:
- get battery level

### Lights

#### LED Strip Light 3

Features:
- turn on or off
- change brightness
- change color temperature
- change color


#### Floor Lamp

Features:
- turn on or off
- change brightness
- change color temperature
- change color

#### Color Bulb

Features:
- turn on or off
- change brightness
- change color temperature
- change color

#### LED Strip Light

Features:
- turn on or off
- change brightness
- change color

#### Ceiling Light / Ceiling Light Pro

Features:
- turn on or off
- change brightness
- change color temperature

#### RGBICWW Ceiling Light

Home Assistant creates two light entities for each RGBICWW Ceiling Light.
You can control the main light and color light independently.

- **Main light**
  - turn on or off
  - change brightness
  - change color temperature from 2700 to 6500 K
- **Color light**
  - turn on or off
  - change brightness
  - change color
  - select from 26 preset light effects

#### RGBICWW Floor Lamp / RGBICWW Strip Light

Features:
- turn on or off
- change brightness
- change color
- change color temperature
- change light effect

#### RGBIC Neon Rope Light / RGBIC Neon Wire Rope Light

Features:
- turn on or off
- change brightness
- change color
- change light effect

#### Candle Warmer Lamp

Features:
- turn on or off
- change brightness

#### Permanent Outdoor Lights

Features:
- turn on or off
- change brightness
- change color temperature
- change color
- change light effect

### Locks

#### Lock

Features:
- lock or unlock
- open or closed state
- calibration state
- get battery level

#### Lock Pro

Features:
- lock or unlock
- open or closed state
- calibration state
- get battery level

#### Lock Nano

Features:
- lock, unlock, or unlatch
- get lock state
- get calibration state
- get battery level

#### UWB Lock

Features:
- lock, unlock, or unlatch
- get lock state
- get door open or closed state
- get calibration state
- get battery level

### Hubs

Some of the hubs can be served as a bridge while the sensor data can be retrieved. Hub 2 displays temperature and humidity through a sensor cable. Without a digital display, Hub Mini Matter Enabled can also read from a sensor cable.

#### Hub 2

Features:
- get temperature
- get humidity

#### Hub 3

Features:
- get motion detection state
- get temperature
- get humidity
- get light level

#### Hub 4

Features:
- get motion detection state
- get temperature
- get humidity
- get light level

### Humidifiers

Humidifier entities are added for Humidifier and  Evaporative Humidifier.

#### Humidifier

Features:

- turn on
- turn off
- set mode
- set humidity

#### Evaporative Humidifier

Note: Not all modes support unless you bind the temperature and humidity sensor.

Features:

- turn on
- turn off
- set mode
- set humidity

### Fans

#### Battery Circulator Fan

Features:
- turn on or off
- change fan speed while the fan is on in direct mode
- change wind mode (direct, natural, sleep, or baby)
- get battery level
- set the night light

#### Circulator Fan

Features:
- turn on or off
- change fan speed while the fan is on in direct mode
- change wind mode (direct, natural, sleep, or baby)

#### Standing Fan

Features:
- turn on or off
- change fan speed while the fan is on in direct mode
- change wind mode (direct, natural, sleep, or baby)
- get battery level
- set the night light

#### Battery Circulator Fan 2 Pro

Features:
- turn on or off
- change fan speed while the fan is on in direct mode
- change wind mode (direct, natural, sleep, hurricane, or custom)
- get battery level
- set the night light


#### Air Purifier

Features:
- get states
- turn on
- turn off
- set mode

#### Air Purifier Table

Features:
- get states
- turn on
- turn off
- set mode


### Vacuums

Vacuum entities are added for K10+, K10+ Pro, K10+ Pro Combo, K11+, K20+ Pro, S10, S20.

Features:
- get states
- start/clean
- pause
- set cleaning mode
- return to base
- get battery


### Climate

#### Smart Radiator Thermostat

Features:
- turn on
- turn off
- set temperature
- get temperature
- set mode
- get battery


### Image

#### AI Art Frame

Features:
- get battery
- switch picture
- display current picture
- upload a new picture from a web address, using the [Upload AI Art Frame image](/actions/switchbot_cloud.upload_art_frame_image/) action

{% include integrations/actions.md %}

## Important considerations

{% note %}
Each sensor will request a status update from the SwitchBot Cloud API once every 10 minutes (600 seconds). The SwitchBot Cloud API limits users to 10,000 requests per day.
{% endnote %}

{% warning %}
For IR Appliances, the state is inferred from previous commands in Home Assistant and might not reflect reality if you use other ways to control the device.
{% endwarning %}

## Webhook support

SwitchBot's cloud pushes state updates to Home Assistant through a webhook. This is how vacuums, along with the water leak, contact, motion, and presence sensors, receive their state updates. For SwitchBot's cloud to deliver this webhook, your Home Assistant instance must be reachable from the internet, which requires one of the following:

- A publicly reachable [`external_url`](/integrations/homeassistant/), or
- A [Home Assistant Link](/integrations/cloud/) subscription, in which case the webhook is delivered automatically through a cloudhook.

On a local-only installation with neither of these, SwitchBot's cloud cannot deliver the webhook, and these devices do not receive updates.

{% warning %}
Only ONE webhook URL seems to be accepted by the SwitchBot's cloud. So, if you want several applications notified,  you need to use a “proxy” to re-dispatch the message to the other applications.
{% endwarning %}
