---
title: "Sunset effect"
action: lifx.effect_sunset
domain: lifx
description: "Start the firmware-based Sunset effect, which plays a sunset once across a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube."
related_actions:
  - lifx.effect_sunrise
  - lifx.effect_clouds
  - lifx.effect_stop
---

Use this action to play a sunset on a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube. It is the **Sunset** effect from the LIFX smartphone app: by default, the sunset plays once across 30 minutes. The effect runs on the light itself, so it keeps going even if Home Assistant restarts.

This is a good way to wind down in the evening with a sunset that turns the light off at the end. If your target includes LIFX lights that cannot run the effect, those lights are left as they are.

{% include actions/ui_header.md %}

To run the Sunset effect from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Sunset effect**.
6. Select what you want to control. Under **By target** (see [Targets](#targets)), pick the area your light is in (like your living room or bedroom). You can also select a floor, a device, a specific entity, or a label.
7. _Optional_: set **Duration** to control how long the sunset takes, and turn off **Power off** to leave the light on when it ends.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Power on:
  description: Turn the light on before the effect starts. This is on by default. Turn it off to leave a light that is already off untouched.
  required: false
Power off:
  description: Turn the light off when the sunset ends. This is on by default. Turn it off to leave the light on at the final sunset color.
  required: false
Duration:
  description: How long the sunset takes to play once, in seconds, from 1 to 86400. Defaults to 1800, which is 30 minutes.
  required: false
Palette:
  description: Leave this out to use the light's built-in sky colors. To replace them, give a list of 1 to 6 colors. Each color is a hue (0 to 360), saturation (0 to 100), brightness (0 to 100), and Kelvin (1500 to 9000) value.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `lifx.effect_sunset`. A basic example looks like this:

{% example %}
action: |
  action: lifx.effect_sunset
  target:
    entity_id: light.lifx_ceiling
  data:
    duration: 600
{% endexample %}

This plays a ten-minute sunset across the LIFX Ceiling light.

### Options in YAML

{% options_yaml %}
power_on:
  description: Turn the light on before the effect starts. Set to `false` to leave a light that is already off untouched.
  required: false
  type: boolean
  default: true
power_off:
  description: Turn the light off when the sunset ends. Set to `false` to leave the light on at the final sunset color.
  required: false
  type: boolean
  default: true
duration:
  description: How long the sunset takes to play once, in seconds, from 1 to 86400.
  required: false
  type: integer
  default: 1800
palette:
  description: Leave this out to use the light's built-in sky colors. To replace them, give a list of 1 to 6 colors. Each color is a hue (0 to 360), saturation (0 to 100), brightness (0 to 100), and Kelvin (1500 to 9000) value.
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## Good to know

- Sunset is one of the three sky effects, with [Clouds](/actions/lifx.effect_clouds/) and [Sunrise](/actions/lifx.effect_sunrise/). They need a matrix light running firmware 4 or later. The LIFX Ceiling, Luna, Mirror, E26 Candle, and E26 Tube ship with it. Matrix lights still on firmware 3, such as the E12 Candle, do not support them.
- Lights in the target that cannot run the effect are skipped, so you can point this action at an area that also holds other lights. When you target lights by entity and none of them can run it, the action fails with the message "The targets of action lifx.effect_sunset include no LIFX light that runs the Sky effect". When you target an area, floor, device, or label instead, no error is returned.
- The sunset shifts color over time rather than drawing a pattern, so it looks much the same on any supported light.
- By default, the light turns off when the sunset ends. Turn off **Power off** to leave it on.
- The palette is optional, and shared with the [Clouds effect](/actions/lifx.effect_clouds/) and the [Sunrise effect](/actions/lifx.effect_sunrise/). When you give one, it takes 1 to 6 colors, which are used in this order:
  1. Sky: the background sky color of the [Clouds effect](/actions/lifx.effect_clouds/), which a sunset does not use.
  2. Night sky: the starting or finishing color of the sky when no sun is visible.
  3. Dawn sky: the color of the sky just as the sun appears.
  4. Dawn sun: the color of the sun just as it appears.
  5. Full sun: the color of the sun as it covers the whole light.
  6. Final sun: the color of the full sun at the end of the effect.
- Each palette color is a list of four numbers in the order hue, saturation, brightness, Kelvin. A saturation or brightness of 1 or less is read as a fraction, so `0.5` and `50` both mean 50%, and `1` means 100%, not 1%.
- To stop the sunset early, use the [Stop effect](/actions/lifx.effect_stop/) action. The light goes back to the color and power state it had before the effect started.
- You can also start this effect with default options by calling [Turn on light](/actions/light.turn_on/) with the effect set to `effect_sunset`. While it runs, the light reports `effect_sunset` as its effect.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: run a sunset in the living room when the sun goes down

When the sun sets, play a matching sunset across the living room ceiling light over half an hour, and leave the light on when it ends.

- **Trigger**: Sunset
- **Action**: Sunset effect
  - **Target**: Living room ceiling (`light.living_room_ceiling`)
  - **Power off**: off

{% example %}
automation: |
  alias: "Run a sunset in the living room at sundown"
  triggers:
    - trigger: sun
      event: sunset
  actions:
    - action: lifx.effect_sunset
      target:
        entity_id: light.living_room_ceiling
      data:
        power_off: false
{% endexample %}

### Automation: wind down at bedtime

At 22:00, play a 20-minute sunset on the bedroom ceiling light. The light turns off when the sunset ends.

- **Trigger**: Time: 22:00
- **Action**: Sunset effect
  - **Target**: Bedroom ceiling (`light.bedroom_ceiling`)
  - **Duration**: `1200` seconds

{% example %}
automation: |
  alias: "Wind down with a sunset on the bedroom ceiling"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: lifx.effect_sunset
      target:
        entity_id: light.bedroom_ceiling
      data:
        duration: 1200
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
