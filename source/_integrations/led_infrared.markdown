---
description: Integration to control LED infrared lights using an infrared emitter and to receive commands from a remote using an infrared receiver.
ha_release: 2026.8
ha_domain: led_infrared
---

The **LED Infrared** {% term integration %} lets you control lights with any infrared emitter that has been previously configured in Home Assistant. It can also receive commands from a remote when you have an infrared receiver set up, allowing you to use the remote to trigger automations in Home Assistant.

Because the integration communicates over infrared, it operates in a one-way, fire-and-forget fashion: commands are sent to the light, but there is no feedback channel to confirm the current state of the light. The integration therefore uses assumed states.

## How you can use the integration

After setup, you can control your LED device from Home Assistant with the created light entity. Use it to turn the light on or off, adjust brightness, and select supported effects. If you configured an infrared receiver, the event entity lets you trigger automations from your remote control.

## Supported devices

This integration supports many branded and unbranded LED bulbs, lamps, and LED strip controllers that use generic infrared remotes. If your device uses one of the remote controls listed below, it may be compatible with this integration.

{% details "44-key remote" %}

![44-key remote](/images/integrations/led_infrared/44-key.png)

{% enddetails %}

{% details "40-key remote" %}

![40-key remote](/images/integrations/led_infrared/40-key.png)

{% enddetails %}

{% details "24-key remote" %}

![24-key remote](/images/integrations/led_infrared/24-key.png)

{% enddetails %}

{% details "21-key remote" %}

Two different 21-key remotes are supported.
They send the same codes, but the keys have different functions.
During setup, Home Assistant finds out which one your light uses.

The 21-key remote with **Auto**, **S+**, and **M+** keys:

![21-key remote with Auto, S+, and M+ keys](/images/integrations/led_infrared/21-key.png)

The 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys, used by, for example, submersible LED lights and RGB puck lights:

![21-key remote with Flash, Strobe, Fade, and Smooth keys](/images/integrations/led_infrared/21-key-2.png)

{% enddetails %}

{% details "13-key remote" %}

![13-key remote](/images/integrations/led_infrared/13-key.png)

{% enddetails %}

{% details "10-key remote" %}

![10-key remote](/images/integrations/led_infrared/10-key.png)

{% enddetails %}

{% details "6-key remote" %}

![6-key remote](/images/integrations/led_infrared/6-key.png)

{% enddetails %}

## Prerequisites

{% include integrations/infrared_controlled.md %}

For example, you can use an ESPHome device with an IR LED pointed at your lights.

{% include integrations/config_flow.md %}

Select the device type that matches your remote control, then select an infrared emitter.

Some remotes that look the same send different codes, such as the two 21-key remotes.
For these, Home Assistant tests the light: it turns the light off, on, and off again.
If the light turned on and then off again, confirm the test.
If it did not, try the next code set.

{% configuration_basic %}
Device type:
  description: The type of remote control used for the LED light bulb, lamp, or controller.
Infrared emitter:
  description: The infrared emitter entity to use for sending commands to your device. This must be an entity provided by a hardware integration (such as ESPHome) that has already been set up with an IR emitter.
Infrared receiver:
  description: The infrared receiver entity to use for receiving commands from your remote. This must be an entity provided by a hardware integration (such as ESPHome) that has already been set up with an IR receiver.
{% endconfiguration_basic %}

## Supported functionality

The **LED Infrared** integration provides the following entities.

### Lights

A light entity is created when an infrared emitter is configured.

- **Light**
  - **Description**: Represents the LED device and allows it to be controlled using infrared (IR) commands.
  - **Supported features**: Turn on and turn off. Selecting effects is also supported if the configured IR remote has effects.
  - **Available effects**: Depend on the capabilities of the configured IR remote. The 6-key remote has no effects.
  - **Remarks**: For the 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys, only **Flash**, **Smooth**, and the colors are available as effects. **Strobe** and **Fade** are left out, because the light hardly reacts to the remote while they run.

### Buttons

- **Brightness up**
  - **Description**: Increases the brightness of the light by one step.
  - **Available for**: 10-key remote, 13-key remote, 21-key remote with **Auto**, **S+**, and **M+** keys, 24-key remote, 40-key remote, 44-key remote

- **Brightness down**
  - **Description**: Decreases the brightness of the light by one step.
  - **Available for**: 10-key remote, 13-key remote, 21-key remote with **Auto**, **S+**, and **M+** keys, 24-key remote, 40-key remote, 44-key remote

- **Timer**
  - **Description**: Enables the timer, turning the light on for 6 hours and off for 18 hours in a repeating 24-hour cycle.
  - **Available for**: 13-key remote

- **Timer 2h**
  - **Description**: Enables the timer, turning the light on for 2 hours and off for 22 hours in a repeating 24-hour cycle.
  - **Available for**: 10-key remote

- **Timer 4h**
  - **Description**: Enables the timer, turning the light on for 4 hours and off for 20 hours in a repeating 24-hour cycle.
  - **Available for**: 6-key remote, 10-key remote

- **Timer 6h**
  - **Description**: Enables the timer, turning the light on for 6 hours and off for 18 hours in a repeating 24-hour cycle.
  - **Available for**: 6-key remote, 10-key remote

- **Timer 8h**
  - **Description**: Enables the timer, turning the light on for 8 hours and off for 16 hours in a repeating 24-hour cycle.
  - **Available for**: 6-key remote, 10-key remote

- **Timer 10h**
  - **Description**: Enables the timer, turning the light on for 10 hours and off for 14 hours in a repeating 24-hour cycle.
  - **Available for**: 6-key remote

- **Quick**
  - **Description**: Increases the speed of the currently selected dynamic effect.
  - **Available for**: 40-key remote, 44-key remote

