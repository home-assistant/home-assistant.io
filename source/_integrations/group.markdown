---
description: Instructions on how to set up groups within Home Assistant.
ha_release: pre 0.7
ha_domain: group
---

The **Group** {% term integration %} lets you combine multiple entities into a single entity. Entities that are members of a group can be controlled and monitored as a whole.

This can be useful, for example, in cases where you want to control multiple bulbs in a light fixture as a single light in Home Assistant. You also have the option of hiding the individual member entities in a group.

The following entities can be grouped:

- [binary sensor (binary sensors)](/integrations/binary_sensor/)
- [button (buttons)](/integrations/button/)
- [calendar (calendars)](/integrations/calendar/)
- [climate (thermostats and air conditioners)](/integrations/climate/)
- [cover (covers)](/integrations/cover/)
- [event (events)](/integrations/event/)
- [fan (fans)](/integrations/fan/)
- [input_number (input_numbers)](/integrations/input_number/)
- [light (lights)](/integrations/light/)
- [lock (locks)](/integrations/lock/)
- [media player (media players)](/integrations/media_player/)
- [notify (notifications)](/integrations/notify/)
- [number (numbers)](/integrations/number/)
- [sensor (sensors)](/integrations/sensor/)
- [switch (switches)](/integrations/switch/)
- [valve (valves)](/integrations/valve/)

{% include integrations/config_flow.md %}

{% note %}
Notification entities can only be grouped via the UI.
The older notification actions can only be grouped via YAML configuration.
{% endnote %}

## Group behavior

### Binary sensor, light, and switch groups

In short, when any group member entity is `on`, the group will also be `on`. A complete overview of how groups behave:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, the group state is `on` if at least one group member is `on`.
- Otherwise, the group state is `off`.

Binary sensor, light, and switch groups allow you set the "All entities" option. When enabled, the group behavior is inverted, and all members of the group have to be `on` for the group to turn `on` as well. A complete overview of how groups behave when the "All entities" option is enabled:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if at least one group member is `unknown` or `unavailable`.
- Otherwise, the group state is `off` if at least one group member is `off`.
- Otherwise, the group state is `on`.

{% note %}
For light groups using HS color mode: When a light group contains two or more lights, whose colors are evenly spaced (180° apart for two, 120° apart for three, and so on), the light group's average color *may* default to either 0° (red) or 180° (light blue). This occurs because averaging opposite hues on the color wheel can mathematically result in unexpected colors due to how hue values wrap around. To avoid this, consider using RGB color mode for your lights, or avoid grouping lights with perfectly opposite colors.
{% endnote %}

### Button groups

The group state is the last time the grouped button was pressed.

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is the last time the grouped button was pressed.

### Calendar groups

A calendar group shows the events of all its member calendars together.

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `on` if at least one group member has an event in progress.
- Otherwise, the group state is `off`.
- The group attributes show the current event, or the next upcoming event, across all group members.
- Events can't be created, edited, or deleted through a calendar group. Make these changes in the member calendars.

### Climate groups

A climate group lets you control several thermostats or air conditioners as one. The group combines the features and modes of its members. When you control the group, each action is only sent to the members that support it.

The group state is its HVAC mode:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, the group state is the highest-priority HVAC mode of its members, in this order: `heat`, `cool`, `heat_cool`, `auto`, `dry`, `fan_only`, `off`. This means the group is only `off` when all members with a known state are `off`. The group ignores members that are `unknown` or `unavailable`.

The other values of the group are combined from its members:

- **HVAC action**: The highest-priority action of its members, in this order: `heating`, `preheating`, `defrosting`, `cooling`, `drying`, `fan`, `idle`, `off`.
- **Current and target temperature and humidity**: The average of the members that report them.
- **Minimum and maximum temperature and humidity**: The range that every member accepts. This is the highest minimum and the lowest maximum of the members, so any value you set on the group is accepted by all members.
- **Temperature and humidity step**: The largest step of the members.
- **Available modes**: All HVAC, fan, preset, and swing modes of the members.
- **Current fan, preset, and swing mode**: The mode used by most members. If there is a tie, the group uses the tied mode that comes first in the member list.

When you control the group:

- A new target temperature, temperature range, or humidity is only sent to the members that support it. If you set a target temperature and a range together, for example when you activate a scene, each member gets the value it supports. If the action also sets an HVAC mode, it is only sent to the members that support that mode.
- A new HVAC, fan, preset, or swing mode is only sent to the members that support that mode.
- Turning on the group turns on all members that support it.

