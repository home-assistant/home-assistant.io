---
description: Instructions for how to integrate the Xiaomi Gateway (Aqara) within Home Assistant.
ha_release: 0.57
ha_domain: xiaomi_aqara
---

The **Xiaomi Gateway (Aqara)** {% term integration %} allows you to integrate [Xiaomi](https://www.mi.com/en/) Aqara-compatible devices into Home Assistant.

{% note %}
There are two versions of the hub: v1 and v2.

- v1 can be used with Home Assistant without any problems.
- v2 might be less straightforward when it comes to enabling the local API. It might even require you to open up your device to do so. Xiaomi has suggested this is in the pipeline. If you have a Hub 2 and are experiencing issues, check out the [troubleshooting](#troubleshooting) section.
{% endnote %}

## Supported devices

- Aqara Air Conditioning Companion (lumi.acpartner.v3)
- Aqara Intelligent Door Lock (lock.aq1)
- Aqara Wall Switch (Double)
- Aqara Wall Switch (Single)
- Aqara Wall Switch LN (Double)
- Aqara Wall Switch LN (Single)
- Aqara Wireless Switch (Double)
- Aqara Wireless Switch (Single)
- Battery
- Button 1st generation (Single, Double, Long Click)
- Button 2nd generation (Single, Double)
- Cube
- Door and Window Sensor (1st and 2nd generation)
- Gas Leak Detector (reports alarm and density)
- Gateway (Light, Illumination Sensor, Ringtone play)
- Intelligent Curtain
- Motion Sensor (1st and 2nd generation)
- Plug aka Socket (Zigbee version, reports power consumed, power load, state and if the device is in use)
- Smoke Detector (reports alarm and density)
- Temperature and Humidity Sensor (1st and 2nd generation)
- Vibration Sensor
- Wall Plug (reports power consumed, power load, and state)
- Water Leak Sensor
- Xiaomi Mijia Gateway (lumi.gateway.v2, lumi.gateway.v3)

## Unsupported devices

- Xiaomi Aqara Gateway (lumi.gateway.aqhm01), as it is not possible to activate dev mode in the Mi Home App.
- Gateway Radio
- Gateway Button
- Xiaomi Mi Air Conditioning Companion (lumi.acpartner.v2)
- Aqara Intelligent Air Conditioner Controller Hub (lumi.acpartner.v1)
- Decoupled mode of the Aqara Wall Switches (Single & Double)
- Additional alarm events of the Gas and Smoke Detector: Analog alarm, battery fault alarm (smoke detector only), sensitivity fault alarm, I2C communication failure

## Setup

Follow the setup process using your phone and Mi-Home app. From here you will be able to retrieve the key (password) from within the app following [this tutorial](https://www.domoticz.com/wiki/Xiaomi_Gateway_(Aqara)#Adding_the_Xiaomi_Gateway_to_Domoticz).

To enable {{ page.title }} in your installation, go to **Settings** > **Devices & services**. Xiaomi Aqara gateways should be discovered automatically and should show up in the overview. Hit configure and go through the steps to specify the optional settings. If your Aqara gateway does not show up automatically, click the + icon in the lower right. Then, search for "xiaomi_aqara" and enter the setup. Multiple gateways can be configured by simply repeating the setup multiple times.

{% configuration %}
interface:
  description: Which network interface to use.
  required: false
  type: string
  default: any
key:
  description: The key of your gateway. *Optional if only using sensors and/or binary sensors.*
  required: false
  type: string
name:
  description: Name of the Gateway
  required: false
  type: string
{% endconfiguration %}

## Entities

The Xiaomi Gateway (Aqara) integration supports the following entities.

### Covers

The cover entity allows you to control connected Aqara covers. You can do the following:

- Open the cover.
- Close the cover.
- Stop the cover motion.
- Move the cover to a specific position.
- See the current position of the cover.

### Lights

The light entity allows you to control the internal light of the Xiaomi gateway. The entity is called `light.gateway_light_28ffffffffff`. You can do the following:

- Turn the light on and off.
- Set the brightness.
- Set the color using HS or RGB color coding.

The requirement is that you have set up [Xiaomi aqara](/integrations/xiaomi_aqara/).

### Locks

An Aqara lock cannot be controlled by Home Assistant. However, the lock entity allows you to view the following data:

- The property `changed_by` provides the user/key ID of the last successful unlock.

- If someone tries to unlock the device but fails more than 3 times, the `verified_wrong_times` attribute will be incremented. The counter resets on a successful unlock.

### Binary sensors

The binary sensor entities allow you to get data from your [Xiaomi](https://www.mi.com/en/) binary sensors.

#### Type of binary sensors supported

List of supported binary sensors, including the following properties (if available): name, model no., Zigbee entity, states, and, event, event, key, and event values.

- **Motion Sensor (1st gen)**
  - Model no.: RTCGQ01LM
  - Zigbee entity: motion
  - States: on, off
  - Event: `xiaomi_aqara.motion`

- **Motion Sensor (2nd gen)**
  - Model no.: RTCGQ11LM
  - Zigbee entity: sensor_motion.aq2
  - States: on, off
  - Event: `xiaomi_aqara.motion`

- **Xiaomi Door and Window Sensor (1st gen)**
  - Model no.: MCCGQ01LM
  - Zigbee entity: magnet
  - States: on, off

- **Aqara Door and Window Sensor (2nd gen)**
  - Model no.: MCCGQ11LM
  - Zigbee entity: sensor_magnet.aq2
  - States: on, off

- **Smoke Detector**
  - Model no.: JTYJ-GD-01LM/BW
  - Zigbee entity: smoke
  - States: on, off

- **Gas Leak Detector**
  - Model no.: JTQJ-BF-01LM/BW
  - Zigbee entity: natgas
  - States: on, off

- **Water Leak Sensor**
  - Model no.: SJCGQ11LM
  - Zigbee entity: sensor_wleak.aq1
  - States: on, off

- **Button (1st gen)**
  - Model no.: WXKG01LM
  - Zigbee entity: switch
  - States: on (through long_click_press), off
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `long_click_press`, `hold`, `single`, `double`

- **Button (2nd gen)**
  - Model no.: WXKG11LM
  - Zigbee entity: sensor_switch.aq2, remote.b1acn01
  - States: on (through long_click_press), off
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`, `double`, `long_click_press`, `hold`

- **Button (2nd gen, model b)**
  - Model no.: WXKG12LM
  - Zigbee entity: sensor_switch.aq3
  - States: off (always)
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`, `double`, `long_click_press`, `shake`

- **Aqara Wireless Switch (Single)**
  - Model no.: WXKG03LM
  - Zigbee entity: 86sw1
  - States: off (always)
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`

- **Aqara Wireless Switch (Double)**
  - Model no.: WXKG02LM
  - Zigbee entity: 86sw2
  - States: off (always)
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`, `both`

- **Aqara Wireless Switch (Single) (2nd gen)**
  - Model no.: WXKG03LM
  - Zigbee entity: remote.b186acn01
  - States: off (always)
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`, `double`, `long`

- **Aqara Wireless Switch (Double) (2nd gen)**
  - Model no.: WXKG02LM
  - Zigbee entity: remote.b286acn01
  - States: off (always)
  - Event: `xiaomi_aqara.click`
  - Event key: `click_type`
  - Event values: `single`, `double`, `long`, `both`, `double_both`, `long_both`

- **Cube**
  - Model no.: MFKZQ01LM
  - Zigbee entity: cube
  - States: off (always)
  - Event: `xiaomi_aqara.cube_action`
  - Event key: `action_type`, `action_value` (rotate)
  - Event values: `flip90`, `flip180`, `move`, `tap_twice`, `shake_air`, `swing`, `alert`, `free_fall`, `rotate` (degrees at action_value)

- **Vibration Sensor**
  - Model no.: DJT11LM
  - Zigbee entity: vibration
  - States: off (always)
  - Event: `xiaomi_aqara.movement`
  - Event key: `movement_type`
  - Event values: `vibrate`, `tilt`, `free_fall`

For automations that use these binary sensors, see the [Xiaomi Gateway (Aqara) automation examples](#xiaomi-gateway-aqara-automation-examples).

#### Xiaomi Wireless Button

There are 3 versions of the Xiaomi Wireless button:

- For the round shaped button, the available events are `single`, `double`, `hold`, `long_click_press` and `long_click_release`.
- Aqara branded buttons are square shaped. Model WXKG11LM only supports `single`, `double`, `long_click_press`and `hold` events. WXKG12LM supports `single`, `double`, `long_click_press` and `shake` events.

For the Aqara versions, the delay between two clicks to generate a double-click must be larger than with the round button. Clicking too quickly generates a single-click event.

#### Xiaomi Cube

Available events are `flip90`, `flip180`, `move`, `tap_twice`, `shake_air`, `swing`, `alert`, `free_fall` and `rotate`. The integration stores the last action as the attribute `last_action`.

#### Aqara Wireless Switch

The Aqara Wireless Switch is available as single-key and double-key version. Each key behaves like the Wireless Button limited to the click event `single`. The double key version adds a third device called `binary_sensor.wall_switch_both_158xxxxxxxxx12` which reports a click event called `both` if both keys are pressed.

### Sensors

The sensor entity allows you to read data from your [Xiaomi](https://www.mi.com/en/) sensors.

The following sensor types are supported:

- Battery level (in percentage)
- Bed activity / vibration (in micrometers)
- Coordination
- Humidity (in percentage)
- Illumination (in lux)
- Power consumed (in kWh)
- Power load (in Watt)
- Pressure (in hPa)
- Temperature (depends on UI settings, Celsius or Fahrenheit)
- Tilt angle

## Switches

The switch entity allows you to get data from your [Xiaomi aqara](https://www.mi.com/en/) switches and to switch between states.

{% include integrations/actions.md %}

## Xiaomi Gateway (Aqara) automation examples

Use the events and states of your Xiaomi sensors and buttons to control your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the gateway light when there is motion in the dark

Turn on the gateway light at a low brightness when there is motion and it's dark. The automation also turns on the [automation that turns off the gateway light when there is no motion](#automation-turning-off-the-gateway-light-when-there-is-no-motion).

- **Trigger**: State changed
  - **Entity**: Your motion sensor (`binary_sensor.motion_sensor_158d000xxxxxc2`)
  - **From**: Clear
  - **To**: Detected
- **Condition**: Numeric state
  - **Entity**: Your gateway illumination sensor (`sensor.illumination_34ce00xxxx11`)
  - **Below**: `300`
- **Action**: Turn on light
  - **Target**: Your gateway light (`light.gateway_light_34ce00xxxx11`)
  - **Brightness value**: `5`
- **Action**: Turn on automation
  - **Target**: Gateway light off after no motion (`automation.gateway_light_off_after_no_motion`)

{% details "YAML example for turning on the gateway light when there is motion in the dark" %}

Replace the entity IDs with the ones of your motion sensor, gateway illumination sensor, and gateway light.

{% example %}
automation: |
  alias: "Gateway light on with motion in the dark"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_sensor_158d000xxxxxc2
      from: "off"
      to: "on"
  conditions:
    - condition: numeric_state
      entity_id: sensor.illumination_34ce00xxxx11
      below: 300
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34ce00xxxx11
      data:
        brightness: 5
    - action: automation.turn_on
      target:
        entity_id: automation.gateway_light_off_after_no_motion
{% endexample %}

{% enddetails %}

### Automation: Turning off the gateway light when there is no motion

Turn off the gateway light when there has been no motion for 5 minutes. The automation then turns itself off, so it only runs again after the [automation that turns on the gateway light when there is motion in the dark](#automation-turning-on-the-gateway-light-when-there-is-motion-in-the-dark) has turned it back on.

- **Trigger**: State changed
  - **Entity**: Your motion sensor (`binary_sensor.motion_sensor_158d000xxxxxc2`)
  - **From**: Detected
  - **To**: Clear
  - **For at least**: 5 minutes
- **Action**: Turn off light
  - **Target**: Your gateway light (`light.gateway_light_34ce00xxxx11`)
- **Action**: Turn off automation
  - **Target**: Gateway light off after no motion (`automation.gateway_light_off_after_no_motion`)

{% details "YAML example for turning off the gateway light when there is no motion" %}

Replace the entity IDs with the ones of your motion sensor and gateway light. Save this automation with the name **Gateway light off after no motion**, so its entity ID matches the one in both automations.

{% example %}
automation: |
  alias: "Gateway light off after no motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_sensor_158d000xxxxxc2
      from: "on"
      to: "off"
      for:
        minutes: 5
  actions:
    - action: light.turn_off
      target:
        entity_id: light.gateway_light_34ce00xxxx11
    - action: automation.turn_off
      target:
        entity_id: automation.gateway_light_off_after_no_motion
{% endexample %}

{% enddetails %}

### Automation: Turning off the radiator when a window opens

Turn off the radiator when the window opens.

- **Trigger**: State changed
  - **Entity**: Your window sensor (`binary_sensor.door_window_sensor_158d000xxxxxc2`)
  - **From**: Closed
  - **To**: Open
- **Action**: Set thermostat HVAC mode
  - **Target**: Living room (`climate.livingroom`)
  - **HVAC mode**: Off

{% details "YAML example for turning off the radiator when a window opens" %}

Replace the entity IDs with the ones of your window sensor and thermostat.

{% example %}
automation: |
  alias: "If the window is open turn off the radiator"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_158d000xxxxxc2
      from: "off"
      to: "on"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.livingroom
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

### Automation: Turning the radiator on again when the window is closed

Set the radiator back to auto mode when the window has been closed for 5 minutes.

- **Trigger**: State changed
  - **Entity**: Your window sensor (`binary_sensor.door_window_sensor_158d000xxxxxc2`)
  - **From**: Open
  - **To**: Closed
  - **For at least**: 5 minutes
- **Action**: Set thermostat HVAC mode
  - **Target**: Living room (`climate.livingroom`)
  - **HVAC mode**: Auto

{% details "YAML example for turning the radiator on again when the window is closed" %}

Replace the entity IDs with the ones of your window sensor and thermostat.

{% example %}
automation: |
  alias: "If the window is closed for 5 minutes turn on the radiator again"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_158d000xxxxxc2
      from: "on"
      to: "off"
      for:
        minutes: 5
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.livingroom
      data:
        hvac_mode: "auto"
{% endexample %}

{% enddetails %}

### Automation: Notifying when the door opens while you are away

Send a notification when the door opens while nobody is home.

- **Trigger**: State changed
  - **Entity**: Your door sensor (`binary_sensor.door_window_sensor_15xxxxxxc9xx6b`)
  - **From**: Closed
  - **To**: Open
- **Condition**: Zone occupancy is not detected
  - **Zone**: Home (`zone.home`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The door has been opened.`

{% details "YAML example for a notification when the door opens while you are away" %}

Replace the entity IDs with the ones of your door sensor and notification device.

{% example %}
automation: |
  alias: "Notify if door is opened when away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door_window_sensor_15xxxxxxc9xx6b
      from: "off"
      to: "on"
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The door has been opened."
{% endexample %}

{% enddetails %}

### Automation: Notifying and sounding the gateway when smoke is detected

Send a notification and play a ringtone on the gateway when the smoke sensor detects smoke.

- **Trigger**: State changed
  - **Entity**: Your smoke sensor (`binary_sensor.smoke_sensor_158d0001574899`)
  - **From**: Clear
  - **To**: Detected
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Fire alarm!`
  - **Message**: `Fire/Smoke detected!`
- **Action**: Play ringtone
  - **Gateway MAC**: `xxxxxxxxxxxx`
  - **Ringtone ID**: `2`
  - **Ringtone volume**: `100`

{% details "YAML example for a notification and a ringtone when smoke is detected" %}

Replace the entity IDs with the ones of your smoke sensor and notification device. Replace `xxxxxxxxxxxx` with the MAC address of your gateway, without colons, like `34ce00880088`.

{% example %}
automation: |
  alias: "Send notification on fire alarm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.smoke_sensor_158d0001574899
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Fire alarm!"
        message: "Fire/Smoke detected!"
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: "xxxxxxxxxxxx"
        ringtone_id: 2
        ringtone_vol: 100
{% endexample %}

{% enddetails %}

### Automation: Notifying when gas is detected

Send a notification with the gas density when the gas sensor detects gas.

- **Trigger**: State changed
  - **Entity**: Your gas sensor (`binary_sensor.natgas_sensor_158dxxxxxxxxxx`)
  - **From**: Clear
  - **To**: Detected
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Gas alarm!`
  - **Message**: The gas density, using the template from the YAML example

{% details "YAML example for a notification when gas is detected" %}

Replace the entity IDs with the ones of your gas sensor and notification device.

{% example %}
automation: |
  alias: "Send notification on gas alarm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.natgas_sensor_158dxxxxxxxxxx
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Gas alarm!"
        message: >
          Gas with a density of
          {{ trigger.to_state.attributes.Density }} detected.
{% endexample %}

{% enddetails %}

### Automation: Toggling the dining light with a single press of a wireless button

Toggle the dining light, connected to the left channel of a wall switch, when you press the wireless button once.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.switch_158d000xxxxxc2` and `click_type: single`
- **Action**: Toggle switch
  - **Target**: Your wall switch left channel (`switch.wall_switch_left_158d000xxxxx01`)

{% details "YAML example for toggling the dining light with a single press of a wireless button" %}

Replace the entity IDs with the ones of your wireless button and wall switch.

{% example %}
automation: |
  alias: "Toggle dining light on single press"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: "single"
  actions:
    - action: switch.toggle
      target:
        entity_id: switch.wall_switch_left_158d000xxxxx01
{% endexample %}

{% enddetails %}

### Automation: Toggling the couch light with a double press of a wireless button

Toggle the couch light, connected to the right channel of a wall switch, when you press the wireless button twice.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.switch_158d000xxxxxc2` and `click_type: double`
- **Action**: Toggle switch
  - **Target**: Your wall switch right channel (`switch.wall_switch_right_158d000xxxxx01`)

{% details "YAML example for toggling the couch light with a double press of a wireless button" %}

Replace the entity IDs with the ones of your wireless button and wall switch.

{% example %}
automation: |
  alias: "Toggle couch light on double click"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: "double"
  actions:
    - action: switch.toggle
      target:
        entity_id: switch.wall_switch_right_158d000xxxxx01
{% endexample %}

{% enddetails %}

### Automation: Changing the color of the gateway light with the cube

Give the gateway light a different color for each cube action: flip it 90 or 180 degrees, move it, tap it twice, or shake it. Each trigger has a trigger ID with the name of the cube action, and each option of the **Choose** action sets the color for one of them.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.cube_action`
  - **Event data**: `entity_id: binary_sensor.cube_15xxxxxxxxxxxx` and `action_type: flip90`
  - **Trigger ID**: `flip90`
- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.cube_action`
  - **Event data**: `entity_id: binary_sensor.cube_15xxxxxxxxxxxx` and `action_type: flip180`
  - **Trigger ID**: `flip180`
- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.cube_action`
  - **Event data**: `entity_id: binary_sensor.cube_15xxxxxxxxxxxx` and `action_type: move`
  - **Trigger ID**: `move`
- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.cube_action`
  - **Event data**: `entity_id: binary_sensor.cube_15xxxxxxxxxxxx` and `action_type: tap_twice`
  - **Trigger ID**: `tap_twice`
- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.cube_action`
  - **Event data**: `entity_id: binary_sensor.cube_15xxxxxxxxxxxx` and `action_type: shake_air`
  - **Trigger ID**: `shake_air`
- **Action**: Choose
  - **Option 1**: Triggered by `flip90`, then Turn on light, with the target Your gateway light (`light.gateway_light_28xxxxxxxxxx`) and **Color name** `springgreen`
  - **Option 2**: Triggered by `flip180`, then Turn on light, with the target Your gateway light (`light.gateway_light_28xxxxxxxxxx`) and **Color name** `darkviolet`
  - **Option 3**: Triggered by `move`, then Turn on light, with the target Your gateway light (`light.gateway_light_28xxxxxxxxxx`) and **Color name** `gold`
  - **Option 4**: Triggered by `tap_twice`, then Turn on light, with the target Your gateway light (`light.gateway_light_28xxxxxxxxxx`) and **Color name** `deepskyblue`
  - **Option 5**: Triggered by `shake_air`, then Turn on light, with the target Your gateway light (`light.gateway_light_28xxxxxxxxxx`) and **Color name** `blue`

{% details "YAML example for changing the color of the gateway light with the cube" %}

Replace the entity IDs with the ones of your cube and gateway light.

{% example %}
automation: |
  alias: "Change the gateway light color with the cube"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: "flip90"
      id: "flip90"
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: "flip180"
      id: "flip180"
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: "move"
      id: "move"
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: "tap_twice"
      id: "tap_twice"
    - trigger: event
      event_type: xiaomi_aqara.cube_action
      event_data:
        entity_id: binary_sensor.cube_15xxxxxxxxxxxx
        action_type: "shake_air"
      id: "shake_air"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "flip90"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.gateway_light_28xxxxxxxxxx
              data:
                color_name: "springgreen"
        - conditions:
            - condition: trigger
              id: "flip180"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.gateway_light_28xxxxxxxxxx
              data:
                color_name: "darkviolet"
        - conditions:
            - condition: trigger
              id: "move"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.gateway_light_28xxxxxxxxxx
              data:
                color_name: "gold"
        - conditions:
            - condition: trigger
              id: "tap_twice"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.gateway_light_28xxxxxxxxxx
              data:
                color_name: "deepskyblue"
        - conditions:
            - condition: trigger
              id: "shake_air"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.gateway_light_28xxxxxxxxxx
              data:
                color_name: "blue"
{% endexample %}

{% enddetails %}

### Automation: Decreasing the brightness of the gateway light with the left key

Lower the brightness of the gateway light by 60, unless that would take it below 10, when you press the left key of a double-key Aqara Wireless Switch. If the light is off, it turns on at a brightness of 10.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.wall_switch_left_158xxxxxxxxx12` and `click_type: single`
- **Action**: Turn on light
  - **Target**: Your gateway light (`light.gateway_light_34xxxxxxxx13`)
  - **Brightness value**: The new brightness, using the template from the YAML example

{% details "YAML example for decreasing the brightness of the gateway light with the left key" %}

Replace the entity IDs with the ones of your wireless switch key and gateway light.

{% example %}
automation: |
  alias: "Decrease brightness of the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_left_158xxxxxxxxx12
        click_type: "single"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
      data:
        brightness: >
          {% set b = state_attr('light.gateway_light_34xxxxxxxx13',
                                'brightness') %}
          {{ (b - 60 if b - 60 >= 10 else b) if b else 10 }}
{% endexample %}

{% enddetails %}

### Automation: Increasing the brightness of the gateway light with the right key

Raise the brightness of the gateway light by 60, unless that would take it above the maximum of 255, when you press the right key of a double-key Aqara Wireless Switch. If the light is off, it turns on at a brightness of 10.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.wall_switch_right_158xxxxxxxxx12` and `click_type: single`
- **Action**: Turn on light
  - **Target**: Your gateway light (`light.gateway_light_34xxxxxxxx13`)
  - **Brightness value**: The new brightness, using the template from the YAML example

{% details "YAML example for increasing the brightness of the gateway light with the right key" %}

Replace the entity IDs with the ones of your wireless switch key and gateway light.

{% example %}
automation: |
  alias: "Increase brightness of the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_right_158xxxxxxxxx12
        click_type: "single"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
      data:
        brightness: >
          {% set b = state_attr('light.gateway_light_34xxxxxxxx13',
                                'brightness') %}
          {{ (b + 60 if b + 60 <= 255 else b) if b else 10 }}
{% endexample %}

{% enddetails %}

### Automation: Turning off the gateway light with both keys

Turn off the gateway light when you press both keys of a double-key Aqara Wireless Switch at the same time.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.wall_switch_both_158xxxxxxxxx12` and `click_type: both`
- **Action**: Turn off light
  - **Target**: Your gateway light (`light.gateway_light_34xxxxxxxx13`)

{% details "YAML example for turning off the gateway light with both keys" %}

Replace the entity IDs with the ones of your wireless switch and gateway light.

{% example %}
automation: |
  alias: "Turn off the gateway light"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.wall_switch_both_158xxxxxxxxx12
        click_type: "both"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.gateway_light_34xxxxxxxx13
{% endexample %}

{% enddetails %}

### Automation: Toggling a lamp on vibration or tilt

Toggle the living room lamp when the vibration sensor reports a vibration or a tilt.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.movement`
  - **Event data**: `entity_id: binary_sensor.vibration_xxxx000000` and `movement_type: vibrate`
- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.movement`
  - **Event data**: `entity_id: binary_sensor.vibration_xxxx000000` and `movement_type: tilt`
- **Action**: Toggle light
  - **Target**: Living room lamp (`light.living_room_lamp`)

{% details "YAML example for toggling a lamp on vibration or tilt" %}

Replace the entity IDs with the ones of your vibration sensor and lamp.

{% example %}
automation: |
  alias: "Toggle living room lamp on vibration or tilt"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.movement
      event_data:
        entity_id: binary_sensor.vibration_xxxx000000
        movement_type: "vibrate"
    - trigger: event
      event_type: xiaomi_aqara.movement
      event_data:
        entity_id: binary_sensor.vibration_xxxx000000
        movement_type: "tilt"
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

### Automation: Letting a dog bark on a long press

Play the sound of a dog barking on the gateway when you hold down the button. This only works for the round button of the 1st generation. The sound stops automatically when it has ended, or when you press the button once, with the [automation that stops the barking](#automation-stopping-the-barking-with-a-single-press).

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.switch_158d000xxxxxc2` and `click_type: long_click_press`
- **Action**: Play ringtone
  - **Gateway MAC**: `xxxxxxxxxxxx`
  - **Ringtone ID**: `8`
  - **Ringtone volume**: `8`

{% details "YAML example for letting a dog bark on a long press" %}

Replace the entity ID with the one of your wireless button. Replace `xxxxxxxxxxxx` with the MAC address of your gateway, without colons, like `34ce00880088`.

{% example %}
automation: |
  alias: "Let a dog bark on long press"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: "long_click_press"
  actions:
    - action: xiaomi_aqara.play_ringtone
      data:
        gw_mac: "xxxxxxxxxxxx"
        ringtone_id: 8
        ringtone_vol: 8
{% endexample %}

{% enddetails %}

### Automation: Stopping the barking with a single press

Stop the ringtone on the gateway when you press the button once.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.switch_158d000xxxxxc2` and `click_type: single`
- **Action**: Stop ringtone
  - **Gateway MAC**: `xxxxxxxxxxxx`

{% details "YAML example for stopping the barking with a single press" %}

Replace the entity ID with the one of your wireless button. Replace `xxxxxxxxxxxx` with the MAC address of your gateway, without colons, like `34ce00880088`.

{% example %}
automation: |
  alias: "Stop barking immediately on single click"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: "single"
  actions:
    - action: xiaomi_aqara.stop_ringtone
      data:
        gw_mac: "xxxxxxxxxxxx"
{% endexample %}

{% enddetails %}

### Automation: Toggling a lamp with a double press

Toggle the living room lamp when you press the button twice.

- **Trigger**: Manual event received
  - **Event type**: `xiaomi_aqara.click`
  - **Event data**: `entity_id: binary_sensor.switch_158d000xxxxxc2` and `click_type: double`
- **Action**: Toggle light
  - **Target**: Living room lamp (`light.living_room_lamp`)

{% details "YAML example for toggling a lamp with a double press" %}

Replace the entity IDs with the ones of your wireless button and lamp.

{% example %}
automation: |
  alias: "Double click to toggle living room lamp"
  triggers:
    - trigger: event
      event_type: xiaomi_aqara.click
      event_data:
        entity_id: binary_sensor.switch_158d000xxxxxc2
        click_type: "double"
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

## Troubleshooting

### Initial setup problem

If you run into trouble initializing the gateway with your app, try another smartphone. E.g., it didn't work on an OnePlus 3, but it worked with a Nexus 5.

### Connection problem

```bash
2017-08-20 16:51:19 ERROR (SyncWorker_0) [homeassistant.components.xiaomi] No gateway discovered
2017-08-20 16:51:20 ERROR (MainThread) [homeassistant.setup] Setup failed for xiaomi: Component failed to initialize.
```

That means that Home Assistant is not getting any response from your Xiaomi gateway. Might be a local network problem or your firewall.

- Make sure you have [enabled LAN access](https://www.domoticz.com/wiki/Xiaomi_Gateway_(Aqara)#Adding_the_Xiaomi_Gateway_to_Domoticz).
- Turn off the firewall on the system where Home Assistant is running.
- Ensure your router supports multicast as this is a requirement of the Xiaomi Gateway.
- Try to disable and then enable LAN access.
- Hard reset the gateway: Press the button of the gateway 30 seconds and start again from scratch.
- If you are using Home Assistant in [Docker](/docs/installation/docker/), make sure to use `--net=host`.
- If you receive an `{"error":"Invalid key"}` in your log while trying to control the gateway light
  - You should generate the key again using an Android Phone or alternatively an emulator such as [bluestacks](https://www.bluestacks.com). In some instances, there is an issue with keys being generated using the iOS application.
  - You need to make sure to have multicast support on your network. If you are running Home Assistant in a virtual machine (like Proxmox), try `echo 0 >/sys/class/net/vmbr0/bridge/multicast_snooping` on the host and restart the service or reboot the host.

If your gateway's MAC address starts with `04:CF:8C` or `7C:49:EB`, there is a good chance that the required port `9898` is closed on your gateway and thus, this method doesn't work. There are workarounds available online, however this requires soldering and working with electricity.
