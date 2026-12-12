---
title: "Entities and domains"
description: "Entities are the building blocks of Home Assistant: each device, sensor, or service appears as one or more entities, grouped by entity type, such as light, switch, or sensor."
related:
  - docs: /docs/configuration/state_object/
    title: State object, entity state and attributes
---

Your devices are represented in Home Assistant as entities. Entities are the basic building blocks to hold data in Home Assistant. An entity represents a {% term sensor %}, actor, or function in Home Assistant. Entities are used to monitor physical properties or to control other entities. An entity is usually part of a {% term device %} or a {% term service %}. Entities have [states](/docs/configuration/state_object/) and [state attributes](/docs/configuration/state_object/#attributes).

All your entities are listed in the entities table, under {% my entities title="**Settings** > **Devices & services** > **Entities**" %}.

<p class='img'><img src='/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Screenshot showing the Entities table">Screenshot of the Entities table. Each line represents an entity.</p>

## Entity types

An entity type is a category of entities that share the same possible states, attributes, and actions.
Entities of one type also look and behave the same in the user interface.
Examples are lights, sensors, and switches.

A Philips Hue bulb and an IKEA bulb are both lights.
Both use the light entity type, so you control them in the same way:

```yaml
actions:
  # A Philips Hue bulb
  - action: light.turn_on
    target:
      entity_id: light.kitchen
  # An IKEA bulb
  - action: light.turn_on
    target:
      entity_id: light.bedroom
```

Both entity IDs start with `light`.
This is the name of the entity type.
It is also the domain of the light integration, which provides the entity type. For details, refer to [Domains](#domains).
The action `light.turn_on` works for both bulbs, because both are lights.
The rest of the entity ID, like `kitchen`, comes from the name of the entity, not from the brand or the integration.

Each entity type is provided by an entity {% term integration %}, like the light, sensor, or switch integration.
Integrations that connect Home Assistant to a specific device, service, or protocol, like Hue, Matter, or Zigbee, use these entity types for their entities.
This is why a Hue bulb and an IKEA bulb look and behave the same in Home Assistant.

The integrations that provide entity types are also referred to as *building block integrations* or *entity integrations*.
For the list, refer to [All entity and system integrations](/docs/configuration/all-entity-and-system-integrations/#entity-integrations).
Some system integrations also provide an entity type, for example, automation and script.
Other system integrations, like Recorder and HTTP, provide features of Home Assistant itself.
For details, refer to [Entity and system integrations](/docs/configuration/entity-and-system-integrations/).

## Entity IDs

Every entity has an entity ID, which is its unique name in Home Assistant.
An entity ID has two parts, separated by a dot: the entity type and the object ID.
For example, in `light.bed_light`, `light` is the entity type and `bed_light` is the object ID.

Home Assistant creates the object ID from the name of the entity.
A name can contain a brand name, but that doesn't change the entity type.
For example, a light named "Hue kitchen" gets the entity ID `light.hue_kitchen`.
Its entity type is still `light`, and `hue` is only part of the name.

Some helpers provide an entity type of their own.
For example, the entity ID `input_boolean.guest_mode` starts with `input_boolean`, because the input boolean helper provides that entity type.

## Domains

Each integration in Home Assistant has a unique identifier: a domain.
For example, the domain of the light integration is `light`, and the domain of the Philips Hue integration is `hue`.
A domain appears at the start of entity IDs and action names:

- In an entity ID, the first part is the domain of the integration that provides the entity type. For the light entity type, that is `light`. This is why the entity type and its domain are the same word in an entity ID. The domain of an entity integration is also called an entity domain.
- In an {% term action %} name, the first part is the domain of the integration that provides the action. An integration can provide actions of its own, which start with its own domain, not with an entity type.

The following example uses both:

```yaml
actions:
  # An action of the light integration, for a light entity
  - action: light.turn_on
    target:
      entity_id: light.kitchen
  # An action of the Hue integration, for a Hue scene entity
  - action: hue.activate_scene
    target:
      entity_id: scene.living_room_relax
```

The Hue integration provides the action `hue.activate_scene`, so its name starts with `hue`.
The entity IDs start with `light` and `scene`, because those are the entity types of the entities.
No entity ID starts with `hue`, because Hue doesn't provide an entity type of its own.
