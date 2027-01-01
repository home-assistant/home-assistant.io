---
description: Instructions how to integrate Nanoleaf Panels into Home Assistant.
ha_release: 0.67
ha_domain: nanoleaf
---

The **Nanoleaf** {% term integration %} allows you to control and monitor Nanoleaf Light Panels, Canvas, Shapes, Elements, Lines, and Essentials lights. The Nanoleaf Remote is not supported.

Nanoleaf Essentials lights do not send state changes to Home Assistant, so changes made outside of Home Assistant (for example in the Nanoleaf app) can take up to a minute to show up. Controlling Nanoleaf Essentials lights over Thread and Bluetooth is also possible using the [HomeKit Controller](/integrations/homekit_controller/) integration.

{% include integrations/config_flow.md %}

## Transition and brightness

When using a transition in an action (such as `light.turn_on`), the transition is only applied to brightness and does not apply to color. When an action has a transition set, but no brightness is included, the light will automatically transition to 100% brightness.

## Screen mirroring modes

For the Nanoleaf 4D, the Screen Mirroring modes (1D, 2D, 3D, and 4D) are available as effects of the light entity. Selecting one of them activates the mode, and the active mode is shown as the current effect.

## Touch gestures

Devices with touch support expose a **Touch gesture** event entity for the whole device and one event entity for each touch panel, so a tap on one panel can do something different from a tap on another.

The **Touch gesture** entity fires on every tap and swipe, including the swipe's direction. A panel's own entity fires only on taps on that panel.

### Setting up panel entities

A panel's entity is created the first time that panel is tapped.

1. After adding the device, tap each panel once with two or more fingers, firm and fast.
2. To find out which entity is which panel, tap one panel again, then go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your Nanoleaf device.
   - New panel entities are named **Panel** followed by the panel's ID.
   - The panel you tapped is the entity showing the time of your tap.
3. Select that entity, open its settings, and change its name, for example to `Left panel`.
4. Repeat steps 2 and 3 for each panel.

## Known limitations

The panels decide what counts as a tap or a swipe, and Home Assistant has no setting for it. The notes below come from testing on Nanoleaf Elements (model NL52, firmware 12.4.6) and likely apply to Shapes and Canvas as well.

- Tap with two or more fingers, firm and fast. A flat hand works too. A single fingertip or a slow press is not counted.
- A tap reaches Home Assistant about a second after you lift your fingers.
- Double taps reach only the **Touch gesture** entity, and a deliberate double tap could not be registered reliably: it came through as a single tap, a swipe, or nothing.
- A swipe only registers when it crosses from one panel onto the next, with one finger or more. A swipe inside a single panel is not counted.
- Swipe directions follow the layout set in the Nanoleaf app. On the horizontal layout tested, no vertical swipe registered. If swipes come through in the wrong direction, adjust the layout orientation in the Nanoleaf app ([Nanoleaf's touch gesture guide](https://support.nanoleaf.me/hc/en-us/articles/36390836295316)).
- A touch can register with no one near the panels. Nanoleaf says the touch sensors may be overly sensitive and trigger unexpectedly, and that there's no option to adjust their sensitivity ([Panels Turn On Randomly](https://support.nanoleaf.me/hc/en-us/articles/32897430828820)). So an automation on a panel can run with no one touching it.

## Troubleshooting

{% details "A panel tap doesn't fire the panel's entity" %}

### Symptom

You tap a panel, but its entity doesn't fire.

#### Description

A tap that is too light or too slow is not counted at all. The panels also sometimes read a tap as a swipe or a double tap. When that happens, only the **Touch gesture** entity fires, and it reports the swipe or double tap. A tap read as a swipe happens more often when you tap neighboring panels one after another.

#### Resolution

1. Tap with two or more fingers, firm and fast.
2. When tapping several panels, pause a few seconds between them.
3. Tap the panel again and check that its entity shows the time of your tap.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
