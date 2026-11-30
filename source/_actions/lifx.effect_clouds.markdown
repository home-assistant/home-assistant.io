---
title: "Clouds effect"
action: lifx.effect_clouds
domain: lifx
description: "Start the firmware-based Clouds effect, which drifts clouds across a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube."
related_actions:
  - lifx.effect_sunrise
  - lifx.effect_sunset
  - lifx.effect_stop
---

Use this action to drift clouds across the sky on a LIFX Ceiling, Luna, Mirror, E26 Candle, or E26 Tube. It is the **Clouds** effect from the LIFX smartphone app, with the same default speed and colors. The effect runs on the light itself, so it keeps going even if Home Assistant restarts.

This is a good way to keep a gentle cloud animation running in the background. If your target includes LIFX lights that cannot run the effect, those lights are left as they are.

{% include actions/ui_header.md %}

To run the Clouds effect from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Clouds effect**.
6. Select what you want to control. Under **By target** (see [Targets](#targets)), pick the area your light is in (like your living room or bedroom). You can also select a floor, a device, a specific entity, or a label.
7. _Optional_: set **Speed** to control how fast the clouds move, and **Duration** to control how long the effect runs.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Power on:
  description: Turn the light on before the effect starts. This is on by default. Turn it off to leave a light that is already off untouched.
  required: false
Speed:
  description: How fast the clouds move across the light, in seconds, from 0 to 86400. Defaults to 50. At 0, the effect plays once across the **Duration**, which you then have to set.
  required: false
Duration:
  description: How long the effect runs, in seconds, from 0 to 86400. Defaults to 0, which runs the effect until you stop it.
  required: false
Cloud saturation minimum:
  description: The minimum cloud saturation, from 0 to 255. Defaults to 50.
  required: false
Cloud saturation maximum:
  description: The maximum cloud saturation, from 0 to 255. Defaults to 180.
  required: false
Palette:
  description: Leave this out to use the light's built-in sky colors. To replace them, give a list of 1 to 6 colors. Each color is a hue (0 to 360), saturation (0 to 100), brightness (0 to 100), and Kelvin (1500 to 9000) value.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `lifx.effect_clouds`. A basic example looks like this:

{% example %}
action: |
  action: lifx.effect_clouds
  target:
    entity_id: light.lifx_ceiling
  data:
    speed: 30
{% endexample %}

This drifts clouds across the LIFX Ceiling light at a speed of 30 until you stop the effect.

### Options in YAML

{% options_yaml %}
power_on:
  description: Turn the light on before the effect starts. Set to `false` to leave a light that is already off untouched.
  required: false
  type: boolean
  default: true
speed:
  description: How fast the clouds move across the light, in seconds, from 0 to 86400. At 0, the effect plays once across the `duration`, which you then have to set.
  required: false
  type: integer
  default: 50
duration:
  description: How long the effect runs, in seconds, from 0 to 86400. At 0, the effect runs until you stop it.
  required: false
  type: integer
  default: 0
cloud_saturation_min:
  description: The minimum cloud saturation, from 0 to 255.
  required: false
  type: integer
  default: 50
cloud_saturation_max:
  description: The maximum cloud saturation, from 0 to 255.
  required: false
  type: integer
  default: 180
palette:
  description: Leave this out to use the light's built-in sky colors. To replace them, give a list of 1 to 6 colors. Each color is a hue (0 to 360), saturation (0 to 100), brightness (0 to 100), and Kelvin (1500 to 9000) value.
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## Good to know

- Clouds is one of the three sky effects, with [Sunrise](/actions/lifx.effect_sunrise/) and [Sunset](/actions/lifx.effect_sunset/). They need a matrix light running firmware 4 or later. The LIFX Ceiling, Luna, Mirror, E26 Candle, and E26 Tube ship with it. Matrix lights still on firmware 3, such as the E12 Candle, do not support them.
- Lights in the target that cannot run the effect are skipped, so you can point this action at an area that also holds other lights. When you target lights by entity and none of them can run it, the action fails with the message "The targets of action lifx.effect_clouds include no LIFX light that runs the Sky effect". When you target an area, floor, device, or label instead, no error is returned.
- How much detail you see depends on the light. The effect spreads a pattern across the pixels, so it looks most detailed on a light with many of them, like the Ceiling. On a light with only a handful of zones, such as the Path, you still get a blue sky with lighter shapes drifting past, just a coarser one.
- Speed 0 without a duration fails with an error, because the effect would otherwise run at a default speed instead.
- The palette is optional, and shared with the [Sunrise effect](/actions/lifx.effect_sunrise/) and the [Sunset effect](/actions/lifx.effect_sunset/). Its first color is the background sky. The other colors are the ones a sunrise or sunset uses, which are listed on those pages.
- Each palette color is a list of four numbers in the order hue, saturation, brightness, Kelvin. A saturation or brightness of 1 or less is read as a fraction, so `0.5` and `50` both mean 50%, and `1` means 100%, not 1%.
- To stop the animation, use the [Stop effect](/actions/lifx.effect_stop/) action. The light goes back to the color and power state it had before the effect started.
- Because the effect runs in the light's firmware, it keeps running until you stop it, turn the light off, or start a different effect.
- You can also start this effect with default options by calling [Turn on light](/actions/light.turn_on/) with the effect set to `effect_clouds`. While it runs, the light reports `effect_clouds` as its effect.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: drift clouds across the ceiling on a cloudy afternoon

When the weather turns cloudy, drift clouds across the living room ceiling light for an hour.

- **Trigger**: Entity: Home weather (`weather.home`) changes to Cloudy
- **Action**: Clouds effect
  - **Target**: Living room ceiling (`light.living_room_ceiling`)
  - **Duration**: `3600` seconds

{% example %}
automation: |
  alias: "Drift clouds across the living room ceiling when it is cloudy"
  triggers:
    - trigger: state
      entity_id: weather.home
      to: cloudy
  actions:
    - action: lifx.effect_clouds
      target:
        entity_id: light.living_room_ceiling
      data:
        duration: 3600
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
