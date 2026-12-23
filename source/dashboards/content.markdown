---
title: "Card content"
description: "Choose what a dashboard card shows about an entity: its names, its state, its attributes, and your own text."
related:
  - docs: /dashboards/tile/
    title: Tile card
  - docs: /dashboards/badges/#entity-badge
    title: Entity badge
  - docs: /dashboards/heading/#entity-badge
    title: Heading card
  - docs: /dashboards/entities/
    title: Entities card
  - docs: /dashboards/naming/
    title: Card naming
---

Some dashboard cards and badges let you choose the text they show about an {% term entity %}.
You can combine several pieces of information, such as the entity's name, state, and attributes.

For example, a card for a light can show "Living room Bar lamp" or "On · 68% · 5 minutes ago".

## Card content: different parts

The content is built from parts, shown in the order you choose:

- **Names**: The name of the entity, its device, its parent device, its area, or its floor.
- **State**: The state of the entity, or when it last changed or was last updated. A timer can also show its remaining time, and an update entity its install status.
- **Attributes**: Any attribute of the entity, like the brightness of a light or the current temperature of a thermostat.
- **Text**: Your own text, like a label.

Home Assistant adds the separators for you. Names and text are separated with a space. The state and attributes are separated with a dot (`·`).
For example, **Area name** and **Entity name** show "Living room Bar lamp", and **State** and **Brightness** show "On · 68%".

A part without a value is left out. For example, the area name is not shown when the entity has no area.
If the content has attributes but no state, and none of the attributes has a value, the card shows the state instead.

## Default content

If you don't change the content, the card or badge shows its default content.
Depending on the option, the default is the name or the state of the entity, or nothing:

- Name: The default name of the entity. See [default name](/dashboards/naming/#default-name).
- State: The state of the entity. For some entities, it shows more useful information instead. For example, a light shows its brightness, and a climate entity shows its state and its current temperature.

The documentation of each card and badge lists the default for each of its options.

## Changing the content in the dashboard editor

1. In the top-right corner of your dashboard, select **Edit dashboard** ({% icon "mdi:pencil" %}), then select the card or badge you want to change.
2. Go to the field you want to change, for example, **Primary information** on a tile card, or **Content** on an entity badge.
3. Build the content from its parts:
   - To add a part, select **Add**, then select a name, the state, or an attribute.
     Next to most options, you see the current value for the entity.
   - To add your own text, select **Add**, then select **Text**. Enter your text and select {% icon "mdi:check" %}.
   - To change a part, select it.
   - To change the order, drag the parts. If the card has several of these fields, you can also drag a part from one field to another.
   - To remove a part, select its {% icon "mdi:close" %} button.
   - To show nothing, remove all the parts.
   - To go back to the default content, select **Restore default** ({% icon "mdi:restore" %}).
4. Select **Save**.

## Content in YAML

You can also set the content in YAML.
The name of the option depends on the card.
The following snippets use an option called `secondary`.

To show fixed text, use a string:

```yaml
secondary: "My custom text"
```

To combine parts, use a list. The parts are shown in the order of the list:

```yaml
secondary:
  - type: state
  - type: attribute
    attribute: brightness
  - type: state
    state: last_changed
```

To show nothing, set it to `false`:

```yaml
secondary: false
```

Each part of the list has these options:

{% configuration content-part %}
type:
  required: true
  description: "The kind of part: `name`, `state`, `attribute`, `text`, or `entity_id`. The `entity_id` part shows the entity ID and is only available in YAML."
  type: string
name:
  required: false
  description: "Which name to show: `entity`, `device`, `parent_device`, `area`, or `floor`. Required for a `name` part."
  type: string
state:
  required: false
  description: "For a `state` part, shows other information than the state: `last_changed`, `last_updated`, `remaining_time` for a timer, or `install_status` for an update entity."
  type: string
attribute:
  required: false
  description: The attribute to show. Required for an `attribute` part.
  type: string
text:
  required: false
  description: The text to show. Required for a `text` part.
  type: string
{% endconfiguration %}

## Examples

The examples use the [tile card](/dashboards/tile/), with its `primary` and `secondary` options.

### Area and entity name

```yaml
type: tile
entity: light.living_room_bar_lamp
primary:
  - type: name
    name: area
  - type: name
    name: entity
```

This shows something like "Living room Bar lamp".

### State with a label

```yaml
type: tile
entity: sensor.living_room_temperature
secondary:
  - type: text
    text: "Now:"
  - type: state
```

This shows something like "Now: 21.5 °C".

### State and when it last changed

```yaml
type: tile
entity: binary_sensor.front_door
secondary:
  - type: state
  - type: state
    state: last_changed
```

This shows something like "Closed · 5 minutes ago".
