---
title: "Entity and system integrations"
description: "Entity and system integrations are the parts of Home Assistant that work in the background, such as the entity types, the web interface, and the database. Learn how they differ from other integrations."
related:
  - docs: /docs/configuration/all-entity-and-system-integrations/
    title: All entity and system integrations
  - docs: /docs/apps-and-integrations/
    title: Apps and integrations
  - docs: /docs/configuration/entities_domains/
    title: Entities and domains
---

Entity integrations and system integrations are the parts of Home Assistant that work in the background. Other integrations rely on them. They don't connect to a device or a service. For that reason, most of them are not part of the [list of integrations](/integrations/).

## Entity integrations

An entity integration provides an {% term entity %} type that other integrations use. Examples are light, sensor, and switch. An integration for a specific device, like a smart bulb, uses the light integration to show the bulb as a light entity. For more about entity types and domains, refer to [Entities and domains](/docs/configuration/entities_domains/).

## System integrations

A system integration provides a feature of Home Assistant itself. Examples are the web interface, the database, and the web server. Many system integrations are set up automatically.

## Additional integration pages

Some integrations have documentation pages that belong to another integration. Examples are MQTT Light and MQTT Sensor, which belong to the MQTT integration. These additional integration pages are not part of the list of integrations either. For example, the MQTT integration page links to its additional pages.

## Finding the documentation

The documentation of each entity integration, system integration, and additional integration page is listed under [All entity and system integrations](/docs/configuration/all-entity-and-system-integrations/).
