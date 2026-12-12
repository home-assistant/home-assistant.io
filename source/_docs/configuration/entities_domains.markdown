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

An entity type is a category of entities that have the same kind of states and attributes.
Entities of one type also offer the same standard actions, if the type has any, and look similar in the user interface.
Examples are lights, sensors, and switches.
Not every entity of a type can do the same.
For example, not every light can be dimmed.

A Philips Hue bulb and an IKEA bulb are both lights.
Both use the light entity type, so you can control them with the same actions:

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
This is the domain of the light integration, which provides the light entity type.
The domain also names the entity type.
For details, refer to [Domains](#domains).
The action `light.turn_on` works for both bulbs, because both are lights.
The rest of the entity ID, like `kitchen`, is the object ID.
It identifies the entity, not the entity type or the integration.

Each entity type is provided by an {% term integration %}.
Entity integrations, like the light, sensor, and switch integrations, provide entity types that other integrations use.
Integrations that connect Home Assistant to a specific device, service, or protocol, like Hue, Matter, or Zigbee, use these entity types for their entities.
This is why a Hue bulb and an IKEA bulb look and behave in a similar way in Home Assistant.

Entity integrations are also referred to as *building block integrations*.
For the list, refer to [All entity and system integrations](/docs/configuration/all-entity-and-system-integrations/#entity-integrations).
Some system integrations also provide an entity type.
Examples are automation and script.
Other system integrations provide features of Home Assistant itself.
Examples are Recorder and HTTP.
For details, refer to [Entity and system integrations](/docs/configuration/entity-and-system-integrations/).

## Entity IDs

Every entity has an entity ID, which is its unique identifier in Home Assistant.
An entity ID has two parts, separated by a dot: the domain and the object ID.
The domain shows what kind of entity it is.
This kind is also called the entity type.
For example, in `light.bed_light`, `light` is the domain and `bed_light` is the object ID.

When Home Assistant creates an entity, it suggests a default object ID based on the name of the entity and where the entity belongs, like its device or area.
Renaming the entity later doesn't change its entity ID.
A name can contain a brand name, but that doesn't change the domain.
For example, a light named "Hue kitchen" gets the entity ID `light.hue_kitchen` by default.
Its domain is still `light`, and `hue` is only part of the name.

Some helpers provide an entity type of their own.
For example, the entity ID `input_boolean.guest_mode` starts with `input_boolean`, because the input boolean helper provides that entity type.

## Domains

Each integration in Home Assistant has a unique identifier: a domain.
For example, the domain of the light integration is `light`, and the domain of the Philips Hue integration is `hue`.
A domain appears at the start of entity IDs and action names:

- In an entity ID, the first part is the domain of the integration that provides the entity type. For the light entity type, that is `light`.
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
The entity IDs start with `light` and `scene`, because the light and scene integrations provide the entity types of those entities.
No entity ID starts with `hue`, because Hue doesn't provide an entity type of its own.
