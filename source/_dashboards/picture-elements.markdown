---
type: card
title: "Picture elements card"
sidebar_label: Picture elements
description: "The picture elements card is one of the most versatile types of cards. The cards allow you to position icons or text and even buttons! On an image based on coordinates."
related:
  - docs: /dashboards/actions/
    title: Card actions
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
---

The picture elements card is one of the most versatile types of cards.

<p class='img'>
  <img src='/images/dashboards/picture_elements.gif' alt='A functional floorplan powered by picture elements'>
  A functional floorplan powered by picture elements.
</p>

The cards allow you to position icons or text and even buttons on an image based on coordinates. Imagine floor plan, imagine [picture-glance](/dashboards/picture-glance/) with no restrictions!

{% include dashboard/edit_dashboard.md %}

## Positioning elements in the card editor

In the preview of the card configuration dialog, you can move elements on the image instead of typing their position:

- To open the settings of an element, select it. The selected element is outlined.
- To move an element, drag it. Elements that cover more than half of the image, like a floor plan overlay, can only be dragged after you select them. This way, you don't move them by accident.
- To move the selected element to a specific spot, select that spot on the image.

The center of the element stays on the image while you move it. The position in **Style** is updated in percent, rounded to one decimal:

- If the element is placed from the right or bottom edge of the image with `right` or `bottom`, those values are updated. This is common on dashboards for right-to-left languages.
- Otherwise, the `left` and `top` values are updated. New elements also use `left` and `top`.

You can't move an element in the preview if its style:

- Sets both `left` and `right`, or both `top` and `bottom`
- Uses `inset`
- Has a `left`, `right`, `top`, or `bottom` value that isn't a percentage, like `20px` or a `calc()` value
- Uses a `position` other than `absolute`

Other style properties, such as `font-size: 20px` or `color`, don't stop you from moving the element.

You also can't move a [conditional element](#conditional-element) in the preview. To move the elements inside it, change their style in YAML.

## YAML configuration

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`picture-elements`"
  type: string
