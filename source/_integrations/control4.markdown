---
description: Instructions on adding a Control4 system to Home Assistant.
ha_release: '0.114'
ha_domain: control4
---

The **Control4** {% term integration %} allows you to control and monitor lights, lighting scenes, Room Media, cover, and climate devices from your local Control4 system. Your Control4 controller must be running OS 3.0+.

## Prerequisites

Before setting up, you should assign a static IP address/DHCP reservation on your router to your Control4 controller. Home Assistant must be able to communicate with the controller over the local network; 4Sight remote access is not supported.

The username and password required for this integration are the same credentials you use to log in to the Control4 mobile app and the customer portal at [https://customer.control4.com/](https://customer.control4.com/).

{% include integrations/config_flow.md %}

## Lighting scenes

Each Advanced Lighting scene set up on your Control4 system appears as a switch, grouped under an **Advanced Lighting** device. The switch is on while the scene is active.

- Turning the switch on activates the scene.
- Turning the switch off deactivates the scene. This releases the scene's lights rather than restoring the levels they had before it was activated.

They are switches rather than Home Assistant {% term scenes %} because Control4 scenes report whether they are active and can be turned off.

A scene counts as active only once its lights finish ramping to their scene levels. After you turn a scene on or off from Home Assistant, the switch keeps that state for up to 10 seconds while the lights ramp. After that, it follows the state reported by the controller, including changes made from keypads or the Control4 app. Control4 creates a `(Toggle)` companion for each scene; these are not added, since they duplicate the scene they toggle.

Scenes added to your Control4 system later are picked up automatically. If the controller does not report whether a scene is active, its switch shows as unknown. If your system has no Advanced Lighting scenes, no scene switches are created.
