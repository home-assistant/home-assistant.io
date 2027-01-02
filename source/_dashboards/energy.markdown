---
type: card
title: "Energy cards"
sidebar_label: Energy cards
description: "An overview of the energy cards and badges that are available."
related:
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /dashboards/badges/
    title: Dashboard badges
---

This is a list of all the cards and badges used in the energy dashboard. You can also place them anywhere you want in your dashboard.

You can add these cards using the visual card editor or by editing the YAML directly. In the visual editor, these are located in the **Energy cards** section of the card picker dialog.

You can configure them on the {% my config_energy title="energy configuration page" %}.

To show or hide cards on the built-in Energy dashboard, see [customizing the Energy dashboard](/docs/energy/#customizing-the-energy-dashboard).

## Energy date picker

<p class='img'>
  <img src='/images/dashboards/energy/date-selection.png' alt='Screenshot of the energy date selection card'>
  Screenshot of the Energy date selection card.
</p>

This card allows you to pick what data to show. Changing it in this card will influence the data in all other cards.
Specific dates and ranges can be selected by opening the date range picker, and when viewing a single day, the displayed date includes the day of the week. The current period can be compared to the previous one using the compare data option within the menu.
With `show_combine_sources`, the menu also has a **Combine sources** option for the energy cards linked to this date picker. The Energy dashboard turns it on for its **Electricity**, **Gas**, **Water**, and **Heat** tabs when they have two or more sources of the same type. For more information, see [combining sources of the same type](/docs/energy/#combining-sources-of-the-same-type).

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-date-selection`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
vertical_opening_direction:
  required: false
  description: "`up`, `down` or `auto`. Determines the vertical direction to open the date range picker. `auto` changes it based on the screen size."
  type: string
  default: auto
opening_direction:
  required: false
  description: "`left`, `right`, `center` or `auto`. Determines the horizontal direction to open the date range picker. `auto` changes it based on the screen size."
  type: string
  default: auto
disable_compare:
  required: false
  description: When true, will disable the option to compare data periods.
  type: boolean
  default: false
show_combine_sources:
  required: false
  description: "When true, the menu has a **Combine sources** option for the linked energy cards. It is shown when at least one source type has two or more sources."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-date-selection
```

## Energy compare alert

<p class='img'>
  <img src='/images/dashboards/energy/energy-compare.png' alt='Screenshot of the energy compare alert card'>
  Screenshot of the energy compare alert card.
</p>

This card shows which date ranges are being compared, and provides the option to switch between different compare modes.

The card is only visible when comparing data periods, otherwise it will be hidden.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-compare-card`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
{% endconfiguration %}

### Example

```yaml
type: energy-compare-card
```

## Energy usage graph

<p class='img'>
  <img src='/images/dashboards/energy/usage-graph.png' alt='Screenshot of the energy usage graph card'>
  Screenshot of the Energy usage graph card.
</p>

The energy usage graph card shows the amount of energy your house has consumed, and from what source this energy came.
It will also show the amount of energy you have returned to the grid.
The legend lets you show or hide individual components in the graph, like solar and battery, so you can focus on grid usage.
When the card has a title and your grid sources include cost or export compensation data, the card header also shows the net grid cost for the selected period (grid import cost minus export compensation) alongside the total energy consumed.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-usage-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: When defined, shows a card header with the title string, a total energy consumed chip, and, when grid cost data is configured, a net grid cost chip.
  type: string
show_legend:
  required: false
  description: Show or hide the legend. You can select items in the legend to show or hide components in the graph, like solar and battery, so you can focus on grid usage more clearly.
  type: boolean
  default: true
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
combine_sources:
  required: false
  description: "When true, shows all grid sources and all batteries as one entry per direction, for example one **Grid consumed** series instead of one per grid tariff. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-usage-graph
```

## Solar production graph

<p class='img'>
  <img src='/images/dashboards/energy/solar-graph.png' alt='Screenshot of the solar graph card'>
  Screenshot of the Solar production graph card.
</p>

The solar production graph card shows the amount of energy your solar panels have produced per source, and if setup and available the forecast of the solar production.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-solar-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: When defined, shows a card header with the title string and total solar produced chip.
  type: string
combine_sources:
  required: false
  description: "When true, shows all solar panels as one production series and one forecast line. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-solar-graph
```

## Gas consumption graph

<p class='img'>
  <img src='/images/dashboards/energy/gas-graph.png' alt='Screenshot of the gas consumption graph card'>
  Screenshot of the gas consumption graph card.
</p>

The gas consumption graph card shows the amount of gas consumed per source.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-gas-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: When defined, shows a card header with the title string and total gas consumed chip.
  type: string
combine_sources:
  required: false
  description: "When true, shows all gas sources as one series. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-gas-graph
```

## Gas devices detail graph

<p class='img'>
  <img src='/images/dashboards/energy/gas-devices-detail-graph.png' alt='Screenshot of the gas devices detail graph card'>
  Screenshot of the gas devices detail graph card.
</p>

The **Gas devices detail graph** card shows the gas usage of your individual devices on a time scale, in the unit of your gas sources. Untracked consumption is what your gas sources used that none of the devices account for.

This card displays historical gas data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`gas-devices-detail-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your gas devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest gas usage are shown.
  type: integer
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items, which can hide entries such as untracked consumption.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: gas-devices-detail-graph
```

## Gas devices graph

<p class='img'>
  <img src='/images/dashboards/energy/gas-devices-graph.png' alt='Screenshot of the gas devices graph card'>
  Screenshot of the gas devices graph card.
</p>

The **Gas devices graph** card shows the gas usage per device, in the unit of your gas sources. It is sorted by usage. Untracked consumption is what your gas sources used that none of the devices account for.

This card displays historical gas data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`gas-devices-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your gas devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest gas usage are shown.
  type: integer
modes:
  required: false
  description: "List of chart types the card can show, `bar` and/or `pie`. If more than one is listed, a button in the card header switches between them. If not set, both are available."
  type: list
hide_compound_stats:
  required: false
  description: Hide upstream gas devices. These are devices that are set as `included_in_stat` of another device.
  type: boolean
  default: false
expand_legend:
  required: false
  description: Show all legend items when the card loads. This applies to the pie chart, where a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: gas-devices-graph
```

## Gas Sankey graph

<p class='img'>
  <img src='/images/dashboards/energy/gas-sankey.png' alt='Screenshot of the gas Sankey graph card'>
  Screenshot of the gas Sankey graph card.
</p>

The gas Sankey graph shows the flow of gas consumption in your home. It visualizes how gas flows from sources to the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

This card displays historical gas data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`gas-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
{% endconfiguration %}

### Examples

```yaml
type: gas-sankey
```

The following example orients the flow from left to right:

```yaml
type: gas-sankey
layout: horizontal
```

## Gas flow Sankey graph

<p class='img'>
  <img src='/images/dashboards/energy/gas-sankey.png' alt='Screenshot of the gas flow Sankey graph card'>
  Screenshot of the gas flow Sankey graph card.
</p>

The gas flow Sankey graph shows the real-time flow of gas in your home. Unlike the gas Sankey card, which shows historical gas data based on the selected date range, this card displays current flow values and is not affected by the date picker selection.

To use this card, configure a gas flow rate sensor for each source or individual device you want to display on the {% my config_energy title="energy configuration page" %}. Cumulative gas consumption sensors alone cannot supply data to this card.

It visualizes the instantaneous gas flow from sources to the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`gas-flow-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
{% endconfiguration %}

### Examples

```yaml
type: gas-flow-sankey
```

The following example orients the flow from left to right:

```yaml
type: gas-flow-sankey
layout: horizontal
```

## Water consumption graph

<p class='img'>
  <img src='/images/dashboards/energy/water-graph.png' alt='Screenshot of the water consumption graph card'>
  Screenshot of the water consumption graph card.
</p>

The water consumption graph card shows the amount of water consumed per source.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-water-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: When defined, shows a card header with the title string and total water consumed chip.
  type: string
combine_sources:
  required: false
  description: "When true, shows all water sources as one series. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-water-graph
```

## Water devices detail graph

The **Water devices detail graph** card shows the water usage of your individual devices on a time scale, in the unit of your water sources. Untracked consumption is what your water sources used that none of the devices account for.

This card displays historical water data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`water-devices-detail-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your water devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest water usage are shown.
  type: integer
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items, which can hide entries such as untracked consumption.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: water-devices-detail-graph
```

## Water devices graph

The **Water devices graph** card shows the water usage per device, in the unit of your water sources. It is sorted by usage. Untracked consumption is what your water sources used that none of the devices account for.

This card displays historical water data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`water-devices-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your water devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest water usage are shown.
  type: integer
modes:
  required: false
  description: "List of chart types the card can show, `bar` and/or `pie`. If more than one is listed, a button in the card header switches between them. If not set, both are available."
  type: list
hide_compound_stats:
  required: false
  description: Hide upstream water devices. These are devices that are set as `included_in_stat` of another device.
  type: boolean
  default: false
expand_legend:
  required: false
  description: Show all legend items when the card loads. This applies to the pie chart, where a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: water-devices-graph
```

## Water Sankey graph

<p class='img'>
  <img src='/images/dashboards/energy/water-sankey.png' alt='Screenshot of the water Sankey graph card'>
  Screenshot of the water sankey graph card.
</p>

The water Sankey graph shows the flow of water consumption in your home. It visualizes how water flows from sources to the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

This card displays historical water data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`water-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
combine_sources:
  required: false
  description: "When true, shows all water sources as one **Water** node. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Examples

```yaml
type: water-sankey
```

The following example orients the flow from left to right:

```yaml
type: water-sankey
layout: horizontal
```

## Water flow Sankey graph

<p class='img'>
  <img src='/images/dashboards/energy/water-sankey.png' alt='Screenshot of the water flow Sankey graph card'>
  Screenshot of the water flow Sankey graph card.
</p>

The water flow Sankey graph shows the real-time flow of water in your home. Unlike the water Sankey card, which shows historical water data based on the selected date range, this card displays current flow values and is not affected by the date picker selection.

It visualizes the instantaneous water flow from sources to the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`water-flow-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
combine_sources:
  required: false
  description: "When true, shows all water sources as one **Water** node. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Examples

```yaml
type: water-flow-sankey
```

The following example orients the flow from left to right:

```yaml
type: water-flow-sankey
layout: horizontal
```

## Heat consumption graph

The heat consumption graph card shows the amount of heat consumed per source.

When the card has a title and your heat sources track costs, the card header also shows the total cost for the selected period.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-heat-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: When defined, shows a card header with the title string, a total heat consumed chip, and, when heat cost data is configured, a total cost chip.
  type: string
combine_sources:
  required: false
  description: "When true, shows all heat sources as one series. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-heat-graph
```

## Heat devices detail graph

The **Heat devices detail graph** card shows the heat usage of your individual devices on a time scale, in kWh. Untracked consumption is what your heat sources used that none of the devices account for.

This card displays historical heat data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`heat-devices-detail-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your heat devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest heat usage are shown.
  type: integer
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items, which can hide entries such as untracked consumption.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: heat-devices-detail-graph
```

## Heat devices graph

The **Heat devices graph** card shows the heat usage per device, in kWh. It is sorted by usage. Untracked consumption is what your heat sources used that none of the devices account for.

This card displays historical heat data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`heat-devices-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your heat devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest heat usage are shown.
  type: integer
modes:
  required: false
  description: "List of chart types the card can show, `bar` and/or `pie`. If more than one is listed, a button in the card header switches between them. If not set, both are available."
  type: list
hide_compound_stats:
  required: false
  description: Hide upstream heat devices. These are devices that are set as `included_in_stat` of another device.
  type: boolean
  default: false
expand_legend:
  required: false
  description: Show all legend items when the card loads. This applies to the pie chart, where a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: heat-devices-graph
```

## Heat Sankey graph

The heat Sankey graph shows the flow of heat consumption in your home. It visualizes how heat flows from sources to the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

This card displays historical heat data based on the selected date range from the energy date picker.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`heat-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the heat devices graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
combine_sources:
  required: false
  description: "When true, shows all heat sources as one **Heat** node. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Examples

```yaml
type: heat-sankey
```

The following example orients the flow from left to right:

```yaml
type: heat-sankey
layout: horizontal
```

## Energy distribution

<p class='img'>
  <img src='/images/dashboards/energy/distribution.png' alt='Screenshot of the energy distribution card'>
  Screenshot of the Energy distribution card.
</p>

The energy distribution card shows how the energy flowed, from the grid to your house, from your solar panels to your house and/or back to the grid.

If setup, it will also tell you how many kWh of the energy you got from the grid was produced without using fossil fuels.

If you have a home battery, the card also shows where its energy comes from and where it goes. If your battery has [sensors for each direction](/docs/energy/battery/#sensors-for-each-direction), these flows are measured. Otherwise, the card estimates them from your battery's totals.

The card has no flow from one battery to another. If one battery charges another, what the card shows depends on your batteries:

- With sensors for each direction, the card shows what those sensors measure. For example, energy from the first battery to your home, and energy from the grid or solar into the second battery.
- With only total in and out, the charging and the discharging can cancel each other out. The card might then not show the transfer at all.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-distribution`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
link_dashboard:
  required: false
  description: Whether to include a link to the energy dashboard.
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-distribution
link_dashboard: true
```

## Energy sources table

<p class='img'>
  <img src='/images/dashboards/energy/sources-table.png' alt='Screenshot of the energy sources table card'>
  Screenshot of the Energy sources table card.
</p>

The energy sources table card shows all your energy sources, and the corresponding amount of energy.
If setup, it will also show the costs and compensation per source and the total.
When period comparison is enabled in a linked [energy date picker](#energy-date-picker), the table keeps its **Source**, **Energy**, and **Cost** columns and shows the previous period's energy and cost directly below each current value in the same cell.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-sources-table`"
  type: string
types:
  required: false
  description: "If defined, table displays listed types of consumption only. Valid values are: `grid`, `solar`, `battery`, `gas`, `water`, and `heat`."
  type: list
show_only_totals:
  required: false
  description: "Display table as a summarized version with only the resource totals listed."
  type: boolean
  default: false
combine_sources:
  required: false
  description: "When true, shows one row per type and direction instead of one row per source. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: false
{% endconfiguration %}

### Example

```yaml
type: energy-sources-table
types:
  - gas
  - water
```

## Grid neutrality gauge

<p class='img'>
  <img src='/images/dashboards/energy/grid-neutrality-gauge.png' alt='Screenshot of the grid neutrality gauge card'>
  Screenshot of the Grid neutrality gauge card.
</p>

The grid neutrality gauge card represents your energy dependency. If the needle is in the purple, you returned more energy to the grid than you consumed from it. If it's in the blue, you consumed more energy from the grid than you returned.

### Example

```yaml
type: energy-grid-neutrality-gauge
```

## Grid energy balance

<p class='img'>
  <img src='/images/dashboards/energy/grid-balance.png' alt='Screenshot of the grid energy balance card'>
  Screenshot of the Grid energy balance card.
</p>

The grid energy balance card shows your net grid energy as an equation: imported energy minus exported energy. A positive value means you imported more energy from the grid than you exported. A negative value means you exported more energy to the grid than you imported. It includes a visual bar gauge that represents the ratio between imported and exported energy, with the bar filling from a center line toward the dominant direction.

### Example

```yaml
type: energy-grid-balance
```

## Solar consumed gauge

<p class='img'>
  <img src='/images/dashboards/energy/solar-consumed-gauge.png' alt='Screenshot of the solar consumed gauge card'>
  Screenshot of the Solar consumed gauge card.
</p>

The solar consumed gauge represents how much of the solar energy was used by your home and was not returned to the grid. If you frequently return a lot, try to conserve this energy by installing a battery or buying an electric car to charge.

### Example

```yaml
type: energy-solar-consumed-gauge
```

## Carbon consumed gauge

<p class='img'>
  <img src='/images/dashboards/energy/carbon-consumed-gauge.png' alt='Screenshot of the carbon consumed gauge card'>
  Screenshot of the Carbon consumed gauge card.
</p>

The carbon consumed gauge card represents how much of the energy consumed by your home was generated using non-fossil fuels like solar, wind and nuclear. It includes the solar energy you generated your self.

### Example

```yaml
type: energy-carbon-consumed-gauge
```

## Self-sufficiency gauge

<p class='img'>
  <img src='/images/dashboards/energy/self-sufficiency-gauge.png' alt='Screenshot of the self-sufficiency gauge card'>
  Screenshot of the self-sufficiency gauge card.
</p>

The self-sufficiency gauge represents how self-sufficient your home is. If you rely on grid imports, this value decreases. You can increase this value by adding more solar capacity or battery storage.

### Example

```yaml
type: energy-self-sufficiency-gauge
```

## Devices energy graph

<p class='img'>
  <img src='/images/dashboards/energy/devices-graph.png' alt='Screenshot of the devices energy graph card'>
  Screenshot of the devices energy graph card.
</p>

The devices energy graph shows the energy usage per device. It is sorted by usage.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-devices-graph`"
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest energy usage are shown.
  type: integer
hide_compound_stats:
  required: false
  description: Hide upstream energy devices like breakers. These are devices that are set as `included_in_stat` of another device.
  type: boolean
  default: false
expand_legend:
  required: false
  description: Show all legend items when the card loads. This applies to the pie chart, where a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
{% endconfiguration %}

### Examples

```yaml
type: energy-devices-graph
```

The following example limits the number of shown devices to 5:

```yaml
type: energy-devices-graph
max_devices: 5
```

## Detail devices energy graph

<p class='img'>
  <img src='/images/dashboards/energy/devices-detail-graph.png' alt='Screenshot of the devices energy graph card'>
  Screenshot of the detail devices energy graph card.
</p>

The **Detail devices energy graph** card is similar to the **Devices energy graph** card, but shows the individual usage on a time scale.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-devices-detail-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
max_devices:
  required: false
  description: By default, this card will show all your devices. Optionally, the number of devices can be limited by adding the `max_devices` option and specifying the maximum number of devices to show. If there are more devices available than shown, the devices with the highest energy usage are shown.
  type: integer
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items, which can hide entries such as untracked consumption.
  type: boolean
  default: false
{% endconfiguration %}

### Examples

```yaml
type: energy-devices-detail-graph
```

The following example limits the number of shown devices to 5:

```yaml
type: energy-devices-detail-graph
max_devices: 5
```

## Sankey energy graph

<p class='img'>
  <img src='/images/dashboards/energy/sankey.png' alt='Screenshot of the sankey energy graph card'>
  Screenshot of the sankey energy graph card.
</p>

The sankey energy graph shows the flow of energy in your home. It starts with sources and flows into the various consumers. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

If your battery has [sensors for each direction](/docs/energy/battery/#sensors-for-each-direction), the energy flowing into and out of the battery is measured. Otherwise, the card estimates these flows from your battery's totals.

The graph has no flow from one battery to another. If one battery charges another, what the graph shows depends on your batteries:

- With sensors for each direction, the graph shows what those sensors measure. For example, energy from the first battery to your home, and energy from the grid or solar into the second battery.
- With only total in and out, the charging and the discharging can cancel each other out. The graph might then not show the transfer at all.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`energy-sankey`"
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
combine_sources:
  required: false
  description: "When true, shows one node per source type, like one **Solar** node for all your solar panels. When false, each source gets its own node. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: true
{% endconfiguration %}

### Examples

```yaml
type: energy-sankey
```

The following example orients the flow from top to bottom:

```yaml
type: energy-sankey
layout: vertical
```

## Power flow Sankey graph

<p class='img'>
  <img src='/images/dashboards/energy/sankey.png' alt='Screenshot of the power Sankey graph card'>
  Screenshot of the power Sankey graph card.
</p>

The power Sankey graph shows the real-time flow of power in your home. Unlike the energy Sankey card, which shows historical energy data based on the selected date range, this card displays current power values and is not affected by the date picker selection.

It visualizes the instantaneous power flow from sources (like the grid, solar panels, and battery) to consumers in your home. Devices are grouped into floors and areas if these are configured. Devices combined into the **Other** node are not part of any floor or area.

For a battery with [sensors for each direction](/docs/energy/battery/#sensors-for-each-direction), the card shows the power that the battery's [power sensors](/docs/energy/battery/#power-sensors-for-each-direction) measure. A direction without a power sensor counts as 0 W. For a battery with only total in and out, the card estimates these flows from the battery's net power.

The graph has no flow from one battery to another. If one battery charges another, what the graph shows depends on your batteries:

- With power sensors for each direction, the graph shows what those sensors measure. For example, power from the first battery to your home, and power from the grid or solar into the second battery.
- With only total in and out, the charging and the discharging power cancel each other out. The graph might then not show the transfer at all.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`power-sankey`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
layout:
  required: false
  description: "`vertical`, `horizontal` or `auto`. Determines the orientation (flow direction) of the card. `auto` changes it based on the screen size."
  type: string
  default: auto
group_by_area:
  required: false
  description: Whether to group the devices by area
  type: boolean
  default: true
group_by_floor:
  required: false
  description: Whether to group the devices by floor
  type: boolean
  default: true
max_devices:
  required: false
  description: Maximum number of devices shown under your home and under each upstream device. Devices beyond the limit are combined into a single **Other** node, smallest first, so their totals are still included. On the devices energy graph, `max_devices` hides the extra devices instead. The limit applies per upstream device, not per floor or area.
  type: integer
  default: 20
show_values:
  required: false
  description: Whether to show the numeric values on each node.
  type: boolean
  default: false
show_untracked:
  required: false
  description: Whether to show untracked consumption nodes for your home and upstream devices.
  type: boolean
  default: true
combine_sources:
  required: false
  description: "When true, shows one node per source type, like one **Solar** node for all your solar panels. When false, each source gets its own node. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: true
{% endconfiguration %}

### Examples

```yaml
type: power-sankey
```

The following example orients the flow from left to right:

```yaml
type: power-sankey
layout: horizontal
```

<span id="power-sources-graph"></span>

## Power profile graph

<p class='img'>
  <img src='/images/dashboards/energy/power-sources.png' alt='Screenshot of the Power profile graph card'>
  Screenshot of the Power profile graph card.
</p>

The power profile graph shows historical power data.

### YAML configuration

The following YAML options are available:

{% configuration %}
type:
  required: true
  description: "`power-sources-graph`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the card. This links the card to a specific energy dashboard collection. If not provided, defaults to the current dashboard page URL."
  type: string
title:
  required: false
  description: The title of the card.
  type: string
show_legend:
  required: false
  description: Show or hide the legend
  type: boolean
  default: true
expand_legend:
  required: false
  description: Show all legend items when the card loads. By default, a long legend is collapsed and you select **More** to see the remaining items.
  type: boolean
  default: false
combine_sources:
  required: false
  description: "When true, shows one area per source type, like one **Solar** area for all your solar panels. When false, each source gets its own area. If not set, the card follows the **Combine sources** option of a linked [energy date picker](#energy-date-picker) once that option is shown. A source type with only one source is not changed."
  type: boolean
  default: true
{% endconfiguration %}

### Examples

```yaml
type: power-sources-graph
```

## Power consumption badge

<p class='img'>
  <img src='/images/dashboards/energy/power-total-badge.png' alt='Screenshot of the power consumption badge'>
  Screenshot of the power consumption badge.
</p>

The power consumption badge displays the current total power consumption of your home. It calculates the total power by combining grid import, solar, and battery sources.

### YAML configuration

{% configuration %}
type:
  required: true
  description: "`power-total`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the badge. This links the badge to a specific energy dashboard collection. Defaults to `energy_dashboard`."
  type: string
  default: energy_dashboard
{% endconfiguration %}

### Example

```yaml
type: power-total
```

## Gas flow rate badge

<p class='img'>
  <img src='/images/dashboards/energy/gas-total-badge.png' alt='Screenshot of the gas flow rate badge'>
  Screenshot of the gas flow rate badge.
</p>

The gas flow rate badge displays the current total gas flow rate from all configured gas sources.

### YAML configuration

{% configuration %}
type:
  required: true
  description: "`gas-total`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the badge. This links the badge to a specific energy dashboard collection. Defaults to `energy_dashboard`."
  type: string
  default: energy_dashboard
{% endconfiguration %}

### Example

```yaml
type: gas-total
```

## Water flow rate badge

<p class='img'>
  <img src='/images/dashboards/energy/water-total-badge.png' alt='Screenshot of the water flow rate badge'>
  Screenshot of the water flow rate badge.
</p>

The water flow rate badge displays the current total water flow rate from all configured water sources.

### YAML configuration

{% configuration %}
type:
  required: true
  description: "`water-total`"
  type: string
collection_key:
  required: false
  description: "Collection key to use for the badge. This links the badge to a specific energy dashboard collection. Defaults to `energy_dashboard`."
  type: string
  default: energy_dashboard
{% endconfiguration %}

### Example

```yaml
type: water-total
```

## Using multiple collections

By default, all energy cards on the current dashboard are linked together. Any `energy-date-selection` cards on this dashboard control what data is shown. If there are none, a default date of today is used. When you add multiple date selection cards, they always show the same date. Any `energy-date-selection` card on a different dashboard does not affect energy cards on the current dashboard.

To show different dates on the same dashboard, link the cards to different collections with the `collection_key` option.
All energy cards support `collection_key`.
Each key starts with `energy_`, followed by any text you choose, like `energy_2`.

- In the visual editor, the **Energy card collection key** field already shows `energy_`, so enter only the part after it, like `2`.
- In YAML, enter the full key, like `energy_2`. A key that doesn't start with `energy_` causes an error.

### Examples

Example view with multiple collections:

```yaml
type: masonry
path: example
cards:
  - type: energy-date-selection
  - type: energy-date-selection
    collection_key: energy_2

  # This card is linked to the first (default) date selection
  - type: energy-usage-graph

  # This card is linked to the second date selection
  - type: energy-usage-graph
    collection_key: energy_2
```