### Cover and valve groups
In short, when any group member entity is `open`, the group will also be `open`. A complete overview of how cover and valve groups behave:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, the group state is `opening` if at least one group member is `opening`.
- Otherwise, the group state is `closing` if at least one group member is `closing`.
- Otherwise, the group state is `open` if at least one group member is `open`.
- Otherwise, the group state is `closed`.

A cover group offers every speed that at least one of its members offers.
When you use the **Open cover**, **Close cover**, or **Set cover position** action with a speed, members that offer that speed move at that speed.
All other members move at their own default speed, and the action doesn't fail.
Speed names are specific to each integration, so a member that uses a different name for a similar speed also moves at its default speed.

### Event groups

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is the last event received from any group member.

### Fan groups
In short, when any group member entity is `on`, the group will also be `on`. A complete overview of how fan groups behave:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, The group state is `on` if at least one group member is `on`.
- Otherwise, the group state is `off`.

### Lock groups
In short, when any group member entity is `unlocked`, the group will also be `unlocked`. A complete overview of how lock groups behave:

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, the group state is `jammed` if at least one group member is `jammed`.
- Otherwise, the group state is `opening` if at least one group member is `opening`.
- Otherwise, the group state is `locking` if at least one group member is `locking`.
- Otherwise, the group state is `open` if at least one group member is `open`.
- Otherwise, the group state is `unlocking` if at least one group member is `unlocking`.
- Otherwise, the group state is `locked` if all group members are `locked`.
- Otherwise, the group state is `unlocked`.

### Notify entity groups

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is the last notification sent to the group.

### Media player groups

- The group state is `unavailable` if all group members are `unavailable`.
- Otherwise, the group state is `unknown` if all group members are `unknown` or `unavailable`.
- Otherwise, the group state is `buffering` if all group members are `buffering`.
- Otherwise, the group state is `idle` if all group members are `idle`.
- Otherwise, the group state is `paused` if all group members are `paused`.
- Otherwise, the group state is `playing` if all group members are `playing`.
- Otherwise, the group state is `on` if at least one group member is not `off`, `unavailable` or `unknown`.
- Otherwise, the group state is `off`.

### Sensor, number, and input_number groups

- The group state is combined / calculated based on `type` selected to determine the minimum, maximum, latest (last), first available, mean, median, range, product, standard deviation, or sum of the collected states.
- Members can be any `sensor`, `number` or `input_number` holding numeric states.
- The group state is `unavailable` if all group members are either `unavailable` or missing
- The configuration variable `ignore_non_numeric` controls the behavior of the group when the group is not `unavailable`:
   - When set to `false` (the default), the group state is calculated as follows:
      - if all members are in the state machine and have a numeric state: calculated according to the `type` 
      - otherwise: set to `unknown` 
   - When set to `true`, the group state is calculated as follows:
      - if at least one member has a numeric state: calculated according to the `type`
      - otherwise: set to `unknown`
- The variable `ignore_non_numeric` can be combined with the type `first_available` to always take the first available numeric state from a group.
- The type `stdev` calculates the sample standard deviation, which needs at least two numeric states. With fewer, a group that is not `unavailable` has the state `unknown`, whatever `ignore_non_numeric` is set to.

## Managing groups

To edit a group, **{% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}**. Find and select the group from the list.

![Group members](/images/integrations/group/Group_settings.png)

### Group options

To add or remove entities from an existing group, click on `Group options`, all the existing entities are listed in the `members` section where you add and remove entities.

![Group members](/images/integrations/group/Group_members.png)

