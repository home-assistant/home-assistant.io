---
title: "Card content"
description: "Choose what a dashboard card shows about an entity: its names, its state, its attributes, and your own text."
related:
  - docs: /dashboards/tile/
    title: Tile card
  - docs: /dashboards/naming/
    title: Card naming
---

The [tile card](/dashboards/tile/) shows two lines of text about an {% term entity %}.
By default, the first line shows its name and the second line shows its state.
You can choose what each line shows, and combine several pieces of information on one line.

For example, a tile card for a light can show `Living room Bar lamp` on the first line and `On · 68 % · 5 minutes ago` on the second line.

## Parts of a line

A line is built from parts, shown in the order you choose:

- **Names**: The name of the entity, its device, its parent device, its area, or its floor.
- **State**: The state of the entity, or when it last changed or was last updated. A timer can also show its remaining time, and an update entity its install status.
- **Attributes**: Any attribute of the entity, like the brightness of a light or the current temperature of a thermostat.
- **Text**: Your own text, like a label or a separator.

A part without a value is left out. For example, the area name is not shown when the entity has no area.
If none of the attributes on a line has a value and the line doesn't show the state, the state is shown instead.

## Default content

If you don't change a line, the card shows its default content:

- The first line shows the default name of the entity. See [default name](/dashboards/naming/#default-name).
- The second line shows the state of the entity. For some entities, it shows more useful information instead. For example, a light shows its brightness, and a climate entity shows its state and its current temperature.

## Changing the content in the dashboard editor

1. In the top-right corner of your dashboard, select **Edit dashboard** ({% icon "mdi:pencil" %}), then select {% icon "mdi:pencil" %} on the card you want to change.
2. Go to the **Primary information** field for the first line, or the **Secondary information** field for the second line.
3. Build the line from its parts:
   - To add a part, select **Add**, then select a name, the state, or an attribute.
     Next to most options, you see the current value for the entity.
   - To add your own text, select **Add**, then select **Text**. Enter your text and select {% icon "mdi:check" %}.
   - To change a part, select it.
   - To change the order, drag the parts. You can also drag a part from one field to the other.
   - To remove a part, select its {% icon "mdi:close" %} button.
4. To hide the second line, remove all the parts from **Secondary information**.
5. To go back to the default content, select **Restore default** ({% icon "mdi:restore" %}).
6. Select **Save**.

## Separators between parts

Home Assistant adds a separator between the parts of a line:

- Names and your own text are separated by a space.
- All other parts are separated by a dot (`·`).
- If your text starts or ends with a space or a punctuation mark, a space is used on that side instead of the dot.
  Inside brackets and before a closing punctuation mark, like a comma, nothing is added.
  This lets you write your own separators, like `-`, `:`, or brackets.

For example, for a light called `Bar lamp` in the living room:

- **Area name**, **Entity name**: `Living room Bar lamp`
- **State**, **Brightness**: `On · 68 %`
- **State**, the text `-`, **Brightness**: `On - 68 %`
- **State**, the text `(`, **Brightness**, the text `)`: `On (68 %)`
- The text `Light:`, **State**: `Light: On`

## Content in YAML

You can also set the content of a line in YAML.
The examples use the `secondary` option of the tile card. The `primary` option works the same way.

To show a fixed text, use a string:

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

To hide the line, set it to `false`:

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

This shows something like "Living room Bar lamp" on the first line.

### State with a label

```yaml
type: tile
entity: sensor.living_room_temperature
secondary:
  - type: text
    text: "Now:"
  - type: state
```

This shows something like "Now: 21.5 °C" on the second line.

### State and when it last changed

```yaml
type: tile
entity: binary_sensor.front_door
secondary:
  - type: state
  - type: text
    text: " since "
  - type: state
    state: last_changed
```

This shows something like "Closed since 5 minutes ago" on the second line.
