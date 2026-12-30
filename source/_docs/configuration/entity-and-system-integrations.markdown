---
title: "Entity and system integrations"
description: "Entity and system integrations provide the building blocks and core features of Home Assistant, such as entity types and the web interface. Learn how they differ from other integrations."
related:
  - docs: /docs/configuration/all-entity-and-system-integrations/
    title: All entity and system integrations
  - docs: /docs/apps-and-integrations/
    title: Apps and integrations
  - docs: /docs/configuration/entities_domains/
    title: Entities and domains
---

Entity integrations provide the building blocks that other integrations use. System integrations provide core features of Home Assistant itself. They usually don't connect to a specific device or service, so most of them aren't part of the [list of integrations](/integrations/).

## Entity integrations

An entity integration provides an {% term entity %} type that other integrations use. Examples are light, sensor, and switch. An integration for a specific device, like a smart bulb, uses the light integration to show the bulb as a light entity. For more about entity types and domains, refer to [Entities and domains](/docs/configuration/entities_domains/).

## System integrations

A system integration provides a feature of Home Assistant itself. Many system integrations are set up automatically. The following system integrations are two examples:

- [Recorder](/integrations/recorder/) stores the history of your home in a database. The [History](/integrations/history/) and [Activity](/integrations/logbook/) panels depend on it. Without Recorder, Home Assistant still shows the current state of your home, but it does not keep the history.
- [HTTP](/integrations/http/) is the web server of Home Assistant. It serves the web interface and the APIs of Home Assistant.

## Additional integration pages

Some integrations have documentation pages that belong to another integration. Examples are MQTT Light and MQTT Sensor, which belong to the MQTT integration. These additional integration pages are not part of the list of integrations either. For example, the MQTT integration page links to its additional pages.

## Finding the documentation

The documentation of each entity integration, system integration, and additional integration page is listed under [All entity and system integrations](/docs/configuration/all-entity-and-system-integrations/).
