---
type: card
title: "Tile card"
sidebar_label: Tile
description: "The tile card gives you a quick overview of an entity. The card allows you to toggle the entity, show the more-info dialog, or custom actions."
related:
  - docs: /dashboards/actions/
    title: Card actions
  - docs: /dashboards/naming/
    title: Card naming
  - docs:  /dashboards/features/
    title: Card features
  - docs: /dashboards/cards/
    title: Dashboard cards
---

The tile card gives you a quick overview of an {% term entity %}. The card allows you to add tap actions, and features to control the entity. You can also select the {% term entity %} to open the **More info** dialog. A badge is shown for some {% term entities %} like the [climate](/integrations/climate) or [person](/integrations/person) {% term entities %}.

{% include dashboard/demo.html demo="tile_sections" caption='The circular background behind an icon indicates that there is a tap action. The "Downstairs" and "Upstairs" climate entities have a badge and a feature that is bottom-aligned.' %}

{% include dashboard/edit_dashboard.md %}

## Showing values from other entities

1. Edit the tile card and expand **Content**.
   If **Hide state** is enabled, turn it off.
2. Under **State content**, select **Add**, then **Add entity**.
3. Select the entity whose value you want to show.
   Leave **Attribute** empty to show its state, including its unit.
   To show an attribute instead, select it in **Attribute**.
4. Select **Add**, then **Save**.

The tile displays the selected values in order and updates when they change.
Its actions and features continue to use the tile's main entity.

## Configuration options

{% configuration %}
type:
  required: true
  description: "`tile`"
  type: string
entity:
  required: true
  description: Entity ID.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [naming documentation](/dashboards/naming/).
  type: [string, map, list]
icon:
  required: false
  description: Overwrites the entity icon.
  type: string
color:
  required: false
  description: Set the color when the entity is active. By default, the color is based on `state`, `domain`, and `device_class` of your entity. It accepts [color token](/dashboards/tile/#available-colors) or hex color code.
  type: string
  default: state
show_entity_picture:
  required: false
  description: If your entity has a picture, it will replace the icon.
  type: boolean
  default: false
vertical:
  required: false
  description: Displays the icon above the name and state.
  type: boolean
  default: false
hide_state:
  required: false
  description: Hide the entity state.
  type: boolean
  default: false
state_content:
  required: false
  description: >
    Content to display for the state. A string selects `state`, `last_changed`, `last_updated`, or an attribute of the tile's main entity. A map selects another entity with the required `entity` ID and optional `attribute` name. Omit `attribute` to show that entity's state with its unit. Accepts a single item or a list mixing strings and maps. Default depends on the entity domain.
  type: [string, map, list]
time_format:
  required: false
  description: >
    Controls how timestamps in `state_content` are formatted. Valid values are `relative`, `total`, `date`, `time`, and `datetime`. Can also be defined as a map with a `type` key and an optional `style` key (`long` or `short`).
  type: [string, map]
tap_action:
  required: false
  description: Action taken on card tap. See [action documentation](/dashboards/actions/#tap-action). By default, it will show the "more-info" dialog.
  type: map
hold_action:
  required: false
  description: Action taken on tap-and-hold. See [action documentation](/dashboards/actions/#hold-action).
  type: map
double_tap_action:
  required: false
  description: Action taken on double tap. See [action documentation](/dashboards/actions/#double-tap-action).
  type: map
icon_tap_action:
  required: false
  description: Action taken on icon card tap. See [action documentation](/dashboards/actions/#tap-action). By default, it will `toggle` the entity (if possible), otherwise, show the "more-info" dialog.
  type: map
icon_hold_action:
  required: false
  description: Action taken on icon tap-and-hold. See [action documentation](/dashboards/actions/#hold-action).
  type: map
icon_double_tap_action:
  required: false
  description: Action taken on icon double tap. See [action documentation](/dashboards/actions/#double-tap-action).
  type: map
features:
  required: false
  description: Additional widgets to control your entity. See [available features](/dashboards/features).
  type: list
features_position:
  required: false
  description: Position of the features on the tile card. Can be `bottom` or `inline`. When set to `inline`, the first feature is displayed next to the name and any remaining features are displayed below it, two per row. A feature that is alone on a row takes the full width. `inline` is not compatible with the `vertical` option.
  type: string
  default: bottom

{% endconfiguration %}

## Examples

Alternatively, the card can be configured using YAML:

{% include dashboard/demo.html demo="tile_cover" caption="The tile card." %}

```yaml
type: tile
entity: cover.kitchen_window
```

{% include dashboard/demo.html demo="tile_icon_color" caption="The tile card with its own icon and color." %}

```yaml
type: tile
entity: light.bedroom
icon: mdi:lamp
color: yellow
```

```yaml
type: tile
entity: person.anne_therese
show_entity_picture: true
```

{% include dashboard/demo.html demo="tile_vertical" caption="A vertical tile card without the state." %}

```yaml
type: tile
entity: person.anne_therese
vertical: true
hide_state: true
```

{% include dashboard/demo.html demo="tile_state_content" caption="The tile card showing the state, brightness, and when it last changed." %}

```yaml
type: tile
entity: light.living_room
state_content:
  - state
  - brightness
  - last-changed
```

{% include dashboard/demo.html demo="tile_vacuum_commands" caption="The tile card with the vacuum commands feature." %}

```yaml
type: tile
entity: vacuum.ground_floor
features:
  - type: vacuum-commands
    commands:
      - start_pause
      - return_home
```

## Available colors

The following colors are available to colorize the tile card: `primary`, `accent`, `disabled`, `red`, `pink`, `purple`, `deep-purple`, `indigo`, `blue`, `light-blue`, `cyan`, `teal`, `green`, `light-green`, `lime`, `yellow`, `amber`, `orange`, `deep-orange`, `brown`, `grey`, `blue-grey`, `black`, `white`, or any hex color code (for example, `#93c47d`).
