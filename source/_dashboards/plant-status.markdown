---
type: card
title: "Plant status card"
sidebar_label: Plant status
description: "The plant status card is for all the lovely botanists out there."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/naming/
    title: Entity and card naming
---

The plant status card is for all the lovely botanists out there.

<p class='img'>
<img src='/images/dashboards/plant_card.png' alt='Screenshot of the plant status card'>
Screenshot of the plant status card.
</p>

All options for this card can be configured via the user interface.

{% include dashboard/edit_dashboard.md %}

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`plant-status`"
  type: string
entity:
  required: true
  description: Entity ID of `plant` domain. For more information, see the [`plant` integration](/integrations/plant).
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
{% endconfiguration %}

### Example

Basic example:

```yaml
type: plant-status
entity: plant.bonsai
```
