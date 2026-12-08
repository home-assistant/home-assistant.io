---
type: card
title: "Gauge card"
sidebar_label: Gauge
description: "The gauge card is a basic card that allows visually seeing sensor data."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/naming/
    title: Entity and card naming
---

The gauge card is a basic card that allows visually seeing sensor data.

<p class='img'>
<img src='/images/dashboards/gauge_card.gif' alt='Screenshot of the Gauge card'>
Screenshot of the gauge card.
</p>

<p class='img'>
<img src='/images/dashboards/gauge_needle_card.png' alt='Screenshot of the Gauge card in needle mode'>
Screenshot of the gauge card in needle mode.
</p>

All options for this card can be configured via the user interface.

{% include dashboard/edit_dashboard.md %}

## Colors of the gauge

In the card editor, use **Color mode** to choose how the gauge is colored:

- **Single color**: The gauge always has the same color. Select a color, or keep the default **Info color**.
- **Severity**: The gauge is green, yellow, or red, depending on the value. Enter the value from which each color starts.
- **Segments**: Define your own ranges. For each segment, enter the value it starts **From**, select a **Color**, and optionally enter a **Label**.

If **Display as needle gauge** is turned on, the severity colors or segments are shown as colored bands along the gauge, and the needle points at the value. Otherwise, the whole gauge takes the color of the range that the value is in.

Color names such as `red`, `green`, or `amber` are theme colors and follow your theme. To use an exact color instead, enter a hex color code, for example, `#FF0000`.

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`gauge`"
  type: string
entity:
  required: true
  description: Entity ID to show.
  type: string
attribute:
  required: false
  description: Attribute from the selected entity to display
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
  default: "[Default name of the entity](/dashboards/naming/#default-name)"
unit:
  required: false
  description: Unit of measurement given to data.
  type: string
  default: Unit of measurement given by entity
theme:
  required: false
  description: Override the used theme for this card with any loaded theme. For more information about themes, see the [frontend documentation](/integrations/frontend/).
  type: string
min:
  required: false
  description: Minimum value for graph.
  type: integer
  default: 0
max:
  required: false
  description: Maximum value for graph.
  type: integer
  default: 100
needle:
  required: false
  description: Show the gauge as a needle gauge. Severity colors and segments are shown as colored bands along the gauge.
  type: boolean
  default: false
severity:
  required: false
  description: Colors the gauge green, yellow, or red, depending on the value. Ignored when segments are provided. With `needle` set to `true`, the colors are shown as bands along the gauge. Otherwise, the whole gauge takes the color of the range that the value is in.
  type: map
  keys:
    green:
      required: true
      description: Value from which to start green color.
      type: integer
    yellow:
      required: true
      description: Value from which to start yellow color.
      type: integer
    red:
      required: true
      description: Value from which to start red color.
      type: integer
segments:
  required: false
  description: List of colors and their corresponding start values. Segments override the severity settings.
  type: list
  keys:
    from:
      required: true
      description: Value from which to start the color.
      type: integer
    color:
      required: true
      description: "Color of the segment. Can be a theme color, such as `red`, which follows your theme, or any CSS color, such as `#0000FF` or `rgb(255, 120, 0)`."
      type: string
    label:
      required: false
      description: Label of the segment. This will be shown instead of the value.
      type: string
color:
  required: false
  description: "Color of the gauge. Ignored when severity or segments is provided. Can be a theme color, such as `red`, which follows your theme, or any CSS color, such as `#0000FF` or `rgb(255, 120, 0)`."
  type: string
  default: Info color of your theme
tap_action:
  required: false
  description: Action taken on card tap. See [action documentation](/dashboards/actions/#tap-action).
  type: map
hold_action:
  required: false
  description: Action taken on card tap and hold. See [action documentation](/dashboards/actions/#hold-action).
  type: map
double_tap_action:
  required: false
  description: Action taken on card double tap. See [action documentation](/dashboards/actions/#double-tap-action).
  type: map
{% endconfiguration %}

### Examples

Title and unit of measurement:

```yaml
type: gauge
name: CPU Usage
unit: '%'
entity: sensor.cpu_usage
```

<p class='img'>
<img src='/images/dashboards/gauge_card.gif' alt='Screenshot of the gauge card with custom title and unit of measurement'>
Screenshot of the gauge card with custom title and unit of measurement.
</p>

Define the severity map:

```yaml
type: gauge
name: With Severity
unit: '%'
entity: sensor.cpu_usage
severity:
  green: 0
  yellow: 45
  red: 85
```

Multiple segments:

<p class='img'>
<img src='/images/dashboards/gauge_segments.png' alt='Screenshot of the gauge card with multiple colored segments.'>
Screenshot of the gauge card with multiple colored segments.
</p>

```yaml
type: gauge
entity: sensor.kitchen_humidity
needle: true
min: 20
max: 80
segments:
  - from: 0
    color: '#db4437'
  - from: 35
    color: '#ffa600'
  - from: 40
    color: '#43a047'
  - from: 60
    color: '#ffa600'
  - from: 65
    color: '#db4437'
```

CSS variables can be used (instead of CSS '#rrggbb') for default gauge segment colors:

- `var(--success-color)` for green color
- `var(--warning-color)` for yellow color
- `var(--error-color)` for red color
- `var(--info-color)` for blue color

Therefore, the previous example can be defined also as:

```yaml
type: gauge
entity: sensor.kitchen_humidity
needle: true
min: 20
max: 80
segments:
  - from: 0
    color: var(--error-color)
  - from: 35
    color: var(--warning-color)
  - from: 40
    color: var(--success-color)
  - from: 60
    color: var(--warning-color)
  - from: 65
    color: var(--error-color)
```

Display attribute of an entity instead of its state:

```yaml
type: gauge
entity: sensor.back_door_info
attribute: battery_level
unit: '%'
max: 100
```
In this example, the card displays the `battery_level` attribute of the `sensor.back_door_info` entity.
