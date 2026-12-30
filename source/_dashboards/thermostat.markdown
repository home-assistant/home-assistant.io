---
type: card
title: "Thermostat card"
sidebar_label: Thermostat
description: "The thermostat card gives control of your climate or water heater entity, allowing you to change the temperature and mode of the entity."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/naming/
    title: Entity and card naming
---

The thermostat card gives control of your [climate](/integrations/category/climate/) {% term entity %} or [water heater](/integrations/category/climate/water_heaters/) {% term entity %}, allowing you to change the temperature and mode of the {% term entity %}.

<p class='img'>
  <img src='/images/dashboards/thermostat_card.png' alt='Screenshot of the thermostat card'>
  Screenshot of the thermostat card.
</p>

All options for this card can be configured via the user interface.

{% include dashboard/edit_dashboard.md %}

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`thermostat`"
  type: string
entity:
  required: true
  description: Entity ID of `climate` or `water_heater` domain.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
  default: Name of entity.
theme:
  required: false
  description: Override the used theme for this card with any loaded theme. For more information about themes, see the [frontend documentation](/integrations/frontend/).
  type: string
show_current_as_primary:
  required: false
  description: Show current temperature as primary information instead of target temperature. The target temperature will be displayed as secondary information.
  type: boolean
  default: false
features:
  required: false
  description: Additional widgets to control your entity. See [available features](/dashboards/features). Only climate or water heater related features are supported.
  type: list
{% endconfiguration %}

### Example

```yaml
type: thermostat
entity: climate.nest
```