To hide the members of the group, so that only the group shows, turn on **Hide members**. Home Assistant hides the member entities when you save, and shows them again when you turn the option off. For what hiding does, refer to [Hidden entities](/docs/configuration/customizing-entities/#hidden-entities).

### Group attributes

These are the attributes available for a group.

| Attribute                            | Data                                                                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `entity_id`                          | List of all the `entity_id`'s in the group.                                                                                     |

## YAML configuration

Alternatively, this integration can be configured and set up manually via YAML
instead. Here are example of how to configure groups when using the {% term "`configuration.yaml`" %} file.

Example YAML configuration of a binary sensor group:

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: group
    name: "Patio Doors"
    device_class: opening
    entities:
      - binary_sensor.door_left_contact
      - binary_sensor.door_right_contact
```

Example YAML configuration of a button group:

```yaml
# Example configuration.yaml entry
button:
  - platform: group
    name: "Restart all ESPHome devices"
    entities:
      - button.device_1_restart
      - button.device_2_restart
```

Example YAML configuration of a calendar group:

```yaml
# Example configuration.yaml entry
calendar:
  - platform: group
    name: "Family"
    entities:
      - calendar.work
      - calendar.school
```

Example YAML configuration of a climate group:

```yaml
# Example configuration.yaml entry
climate:
  - platform: group
    name: "Downstairs thermostats"
    entities:
      - climate.living_room
      - climate.kitchen
```

Example YAML configuration of a cover group:

```yaml
# Example configuration.yaml entry
cover:
  - platform: group
    name: "Window Covers"
    device_class: window
    entities:
      - cover.hall_window
      - cover.living_room_window
```

Example YAML configuration of an event group:

```yaml
# Example configuration.yaml entry
event:
  - platform: group
    name: "Remote events"
    entities:
      - event.remote_button_1
      - event.remote_button_2
      - event.remote_button_3
      - event.remote_button_4
```

Example YAML configuration of a fan group:

```yaml
# Example configuration.yaml entry
fan:
  - platform: group
    name: "Downstairs Fans"
    entities:
      - fan.lanai_west
      - fan.lanai_south
      - fan.lanai_east
```

Example YAML configuration of a light group:

```yaml
# Example configuration.yaml entry
light:
  - platform: group
    name: "Kitchen Lights"
    entities:
      - light.kitchen_ceiling_lights
      - light.kitchen_under_cabinet_lights
      - light.kitchen_spot_lights
      - light.pendant_lights
```

Example YAML configuration of a lock group:

```yaml
# Example configuration.yaml entry
lock:
  - platform: group
    name: "House Locks"
    entities:
      - lock.front_door
      - lock.back_door
```

Example YAML configuration of a media_player group:

```yaml
# Example configuration.yaml entry
media_player:
  - platform: group
    entities:
      - media_player.kitchen_tv
      - media_player.living_room_tv
```

Example YAML configuration of a sensor group:

```yaml
# Example configuration.yaml entry
sensor:
  - platform: group
    type: mean
    entities:
      - sensor.temperature_kitchen
      - sensor.temperature_hallway
```

Example YAML configuration of a switch group:

```yaml
# Example configuration.yaml entry
switch:
  - platform: group
    entities:
      - switch.tv
      - switch.soundbar
```

Example YAML configuration of a valve group:

```yaml
# Example configuration.yaml entry
valve:
  - platform: group
    name: "Garden Valves"
    entities:
      - valve.front_garden
      - valve.back_garden
```

{% configuration %}
entities:
  description: A list of entities to be included in the group.
  required: true
  type: [string, list]
name:
  description: The name of the group.
  required: false
  type: string
unique_id:
  description: An ID that uniquely identifies this group. If two groups have the same unique ID, Home Assistant will raise an error. Giving the group a unique ID allows the group name, icon and area to be customized via the UI.
  required: false
  type: string
all:
  description: Only available for `binary_sensor`, `light` and `switch` groups. Set this to `true` if the group state should only turn *on* if **all** grouped entities are *on*.
  required: false
  type: boolean
  default: false
type:
  description: "Only available for `sensor` group. The type of sensor: `min`, `max`, `last`, `first_available`, `mean`, `median`, `range`, `product`, `stdev`, or `sum`."
  type: string
  required: true
ignore_non_numeric:
  description: Only available for `sensor` group. Controls how the [state is calculated when group members have non-numeric state](#sensor-number-and-input_number-groups).
  type: boolean
  required: false
  default: false
unit_of_measurement:
  description: Only available for `sensor` group. Set the unit of measurement for the sensor. When a `device_class` is set, the unit must be one of the [units listed for that device class](/integrations/sensor/#list-of-available-device-classes).
  type: string
  required: false
device_class:
  description: Only available for `binary_sensor`, `cover`, and `sensor` groups. Set the device class according to the available options for [binary sensors](/integrations/binary_sensor/#device-class), [covers](/integrations/cover/#list-of-available-device-classes), or [sensors](/integrations/sensor/#device-class). A cover group doesn't take its device class from its members. If you don't set one, the cover group has no device class. For a cover group created in the UI, you can [change the device class](/integrations/cover/#changing-the-device-class-of-a-cover) in the entity settings.
  type: string
  required: false
state_class:
  description: Only available for `sensor` group. Set the state class for the sensor according to [available options](/integrations/sensor/#state-class).
  type: string
  required: false
{% endconfiguration %}

## Notify action groups

Notify action groups are used to combine multiple notification actions into a single one. This allows you to send a notification to multiple devices by performing a single action.

Groups of notify actions are not to be confused with [groups of notify entities](/integrations/group/#notify-entity-groups). Notify entity groups can be created through the UI using a **Notify group** {% term helper %}, while notify action groups are currently only available through YAML configuration.

```yaml
# Example configuration.yaml entry
notify:
  - platform: group
    name: "My notification group"
    services:
      - action: html5
        data:
          target: "macbook"
      - action: mobile_app_pauluus
```

{% configuration %}
name:
  description: Setting the parameter `name` sets the name of the group.
  required: true
  type: string
services:
  description: A list of all the actions to be included in the group.
  required: true
  type: list
  keys:
    action:
      description: The name part of an entity ID, e.g.,  if you use `notify.html5` normally, just put `html5`. Note that you must put everything in lower case here. Although you might have capitals written in the actual notification actions!
      required: true
      type: string
    data:
      description: A dictionary containing parameters to add to all notify payloads. This can be anything that is valid to use in a payload, such as `data`, `message`, `target` or `title`. Parameters specified by the action will override the values configured here.
      required: false
      type: string
{% endconfiguration %}

## Old style groups

This group is a special case of groups only available via YAML configuration.

**We don't recommend using these old-style groups anymore.** They are still supported, but we recommend using the groups as described above.

Back in the day, Home Assistant used groups to visually groups entities in the Home Assistant UI; it was the only way to tell which entities would show up in a single card on your Dashboard. This is no longer the case, as we now have fantastic UI editors and Dashboarding.

However, the old-style groups are still there in the roots of Home Assistant.
On the one hand, they are more versatile (they can use more entity types right now); but on the other hand, they are also more limited and complicated to use.

The limited use is that these old-style groups are written to be universal, while the new style groups described above are designed to be a full replacement of their members (e.g., a light group, as described above, has all light features). Besides being only available via manual YAML configuration, they also have limited UI support in terms of customizing.

Example old-style groups YAML configuration:

```yaml
# Example configuration.yaml entry
group:
  kitchen:
    name: "Kitchen Group"
    entities:
      - switch.kitchen_pin_3
  climate:
    name: "Climate Group"
    entities:
      - sensor.bedroom_temp
      - sensor.porch_temp
  awesome_people:
    name: "Awesome People"
    entities:
      - device_tracker.dad_smith
      - device_tracker.mom_smith
```

{% configuration %}
name:
  description: Name of the group.
  required: false
  type: string
entities:
  description: A list of entities to group.
  required: true
  type: list
all:
  description: Set this to `true` if the group state should only turn *on* if **all** grouped entities are *on*.
  required: false
  type: boolean
  default: false
icon:
  description: The icon that shows in the front end.
  required: false
  type: string
{% endconfiguration %}

Old style groups can calculate group state with entities from the following domains:

- `alert`
- `alarm_control_panel`
- `automation`
- `binary_sensor`
- `calendar`
- `climate`
- `cover`
- `device_tracker`
- `fan`
- `humidifier`
- `input_boolean`
- `light`
- `lock`
- `media_player`
- `person`
- `plant`
- `remote`
- `script`
- `switch`
- `vacuum`
- `water_heater`

{% note %}
Platform domains other than these are not supported to be used with old style groups, nor will other domains be supported in the future.
{% endnote %}

When member entities all have a single `on` and `off` state, the group state will be calculated as follows:

| Domain         | on       | off      |
| -------------- | -------- | -------- |
| device_tracker | home     | not_home |
| cover          | open     | closed   |
| lock           | unlocked | locked   |
| person         | home     | not_home |
| media_player   | ok       | problem  |

When a group contains entities from domains that have multiple `on` states or only use `on` and `off`, the group state will be `on` or `off`.

It is possible to create a group that the system cannot calculate a group state. Groups with entities from unsupported domains will always have an unknown state.

These groups can still be in templates with the [`expand()`](/template-functions/expand/) function, called using the `homeassistant.turn_on` and `homeassistant.turn_off` actions, and so on.

### Attributes

These are the attributes available for an old-style group.

| Attribute                            | Data                                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `entity_id`                          | List of all the `entity_id`'s in the group.                                                                  |
| `order`                              | Integer representing the order in which the entity was created, starting with `0`.                           |
| `auto`                               | Boolean that will always be set to `true`. Only appears in groups that were created with the `set` action.   |

{% include integrations/actions.md %}
