---
title: "Badges"
description: "Badges display entity states at the top of a dashboard view. Learn how to add, configure, and filter badges in Home Assistant."
related:
  - docs: /dashboards/
    title: Introduction to dashboards
  - docs: /dashboards/views/
    title: Dashboard views
  - docs: /dashboards/actions/
    title: Badge actions
  - docs: /dashboards/content/
    title: Card content
  - docs: /dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally
    title: Showing or hiding a badge conditionally
  - docs: /dashboards/heading/#heading-badges
    title: Heading card badges
---

Badges are small widgets that sit at the top of a dashboard view, above all the cards. They give you an at-a-glance overview of entity states. This is perfect for things like temperatures, open windows, or who is home.

{% include dashboard/demo.html demo="badges_top" caption="Badges at the top of a view." %}

## Adding a badge to your dashboard

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. If you have multiple [views](/dashboards/views/), open the view to which you want to add a badge.
3. In the top right of the screen, select the edit {% icon "mdi:edit" %} button.
4. To add a badge, select the plus {% icon "mdi:plus" %} button.

   ![Screenshot showing how to add a badge](/images/dashboards/badge_add.png)

5. Select the entity for which you want to display a badge.
6. Configure your badge.
   - The available options depend on the entity.
   - Under **Content**, choose what the badge shows, like the state or an attribute.
   - To show a label above the content, like the name of the entity, add it under **Label**.
   - To learn how to combine names, the state, attributes, and your own text, see [Card content](/dashboards/content/).

   ![Screenshot showing how to configure a badge](/images/dashboards/badge_configure.png)