- **Slow**
  - **Description**: Decreases the speed of the currently selected dynamic effect.
  - **Available for**: 40-key remote, 44-key remote

- **White brightness up**
  - **Description**: Increases the brightness of the dedicated white LEDs by one step.
  - **Available for**: 40-key remote

- **White brightness down**
  - **Description**: Decreases the brightness of the dedicated white LEDs by one step.
  - **Available for**: 40-key remote

- **White on**
  - **Description**: Turns on the dedicated white LEDs without affecting the RGB LEDs.
  - **Available for**: 40-key remote

- **White off**
  - **Description**: Turns off the dedicated white LEDs without affecting the RGB LEDs.
  - **Available for**: 40-key remote

- **White brightness 25%**
  - **Description**: Sets the dedicated white LEDs to 25% brightness.
  - **Available for**: 40-key remote

- **White brightness 50%**
  - **Description**: Sets the dedicated white LEDs to 50% brightness.
  - **Available for**: 40-key remote

- **White brightness 75%**
  - **Description**: Sets the dedicated white LEDs to 75% brightness.
  - **Available for**: 40-key remote

- **White brightness 100%**
  - **Description**: Sets the dedicated white LEDs to 100% brightness.
  - **Available for**: 40-key remote

- **Red up**
  - **Description**: Increases the intensity of the red color channel by one step.
  - **Available for**: 44-key remote

- **Red down**
  - **Description**: Decreases the intensity of the red color channel by one step.
  - **Available for**: 44-key remote

- **Green up**
  - **Description**: Increases the intensity of the green color channel by one step.
  - **Available for**: 44-key remote

- **Green down**
  - **Description**: Decreases the intensity of the green color channel by one step.
  - **Available for**: 44-key remote

- **Blue up**
  - **Description**: Increases the intensity of the blue color channel by one step.
  - **Available for**: 44-key remote

- **Blue down**
  - **Description**: Decreases the intensity of the blue color channel by one step.
  - **Available for**: 44-key remote

- **Speed up**
  - **Description**: Increases the playback speed of the active effect.
  - **Available for**: 21-key remote
  - **Remarks**: For the 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys, this button is only available while the light runs the **Flash** or **Smooth** effect. It sends the brightness up key, which speeds up these effects but dims a steady color.

- **Speed down**
  - **Description**: Decreases the playback speed of the active effect.
  - **Available for**: 21-key remote
  - **Remarks**: For the 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys, this button is only available while the light runs the **Flash** or **Smooth** effect. It sends the brightness down key, which slows down these effects but dims a steady color.

- **Mode up**
  - **Description**: Switches to the next effect.
  - **Available for**: 21-key remote with **Auto**, **S+**, and **M+** keys

- **Mode down**
  - **Description**: Switches to the previous effect.
  - **Available for**: 21-key remote with **Auto**, **S+**, and **M+** keys

### Events

An event entity is created when an infrared receiver is configured. It fires an event each time a remote command is received, so you can use the remote to trigger automations in Home Assistant.

- **Received command**
  - **Description**: Fires when a command from the remote is decoded from the infrared receiver. The fired event type matches the button pressed on the remote.
  - **Event types**: Depend on the capabilities of the configured IR remote.
  - **Remarks**: Only commands supported by the configured remote are processed. Signals from other remotes are ignored.

## LED Infrared automation examples

The following example demonstrates how to automate an LED Infrared device. For additional automation examples, refer to the light platform [actions reference](/integrations/light/#list-of-actions).

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the LED strip at night

- **Trigger**: Sunset
- **Condition**: Optional condition if needed
- **Action**: Turn on light

{% details "YAML example for turning on LED strip at night" %}

{% example %}
automation: |
  alias: "Turn on the LEDs during the night"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.led_strip
{% endexample %}

{% enddetails %}

## Known limitations

- The integration uses assumed state, meaning Home Assistant cannot read the actual state of the light (for example, whether it is on or off, or what the current brightness is).
- Lights that use the 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys hardly react to infrared commands while they run **Strobe** or **Fade**, or after they are dimmed. Home Assistant does not offer these functions, but they can still be selected with the remote. The **Speed up** and **Speed down** buttons are only available during **Flash** and **Smooth**, because outside these effects the same keys dim the light.

## Troubleshooting

If your LED Infrared setup is not working as expected, first make sure the infrared emitter and receiver entities are available in Home Assistant and that your infrared hardware is placed correctly. If you are using an infrared receiver, verify that your remote is sending signals that Home Assistant can detect.

Some remotes can use overlapping infrared codes with other devices, which may cause the same code to be interpreted for different functions. If you notice unexpected behavior, try isolating the remote or checking whether another infrared device is using similar codes.

For additional troubleshooting steps and guidance, see the [infrared troubleshooting](/connectivity/infrared/#troubleshooting) section.

{% details "The light hardly reacts after Strobe, Fade, or dimming" %}

### Symptom: The light hardly reacts after Strobe, Fade, or dimming

A light that uses the 21-key remote with **Flash**, **Strobe**, **Fade**, and **Smooth** keys stops reacting to Home Assistant and its remote, or only reacts now and then.
This happens after **Strobe**, **Fade**, or one of the brightness keys was pressed on the remote.

#### Description

While the light runs **Strobe** or **Fade**, or after it is dimmed, it only catches infrared commands occasionally.
Home Assistant does not offer these functions for this remote, but they can still be selected with the remote itself.

#### Resolution

1. Press **Off** on the remote, or turn off the light in Home Assistant, several times until the light turns off.
2. If that does not help, disconnect the light from its power or remove its batteries for a moment.

{% enddetails %}

If you need to report an issue, enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), then reload the integration. Reproduce the issue, disable debug logging, and attach the automatically downloaded debug log to your report.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
