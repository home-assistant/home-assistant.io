---
type: card
title: "Humidifier card"
sidebar_label: Humidifier
description: "The humidifier card gives control of your humidifier entity, allowing you to change the target humidity and mode of the entity."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/naming/
    title: Entity and card naming
---

The humidifier card lets you control and monitor humidifiers, dehumidifiers, and hygrostat devices.

<p class='img'>
  <img src='/images/dashboards/humidifier_card.png' alt='Screenshot of the humidifier card'>
  Screenshot of the humidifier card.
</p>

All options for this card can be configured via the user interface.

{% include dashboard/edit_dashboard.md %}

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`humidifier`"
  type: string
entity:
  required: true
  description: Entity ID of `humidifier` domain.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
  default: "[Default name of the entity](/dashboards/naming/#default-name)"
theme:
  required: false
  description: Override the used theme for this card with any loaded theme. For more information about themes, see the [frontend documentation](/integrations/frontend/).
  type: string
show_current_as_primary:
  required: false
  description: Show current humidity as primary information instead of target humidity. The target humidity will be displayed as secondary information.
  type: boolean
  default: false
features:
  required: false
  description: Additional widgets to control your entity. See [available features](/dashboards/features). Only humidifier related features are supported.
  type: list
{% endconfiguration %}

### Example

```yaml
type: humidifier
entity: humidifier.bedroom
name: Bedroom Humidifier
```