7. On the **Extras** tab, under **Interactions**, you can choose what happens **On tap**, **On hold**, and **On double tap**.
8. If you want this badge to be visible only to specific users or under a certain condition, go to **Visibility** on the **Extras** tab to [define those conditions](/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally).
   - The [available conditions](/dashboards/conditional/#conditions-options) are the same as the ones for the conditional card.
9. Select **Save**.

<p class="img">
  <img src="/images/dashboards/adding_a_badge_to_a_dashboard.webp" alt="screencast showing how to add a badge to a dashboard">
  Adding a badge to a dashboard.
</p>

## Removing a badge

1. Go to the dashboard and follow steps 1–3 in [adding a badge](#adding-a-badge-to-your-dashboard).
2. Hover over the badge to reveal the three dots {% icon "mdi:dots-vertical" %} menu.
    ![Screenshot showing edit buttons](/images/dashboards/edit_badge.png)
3. Select the three dots {% icon "mdi:dots-vertical" %} menu and select **Delete**.

    ![Screenshot showing the three dots menu](/images/dashboards/edit_badge_menu.png)

## Entity badge

The entity badge shows information about an entity, such as its state, name, or an attribute. This badge supports [actions](/dashboards/actions/).

```yaml
type: entity
entity: light.living_room
```

{% configuration entity %}
type:
  required: true
  description: "`entity`"
  type: string
entity:
  required: true
  description: Entity ID.
  type: string
label:
  required: false
  description: Small text shown above the content. Can be a string or a list of content parts. By default, the badge has no label. The label is not shown when the content is empty. See [Card content](/dashboards/content/).
  type: [string, list]
content:
  required: false
  description: Main text of the badge. Can be a string or a list of content parts. Set it to `false` to show only the icon. See [Card content](/dashboards/content/).
  type: [string, list, boolean]
  default: Depends on the entity type.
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
show_icon:
  required: false
  description: Show the icon.
  type: boolean
  default: "true"
time_format:
  required: false
  description: >
    Controls how timestamp and date values in `label` and `content` are formatted.
    For timestamps, valid values are `relative`, `total`, `date`, `time`, and `datetime`.
    For sensors with device class `date`, date entities, and **Date and/or time** helpers that only have a date, valid values are `relative` and `date`. Other values show the date.
    If not set, these entities show the date in the date format from your profile.
    A relative date, such as "tomorrow", counts calendar days in the time zone from your profile.
    Can also be defined as a map with a `type` key and an optional `style` key (`long` or `short`).
  type: [string, map]
tap_action:
  required: false
  description: Action taken on card tap. See [action documentation](/dashboards/actions/#tap-action). By default, it will show the more info dialog.
  type: map
hold_action:
  required: false
  description: Action taken on tap-and-hold. See [action documentation](/dashboards/actions/#hold-action).
  type: map
double_tap_action:
  required: false
  description: Action taken on double tap. See [action documentation](/dashboards/actions/#double-tap-action).
  type: map
{% endconfiguration %}

## Alert badge

The alert badge is the badge version of the [alert card](/dashboards/alert/). It highlights an entity that needs attention, showing its name and state over a colored background that can pulse to draw the eye. By default, selecting the badge opens the {% term "more info dialog" %}. This badge supports [actions](/dashboards/actions/).

Like the card, it supports alarm control panel, binary sensor, cover, and lock entities, and only shows its color and pulse while the entity is in an [alert state](/dashboards/alert/). The rest of the time, it uses the clear color, if you set one. To hide the badge when nothing needs attention, add a [visibility condition](/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally) on the entity's state.

{% include dashboard/demo.html demo="badges_alert" caption="Alert badges with red, orange, amber, and no color." %}

```yaml
type: alert
entity: binary_sensor.kitchen_leak
clear_color: green
```

{% configuration alert %}
type:
  required: true
  description: "`alert`"
  type: string
entity:
  required: true
  description: Entity ID of an alarm control panel, binary sensor, cover, or lock.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
icon:
  required: false
  description: Overwrites the entity icon.
  type: string
alert_color:
  required: false
  description: The color of the icon and background while the entity is in an alert state. Accepts `state`, a [color token](/dashboards/tile/#available-colors), or hex color code. Set to `none` for no color.
  type: string
  default: state
clear_color:
  required: false
  description: The color of the icon and background when the entity isn't in an alert state. Accepts the same values as `alert_color`.
  type: string
  default: none
pulse:
  required: false
  description: Animates the colored background while the entity is in an alert state. When reduced motion is turned on in your system settings, the background stays tinted instead.
  type: boolean
  default: false
show_name:
  required: false
  description: Show the name.
  type: boolean
  default: "true"
show_icon:
  required: false
  description: Show the icon.
  type: boolean
  default: "true"
show_state:
  required: false
  description: Show the state.
  type: boolean
  default: "true"
tap_action:
  required: false
  description: Action taken on badge tap. See [action documentation](/dashboards/actions/#tap-action). By default, it will show the more info dialog.
  type: map
hold_action:
  required: false
  description: Action taken on tap-and-hold. See [action documentation](/dashboards/actions/#hold-action).
  type: map
double_tap_action:
  required: false
  description: Action taken on double tap. See [action documentation](/dashboards/actions/#double-tap-action).
  type: map
{% endconfiguration %}

## Shortcut badge

The shortcut badge gives you a quick way to trigger an action from your dashboard. You can use it to navigate to another page, open a URL, launch the voice assistant, or perform an action.

The label, icon, and color are automatically resolved from the action you configure. For example, if you navigate to a dashboard view, the shortcut picks up the view's title and icon. You can override any of these values if you want something different.

```yaml
type: shortcut
tap_action:
  action: navigate
  navigation_path: "/lovelace/kitchen"
```

{% configuration shortcut %}
type:
  required: true
  description: "`shortcut`"
  type: string
text:
  required: false
  description: The text displayed on the badge. If not set, the text is resolved automatically from the configured `tap_action`.
  type: string
icon:
  required: false
  description: The icon displayed on the badge. If not set, the icon is resolved automatically from the configured `tap_action`.
  type: string
color:
  required: false
  description: The color of the icon and background accent. Accepts a [color token](/dashboards/tile/#available-colors) or hex color code.
  type: string
  default: primary
tap_action:
  required: true
  description: The action taken on badge tap. For more information, see the [action documentation](/dashboards/actions/#tap-action).
  type: map
hold_action:
  required: false
  description: The action taken on badge tap-and-hold. For more information, see the [action documentation](/dashboards/actions/#hold-action).
  type: map
double_tap_action:
  required: false
  description: The action taken on badge double tap. For more information, see the [action documentation](/dashboards/actions/#double-tap-action).
  type: map
{% endconfiguration %}

### Examples

Open an external URL with a custom label and icon:

```yaml
type: shortcut
text: "Home Assistant docs"
icon: mdi:book-open-variant
tap_action:
  action: url
  url_path: "https://www.home-assistant.io"
```

Launch the voice assistant:

```yaml
type: shortcut
tap_action:
  action: assist
```

Perform an action with a custom color:

```yaml
type: shortcut
text: "Good night"
color: indigo
tap_action:
  action: perform-action
  perform_action: script.good_night
```

## Entity filter badge

This badge allows you to define a list of entities that you want to track only when in a certain state. It's great for showing lights that you forgot to turn off, or for displaying a list of people only when they're at home.

{% configuration filter_badge %}
type:
  required: true
  description: "`entity-filter`"
  type: string
entities:
  required: true
  description: A list of entity IDs or `entity` objects, see below.
  type: list
conditions:
  required: false
  description: List of conditions to check. See [available conditions](#conditions-options).*
  type: list
state_filter:
  required: false
  description: (legacy) List of strings representing states or filters to check. See [available legacy filters](#legacy-state-filters).*
  type: list
{% endconfiguration %}

*one is required (`conditions` or `state_filter`)

### Options for entities

If you define entities as objects instead of strings (by adding `entity:` before entity ID), you can add more customization and configurations:

{% configuration entities %}
type:
  required: false
  description: "Sets a custom badge type: `custom:my-custom-badge`"
  type: string
entity:
  required: true
  description: Entity ID.
  type: string
name:
  required: false
  description: Overwrites the default name of the entity. Can be a string, or a name configuration object. See [Entity and card naming](/dashboards/naming/).
  type: [string, map, list]
icon:
  required: false
  description: Overwrites icon or entity picture. You can use any icon from [Material Design Icons (MDI)](https://pictogrammers.com/library/mdi/). Prefix the icon name with `mdi:`, for example `mdi:home`.
  type: string
image:
  required: false
  description: URL of an image to display instead of the icon.
  type: string
conditions:
  required: false
  description: List of conditions to check. See [available conditions](#conditions-options).*
  type: list
state_filter:
  required: false
  description: (legacy) List of strings representing states or filters to check. See [available legacy filters](#legacy-state-filters).*
  type: list
{% endconfiguration %}

*only one filter will be applied: `conditions` or `state_filter` if `conditions` is not present

You may also add any additional configuration options to an entity which are supported by the chosen badge type (`Entity` badge type if no type is chosen).

## Conditions options

You can specify multiple `conditions`, in which case the entity will be displayed if it matches all conditions.

### State

Tests if an entity has a specified state.

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state: heat
```

```yaml
type: entity-filter
entities:
  - climate.thermostat_living_room
  - climate.thermostat_bed_room
conditions:
  - condition: state
    state_not: "off"
```

```yaml
type: entity-filter
entities:
  - sensor.gas_station_1
  - sensor.gas_station_2
  - sensor.gas_station_3
conditions:
  - condition: state
    state: sensor.gas_station_lowest_price
```

{% configuration condition_state %}
condition:
  required: true
  description: "`state`"
  type: string
state:
  required: false
  description: Entity state or ID to be equal to this value. Can contain an array of states.*
  type: [list, string]
state_not:
  required: false
  description: Entity state or ID to not be equal to this value. Can contain an array of states.*
  type: [list, string]
{% endconfiguration %}

*one is required (`state` or `state_not`)

### Numeric state

Tests if an entity state matches the thresholds.

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: numeric_state
    above: 10
    below: 20
```

{% configuration condition_numeric_state %}
condition:
  required: true
  description: "`numeric_state`"
  type: string
above:
  required: false
  description: Entity state or ID to be above this value.*
  type: string
below:
  required: false
  description: Entity state or ID to be below this value.*
  type: string
{% endconfiguration %}

*at least one is required (`above` or `below`), both are also possible for values between.

### Screen

Specify the visibility of the entity per screen size. Some screen size presets are available in the UI, but you can use any CSS media query you want in YAML.

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: screen
    media_query: "(min-width: 1280px)"
```

{% configuration condition_screen %}
condition:
  required: true
  description: "`screen`"
  type: string
media_query:
  required: true
  description: Media query to check which screen size are allowed to display the entity.
  type: string
{% endconfiguration %}

### User

Specify the visibility of the entity per user.

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: user
    users:
      - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_user %}
condition:
  required: true
  description: "`user`"
  type: string
users:
  required: true
  description: User ID that can see the entity (unique hex value found on the Users configuration page).
  type: list
{% endconfiguration %}

### And

Specify that both conditions must be met.

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: and
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_and %}
condition:
  required: true
  description: "`and`"
  type: string
conditions:
  required: false
  description: List of conditions to check. See [available conditions](#conditions-options).
  type: list
{% endconfiguration %}

### Or

Specify that at least one of the conditions must be met.

```yaml
type: entity-filter
entities:
  - sensor.outside_temperature
  - sensor.living_room_temperature
  - sensor.bed_room_temperature
conditions:
  - condition: or
    conditions:
      - condition: numeric_state
        above: 0
      - condition: user
        users:
          - 581fca7fdc014b8b894519cc531f9a04
```

{% configuration condition_or %}
condition:
  required: true
  description: "`or`"
  type: string
conditions:
  required: false
  description: List of conditions to check. See [available conditions](#conditions-options).
  type: list
{% endconfiguration %}

## Legacy state filters

### String filter

Show only active switches or lights in the house.

```yaml
type: entity-filter
entities:
  - entity: light.bed_light
    name: Bed
  - light.kitchen_lights
  - light.ceiling_lights
state_filter:
  - "on"
```

You can also specify multiple `state_filter` conditions, in which case the entity will be displayed if it matches any condition.

If you define `state_filter` as objects instead of strings, you can add more customization to your filter, as described below.

### Operator filter

Tests if an entity state corresponds to the applied `operator`.

{% configuration condition_operator %}
value:
  required: true
  description: String representing the state.
  type: string
operator:
  required: true
  description: Operator to use in the comparison. Can be `==`, `<=`, `<`, `>=`, `>`, `!=`, `in`, `not in`, or `regex`.
  type: string
attribute:
  required: false
  description: Attribute of the entity to use instead of the state.
  type: string
{% endconfiguration %}

#### Examples

Displays everyone who is at home or at work.

```yaml
type: entity-filter
entities:
  - device_tracker.demo_paulus
  - device_tracker.demo_anne_therese
  - device_tracker.demo_home_boy
state_filter:
  - operator: "=="
    value: home
  - operator: "=="
    value: work
```

You can also specify a filter for a single entity.

```yaml
type: entity-filter
state_filter:
  - "on"
  - operator: ">"
    value: 90
entities:
  - sensor.water_leak
  - sensor.outside_temp
  - entity: sensor.humidity_and_temp
    state_filter:
      - operator: ">"
        value: 50
        attribute: humidity
```

You can also use a regex filter against entity attributes. The example below looks for expressions that are 1 digit in length and where the number is between 0–7. This shows holidays occurring today or within the next 7 days as entities in the Entity filter badge.

```yaml
type: entity-filter
state_filter:
  - operator: regex
    value: "^([0-7]{1})$"
    attribute: eta
entities:
  - entity: sensor.upcoming_ical_holidays_0
  - entity: sensor.upcoming_ical_holidays_1
  - entity: sensor.upcoming_ical_holidays_2
  - entity: sensor.upcoming_ical_holidays_3
  - entity: sensor.upcoming_ical_holidays_4
```
