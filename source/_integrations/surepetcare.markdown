---
description: Instructions on how to integrate the Sure Petcare cat and pet flaps into Home Assistant.
ha_release: 0.104
ha_domain: surepetcare
---

The **Sure Petcare** {% term integration %} allows you to get information on your Sure Petcare Connect Pet or Cat Flap.

{% include integrations/config_flow.md %}

## Supported functionality

These are the entities available in the Sure Petcare integration.

### Pets

#### Binary sensors

- **Presence**: Whether the pet is inside (presence).

#### Sensors

- **Last seen flap device ID**: Last flap device ID used by the pet (useful for the [pet select location blueprint](#pet-select-location-template-entity)). `unknown` if the last status is not from a flap update. This sensor is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
- **Last seen user ID**: Last user ID that manually changed the pet location (useful for the [pet select location blueprint](#pet-select-location-template-entity)). `unknown` if the last status is not from a manual update. This sensor is disabled by default.

#### Switches

- **Indoor mode (flap name)**: One switch per pet and cat flap the pet is registered on. When on, the pet can come in through that flap but cannot go out (the "Indoor only" setting in the Sure Petcare app). The flap usually confirms a change within 20 seconds; until then, the switch shows the new state as assumed. If the flap does not confirm the change within about a minute, the action fails and the switch returns to the last reported state.

### Pet and cat flaps

#### Binary sensors

- **Connectivity**: Device connectivity (online); shows device RSSI when available.

#### Locks

- **Locked in**: Lock state: flap locked to allow entry only.
- **Locked out**: Lock state: flap locked to allow exit only.
- **Locked all**: Lock state: flap locked both ways.

#### Sensors

- **Battery level**: Battery level percentage (derived from battery voltage).

### Feeders

#### Binary sensors

- **Connectivity**: Feeder connectivity (online); shows device RSSI when available.

#### Sensors

- **Battery level**: Battery level percentage (derived from battery voltage).

### Felaqua

#### Binary sensors

- **Connectivity**: Felaqua connectivity (online); shows device RSSI when available.

#### Sensors

- **Felaqua**: Water remaining in the bowl.
- **Battery level**: Battery level percentage (derived from battery voltage).

### Hub

#### Binary sensors

- **Connectivity**: Hub connectivity (online); attributes include `led_mode` and `pairing_mode`.

{% include integrations/actions.md %}

## Blueprints

### Pet select location (template entity)

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://gist.github.com/Zhephyr54/846f369dce673a989e141e9c2555e4d2" %}
<!-- markdownlint-enable MD034 -->

Create a select entity for a pet representing its current location.
This is especially useful if you have multiple flaps that do not directly lead outside and the existing binary sensors can't accurately reflect your pets' locations.

Supports up to 10 flaps.

The sync is one-way only. While the pet select location is synced from the pet binary sensor, manually changing the select entity state won't impact the pet binary sensor (thus no impact in Sure Petcare).
