---
title: "Sunrise effect"
action: lifx.effect_sunrise
domain: lifx
description: "Start the firmware-based Sunrise effect, which plays a sunrise once across a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube."
related_actions:
  - lifx.effect_sunset
  - lifx.effect_clouds
  - lifx.effect_stop
---

Use this action to play a sunrise on a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube. It is the **Sunrise** effect from the LIFX smartphone app: by default, the sunrise plays once across 30 minutes. The effect runs on the light itself, so it keeps going even if Home Assistant restarts.

This is a good way to start the day with a slow sunrise in the bedroom. If your target includes LIFX lights that cannot run the effect, those lights are left as they are.

{% include actions/ui_header.md %}

To run the Sunrise effect from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Sunrise effect**.
6. Select what you want to control. Under **By target** (see [Targets](#targets)), pick the area your light is in (like your living room or bedroom). You can also select a floor, a device, a specific entity, or a label.
7. _Optional_: set **Duration** to control how long the sunrise takes.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Power on:
  description: Turn the light on before the effect starts. This is on by default. Turn it off to leave a light that is already off untouched.
  required: false
Duration:
  description: How long the sunrise takes to play once, in seconds, from 1 to 86400. Defaults to 1800, which is 30 minutes.
  required: false
Palette:
  description: Leave this out to use the light's built-in sky colors. To replace them, give a list of 1 to 6 colors. Each color is a hue (0 to 360), saturation (0 to 100), brightness (0 to 100), and Kelvin (1500 to 9000) value.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `lifx.effect_sunrise`. A basic example looks like this:

{% example %}
action: |
  action: lifx.effect_sunrise
  target:
    entity_id: light.lifx_ceiling
  data:
    duration: 600
{% endexample %}

This plays a ten-minute sunrise across the LIFX Ceiling light.

### Options in YAML

{% options_yaml %}
power_on:
  description: Turn the light on before the effect starts. Set to `false` to leave a light that is already off untouched.
  required: false
  type: boolean
  default: true
duration:
  description: How long the sunrise takes to play once, in seconds, from 1 to 86400.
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

- Sunrise is one of the three sky effects, with [Clouds](/actions/lifx.effect_clouds/) and [Sunset](/actions/lifx.effect_sunset/). They need a matrix light running firmware 4 or later. The LIFX Ceiling, Luna, Mirror, E26 Candle, and E26 Tube ship with it. Matrix lights still on firmware 3, such as the E12 Candle, do not support them.
- Lights in the target that cannot run the effect are skipped, so you can point this action at an area that also holds other lights. When you target lights by entity and none of them can run it, the action fails with the message "The targets of action lifx.effect_sunrise include no LIFX light that runs the Sky effect". When you target an area, floor, device, or label instead, no error is returned.
- The sunrise shifts color over time rather than drawing a pattern, so it looks much the same on any supported light.
- The palette is optional, and shared with the [Clouds effect](/actions/lifx.effect_clouds/) and the [Sunset effect](/actions/lifx.effect_sunset/). When you give one, it takes 1 to 6 colors, which are used in this order:
  1. Sky: the background sky color of the [Clouds effect](/actions/lifx.effect_clouds/), which a sunrise does not use.
  2. Night sky: the starting or finishing color of the sky when no sun is visible.
  3. Dawn sky: the color of the sky just as the sun appears.
  4. Dawn sun: the color of the sun just as it appears.
  5. Full sun: the color of the sun as it covers the whole light.
  6. Final sun: the color of the full sun at the end of the effect.
- Each palette color is a list of four numbers in the order hue, saturation, brightness, Kelvin. A saturation or brightness of 1 or less is read as a fraction, so `0.5` and `50` both mean 50%, and `1` means 100%, not 1%.
- To stop the sunrise early, use the [Stop effect](/actions/lifx.effect_stop/) action. The light goes back to the color and power state it had before the effect started.
- You can also start this effect with default options by calling [Turn on light](/actions/light.turn_on/) with the effect set to `effect_sunrise`. While it runs, the light reports `effect_sunrise` as its effect.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: wake up to a slow sunrise

Play a 15-minute sunrise on the bedroom ceiling light in the morning, so the room brightens gradually before your alarm goes off.

- **Trigger**: Time: 06:15
- **Action**: Sunrise effect
  - **Target**: Bedroom ceiling (`light.bedroom_ceiling`)
  - **Duration**: `900` seconds

{% example %}
automation: |
  alias: "Wake up to a sunrise on the bedroom ceiling"
  triggers:
    - trigger: time
      at: "06:15:00"
  actions:
    - action: lifx.effect_sunrise
      target:
        entity_id: light.bedroom_ceiling
      data:
        duration: 900
{% endexample %}

### Automation: follow a sunrise with drifting clouds

Play a 15-minute sunrise on the kitchen ceiling light at breakfast time, then drift clouds across it once the sun is up. The clouds keep going until you stop them.

- **Trigger**: Time: 06:30
- **Action**: Sunrise effect
  - **Target**: Kitchen ceiling (`light.kitchen_ceiling`)
  - **Duration**: `900` seconds
- **Action**: Wait for time to pass (delay)
  - **Duration**: `00:15:00`
- **Action**: Clouds effect
  - **Target**: Kitchen ceiling (`light.kitchen_ceiling`)

{% example %}
automation: |
  alias: "Follow a sunrise on the kitchen ceiling with drifting clouds"
  triggers:
    - trigger: time
      at: "06:30:00"
  actions:
    - action: lifx.effect_sunrise
      target:
        entity_id: light.kitchen_ceiling
      data:
        duration: 900
    - delay:
        minutes: 15
    - action: lifx.effect_clouds
      target:
        entity_id: light.kitchen_ceiling
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
