---
type: card
title: "History graph card"
sidebar_label: History graph
description: "The history graph card allows you to display a graph for each of the entities listed."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/naming/
    title: Entity and card naming
---

The history graph card allows you to display a graph for each of up to eight entities.

<p class='img'>
<img src='/images/dashboards/history_graph.png' alt='Screenshot of the history graph card for entities without a unit_of_measurement'>
Screenshot of the history graph card, when the sensor has no `unit_of_measurement` defined.
</p>

<p class='img'>
<img src='/images/dashboards/history_graph_lines.png' alt='Screenshot of the history graph card for entities with a unit_of_measurement'>
Screenshot of the history graph card, when the sensor has a `unit_of_measurement` defined.
</p>

You can configure all options for this card in the card editor. To choose where entity names appear, turn on **Show entity names**. Then, under **Label position**, select **Beside the graph** or **Below each bar**. **Label position** appears only when at least one entity is shown as bars.

{% include dashboard/edit_dashboard.md %}

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: history-graph
  type: string
entities:
  required: true
  description: "A list of entity IDs or `entity` objects, see below."
  type: list
hours_to_show:
  required: false
  description: Hours to show in graph. Minimum is 1 hour. Big values can result in delayed rendering, especially if the selected entities have a lot of state changes.
  type: integer
  default: 24
title:
  required: false
  description: The card title.
  type: string
show_names:
  required: false
  description: If false, no entity names are shown in the card.
  type: boolean
  default: true
label_position:
  required: false
  description: "Position of the entity names in timeline graphs. Can be `side` or `below`. With `side`, names are shown in a column next to the timeline. With `below`, each name is shown under its bar, like in the **History** panel, and each row takes more space. If you [resized the card](/dashboards/cards/#resizing-a-card), you might need to give it more rows. Has no effect when `show_names` is `false`."
  type: string
  default: side
logarithmic_scale:
  required: false
  description: If true, numerical values on the Y-axis will be displayed with a logarithmic scale.
  type: boolean
  default: false
min_y_axis:
  required: false
  description: Lower bound for the Y-axis range.
  type: float
max_y_axis:
  required: false
  description: Upper bound for the Y-axis range.
  type: float
fit_y_data:
  required: false
  description: If true, configured Y-axis bounds would automatically extend (but not shrink) to fit the data.
  type: boolean
  default: false
expand_legend:
  required: false
  description: If true, the legend will show all items initially
  type: boolean
  default: false
{% endconfiguration %}

### Options for entities

If you define entities as objects instead of strings, you can add more customization and configuration:

{% configuration %}
entity:
  required: true
  description: Entity ID.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
color:
  required: false
  description: Sets the color of a numeric entity in a line graph. Timeline graphs ignore this option and assign colors by state automatically. The card doesn't support a list of colors for individual states. You can specify a line color such as `red` (named color), `'#ff0000'` (hex format), or `rgb(255, 0, 0)` (RGB format).
  type: string
{% endconfiguration %}

### Long term statistics

Home Assistant saves long-term statistics for a sensor if the entity has a state_class of measurement, total, or total_increasing. For long-term statistics, an hourly aggregate is stored from the sensor history. Long-term statistics are never purged.

In the history graph card, if the hours to show variable is set to a figure higher than the recorder retention period, long-term statistics will backfill the older parts of the history graph, with more recent actual sensor values from the recorder shown in bold.

### Examples

```yaml
type: history-graph
title: 'My Graph'
entities:
  - sensor.outside_temperature
  - entity: media_player.lounge_room
    name: Main player
```

Or with longer time frame, and multiple entities (as long as they share the same unit_of_measurement) in one graph:

```yaml
type: history-graph
title: "Temperatures in the last 48 hours"
hours_to_show: 48
entities:
  - sensor.outside_temperature
  - entity: sensor.lounge_temperature
    name: "Lounge"
  - entity: sensor.attic_temperature
    name: "Attic"
```

Instead of typing a name for each entity, you can use a [name object](/dashboards/naming/#name-object) to build the name from the area, device, or entity. This example shows the area of each sensor in the legend, instead of the default name that starts with the device name. If you later rename an area, the legend updates automatically.

```yaml
type: history-graph
title: "Humidity per room"
entities:
  - entity: sensor.living_room_sensor_humidity
    name:
      type: area
  - entity: sensor.bedroom_sensor_humidity
    name:
      type: area
```