image:
  required: true
  description: The URL of an image.<br/>To use a locally hosted image, see [Hosting](/integrations/http#hosting-files), or use a `media-source://` URL for Media content.
  type: string
image_entity:
  required: false
  description: Image or person entity to display.
  type: string
camera_image:
  required: false
  description: A camera entity.
  type: string
camera_view:
  required: false
  description: '"live" will show the live view if `stream` is enabled.'
  default: auto
  type: string
entity:
  required: false
  description: Entity whose state is used for `state_image` and `state_filter`.
  type: string
state_image:
  required: false
  description: '[State-based images](#how-to-use-state_image). Requires `entity`.'
  type: map
aspect_ratio:
  required: false
  description: 'Forces the height of the image to be a ratio of the width. Valid formats: Height percentage value (`23%`) or ratio expressed with colon or "x" separator (`16:9` or `16x9`). For a ratio, the second element can be omitted and will default to "1" (`1.78` equals `1.78:1`). For details, refer to [Image size](#image-size).'
  type: string
elements:
  required: true
  description: List of elements.
  type: list
title:
  required: false
  description: Card title.
  type: string
state_filter:
  required: false
  description: '[State-based CSS filters](#how-to-use-state_filter)'
  type: map
theme:
  required: false
  description: Override the used theme for this card with any loaded theme. For more information about themes, see the [frontend documentation](/integrations/frontend/).
  type: string
dark_mode_image:
  required: false
  description: This image is used when the dark mode is activated and no state image is set.<br/>To use a locally hosted image, see [Hosting](/integrations/http#hosting-files), or use a `media-source://` URL for Media content.
  type: string
dark_mode_filter:
  required: false
  description: "This CSS filter is used when the dark mode is activated."
  type: string
{% endconfiguration %}

### Image size

The image always fills the full width of the card. By default, the height follows the image's proportions, so the whole image is shown.

To give the card a fixed shape, add `aspect_ratio` at the top level of the card configuration, next to `image`. If the image has a different shape, its edges are cropped to fill the card. This card has no `fit_mode` option. To show the whole image, leave out `aspect_ratio`.

Element positions are relative to the card, not the image. If you add or change `aspect_ratio` on a card that already has elements, check their positions, because the cropped image no longer lines up with them in the same way.

```yaml
type: picture-elements
image: /local/floorplan.png
aspect_ratio: "16:9"
elements:
  - type: state-icon
    entity: light.living_room
    style:
      top: 50%
      left: 50%
```

## Elements

Elements are the active components (icons, badges, buttons, text, and more) that overlay the image.

There are several different element types that can be added to a Picture Elements card:

- [State badge](#state-badge)
- [State Icon](#state-icon)
- [State Label](#state-label)
- [Perform action button](#perform-action-button)
- [Icon](#icon-element)
- [Image](#image-element)
- [Conditional](#conditional-element)
- [Custom](#custom-elements)

### State badge

This element creates a badge representing the state of an entity.

{% configuration %}
type:
  required: true
  description: "`state-badge`"
  type: string
entity:
  required: true
  description: Entity ID.
  type: string
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: map
  default: "position: absolute, transform: translate(-50%, -50%)"
name:
  required: false
  description: An optional alternative name displayed below the state badge. Defaults to the entity name if not provided. Set to null to hide.
  type: string
title:
  required: false
  description: State badge tooltip. Defaults to the entity name if not provided. Set to null to hide.
  type: string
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

### State icon

This element represents an entity state using an icon.

{% configuration %}
type:
  required: true
  description: "`state-icon`"
  type: string
entity:
  required: true
  description: The entity ID to use.
  type: string
icon:
  required: false
  description: Overwrites icon.
  type: string
title:
  required: false
  description: Icon tooltip. Set to null to hide.
  type: string
state_color:
  required: false
  description: Set to `true` to have icons colored when entity is active.
  type: boolean
  default: true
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
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### State label

This element represents an entity's state via text.

{% configuration %}
type:
  required: true
  description: "`state-label`"
  type: string
entity:
  required: true
  description: Entity ID.
  type: string
attribute:
  required: false
  description: If present, the corresponding attribute will be shown, instead of the entity's state.
  type: string
prefix:
  required: false
  description: Text before entity state.
  type: string
suffix:
  required: false
  description: Text after entity state.
  type: string
title:
  required: false
  description: Label tooltip. Set to null to hide.
  type: string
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
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### Perform action button

This entity creates a button (with arbitrary text) that can be used to perform an action.

{% configuration %}
type:
  required: true
  description: "`action-button`"
  type: string
title:
  required: true
  description: Button label.
  type: string
action:
  required: true
  description: "`light.turn_on`"
  type: string
target:
  required: false
  description: The target to use for the action.
  type: map
data:
  required: false
  description: The data to use for the action.
  type: map
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### Icon element

This element creates a static icon that is not linked to the state of an entity.

{% configuration %}
type:
  required: true
  description: "`icon`"
  type: string
icon:
  required: true
  description: "Icon to display, for example `mdi:home`."
  type: string
title:
  required: false
  description: Icon tooltip. Set to null to hide.
  type: string
entity:
  required: false
  description: Entity to use for more-info/toggle.
  type: string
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
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### Image element

This creates an image element that overlays the background image.

{% configuration %}
type:
  required: true
  description: "`image`"
  type: string
entity:
  required: false
  description: "Entity to use for `state_image` and `state_filter` and also target for actions."
  type: string
title:
  required: false
  description: Image tooltip. Set to null to hide.
  type: string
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
image:
  required: false
  description: The image to display.<br/>To use a locally hosted image, see [Hosting](/integrations/http#hosting-files), or use a `media-source://` URL for Media content.
  type: string
camera_image:
  required: false
  description: A camera entity.
  type: string
camera_view:
  required: false
  description: '"live" will show the live view if `stream` is enabled.'
  default: auto
  type: string
state_image:
  required: false
  description: '[State-based images](#how-to-use-state_image)'
  type: map
filter:
  required: false
  description: "Default: `grayscale(100%)` when entity state is `off`. Set to `none` to remove this."
  type: string
state_filter:
  required: false
  description: '[State-based CSS filters](#how-to-use-state_filter)'
  type: map
aspect_ratio:
  required: false
  description: 'Forces the height of the image to be a ratio of the width. Valid formats: Height percentage value (`23%`) or ratio expressed with colon or "x" separator (`16:9` or `16x9`). For a ratio, the second element can be omitted and will default to "1" (`1.78` equals `1.78:1`).'
  type: string
  default: "50%"
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

### Conditional element

Much like the Conditional card, this element will let you show its sub-elements based on entity states.

{% configuration %}
type:
  required: true
  description: "`conditional`"
  type: string
conditions:
  required: true
  description: List of entity IDs and matching states.
  type: list
  keys:
    entity:
      required: true
      description: Entity ID.
      type: string
    state:
      required: false
      description: Entity state is equal to this value.*
      type: string
    state_not:
      required: false
      description: Entity state is unequal to this value.*
      type: string
elements:
  required: true
  description: One or more elements of any of the [listed types](#elements) to show when conditions are met. See below for an example.
  type: list
{% endconfiguration %}

### Custom elements

The process for creating and referencing custom elements is the same as for custom cards.
Please see the [developer documentation](https://contributors.home-assistant.io/frontend/custom-ui/card/)
for more information.

{% configuration %}
type:
  required: true
  description: 'Card name with `custom:` prefix, for example `custom:my-custom-card`.'
  type: string
style:
  required: true
  description: '[Position and style the element](#how-to-use-the-style-object) using CSS.'
  type: string
  default: "position: absolute, transform: translate(-50%, -50%)"
{% endconfiguration %}

## Notes on element attributes

### How to use the style object

Position and style your elements using [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). More/other keys are also possible.
Note, the default style for most elements includes [translate](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate)(-50%, -50%), which means that the coordinates you provide will set the position of the center of the element. Use `transform: none` to disable this behavior.

```yaml
style:
  # Positioning of the element
  left: 50%
  top: 50%
```

### How to use state_image

Specify a different image to display based on the state of the entity (supports local, web, or `media-source://` URLs):

```yaml
state_image:
  "on": /local/bed_light_on.png
  "off": https://demo.home-assistant.io/stub_config/bedroom.png
  "unavailable": media-source://image_upload/123456789
```

### How to use state_filter

Specify different [CSS filters](https://developer.mozilla.org/en-US/docs/Web/CSS/filter)

```yaml
state_filter:
  "on": brightness(110%) saturate(1.2)
  "off": brightness(50%) hue-rotate(45deg)
```

### How to use click-and-hold

If the option `hold_action` is specified, that action will be performed when the entity is clicked and held for half a second or more.

```yaml
tap_action:
  action: toggle
hold_action:
  action: perform-action
  perform_action: light.turn_on
  data:
    entity_id: light.bed_light
    brightness_pct: 100
```

## Examples

### Example of icons, labels and buttons

```yaml
type: picture-elements
image: /local/floorplan.png
elements:
  - type: state-icon
    tap_action:
      action: toggle
    entity: light.ceiling_lights
    style:
      top: 47%
      left: 42%
  - type: state-icon
    tap_action:
      action: toggle
    entity: light.kitchen_lights
    style:
      top: 30%
      left: 15%
  - type: state-label
    entity: sensor.outside_temperature
    style:
      top: 82%
      left: 79%
  - type: state-label
    entity: climate.kitchen
    attribute: current_temperature
    suffix: "°C"
    style:
      top: 33%
      left: 15%
  - type: action-button
    title: Turn lights off
    style:
      top: 95%
      left: 60%
    action: homeassistant.turn_off
    target:
      entity_id: light.home_lights
  - type: icon
    icon: mdi:home
    tap_action:
      action: navigate
      navigation_path: /lovelace/0
    style:
      top: 10%
      left: 10%
```

### Images example

```yaml
type: picture-elements
image: /local/floorplan.png
elements:
  # state_image & state_filter - toggle on click
  - type: image
    entity: light.living_room
    tap_action:
      action: toggle
    image: /local/living_room.png
    state_image:
      "off": /local/living_room_off.png
    filter: saturate(.8)
    state_filter:
      "on": brightness(120%) saturate(1.2)
    style:
      top: 25%
      left: 75%
      width: 15%
  # Camera, red border, rounded-rectangle - show more-info on click
  - type: image
    entity: camera.driveway_camera
    camera_image: camera.driveway_camera
    style:
      top: 5%
      left: 10%
      width: 10%
      border: 2px solid red
      border-radius: 10%
  # Single image, state_filter - perform action on click
  - type: image
    entity: media_player.living_room
    tap_action:
      action: perform-action
      perform_action: media_player.media_play_pause
      target:
        entity_id: media_player.living_room
    image: /local/television.jpg
    filter: brightness(5%)
    state_filter:
      playing: brightness(100%)
    style:
      top: 40%
      left: 75%
      width: 5%
```

### Conditional example

```yaml
type: picture-elements
image: /local/House.png
elements:
  # conditionally show TV off button shortcut when dad's away and daughter is home
  - type: conditional
    conditions:
      - entity: sensor.presence_daughter
        state: "home"
      - entity: sensor.presence_dad
        state: "not_home"
    elements:
      - type: state-icon
        entity: switch.tv
        tap_action:
          action: toggle
        style:
          top: 47%
          left: 42%
```
