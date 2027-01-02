---
description: Instructions on how to create template entities in Home Assistant.
ha_release: 0.12
ha_domain: template
related:
  - docs: /docs/templating/
    title: About templating
  - docs: /docs/templating/patterns/
    title: Common template patterns
  - docs: /docs/templating/debugging/
    title: Debugging templates
  - docs: /template-functions/
    title: Template functions reference
  - docs: /docs/configuration/
    title: Configuration file
  - docs: /docs/blueprint/
    title: About blueprints
---

The **Template** {% term integration %} allows creating entities which derive their values from other data. This is done by specifying [templates](/docs/templating/) for properties of an entity, like the name or the state.

There is currently support for the following entity types within Home Assistant:

- [Alarm control panel](#alarm-control-panel)
- [Binary sensor](#binary-sensor)
- [Button](#button)
- [Climate](#climate)
- [Cover](#cover)
- [Device Tracker](#device-tracker)
- [Event](#event)
- [Fan](#fan)
- [Image](#image)
- [Light](#light)
- [Lock](#lock)
- [Media player](#media-player)
- [Number](#number)
- [Select](#select)
- [Sensor](#sensor)
- [Switch](#switch)
- [Update](#update)
- [Vacuum](#vacuum)
- [Water heater](#water-heater)
- [Weather](#weather)

{% include integrations/config_flow.md %}

{% important %}
To be able to add **{% my helpers title="Helpers" %}** via the user interface, you should have `default_config:` in your {% term "`configuration.yaml`" %}. It should already be there by default unless you removed it.
{% endimportant %}

{% note %}
Configuration using our user interface provides a more limited subset of options, making this integration more accessible while covering most use cases.

If you need more specific features for your use case, the manual [YAML-configuration section](#yaml-configuration) of this integration might provide them.
{% endnote %}

### Creating a template helper from the user interface

You can create state-based template entities from the user interface. To create a helper of a state-based template entity:

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper**.
2. Search for and select **Template** from the list.
3. In the **Template helper** dialog, select the entity platform of the template helper you want to create.
4. Enter the **Name** and any other options. For details, see the **Options in the UI** section for that platform further down this page.
5. Select **Submit** to save the helper.

After you create a template helper, you can change its options at any time in **{% my helpers title="Settings > Devices & services > Helpers" %}**. Select the helper, and then select **Settings** {% icon "mdi:cog-outline" %}.

## YAML configuration

Entities are defined in your YAML configuration files under the `template:` key. You can define multiple configuration blocks as a list. Each block can define entities of any of the supported types, and can contain optional update triggers.

The older format, with `platform: template` under a platform key such as `sensor:`, isn't supported anymore. If your configuration still uses it, Home Assistant shows a repair.

### State-based template entities

Template entities by default update as soon as any of the referenced data in the template updates.

For example, you can have a template that takes the averages of two sensors. Home Assistant updates your template sensor as soon as either source sensor updates.

```yaml
template:
  - sensor:
      - name: "Average temperature"
        unit_of_measurement: "°C"
        state: >
          {% set bedroom = states('sensor.bedroom_temperature') | float %}
          {% set kitchen = states('sensor.kitchen_temperature') | float %}

          {{ ((bedroom + kitchen) / 2) | round(1, default=0) }}
```

### Trigger-based template entities

If you want more control over when an entity updates, you can define triggers. Triggers follow the same format and work exactly the same as [triggers in automations][trigger-doc]. This feature is a great way to create entities based on webhook data ([example](#trigger-based-sensor-and-binary-sensor-storing-webhook-information)), or update entities based on a schedule.

Whenever a trigger reacts, all related entities re-render and have access to [the trigger data](/docs/automation/trigger-data/) in the templates.

Trigger-based entities do not automatically update when states referenced in the templates change. This functionality can be added back by defining a [State changed trigger](/docs/automation/trigger/#state-trigger) for each entity that you want to trigger updates.

A **State changed** trigger without `from`, `to`, `not_from`, or `not_to` also fires when only an attribute of the entity changes. To fire only when the state itself changes, add `to: null`. For details, see the [State changed trigger](/triggers/state/#good-to-know).

{% important %}
Be careful with a trigger for this template entity itself, or for an entity whose state or attributes are calculated from it. Unless the template stops changing after an update, each update fires the trigger again and the loop can make Home Assistant unresponsive.
{% endimportant %}

The state, including attributes, of trigger-based template entities is restored when Home Assistant is restarted. This doesn't apply to buttons, images, and update entities.

{% note %}
Buttons don't support the `triggers`, `trigger_variables`, or `actions` options.
{% endnote %}

```yaml
# Example configuration entry
template:
  - triggers:
      - trigger: time_pattern
        # This updates every night
        hours: 0
        minutes: 0
    sensor:
      # Keep track how many days have past since a date
      - name: "Not smoking"
        state: '{{ ( ( as_timestamp(now()) - as_timestamp(strptime("06.07.2018", "%d.%m.%Y")) ) / 86400 ) | round(default=0) }}'
        unit_of_measurement: "Days"
```

#### Trigger variables

Some trigger options accept templates, such as the event type of an event trigger. To use your own values in these options, define them under `trigger_variables`. This works the same way as [trigger variables in automations](/docs/automation/trigger/#trigger-variables).

Trigger variables use [limited templates](/docs/templating/limited-templates/), so they can't use functions such as `states()`. Home Assistant renders them once, when the configuration is loaded or reloaded. If a trigger variable can't be rendered, Home Assistant logs an error and doesn't set up the triggers for that entry.

After they are rendered, trigger variables are also available in `variables`, `conditions`, `actions`, and all entity templates. Entity actions, such as the `turn_on` action of a switch, can use them even before a trigger has reacted.

If the same name is defined in more than one place, Home Assistant uses this order of priority:

1. Variables that an entity action receives, such as `brightness` in the `turn_on` action of a light
2. The trigger data, such as `trigger`
3. Variables defined under `variables`
4. Variables defined under `trigger_variables`

```yaml
# Example configuration entry
template:
  - trigger_variables:
      prefix: kitchen
    triggers:
      - trigger: event
        event_type: "{{ prefix }}_motion"
    variables:
      label: "{{ prefix }} motion"
    sensor:
      - name: "Kitchen motion"
        state: "{{ label }}"
```

### Configuration reference

{% configuration trigger-based %}
actions:
  description: Define actions to run when a trigger reacts (for trigger-based entities only). Optional. Variables set by the action script are available when evaluating entity templates. This can be used to interact with anything using actions, in particular actions with [response data](/docs/automation/action/#action-response-data). [See action documentation](/docs/automation/action).
  required: false
  type: list
conditions:
  description: Define conditions that have to be met after a trigger reacts and before any actions are executed or sensor updates are performed (for trigger-based entities only). Optional. [See condition documentation](/docs/automation/condition).
  required: false
  type: list
triggers:
  description: Define one or multiple automation triggers to update the entities. Optional. If omitted updates based on referenced entities. [See trigger documentation](/docs/automation/trigger).
  required: false
  type: list
trigger_variables:
  description: Key-value pairs of variable definitions that can be used in trigger options that accept templates (for trigger-based entities only). Requires `triggers`. Values can only use [limited templates](/docs/templating/limited-templates/) and are rendered when the configuration is loaded or reloaded. The rendered values are also available in `variables`, `conditions`, `actions`, and entity templates. [See trigger variables](#trigger-variables).
  required: false
  type: map
  keys:
    "variable_name: value":
      description: The variable name and corresponding value.
      required: true
      type: string
unique_id:
  description: The unique ID for this config block. This is prefixed to all unique IDs of all entities in this block.
  required: false
  type: string
variables:
  description: Key-value pairs of variable definitions which can be referenced and used in the templates below. Mostly used by blueprints. With state-based template entities, variables are only resolved when the configuration is loaded or reloaded. Trigger-based template entities resolve variables between triggers and actions. Because these variables apply to every entity in the block, they can't use [`this`](#template-and-action-variables). To use `this`, define the variables on the entity instead.
  required: false
  type: map
  keys:
    "variable_name: value":
      description: The variable name and corresponding value.
      required: true
      type: string

{% endconfiguration %}

## Common entity options

Each entity platform has its own set of configuration options, but there are some common options that can be used across all entity platforms.

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      # Common configuration options
    - default_entity_id: binary_sensor.my_alert
      unique_id: my_unique_sensor_id
      variables:
        my_entity: sensor.watts
      availability: "{{ my_entity | has_value }}"
      icon: "{{ 'mdi:flash-alert' if states(my_entity) | float > 100 else 'mdi:flash' }}"
      name: "{{ states(my_entity) }} Alert"
      # Entity specific configuration options
      state: "{{ states(my_entity) | float > 100}}"
      device_class: problem
```

{% configuration device %}
  availability:
    description: Defines a template to get the `available` state of the entity. If the template either fails to render or returns `True`, `"1"`, `"true"`, `"yes"`, `"on"`, `"enable"`, or a non-zero number, the entity is `available`. If the template returns any other value, the entity is `unavailable`. If not configured, the entity is always `available`. Note that the string comparison is not case sensitive; `"TrUe"` and `"yEs"` are allowed.
    required: false
    type: template
    default: true
  conditions:
    description: Define conditions that have to be met before template entity updates are performed (for trigger-based entities only). Optional. [See condition documentation](/docs/automation/condition).
    required: false
    type: list
  default_entity_id:
    description: Use `default_entity_id` instead of name for automatic generation of the entity id. For example, `sensor.my_awesome_sensor`. When used without a `unique_id`, the entity id updates during restart or reload if the entity id is available. If the entity id already exists, the entity id is created with a number at the end. When used with a `unique_id`, the `default_entity_id` is only used when the entity is added for the first time. The domain must match the platform, for example, `sensor.` for a sensor.
    required: false
    type: string
  icon:
    description: Defines a template for the icon of the entity.
    required: false
    type: template
  picture:
    description: Defines a template for the entity picture of the entity.
    required: false
    type: template
  name:
    description: Defines a template to get the name of the entity.
    required: false
    type: template
  unique_id:
    description: An ID that uniquely identifies this entity. It is combined with the unique ID of the configuration block if available. This allows changing the `name`, `icon` and `entity_id` from the web interface. Changing the `entity_id` from the web interface overwrites the value in `default_entity_id`.
    required: false
    type: string
  variables:
    description: Key-value pairs of variable definitions which can be referenced and used in the templates below. Mostly used by blueprints. With state-based template entities, variables are only resolved when the configuration is loaded or reloaded. Trigger-based template entities resolve variables between triggers and actions. With trigger-based template entities, these variables can use [`this`](#template-and-action-variables) to refer to the entity's current state. With state-based template entities, `this` isn't available in these variables.
    required: false
    type: map
    keys:
      "variable_name: value":
        description: The variable name and corresponding value.
        required: true
        type: string

{% endconfiguration %}

## Alarm Control Panel

The template alarm control panel platform allows you to create alarm control panels with templates to define the state and scripts to define each action.

Alarm control panel entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the alarm control panel.
State:
  description: A template for the panel's state. Only `armed_away`, `armed_custom_bypass`, `armed_home`, `armed_night`, `armed_vacation`, `arming`, `disarmed`, `disarming`, `pending`, and `triggered` are recognized.
Actions on disarm:
  description: The action or actions run when the panel is disarmed.
Actions on arm away:
  description: The action or actions run when the panel is armed to away mode.
Actions on arm custom bypass:
  description: The action or actions run when the panel is armed to custom bypass mode.
Actions on arm home:
  description: The action or actions run when the panel is armed to home mode.
Actions on arm night:
  description: The action or actions run when the panel is armed to night mode.
Actions on arm vacation:
  description: The action or actions run when the panel is armed to vacation mode.
Actions on trigger:
  description: The action or actions run when the panel is triggered.
Code arm required:
  description: Whether a code must be entered to arm the panel.
Code format:
  description: Whether a code is expected, and what kind. Accepts **Number**, **Text**, or **No code format**.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration alarm_control_panel %}
alarm_control_panel:
  description: List of alarm control panels
  required: true
  type: list
  keys:
    arm_away:
      description: Defines an action to run when the alarm is armed to away mode. Receives the variable `code`.
      required: false
      type: action
    arm_custom_bypass:
      description: Defines an action to run when the alarm is armed to custom bypass mode. Receives the variable `code`.
      required: false
      type: action
    arm_home:
      description: Defines an action to run when the alarm is armed to home mode. Receives the variable `code`.
      required: false
      type: action
    arm_night:
      description: Defines an action to run when the alarm is armed to night mode. Receives the variable `code`.
      required: false
      type: action
    arm_vacation:
      description: Defines an action to run when the alarm is armed to vacation mode. Receives the variable `code`.
      required: false
      type: action
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `code_format`, `changed_by`, and `code_arm_required`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    code_arm_required:
      description: If true, the code is required to arm the alarm.
      required: false
      type: boolean
      default: true
    code_format:
      description: One of `number`, `text`, or `no_code`. Format for the code used to arm/disarm the alarm.
      required: false
      type: string
      default: number
    disarm:
      description: Defines an action to run when the alarm is disarmed. Receives the variable `code`.
      required: false
      type: action
    optimistic:
      description: Flag that defines if the alarm control panel works in optimistic mode. When enabled, the alarm control panel's state updates immediately when it's armed, disarmed, or triggered through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the alarm control panel updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the alarm control panel works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: "Defines a template to set the state of the alarm panel. Only the states `armed_away`, `armed_custom_bypass`, `armed_home`, `armed_night`, `armed_vacation`, `arming`, `disarmed`, `disarming`, `pending`, and `triggered` are used."
      required: false
      type: template
    trigger:
      description: Defines an action to run when the alarm is triggered. Receives the variable `code`.
      required: false
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - alarm_control_panel:
      - name: "Alarm Control Panel 1"
        state: "{{ states('input_select.panel_1_state') }}"
        arm_away:
          action: script.arm_panel_away
        arm_home:
          action: script.arm_panel_home
        disarm:
          action: script.disarm_panel
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: input_select.panel_1_state
    alarm_control_panel:
      - name: "Alarm Control Panel 1"
        state: "{{ states('input_select.panel_1_state') }}"
        arm_away:
          action: script.arm_panel_away
        arm_home:
          action: script.arm_panel_home
        disarm:
          action: script.disarm_panel
```

## Binary Sensor

The template binary sensor platform allows you to create binary sensors with templates to define the state and attributes.

Binary sensor entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the binary sensor.
State:
  description: A template that evaluates if values are true or false to determine the sensor's on/off state.
Device class:
  description: The [device class](/integrations/binary_sensor/#device-class) used to pick the sensor's on/off wording and icon.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
Delay on:
  description: The amount of time the template state must be met before this sensor switches to `on`. You find this option under **Additional options**.
Delay off:
  description: The amount of time the template state must not be met before this sensor switches to `off`. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration binary-sensor %}
binary_sensor:
  description: List of binary sensors
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `device_class` attribute is not allowed inside the attributes map. Use the `device_class` option instead.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    auto_off:
      description: "**Requires a trigger.** After how much time the entity should turn off after it rendered 'on'. This can also be a template."
      required: false
      type: time
    delay_off:
      description: The amount of time the template state must be ***not met*** before this sensor switches to `off`. This can also be a template.
      required: false
      type: time
    delay_on:
      description: The amount of time (for example, `0:00:05`) the template state must be ***met*** before this sensor switches to `on`. This can also be a template.
      required: false
      type: time
    device_class:
      description: Sets the [device class](/integrations/binary_sensor/#device-class), changing the device state and icon that is displayed in the UI.
      required: false
      type: device_class
      default: None
    state:
      description: The sensor is `on` if the template evaluates as `True`, `yes`, `on`, `enable`, or a positive number. The sensor is `unknown` if the template evaluates as `None`. Any other value renders it as `off`. The actual appearance in the frontend (such as `Open`/`Closed` or `Detected`/`Clear`) depends on the sensor's device_class value.
      required: true
      type: template

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
    - trigger: state
      entity_id: sun.sun
    binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
```

### State based binary sensor - Washing Machine Running

This example creates a washing machine "load running" sensor by monitoring an
energy meter connected to the washer. During the washer's operation, the energy meter fluctuates wildly, hitting zero frequently even before the load is finished. By utilizing `delay_off`, we can have this sensor only turn off if there has been no washer activity for 5 minutes.

```yaml
# Example configuration.yaml entry
# Determine when the washing machine has a load running.
template:
  - binary_sensor:
      - name: "Washing Machine"
        delay_off:
          minutes: 5
        state: >
          {{ states('sensor.washing_machine_power') | float > 0 }}
```

### State based binary sensor - Is Anyone Home

This example is determining if anyone is home based on the combination of device tracking and motion sensors. It's extremely useful if you have kids/baby sitter/grand parents who might still be in your house that aren't represented by a trackable device in Home Assistant. This is providing a composite of Wi-Fi based device tracking and Z-Wave multisensor presence sensors.

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: People home
        state: >
          {{ is_state('device_tracker.sean', 'home')
             or is_state('device_tracker.susan', 'home')
             or is_state('binary_sensor.office_124', 'on')
             or is_state('binary_sensor.hallway_134', 'on')
             or is_state('binary_sensor.living_room_139', 'on')
             or is_state('binary_sensor.porch_ms6_1_129', 'on')
             or is_state('binary_sensor.family_room_144', 'on') }}
```

### State based binary sensor - device tracker sensor with latitude and longitude attributes

This example shows how to combine a non-GPS (for example, NMAP) and GPS device tracker while still including latitude and longitude attributes

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: My Device
        state: >
          {{ is_state('device_tracker.my_device_nmap', 'home') or is_state('device_tracker.my_device_gps', 'home') }}
        device_class: "presence"
        attributes:
          latitude: >
            {% if is_state('device_tracker.my_device_nmap', 'home') %}
              {{ state_attr('zone.home', 'latitude') }}
            {% else %}
              {{ state_attr('device_tracker.my_device_gps', 'latitude') }}
            {% endif %}
          longitude: >
            {% if is_state('device_tracker.my_device_nmap', 'home') %}
              {{ state_attr('zone.home', 'longitude') }}
            {% else %}
              {{ state_attr('device_tracker.my_device_gps', 'longitude') }}
            {% endif %}
```

### State based binary sensor - Change the icon when a state changes

This example demonstrates how to use template to change the icon as its state changes. This icon is referencing its own state.

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
        icon: >
          {% if is_state("binary_sensor.sun_up", "on") %}
            mdi:weather-sunset-up
          {% else %}
            mdi:weather-sunset-down
          {% endif %}
```

### Trigger based binary sensor - Change state and icon when a custom event is received

A more advanced use case could be to set the icon based on the sensor's own state like above, but when triggered by an event. This example demonstrates a binary sensor that turns on momentarily, such as when a doorbell button is pressed.

The binary sensor turns on and sets the matching icon when the appropriate event is received. After 5 seconds, the binary sensor turns off automatically. To ensure the icon gets updated, there must be a trigger for when the state changes to off.

```yaml
# Example configuration.yaml entry
template:
  - triggers:
      - trigger: event
        event_type: YOUR_EVENT
      - trigger: state
        entity_id: binary_sensor.doorbell_rang
        to: "off"
    binary_sensor:
      name: doorbell_rang
      icon: "{{ (trigger.platform == 'event') | iif('mdi:bell-ring-outline', 'mdi:bell-outline') }}"
      state: "{{ trigger.platform == 'event' }}"
      auto_off:
        seconds: 5
```

## Button

The template button platform allows you to create button entities with scripts to define each action.

Button entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the button.
Actions on press:
  description: The action or actions run when the button is pressed.
Device class:
  description: The [device class](/integrations/button/#device-class) used to pick the button's wording and icon.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration button %}
button:
  description: List of buttons
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `device_class` attribute is not allowed inside attributes map.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    device_class:
      description: Sets the [device class](/integrations/button/#device-class), changing the icon that is displayed in the UI.
      required: false
      type: device_class
    press:
      description: Defines actions to run to press the button.
      required: true
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example configuration.yaml entry
template:
  - button:
      - name: Fast Forward
        press:
          action: remote.send_command
          target:
            entity_id: remote.living_room
          data:
            command: fast_forward
```

## Climate

The template climate platform allows you to create a climate entity with templates to define the state and scripts to define each action.

Climate entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the climate.
  required: true
Current temperature:
  description: A template for the climate's current temperature.
  required: false
Current action:
  description: A template for the climate's current HVAC action. Only `cooling`, `defrosting`, `drying`, `fan`, `heating`, `idle`, `off`, and `preheating` are recognized.
  required: false
HVAC mode:
  description: A template for the climate's state. Only `auto`, `cool`, `dry`, `fan_only`, `heat`, `heat_cool`, and `off` are recognized.
  required: false
HVAC modes:
  description: A template for the climate's available HVAC modes. The template expects a list of HVAC modes. Only `auto`, `cool`, `dry`, `fan_only`, `heat`, `heat_cool`, and `off` are recognized in the list.
  required: true
Actions on set HVAC mode:
  description: The action or actions run when a climate's HVAC mode change is requested.
  required: true
Actions on set temperature:
  description: The action or actions run when a climate's target temperature change is requested.
  required: false
Target temperature:
  description: A template for the climate's target temperature.
  required: false
Temperature unit:
  description: The unit the target temperature template's output is in. One of **°C**, **°F**, or **K**.
  required: false
Device:
  description: An existing device to attach this helper to.
  required: false
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
  required: false
Min target temperature:
  description: The lowest target temperature you can set. You find this option under **Additional options**.
  required: false
Max target temperature:
  description: The highest target temperature you can set. You find this option under **Additional options**.
  required: false
{% endconfiguration_basic %}

### Options in YAML

{% configuration climate %}
climate:
  description: List of climate entities
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `current_humidity`, `current_temperature`, `fan_mode`, `fan_modes`, `humidity`, `hvac_action`, `hvac_modes`, `max_humidity`, `max_temp`, `min_humidity`, `min_temp`, `preset_mode`, `preset_modes`, `swing_horizontal_mode`, `swing_horizontal_modes`, `swing_mode`, `swing_modes`, `target_humidity_step`, `target_temp_high`, `target_temp_low`, `target_temp_step`, and `temperature`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    current_humidity:
      description: Defines a template to get the current humidity of the climate.
      required: false
      type: template
    current_temperature:
      description: Defines a template to get the current temperature of the climate.
      required: false
      type: template
    fan_mode:
      description: Defines a template to get the fan mode of the climate. Must render a value in `fan_modes`. If `fan_mode` is specified, `fan_modes` and `set_fan_mode` must also be specified.
      required: false
      type: template
      default: optimistic
    fan_modes:
      description: Defines a template to get the list of supported fan modes. Must render a list. If `fan_modes` is specified, `set_fan_mode` must also be specified.
      required: inclusive
      type: template
    hvac_action:
      description: Defines a template to get the HVAC action of the climate. Only `cooling`, `defrosting`, `drying`, `fan`, `heating`, `idle`, `off`, and `preheating` are recognized.
      required: false
      type: template
    hvac_mode:
      description: Defines a template to get the HVAC mode of the climate. Only `auto`, `cool`, `dry`, `fan_only`, `heat`, `heat_cool`, and `off` are recognized in the list. Result must be an option in `hvac_modes`.
      required: false
      type: template
      default: optimistic
    hvac_modes:
      description: Defines a template to get the list of supported HVAC modes. The template expects a list of HVAC modes. Only `auto`, `cool`, `dry`, `fan_only`, `heat`, `heat_cool`, and `off` are recognized in the list.
      required: true
      type: template
    max_humidity:
      description: The climate's maximum humidity.
      required: false
      type: integer
    max_temperature:
      description: The climate's maximum temperature. Unit is defined with `temperature_unit`.
      required: false
      type: float
    min_humidity:
      description: The climate's minimum humidity.
      required: false
      type: integer
    min_temperature:
      description: The climate's minimum temperature. Unit is defined with `temperature_unit`.
      required: false
      type: float
    precision:
      description: The climate's temperature precision. Only `0.5`, `0.1`, and `1` are recognized.
      required: false
      type: float
    optimistic:
      description: Flag that defines if the climate entity works in optimistic mode. When enabled, the entity's state updates immediately when it's changed through the UI or actions, without waiting for its templates to update. When disabled, the entity updates only when its templates return a new value. If you don't set `optimistic` and don't define an `hvac_mode` template, the climate entity works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without an `hvac_mode` template, otherwise `false`"
    preset_mode:
      description: Defines a template to get the preset mode of the climate. Must render a value in `preset_modes`. If `preset_mode` is specified, `preset_modes` and `set_preset_mode` must also be specified.
      required: false
      type: template
      default: optimistic
    preset_modes:
      description: Defines a template to get the list of supported preset modes. Must render a list. If `preset_modes` is specified, `set_preset_mode` must also be specified.
      required: inclusive
      type: template
    set_fan_mode:
      description: Defines an action or actions to set the fan mode. Receives variable `fan_mode`. If `set_fan_mode` is specified, `fan_modes` must also be specified.
      required: inclusive
      type: action
    set_humidity:
      description: Defines an action or actions to set the target humidity. Receives variable `humidity`. If `target_humidity_step` is specified, `humidity` is rounded to the nearest `target_humidity_step`.
      required: false
      type: action
    set_hvac_mode:
      description: Defines an action or actions to set the HVAC mode. Receives variable `hvac_mode`.
      required: true
      type: action
    set_preset_mode:
      description: Defines an action or actions to set the preset mode. Receives variable `preset_mode`. If `set_preset_mode` is specified, `preset_modes` must also be specified.
      required: inclusive
      type: action
    set_swing_horizontal_mode:
      description: Defines an action or actions to set the horizontal swing mode. Receives variable `swing_horizontal_mode`. If `set_swing_horizontal_mode` is specified, `swing_horizontal_modes` must also be specified.
      required: inclusive
      type: action
    set_swing_mode:
      description: Defines an action or actions to set the swing mode. Receives variable `swing_mode`. If `set_swing_mode` is specified, `swing_modes` must also be specified.
      required: inclusive
      type: action
    set_temperature:
      description: Defines an action or actions to set the target temperatures. Receives variables `hvac_mode`, `temperature`, `target_temp_high`, and `target_temp_low` when enabled. If `hvac_mode` is received, the `set_hvac_mode` actions run first. If `target_temperature_step` is specified, `temperature`, `target_temp_high`, and `target_temp_low` are rounded to the nearest `target_temperature_step`.
      required: false
      type: action
    swing_horizontal_mode:
      description: Defines a template to get the horizontal swing mode of the climate. Must render a value in `swing_horizontal_modes`. If `swing_horizontal_mode` is specified, `swing_horizontal_modes` and `set_swing_horizontal_mode` must also be specified.
      required: false
      type: template
      default: optimistic
    swing_horizontal_modes:
      description: Defines a template to get the list of supported horizontal swing modes. Must render a list. If `swing_horizontal_modes` is specified, `set_swing_horizontal_mode` must also be specified.
      required: inclusive
      type: template
    swing_mode:
      description: Defines a template to get the swing mode of the climate. Must render a value in `swing_modes`. If `swing_mode` is specified, `swing_modes` and `set_swing_mode` must also be specified.
      required: false
      type: template
      default: optimistic
    swing_modes:
      description: Defines a template to get the list of supported swing modes. Must render a list. If `swing_modes` is specified, `set_swing_mode` must also be specified.
      required: inclusive
      type: template
    target_humidity:
      description: Defines a template to get the target humidity of the climate. If `target_humidity` is specified, `set_humidity` must also be specified.
      required: false
      type: template
    target_humidity_step:
      description: Round the `target_humidity` to the nearest `target_humidity_step`. Must be a whole number of `1` or more.
      required: false
      type: integer
    target_temperature:
      description: Defines a template to get the target temperature of the climate. If `target_temperature` is specified, `set_temperature` must also be specified.
      required: false
      type: template
    target_temperature_high:
      description: Defines a template to get the high target temperature of the climate. If `target_temperature_high` is specified, `target_temperature_low` and `set_temperature` must also be specified.
      required: inclusive
      type: template
    target_temperature_low:
      description: Defines a template to get the low target temperature of the climate. If `target_temperature_low` is specified, `target_temperature_high` and `set_temperature` must also be specified.
      required: inclusive
      type: template
    target_temperature_step:
      description: Round the `target_temperature`, `target_temperature_high` and `target_temperature_low` to the nearest `target_temperature_step`. Must be a number above `0.1`.
      required: false
      type: float
    temperature_unit:
      description: Unit for `current_temperature`, `target_temperature`, `target_temperature_high` and `target_temperature_low` output. Valid options are `°C`, `°F`, and `K`.
      required: false
      type: string
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - climate:
      - name: Living Room Thermostat
        hvac_action: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heating
          {% else %}
            off
          {% endif %}
        hvac_mode: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heat
          {% else %}
            off
          {% endif %}
        hvac_modes: "{{ ['off', 'heat'] }}"
        current_temperature: "{{ states('sensor.living_room_temperature') }}"
        set_hvac_mode:
          - action: "switch.turn_{{ 'on' if hvac_mode == 'heat' else 'off' }}"
            target:
              entity_id: switch.living_room_heat
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: switch.living_room_heat
      - id: temperature
        trigger: state
        entity_id: sensor.living_room_temperature
        not_to:
          - unknown
          - unavailable
    actions:
      - if: "{{ trigger.id == 'temperature' }}" 
        then:
          - if: "{{ trigger.to_state.state | float < 20 }}"
            then:
              - action: switch.turn_on
                target:
                  entity_id: switch.living_room_heat
            else:
              - action: switch.turn_off
                target:
                  entity_id: switch.living_room_heat
    climate:
      - name: Living Room Thermostat
        hvac_action: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heating
          {% else %}
            off
          {% endif %}
        hvac_mode: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heat
          {% else %}
            off
          {% endif %}
        hvac_modes: "{{ ['off', 'heat'] }}"
        current_temperature: "{{ states('sensor.living_room_temperature') }}"
        set_hvac_mode:
          - action: "switch.turn_{{ 'on' if hvac_mode == 'heat' else 'off' }}"
            target:
              entity_id: switch.living_room_heat
```

## Cover

The template cover platform allows you to create covers with templates to define the state and scripts to define each action.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the cover.
State:
  description: A template that gets the cover's state. Only `open`, `opening`, `closing`, and `closed` are recognized.
Actions on open:
  description: The action or actions run when the cover is opened.
Actions on close:
  description: The action or actions run when the cover is closed.
Actions on stop:
  description: The action or actions run when the cover stops.
Position:
  description: A template that gets the position of the cover.
Actions on set position:
  description: The action or actions run when a position is set.
Device class:
  description: The [device class](/integrations/cover/#device-class) used to pick the cover's state wording and icon.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
Supported speeds:
Actions on set position:
  description: The action or actions run when a position is set.
Supported speeds:
  description: The speeds the cover supports, like `normal` and `fast`. Add each speed as a separate item. If you add speeds, the actions on open, close, and set position receive the requested speed in the variable `speed`. If no speed was requested, or the speed isn't in this list, `speed` is `none`. You find this option under **Position**.
Device class:
  description: The [device class](/integrations/cover/#device-class) used to pick the cover's state wording and icon.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration cover %}
cover:
  description: List of covers
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `is_closed`, `current_position`, `current_tilt_position`, `supported_speeds`, and `device_class`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    close_cover:
      description: Defines an action to close the cover.
      required: inclusive
      type: action
    closed_tilt_positions:
      description: Defines a template for the tilt positions where the slats are closed. The template must return a list with `0`, `100`, or both, for example `"{{ [0, 100] }}"`. If `closed_tilt_positions` is specified, `set_cover_tilt_position` must also be specified. For details, refer to [Cover tilt positions](#cover-tilt-positions).
      required: false
      type: template
      default: "[0]"
    device_class:
      description: Sets the [class of the device](/integrations/cover/#device-class), changing the device state and icon that is displayed in the UI.
      required: false
      type: string
    open_cover:
      description: Defines an action to open the cover. If `open_cover` is specified, `close_cover` must also be specified. At least one of `open_cover` and `set_cover_position` must be specified.
      required: inclusive
      type: action
    open_tilt_position:
      description: Defines a template for the tilt position where the slats are open. Legal values are numbers between `0` and `100`. If `open_tilt_position` is specified, `set_cover_tilt_position` must also be specified. For details, refer to [Cover tilt positions](#cover-tilt-positions).
      required: false
      type: template
      default: 100
    optimistic:
      description: Force cover position to use [optimistic mode](#cover-optimistic-mode).
      required: false
      type: boolean
      default: false
    position:
      description: Defines a template to get the position of the cover. Legal values are numbers between `0` (closed) and `100` (open). If the template produces a `None` value, the current position is set to `unknown`.
      required: false
      type: template
    set_cover_position:
      description: Defines an action to set to a cover position (between `0` and `100`). The variable `position` contains the entity's set position. If `supported_speeds` is specified, the variable `speed` contains the requested speed if it is in `supported_speeds`.
      required: false
      type: action
    set_cover_tilt_position:
      description: Defines an action to set the tilt of a cover (between `0` and `100`). The variable `tilt` contains the entity's set tilt position.
      required: false
      type: action
    state:
      description: Defines a template to get the state of the cover. Valid output values from the template are `open`, `opening`, `closing` and `closed` which are directly mapped to the corresponding states. In addition, `1`, `true`, `yes`, `on`, and `enable` are valid as a synonym to `open` and `0`, `false`, `no`, `off`, and `disable` are a synonym to `closed`. If [both a `state` and a `position` template](#combining-state-and-position-templates) are specified, only `opening` and `closing` derive from the `state` template. If the template produces a `None` value the state is set to `unknown`.
      required: false
      type: template
    stop_cover:
      description: Defines an action to stop the cover.
      required: false
      type: action
    supported_speeds:
      description: List of speeds the cover supports, for example `normal` and `fast`. If specified, the `open_cover`, `close_cover`, and `set_cover_position` actions receive the requested speed in the variable `speed`. The variable is `none` if no speed or a speed not in `supported_speeds` was requested.
      required: false
      type: [string, list]
    tilt:
      description: Defines a template to get the tilt state of the cover. Legal values are numbers between `0` and `100`. By default, `0` is closed and `100` is open. To change this, use `open_tilt_position` and `closed_tilt_positions`. If the template produces a `None` value, the current tilt state is set to `unknown`. If `tilt` is specified, `set_cover_tilt_position` must also be specified.
      required: false
      type: template
    tilt_end_angle:
      description: Defines a template for the angle of the slats at tilt position `100`. Legal values are numbers between `-90` and `90` degrees. If `tilt_end_angle` is specified, `tilt_start_angle` and `set_cover_tilt_position` must also be specified.
      required: false
      type: template
    tilt_optimistic:
      description: Force cover tilt position to use [optimistic mode](#cover-optimistic-mode).
      required: false
      type: boolean
      default: false
    tilt_start_angle:
      description: Defines a template for the angle of the slats at tilt position `0`. Legal values are numbers between `-90` and `90` degrees. At `0` degrees, the slats let the most light through. At `-90` and `90` degrees, they lie flat. If `tilt_start_angle` is specified, `tilt_end_angle` and `set_cover_tilt_position` must also be specified.
      required: false
      type: template

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - cover:
      - name: Garage Door
        state: "{{ states('sensor.garage_door') | float > 0 }}"
        device_class: garage
        open_cover:
          action: script.open_garage_door
        close_cover:
          action: script.close_garage_door
        stop_cover:
          action: script.stop_garage_door
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.garage_door
    cover:
      - name: Garage Door
        state: "{{ trigger.to_state.state | float(0) > 0 }}"
        device_class: garage
        open_cover:
          action: script.open_garage_door
        close_cover:
          action: script.close_garage_door
        stop_cover:
          action: script.stop_garage_door
```

```yaml
# Example configuration.yaml entry for a cover with two speeds
template:
  - cover:
      - name: "Living room shutter"
        state: "{{ states('cover.living_room_shutter_motor') }}"
        supported_speeds:
          - "normal"
          - "fast"
        open_cover:
          - action: script.open_living_room_shutter
            data:
              # Falls back to normal if no speed was requested
              speed: "{{ speed or 'normal' }}"
        close_cover:
          - action: script.close_living_room_shutter
            data:
              speed: "{{ speed or 'normal' }}"
        stop_cover:
          - action: cover.stop_cover
            target:
              entity_id: cover.living_room_shutter_motor
```

### Cover Optimistic Mode

In optimistic mode, the cover position state is maintained internally. This mode is automatically enabled if neither `state` or `position` are specified. Note that this is unlikely to be very reliable without some feedback mechanism, since there is otherwise no way to know if the cover is moving properly. The cover can be forced into optimistic mode by using the `optimistic` attribute. There is an equivalent mode for `tilt_position` that is enabled when `tilt` is not specified or when the `tilt_optimistic` attribute is used.

### Cover tilt positions

By default, the slats of a template cover are closed at tilt position `0` and open at `100`. Some covers work differently. For example, the slats of many venetian blinds are open in the middle and closed at both ends. To describe this, use the `open_tilt_position` and `closed_tilt_positions` options. If you know the angles of the slats, use `tilt_start_angle` and `tilt_end_angle` instead. For more background, refer to [Tilt positions](/integrations/cover/#tilt-positions).

These options change how the cover handles tilt actions:

- [Open cover tilt](/actions/cover.open_cover_tilt/) moves the slats to the open tilt position.
- [Close cover tilt](/actions/cover.close_cover_tilt/) moves the slats to the closed tilt position. If the slats are closed at both ends, the cover closes them at the end on the same side of the open position as the current tilt. This way, the slats don't turn through the open position. If the current tilt is unknown, the slats close at `0`.
- [Toggle cover tilt](/actions/cover.toggle_cover_tilt/) and scenes also use these positions.

If the values don't fit together, for example when the open position is also listed as a closed position, Home Assistant logs an error and uses the default tilt positions.

Because the options are templates, a template cover that wraps another cover can pass on the tilt positions of that cover:

```yaml
template:
  - cover:
      - name: "Living room blind"
        state: "{{ states('cover.blind_motor') }}"
        tilt: >
          {{ state_attr('cover.blind_motor', 'current_tilt_position') }}
        open_tilt_position: >
          {{ state_attr('cover.blind_motor', 'open_tilt_position') }}
        closed_tilt_positions: >
          {{ state_attr('cover.blind_motor', 'closed_tilt_positions') }}
        open_cover:
          - action: cover.open_cover
            target:
              entity_id: cover.blind_motor
        close_cover:
          - action: cover.close_cover
            target:
              entity_id: cover.blind_motor
        set_cover_tilt_position:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.blind_motor
            data:
              tilt_position: "{{ tilt }}"
```

### Combining `state` and `position` templates

If both a `state` and a `position` are specified, only `opening` and `closing` states are set directly from the `state`. The `open` and `closed` states are instead derived from the cover position.

| `state` output     | result                      |
| ------------------ | --------------------------- |
| open               | state defined by `position` |
| closed             | state defined by `position` |
| true               | state defined by `position` |
| false              | state defined by `position` |
| opening            | state set to `opening`      |
| closing            | state set to `closing`      |
| <any other output> | No change of state or position |

### State based cover - Garage Door

This example converts a garage door with a controllable switch and position sensor into a cover. The condition check is optional, but suggested if you use the same switch to open and close the garage.

```yaml
template:
  - cover:
      - name: Garage Door
        device_class: garage
        position: "{{ states('sensor.garage_door') }}"
        open_cover:
          - condition: state
            entity_id: sensor.garage_door
            state: "off"
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        close_cover:
          - condition: state
            entity_id: sensor.garage_door
            state: "on"
          - action: switch.turn_off
            target:
              entity_id: switch.garage_door
        stop_cover:
          action: switch.turn_on
          target:
            entity_id: switch.garage_door
        icon: >-
          {% if states('sensor.garage_door') | float > 0 %}
            mdi:garage-open
          {% else %}
            mdi:garage
          {% endif %}
```

### State based cover - Optimistic Garage Door with Momentary Switch

This example converts a garage door with a momentary switch.

```yaml
template:
  - cover:
      - name: Garage Door
        device_class: garage
        open_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        close_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        stop_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
```

## Device tracker

The template device_tracker platform allows you to create device_tracker entities with templates for `latitude` and `longitude`, or for a list of zones in `in_zones`, to define the state. The state of the device_tracker is determined by the location (`latitude` and `longitude`), or by the zones. When the location is inside the Home zone, the state will be `home`. When the location is inside any other zone, the state will be the zone's name. When the location is not inside any zone, the state will be `not_home`.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the device tracker.
Zones:
  description: A template that returns a list of zones the device tracker is currently in.
Latitude:
  description: A template that gets the latitude of the device tracker.
Longitude:
  description: A template that gets the longitude of the device tracker.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
Location accuracy:
  description: A template that gets the accuracy of the device tracker's location, with the margin on error expressed in meters. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration device_tracker %}
device_tracker:
  description: List of device trackers
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `tracking_type`, `source_type`, `in_zones`, `latitude`, `longitude`, and `gps_accuracy`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    in_zones:
      description: Defines a template for a list of zones for the device_tracker. The list must contain `zone` entity IDs. The list of zones has a lower priority than `latitude` and `longitude`. If the `in_zones` template is omitted, `latitude` and `longitude` are required.
      required: false
      type: template
    latitude:
      description: Defines a template for the device_trackers latitude. Legal values are numbers between `-90` and `90`. If the template produces a `None` value, the state is set to `unknown`. If `latitude` and `longitude` are omitted, `in_zones` is required.
      required: false
      type: template
    location_accuracy:
      description: Defines a template for the device_trackers location accuracy in meters.
      required: false
      type: template
    longitude:
      description: Defines a template for the device_trackers longitude. Legal values are numbers between `-180` and `180`. If the template produces a `None` value, the state is set to `unknown`. If `latitude` and `longitude` are omitted, `in_zones` is required.
      required: false
      type: template

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - device_tracker:
      - name: Car Location
        latitude: "{{ states('sensor.latitude') }}"
        longitude: "{{ states('sensor.longitude') }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
    - trigger: webhook
      webhook_id: my_car_location
    device_tracker:
      - name: Car Location
        latitude: "{{ trigger.json.latitude }}"
        longitude: "{{ trigger.json.longitude }}"
        location_accuracy: "{{ trigger.json.resolution }}"
```

### State based device tracker - Presence from a router binary sensor

This example sets presence from another entity, such as a router binary sensor, using `in_zones`.

```yaml
# Example configuration.yaml entry
template:
  - device_tracker:
      - name: Phone on Wi-Fi
        unique_id: phone_on_wifi
        in_zones: >-
          {{ ['zone.home'] if is_state('binary_sensor.phone_home', 'on')
             else [] }}
```

The `in_zones` template must return a list of zone entity IDs, not `home` or `not_home`. An empty list makes the state `not_home`. This is also a way to move away from the `device_tracker.see` action for presence that is not GPS based.

## Event

The template event platform allows you to create events with templates to define the state.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the event.
Last fired event type:
  description: A template that gets the type of the last fired event.
Event types:
  description: A template that gets the list of available event types.
Device class:
  description: The [device class](/integrations/event/#device-class) used to pick the event's wording and icon. One of **Button**, **Doorbell**, or **Motion**. You can only set it when you create the helper.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration event %}
event:
  description: List of events
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `device_class`, `event_type`, and `event_types` attributes are not allowed inside the attributes map. Use the options with the same names instead.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    device_class:
      description: Sets the [class of the device](/integrations/event/#device-class), changing the device state and icon that is displayed in the UI.
      required: false
      type: string
    event_type:
      description: Template for the event's last fired event type.
      required: true
      type: template
    event_types:
      description: Template for the event's available event types.
      required: true
      type: template

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - event:
      - name: Scene Controller
        device_class: button
        event_type: "{{ states('input_select.scene_controller_button_press') }}"
        event_types: "{{ ['single', 'double', 'hold'] }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: event
        event_type: zwave_js_notification
        event_data:
          node_id: 14
    event:
      - name: Lock Operation
        event_type: "{{ trigger.event.data.event_label }}"
        event_types: "{{ ['Keypad lock operation', 'Keypad unlock operation'] }}"
```

## Fan

The template fan platform allows you to create fans with templates to define the state and scripts to define each action.

Fan entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the fan.
State:
  description: A template that evaluates if values are true or false to determine the fan's on or off state.
Actions on turn on:
  description: The action or actions run when the fan is turned on.
Actions on turn off:
  description: The action or actions run when the fan is turned off.
Percentage:
  description: A template that gets the current speed percentage of the fan.
Actions on set percentage:
  description: The action or actions run when a speed percentage is requested.
Speed count:
  description: The number of discrete speeds the fan supports, used to size percentage steps for increase/decrease speed.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration fan %}
fan:
  description: List of fans
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `preset_mode`, `preset_modes`, `direction`, `oscillating`, `percentage`, and `percentage_step`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    direction:
      description: "Defines a template to get the direction of the fan. Valid values: `forward`, `reverse`."
      required: false
      type: template
    optimistic:
      description: Flag that defines if the fan works in optimistic mode. When enabled, the fan's state updates immediately when it's changed through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the fan updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the fan works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    oscillating:
      description: "Defines a template to get the oscillation state of the fan. The fan is oscillating if the template evaluates to `1`, `true`, `yes`, `on`, or `enable`.  The fan is not oscillating if the template evaluates to `0`, `false`, `no`, `off`, or `disable`."
      required: false
      type: template
    percentage:
      description: Defines a template to get the speed percentage of the fan.
      required: false
      type: template
    preset_mode:
      description: Defines a template to get the preset mode of the fan. Must render a value in `preset_modes`. If `preset_mode` is specified, `preset_modes` and `set_preset_mode` must also be specified.
      required: false
      type: template
    preset_modes:
      description: List of preset modes the fan is capable of. This is an arbitrary list of strings. If `preset_modes` is specified, `set_preset_mode` must also be specified.
      required: false
      type: [string, list]
    set_percentage:
      description: Defines an action to run when the fan is given a speed percentage command.
      required: false
      type: action
    set_preset_mode:
      description: Defines an action to run when the fan is given a preset command. Receives the variable `preset_mode`. If `set_preset_mode` is specified, `preset_modes` must also be specified.
      required: false
      type: action
    set_oscillating:
      description: Defines an action to run when the fan is given an oscillation state command.
      required: false
      type: action
    set_direction:
      description: Defines an action to run when the fan is given a direction command.
      required: false
      type: action
    speed_count:
      description: The number of speeds the fan supports. Used to calculate the percentage step for the `fan.increase_speed` and `fan.decrease_speed` actions.
      required: false
      type: integer
      default: 100
    state:
      description: "Defines a template to get the state of the fan. The fan is `on` if the template evaluates to `1`, `true`, `yes`, `on`, or `enable`.  The fan is `off` if the template evaluates to `0`, `false`, `no`, `off`, or `disable`. The fan is `unknown` if the template evaluates as `None`. If not defined, and `optimistic` isn't set, the fan works in optimistic mode."
      required: false
      type: template
    turn_on:
      description: Defines an action to run when the fan is turned on.
      required: true
      type: action
    turn_off:
      description: Defines an action to run when the fan is turned off.
      required: true
      type: action

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - fan:
      - name: "Bedroom fan"
        state: "{{ states('input_boolean.state') }}"
        percentage: "{{ states('input_number.percentage') }}"
        preset_mode: "{{ states('input_select.preset_mode') }}"
        oscillating: "{{ states('input_select.osc') }}"
        direction: "{{ states('input_select.direction') }}"
        turn_on:
          action: script.fan_on
        turn_off:
          action: script.fan_off
        set_percentage:
          action: script.fans_set_speed
          data:
            percentage: "{{ percentage }}"
        set_preset_mode:
          action: script.fans_set_preset_mode
          data:
            preset_mode: "{{ preset_mode }}"
        set_oscillating:
          action: script.fan_oscillating
          data:
            oscillating: "{{ oscillating }}"
        set_direction:
          action: script.fan_direction
          data:
            direction: "{{ direction }}"
        speed_count: 6
        preset_modes:
          - 'auto'
          - 'smart'
          - 'whoosh'
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - input_boolean.state
          - input_number.percentage
          - input_select.preset_mode
          - input_select.osc
          - input_select.direction
    fan:
      - name: "Bedroom fan"
        state: "{{ states('input_boolean.state') }}"
        percentage: "{{ states('input_number.percentage') }}"
        preset_mode: "{{ states('input_select.preset_mode') }}"
        oscillating: "{{ states('input_select.osc') }}"
        direction: "{{ states('input_select.direction') }}"
        turn_on:
          action: script.fan_on
        turn_off:
          action: script.fan_off
        set_percentage:
          action: script.fans_set_speed
          data:
            percentage: "{{ percentage }}"
        set_preset_mode:
          action: script.fans_set_preset_mode
          data:
            preset_mode: "{{ preset_mode }}"
        set_oscillating:
          action: script.fan_oscillating
          data:
            oscillating: "{{ oscillating }}"
        set_direction:
          action: script.fan_direction
          data:
            direction: "{{ direction }}"
        speed_count: 6
        preset_modes:
          - 'auto'
          - 'smart'
          - 'whoosh'
```

### Converting from speeds to percentage

When converting a fan with 3 speeds from the old fan entity model, the following percentages can be used:

0 - `off`
33 - `low`
66 - `medium`
100 - `high`

### State based fan - Helper fan

This example uses an input_boolean and an input_number to mimic a fan, and the example shows multiple actions for `set_percentage`.

```yaml
template:
  - fan:
      - name: "Helper Fan"
        state: "{{ states('input_boolean.state') }}"
        turn_on:
          - action: input_boolean.turn_on
            target:
              entity_id: input_boolean.state
        turn_off:
          - action: input_boolean.turn_off
            target:
              entity_id: input_boolean.state
        speed_count: 6
        percentage: >
          {{ states('input_number.percentage') if is_state('input_boolean.state', 'on') else 0 }}
        set_percentage:
          - action: input_boolean.turn_{{ 'on' if percentage > 0 else 'off' }}
            target:
              entity_id: input_boolean.state
          - action: input_number.set_value
            target:
              entity_id: input_number.percentage
            data:
              value: "{{ percentage }}"
```

### State based fan - Fan with preset modes

This example uses an existing fan with only a percentage. It extends the percentage value into usable preset modes without a helper entity.

```yaml
template:
  - fan:
      - name: "Preset Mode Fan Example"
        state: "{{ states('fan.percentage_fan') }}"
        turn_on:
          - action: fan.turn_on
            target:
              entity_id: fan.percentage_fan
        turn_off:
          - action: fan.turn_off
            target:
              entity_id: fan.percentage_fan
        percentage: >
          {{ state_attr('fan.percentage_fan', 'percentage') }}
        speed_count: 3
        set_percentage:
          - action: fan.set_percentage
            target:
              entity_id: fan.percentage_fan
            data:
              percentage: "{{ percentage }}"
        preset_modes:
          - "off"
          - "low"
          - "medium"
          - "high"
        preset_mode: >
          {% if is_state('fan.percentage_fan', 'on') %}
            {% if state_attr('fan.percentage_fan', 'percentage') == 100  %}
              high
            {% elif state_attr('fan.percentage_fan', 'percentage') == 66 %}
              medium
            {% else %}
              low
            {% endif %}
          {% else %}
            off
          {% endif %}
        set_preset_mode:
          - action: fan.set_percentage
            target:
              entity_id: fan.percentage_fan
            data:
              percentage: >-
                {% if preset_mode == 'high' %}
                  100
                {% elif preset_mode == 'medium' %}
                  66
                {% elif preset_mode == 'low' %}
                  33
                {% else %}
                  0
                {% endif %}
```

## Image

The template image platform allows you to create image entities with templates to define the image URL.

Image entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the image entity.
URL:
  description: A template that gets the URL the image is served from.
Verify SSL certificate:
  description: Whether to verify the SSL certificate of the URL.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration image %}
image:
  description: List of images
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `access_token` attribute is not allowed inside the attributes map.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    url:
      description: The URL on which the image is served.
      required: true
      type: template
    verify_ssl:
      description: Enable or disable SSL certificate verification. Set to false to use an http-only URL, or you have a self-signed SSL certificate and haven't installed the CA certificate to enable verification.
      required: false
      type: boolean
      default: true
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - image:
      - name: "My Image"
        url: "http://example.com/image.jpg"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - input_boolean.state
    image:
      - name: "My Image"
        url: >
          {% if is_state('input_boolean.state', 'on') %}
            http://example.com/image_on.jpg
          {% else %}
            http://example.com/image_off.jpg
          {% endif %}
```

### Using locally hosted images

You can also use images hosted locally in the `www` folder (see [Hosting files](/integrations/http/#hosting-files)). The `url` value must be a full URL (it needs to start with `http://` or `https://`), so `/local/...` on its own is not supported. For example, if your image is stored at `/config/www/test.png`, set `url` to `http://homeassistant.local:8123/local/test.png` or `http://192.168.1.10:8123/local/test.png`, depending on how Home Assistant is configured and the local IP address.

## Light

The template light platform allows you to create lights with templates to define the state and scripts to define each action.

Light entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the light.
State:
  description: A template that defines how to determine whether the light is currently on or off.
Actions on turn on:
  description: The action or actions run when the light is turned on.
Actions on turn off:
  description: The action or actions run when the light is turned off.
Brightness level:
  description: A template that gets the light's brightness. Valid values are numbers between `0` and `255`. Requires **Actions on set level**. You find this option under **Brightness**.
Actions on set level:
  description: The action or actions run when only a brightness change is requested. The variable `brightness` contains the requested brightness from `0` to `255`, and `brightness_pct` contains it as a percentage. If **Supports transition** returns `true`, the actions may also receive `transition`. You find this option under **Brightness**.
Supports transition:
  description: A template that defines whether the light supports transitions. If it returns `true`, the light's actions receive the requested transition time in the variable `transition`. You find this option under **Brightness**.
HS color:
  description: A template that gets the light's color as hue (`0` to `360`) and saturation (`0` to `100`). Requires **Actions on set HS color**. You find this option under **HS color**.
Actions on set HS color:
  description: The action or actions run when an HS color is requested. The variable `hs` contains the requested color. The variables `h` and `s` contain the separate values. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **HS color**.
RGB color:
  description: A template that gets the light's color as a list of red, green, and blue. Valid values are numbers between `0` and `255`. Requires **Actions on set RGB color**. You find this option under **RGB color**.
Actions on set RGB color:
  description: The action or actions run when an RGB color is requested. The variable `rgb` contains the requested color. The variables `r`, `g`, and `b` contain the separate values. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **RGB color**.
RGBW color:
  description: A template that gets the light's color as a list of red, green, blue, and white. Valid values are numbers between `0` and `255`. Requires **Actions on set RGBW color**. You find this option under **RGBW color**.
Actions on set RGBW color:
  description: The action or actions run when an RGBW color is requested. The variable `rgbw` contains the requested color, and `rgb` contains the color without white. The variables `r`, `g`, `b`, and `w` contain the separate values. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **RGBW color**.
RGBWW color:
  description: A template that gets the light's color as a list of red, green, blue, cold white, and warm white. Valid values are numbers between `0` and `255`. Requires **Actions on set RGBWW color**. You find this option under **RGBWW color**.
Actions on set RGBWW color:
  description: The action or actions run when an RGBWW color is requested. The variable `rgbww` contains the requested color, and `rgb` contains the color without the white values. The variables `r`, `g`, `b`, `cw`, and `ww` contain the separate values. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **RGBWW color**.
XY color:
  description: A template that gets the light's color as a list of X and Y. Valid values are numbers between `0` and `1`. Requires **Actions on set XY color**. You find this option under **XY color**.
Actions on set XY color:
  description: The action or actions run when an XY color is requested. The variable `xy` contains the requested color. The variables `x` and `y` contain the separate values. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **XY color**.
Color temperature:
  description: A template that gets the light's color temperature in kelvin. Requires **Actions on set color temperature**. You find this option under **Color temperature**.
Actions on set color temperature:
  description: The action or actions run when a color temperature change is requested. The variable `color_temp_kelvin` contains the requested color temperature in kelvin. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. You find this option under **Color temperature**.
Minimum color temperature:
  description: A template that gets the lowest (warmest) color temperature the light supports, in kelvin. The default is 2000 K. You find this option under **Color temperature**.
Maximum color temperature:
  description: A template that gets the highest (coolest) color temperature the light supports, in kelvin. The default is 6535 K. You find this option under **Color temperature**.
Effect:
  description: A template that gets the light's current effect. The effect must be in the effect list. Requires **Effect list** and **Actions on set effect**. You find this option under **Effects**.
Effect list:
  description: A template that gets the list of effects the light supports. Set it together with **Actions on set effect**. You find this option under **Effects**.
Actions on set effect:
  description: The action or actions run when an effect is requested. The variable `effect` contains the requested effect. The actions may also receive `brightness` and `brightness_pct`, and `transition` if **Supports transition** returns `true`. Set it together with **Effect list**. You find this option under **Effects**.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
Optimistic:
  description: Defines whether the light updates its on/off state right away when an action runs, without waiting for the state template. Select **Always** or **Never**. If you leave it empty, the light works in optimistic mode when it has no state template. Brightness, colors, color temperature, and effects without a template always update right away. For details, refer to [Optimistic mode](#optimistic-mode). You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration light %}
light:
  description: List of your lights.
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `min_color_temp_kelvin`, `max_color_temp_kelvin`, `effect_list`, `effect`, `supported_color_modes`, `color_mode`, `brightness`, `color_temp_kelvin`, `hs_color`, `rgb_color`, `xy_color`, `rgbw_color`, and `rgbww_color`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    effect:
      description: Defines a template to get the effect of the light.
      required: inclusive
      type: template
      default: optimistic
    effect_list:
      description: Defines a template to get the list of supported effects. Must render a list.
      required: inclusive
      type: template
      default: optimistic
    hs:
      description: Defines a template to get the HS color of the light. Must render a tuple (hue, saturation). If `hs` is specified, `set_hs` must also be specified.
      required: false
      type: template
      default: optimistic
    level:
      description: Defines a template to get the brightness of the light. If `level` is specified, `set_level` must also be specified.
      required: false
      type: template
      default: optimistic
    min_kelvin:
      description: Defines a template to get the lowest (warmest) color temperature the light supports, in kelvin. Must render a number of at least `1`. If the template doesn't render a valid number, the light uses the default range of 2000 K to 6535 K. If `min_kelvin` is higher than `max_kelvin`, the light also uses the default range.
      required: false
      type: template
      default: 2000
    max_kelvin:
      description: Defines a template to get the highest (coolest) color temperature the light supports, in kelvin. Must render a number of at least `1`. If the template doesn't render a valid number, the light uses the default range of 2000 K to 6535 K.
      required: false
      type: template
      default: 6535
    optimistic:
      description: Flag that defines if the light works in optimistic mode. When enabled, the light's state updates immediately when it's changed through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the light updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the light works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    rgb:
      description: Defines a template to get the RGB color of the light. Must render a tuple or a list (red, green, blue). If `rgb` is specified, `set_rgb` must also be specified.
      required: false
      type: template
      default: optimistic
    rgbw:
      description: Defines a template to get the RGBW color of the light. Must render a tuple or a list (red, green, blue, white). If `rgbw` is specified, `set_rgbw` must also be specified.
      required: false
      type: template
      default: optimistic
    rgbww:
      description: Defines a template to get the RGBWW color of the light. Must render a tuple or a list (red, green, blue, cold white, warm white). If `rgbww` is specified, `set_rgbww` must also be specified.
      required: false
      type: template
      default: optimistic
    set_effect:
      description: Defines a set of actions (script) to run when the light is given an effect command. The script executes only if the light is turned on with an `effect`. The `set_effect` script receives the variable `effect`. It may also receive variables `brightness`, `brightness_pct`, and/or `transition`.
      required: inclusive
      type: action
    set_level:
      description: "Defines a set of actions (script) to run when the light is asked to change its brightness. This script runs only when `light.turn_on` is called with a brightness value (`brightness` or `brightness_pct`) and no color, color temperature, or effect parameter. When it runs, it receives the variable `brightness` (a value between 0 and 255), `brightness_pct` (a value between 0 and 100), and also `transition` if that was part of the call and `supports_transition` is `true`. If brightness is combined with a color, color temperature, or effect, the matching color, temperature, or effect script runs instead and receives the brightness value as a variable."
      required: false
      type: action
    set_temperature:
      description: Defines a set of actions (script) to run when the light is given a color temperature command. The script executes only if the light is turned on with a `color_temp` or `color_temp_kelvin`. The script receives the variables `color_temp` and `color_temp_kelvin`, and may also receive variables `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    set_hs:
      description: Defines a set of actions (script) to run when the light is given a hs color command. The script executes only if the light is turned on with an `hs_color`.  The script receives the variables `hs` as a tuple, `h`, and `s`, and may also receive variables `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    set_rgb:
      description: Defines a set of actions (script) to run when the light is given an RGB color command. The script executes only if the light is turned on with an `rgb_color`.  The script receives the variables `rgb` as a tuple, `r`, `g`, and `b`, and may also receive `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    set_rgbw:
      description: Defines a set of actions (script) to run when the light is given an RGBW color command. The script executes only if the light is turned on with `rgbw_color`.  The script receives the variables `rgbw` and `rgb` as tuples, `r`, `g`, `b`, and `w`, and may also receive `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    set_rgbww:
      description: Defines a set of actions (script) to run when the light is given an RGBWW color command. The script executes only if the light is turned on with a `rgbww_color`.  The script receives the variables `rgbww` and `rgb` as tuples, `r`, `g`, `b`, `cw`, and `ww`, and may also receive `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    set_xy:
      description: Defines a set of actions (script) to run when the light is given an XY color command. The script executes only if the light is turned on with an `xy_color`.  The script receives the variables `xy` as a tuple, `x` and `y`, and may also receive `brightness`, `brightness_pct`, and/or `transition`.
      required: false
      type: action
    state:
      description: Defines a template to set the state of the light. If not defined, the light optimistically assumes all commands are successful. The light is `on` if the template evaluates to `1`, `true`, `yes`, `on`, or `enable`.  The light is `off` if the template evaluates to `0`, `false`, `no`, `off`, or `disable`. The light is `unknown` if the template evaluates as `None`.
      required: false
      type: template
      default: optimistic
    supports_transition:
      description: Defines a template to get if the light supports transition. Should return a boolean value (True/False). If this value is `True`, the transition parameter in a `turn on` or `turn off` call is passed as a named parameter `transition` in either of the scripts.
      required: false
      type: template
      default: false
    temperature_kelvin:
      description: Defines a template to get the color temperature of the light, in kelvin. Must render a number between `min_kelvin` and `max_kelvin`. The value is rounded to a whole number. If `temperature_kelvin` is specified, `set_temperature` must also be specified.
      required: false
      type: template
      default: optimistic
    turn_on:
      description: Defines an action to run when the light is turned on. May receive the variables `brightness`, `brightness_pct`, and `transition`.
      required: true
      type: action
    turn_off:
      description: Defines an action to run when the light is turned off. May receive the variable `transition`.
      required: true
      type: action
    xy:
      description: Defines a template to get the XY color of the light. Must render a tuple or a list (X, Y). If `xy` is specified, `set_xy` must also be specified.
      required: false
      type: template
      default: optimistic

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - light:
      - name: "Theater Lights"
        level: "{{ state_attr('sensor.theater_brightness', 'lux') | int }}"
        state: "{{ state_attr('sensor.theater_brightness', 'lux') | int > 0 }}"
        temperature_kelvin: "{{ states('input_number.temperature_input') | int }}"
        hs: "({{states('input_number.h_input') | int}}, {{states('input_number.s_input') | int}})"
        effect_list: "{{ state_attr('light.led_strip', 'effect_list') }}"
        effect: "{{ state_attr('light.led_strip', 'effect') }}"
        turn_on:
          action: script.theater_lights_on
        turn_off:
          action: script.theater_lights_off
        set_level:
          action: script.theater_lights_level
          data:
            brightness: "{{ brightness }}"
        set_temperature:
          action: input_number.set_value
          target:
            entity_id: input_number.temperature_input
          data:
            value: "{{ color_temp_kelvin }}"
        set_hs:
          - action: input_number.set_value
            data:
              value: "{{ h }}"
              entity_id: input_number.h_input
          - action: input_number.set_value
            data:
              value: "{{ s }}"
              entity_id: input_number.s_input
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              transition: "{{ transition | float }}"
              hs_color:
                - "{{ hs[0] }}"
                - "{{ hs[1] }}"
        set_effect:
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              effect: "{{ effect }}"
        supports_transition: "{{ true }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
        - sensor.theater_brightness
        - input_number.temperature_input
        - input_number.h_input
        - input_number.s_input
        - light.led_strip
    light:
      - name: "Theater Lights"
        level: "{{ state_attr('sensor.theater_brightness', 'lux') | int }}"
        state: "{{ state_attr('sensor.theater_brightness', 'lux') | int > 0 }}"
        temperature_kelvin: "{{ states('input_number.temperature_input') | int }}"
        hs: "({{states('input_number.h_input') | int}}, {{states('input_number.s_input') | int}})"
        effect_list: "{{ state_attr('light.led_strip', 'effect_list') }}"
        effect: "{{ state_attr('light.led_strip', 'effect') }}"
        turn_on:
          action: script.theater_lights_on
        turn_off:
          action: script.theater_lights_off
        set_level:
          action: script.theater_lights_level
          data:
            brightness: "{{ brightness }}"
        set_temperature:
          action: input_number.set_value
          target:
            entity_id: input_number.temperature_input
          data:
            value: "{{ color_temp_kelvin }}"
        set_hs:
          - action: input_number.set_value
            data:
              value: "{{ h }}"
              entity_id: input_number.h_input
          - action: input_number.set_value
            data:
              value: "{{ s }}"
              entity_id: input_number.s_input
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              transition: "{{ transition | float }}"
              hs_color:
                - "{{ hs[0] }}"
                - "{{ hs[1] }}"
        set_effect:
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              effect: "{{ effect }}"
        supports_transition: "{{ true }}"
```

### Wrapping WLED presets as light effects

This example creates a template light that wraps an RGBW WLED device and exposes its saved presets (predefined combinations of effects, colors, and brightness stored on the device) as selectable effects directly in the light entity. This is useful if you prefer to pick presets from the effects list in a light card on your dashboard, without having to use a separate select entity.

The template light mirrors the state, brightness, and RGBW color of the underlying WLED light entity. Selecting an effect sends the matching preset name to the WLED preset select entity.

```yaml
template:
  - light:
      - name: "WLED bedroom with presets"
        unique_id: wled_preset_light
        state: "{{ states('light.wled_bedroom') }}"
        level: "{{ state_attr('light.wled_bedroom', 'brightness') | default(0, true) | int }}"
        rgbw: "{{ state_attr('light.wled_bedroom', 'rgbw_color') }}"
        effect_list: "{{ state_attr('select.wled_bedroom_preset', 'options') }}"
        effect: "{{ states('select.wled_bedroom_preset') }}"
        availability: "{{ not is_state('light.wled_bedroom', 'unavailable') }}"
        turn_on:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
        turn_off:
          action: light.turn_off
          target:
            entity_id: light.wled_bedroom
        set_level:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
          data:
            brightness: "{{ brightness }}"
        set_rgbw:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
          data:
            rgbw_color: "{{ rgbw }}"
            effect: "Solid"
        set_effect:
          action: select.select_option
          target:
            entity_id: select.wled_bedroom_preset
          data:
            option: "{{ effect }}"
```

### Light considerations

When `light.turn_on` is called, Home Assistant selects exactly one script to run based on the parameters included in the call. The first match in the following order wins:

1. `color_temp_kelvin` (or `color_temp`) is provided and `set_temperature` is defined.
2. `effect` is provided and `set_effect` is defined.
3. `hs_color` is provided and `set_hs` is defined.
4. `rgbww_color` is provided and `set_rgbww` is defined.
5. `rgbw_color` is provided and `set_rgbw` is defined.
6. `rgb_color` is provided and `set_rgb` is defined.
7. `xy_color` is provided and `set_xy` is defined.
8. `brightness` (or `brightness_pct`) is provided and `set_level` is defined.
9. None of the above match, and `turn_on` is called.

Whichever script is selected, it also receives `brightness` and `brightness_pct` as variables when the call included brightness, and `transition` as a variable when the call included transition and `supports_transition` is `true`. For example, when you turn a light on with a color and a brightness at the same time, the relevant color script runs (not `set_level`), and it can still use the `brightness` variable.

There is no separate script for transitions. The `transition` value is passed as a variable to whichever script is selected, including `turn_off`.

### State based light - Theater Volume Control

This example shows a light that is actually a home theater's volume. This
integration gives you the flexibility to provide whatever you'd like to send as
the payload to the consumer including any scale conversions you may need to
make; the [media player integration](/integrations/media_player/) needs a floating
point percentage value from `0.0` to `1.0`.

```yaml
# Example configuration.yaml entry
template:
  - light:
      - name: Receiver Volume
        state: >-
          {% if is_state('media_player.receiver', 'on') %}
            {% if state_attr('media_player.receiver', 'is_volume_muted') %}
              off
            {% else %}
              on
            {% endif %}
          {% else %}
            off
          {% endif %}
        turn_on:
          action: media_player.volume_mute
          target:
            entity_id: media_player.receiver
          data:
            is_volume_muted: false
        turn_off:
          action: media_player.volume_mute
          target:
            entity_id: media_player.receiver
          data:
            is_volume_muted: true
        set_level:
          action: media_player.volume_set
          target:
            entity_id: media_player.receiver
          data:
            volume_level: "{{ (brightness / 255 * 100) | int / 100 }}"
        level: >-
          {% if is_state('media_player.receiver', 'on') %}
            {{ (state_attr('media_player.receiver', 'volume_level') | float * 255) | int }}
          {% else %}
            0
          {% endif %}
```

### State based light - Make a global light entity for a multi-segment WLED light

This example shows how to group together 2 RGBW segments from the same WLED controller into a single usable light.

```yaml
template:
  - light:
      - unique_id: 28208f257b54c44e50deb2d618d44710
        name: "Multi-segment WLED control"
        state: "{{ states('light.wled_master') }}"
        level: "{{ state_attr('light.wled_master', 'brightness') | d(0,true) | int }}"
        rgbw: >
          (
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[0] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[0] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[1] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[1] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[2] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[2] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[3] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[3] | d(0))/2 }}
          )
        effect_list: "{{ state_attr('light.wled_segment_0', 'effect_list') }}"
        effect: "{{ state_attr('light.wled_segment_0', 'effect') if state_attr('light.wled_segment_0', 'effect') == state_attr('light.wled_segment_1', 'effect') else none }}"
        availability: "{{ not is_state('light.wled_master', 'unknown') }}"
        turn_on:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
              - light.wled_master
        turn_off:
          action: light.turn_off
          target:
            entity_id: light.wled_master
        set_level:
          action: light.turn_on
          target:
            entity_id: light.wled_master
          data:
            brightness: "{{ brightness }}"
        set_rgbw:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
          data:
            rgbw_color:
              - "{{ r }}"
              - "{{ g }}"
              - "{{ b }}"
              - "{{ w }}"
            effect: "Solid"
        set_effect:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
          data:
            effect: "{{ effect }}"
```

## Lock

The template lock platform allows you to create locks with templates to define the state and scripts to define each action.

Lock entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the lock.
State:
  description: A template that defines how to determine whether the lock is locked or unlocked.
Actions on lock:
  description: The action or actions run when the lock is locked.
Actions on unlock:
  description: The action or actions run when the lock is unlocked.
Code format:
  description: A template that gets the code format of the lock. It must match as a regular expression against any code entered before the **Actions on lock**, **Actions on unlock**, or **Actions on open** run.
Actions on open:
  description: The action or actions run when the lock is opened.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration lock %}
lock:
  description: List of locks
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `changed_by` and `code_format`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    code_format:
      description: Defines a template to get the `code_format` attribute of the entity. This template must evaluate to a valid [Python regular expression](https://docs.python.org/3/library/re.html#regular-expression-syntax) or `None`. If it evaluates to a not-`None` value, you are prompted to enter a code when interacting with the lock. The code is matched against the regular expression, and the lock, unlock, and open actions run only if they match. The actual _validity_ of the entered code must be verified within these actions. If the template fails to render, or the regular expression is invalid, no code is accepted. The lock, unlock, and open actions then fail with an error, and never run.
      required: false
      type: template
      default: None
    lock:
      description: Defines an action to run when the lock is locked.
      required: true
      type: action
    open:
      description: Defines an action to run when the lock is opened.
      required: false
      type: action
    optimistic:
      description: Flag that defines if the lock works in optimistic mode. When enabled, the lock's state updates immediately when it's locked, unlocked, or opened through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the lock updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the lock works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: Defines a template to set the state of the lock. Valid output values from the template are `locked`, `unlocked`, `open`, `locking`, `unlocking`, `opening`, and `jammed`, which are directly mapped to the corresponding states. In addition,  `1`, `true`, `yes`, `on`, and `enable` are valid as synonyms to `locked` while `0`, `false`, `no`, `off`, and `disable` are valid as synonyms to `unlocked`. If the template produces a `None` value, the state is set to `unknown`.
      required: false
      default: optimistic
      type: template
    unlock:
      description: Defines an action to run when the lock is unlocked.
      required: true
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - lock:
      - name: Garage door
        state: "{{ is_state('sensor.door', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.door
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.door
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.door
    lock:
      - name: Garage door
        state: "{{ trigger.to_state.state == 'on' }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.door
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.door
```

### State based lock - Lock from a switch

This example shows a lock that copies data from a switch.

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('switch.source', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.source
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.source
```

### State based lock - Optimistic mode

This example shows a lock in optimistic mode. This lock immediately changes state after command and does not wait for state updates from the sensor.

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('sensor.skylight', 'on') }}"
        optimistic: true
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.source
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.source
```

### State based lock - Sensor and Two Switches

This example shows a lock that takes its state from a sensor, and uses two momentary switches to control a device.

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('sensor.skylight', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        unlock:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_close
```

### State based lock - Secret code

This example shows a lock that copies data from a switch. It needs a PIN code defined as a [secret](/docs/configuration/secrets) to unlock and no code to lock. Note that the actual validity check of the code is part of the `unlock` action and should always happen there or in scripts called from these actions. In this way, you can not only perform code checks against static values, but also dynamic ones (for instance, TOTPs).

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('switch.source', 'on') }}"
        code_format: "{{ '\\d{4}' if is_state('switch.source', 'on') else None }}"
        lock:
          - action: switch.turn_on
            target:
              entity_id: switch.source
        unlock:
          - variables:
              pin: !secret garage_door_pin
          - condition: "{{ code | int == pin | int }}"
          - action: switch.turn_off
            target:
              entity_id: switch.source
```

In `secrets.yaml`:

```yaml
garage_door_pin: "1234"
```

## Media player

The template media player platform allows you to create media players with templates to define the state and media information, and scripts to define each action. Use it to combine several devices into one media player, such as a TV and a sound bar, or to control a device that doesn't have its own media player entity.

The media player shows only the controls for the actions you define. For example, if you define actions for play and pause, but not for next track, the media player shows **Play** and **Pause** controls, but no **Next track** control.

Media player entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the media player.
State:
  description: A template that gets the media player's state. Valid values are `off`, `on`, `idle`, `playing`, `paused`, and `buffering`. If you leave this empty, the state follows the actions you run. For details, see [Media player optimistic mode](#media-player-optimistic-mode).
Actions on turn on:
  description: The action or actions run when the media player is turned on.
Actions on turn off:
  description: The action or actions run when the media player is turned off.
Volume level:
  description: A template that gets the media player's volume level. Valid values are numbers between `0` and `1`.
Muted:
  description: A template that gets whether the media player is muted.
Actions on set volume:
  description: The action or actions run when the volume is set. The new volume level is available in the `volume_level` variable.
Actions on volume up:
  description: The action or actions run when the volume is turned up. If you set this, you must also set **Actions on volume down**.
Actions on volume down:
  description: The action or actions run when the volume is turned down. If you set this, you must also set **Actions on volume up**.
Actions on mute:
  description: The action or actions run when the media player is muted or unmuted. Whether to mute or unmute is available in the `is_volume_muted` variable.
Actions on play:
  description: The action or actions run when the media player is given a play command.
Actions on pause:
  description: The action or actions run when the media player is paused.
Actions on stop:
  description: The action or actions run when the media player is stopped.
Actions on next track:
  description: The action or actions run when the media player is given a next track command.
Actions on previous track:
  description: The action or actions run when the media player is given a previous track command.
Source:
  description: A template that gets the media player's current source, for example, the input of a TV or receiver. The source must be one of the sources in **Source list**. If you set this, you must also set **Source list**.
Source list:
  description: A template that gets the list of sources the media player supports.
Actions on select source:
  description: The action or actions run when a source is selected. The selected source is available in the `source` variable. If you set this, you must also set **Source list**.
Device class:
  description: The [type of media player](/integrations/media_player/#device-class), such as a TV, speaker, receiver, or projector. You can only set this when you create the helper.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

In YAML, you can also define media information, such as the title and artist of what's playing, and actions for features like seeking, shuffle, repeat, and sound modes.

{% configuration media_player %}
media_player:
  description: List of media players
  required: true
  type: list
  keys:
    app_id:
      description: Defines a template to get the ID of the app that is currently playing.
      required: false
      type: template
    app_name:
      description: Defines a template to get the name of the app that is currently playing.
      required: false
      type: template
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `app_id`, `app_name`, `device_class`, `entity_picture_local`, `group_members`, `is_volume_muted`, `media_album_artist`, `media_album_name`, `media_artist`, `media_channel`, `media_content_id`, `media_content_type`, `media_duration`, `media_episode`, `media_playlist`, `media_position`, `media_position_updated_at`, `media_season`, `media_series_title`, `media_title`, `media_track`, `repeat`, `shuffle`, `sound_mode`, `sound_mode_list`, `source`, `source_list`, and `volume_level`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    clear_playlist:
      description: Defines an action to run when the media player is given a clear playlist command.
      required: false
      type: action
    device_class:
      description: Sets the [class of the device](/integrations/media_player/#device-class), changing the device state and icon that is displayed on the UI. Valid values are `tv`, `speaker`, `receiver`, and `projector`.
      required: false
      type: string
    is_volume_muted:
      description: Defines a template to get whether the media player is muted. The template must return a boolean value.
      required: false
      type: template
    media_album_artist:
      description: Defines a template to get the album artist of the current media.
      required: false
      type: template
    media_album_name:
      description: Defines a template to get the album name of the current media.
      required: false
      type: template
    media_artist:
      description: Defines a template to get the artist of the current media.
      required: false
      type: template
    media_channel:
      description: Defines a template to get the channel that is currently playing.
      required: false
      type: template
    media_content_id:
      description: Defines a template to get the content ID of the current media.
      required: false
      type: template
    media_content_type:
      description: Defines a template to get the content type of the current media, for example, `music`, `tvshow`, or `movie`.
      required: false
      type: template
    media_duration:
      description: Defines a template to get the duration of the current media, in seconds. The template must return a whole number of `0` or higher.
      required: false
      type: template
    media_episode:
      description: Defines a template to get the episode of the current TV show.
      required: false
      type: template
    media_image_url:
      description: Defines a template to get the URL of an image for the current media, such as album art. While the media player is not `off`, this image is used as the entity picture. Otherwise, the image defined in `picture` is used.
      required: false
      type: template
    media_next_track:
      description: Defines an action to run when the media player is given a next track command.
      required: false
      type: action
    media_pause:
      description: Defines an action to run when the media player is paused.
      required: false
      type: action
    media_play:
      description: Defines an action to run when the media player is given a play command.
      required: false
      type: action
    media_playlist:
      description: Defines a template to get the title of the playlist that is currently playing.
      required: false
      type: template
    media_position:
      description: Defines a template to get the playback position of the current media, in seconds. The template must return a whole number of `0` or higher. While the media player is `playing`, Home Assistant estimates the position between template updates.
      required: false
      type: template
    media_previous_track:
      description: Defines an action to run when the media player is given a previous track command.
      required: false
      type: action
    media_season:
      description: Defines a template to get the season of the current TV show.
      required: false
      type: template
    media_seek:
      description: Defines an action to run when the media player is given a seek command. The position to seek to, in seconds, is available in the `seek_position` variable.
      required: false
      type: action
    media_series_title:
      description: Defines a template to get the title of the current TV show.
      required: false
      type: template
    media_stop:
      description: Defines an action to run when the media player is stopped.
      required: false
      type: action
    media_title:
      description: Defines a template to get the title of the current media.
      required: false
      type: template
    media_track:
      description: Defines a template to get the track number of the current media. The template must return a whole number of `0` or higher.
      required: false
      type: template
    optimistic:
      description: Flag that defines if the media player works in optimistic mode. When enabled, the media player's state updates immediately when a command is sent through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the media player updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the media player works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    play_media:
      description: Defines an action to run when the media player is asked to play specific media. The media is available in the `media_content_type` and `media_content_id` variables. Any other options sent with the command, such as `enqueue` and `announce`, are available as variables with the same name.
      required: false
      type: action
    repeat:
      description: Defines a template to get the repeat mode of the media player. Valid values are `off`, `all`, and `one`.
      required: false
      type: template
    repeat_set:
      description: Defines an action to run when the repeat mode is changed. The new repeat mode is available in the `repeat` variable.
      required: false
      type: action
    select_sound_mode:
      description: Defines an action to run when a sound mode is selected. The selected sound mode is available in the `sound_mode` variable. Requires `sound_mode_list`.
      required: false
      type: action
    select_source:
      description: Defines an action to run when a source is selected. The selected source is available in the `source` variable. Requires `source_list`.
      required: false
      type: action
    shuffle:
      description: Defines a template to get whether shuffle is enabled. The template must return a boolean value.
      required: false
      type: template
    shuffle_set:
      description: Defines an action to run when shuffle is turned on or off. The new value is available in the `shuffle` variable.
      required: false
      type: action
    sound_mode:
      description: Defines a template to get the current sound mode of the media player. The sound mode must be one of the values returned by `sound_mode_list`. Requires `sound_mode_list`.
      required: false
      type: template
    sound_mode_list:
      description: Defines a template to get the list of sound modes the media player supports. The template must return a list of strings.
      required: false
      type: template
    source:
      description: Defines a template to get the current source of the media player. The source must be one of the values returned by `source_list`. Requires `source_list`.
      required: false
      type: template
    source_list:
      description: Defines a template to get the list of sources the media player supports. The template must return a list of strings.
      required: false
      type: template
    state:
      description: Defines a template to set the state of the media player. Valid output values from the template are `off`, `on`, `idle`, `playing`, `paused`, and `buffering`, which are directly mapped to the corresponding states. In addition, `1`, `true`, `yes`, `on`, and `enable` are valid as synonyms to `on` while `0`, `false`, `no`, `off`, and `disable` are valid as synonyms to `off`. If the template produces a `None` value, the state is set to `unknown`.
      required: false
      default: optimistic
      type: template
    turn_off:
      description: Defines an action to run when the media player is turned off.
      required: false
      type: action
    turn_on:
      description: Defines an action to run when the media player is turned on.
      required: false
      type: action
    volume_down:
      description: Defines an action to run when the volume is turned down. Requires `volume_up`.
      required: inclusive
      type: action
    volume_level:
      description: Defines a template to get the volume level of the media player. The template must return a number between `0` and `1`.
      required: false
      type: template
    volume_mute:
      description: Defines an action to run when the media player is muted or unmuted. Whether to mute or unmute is available in the `is_volume_muted` variable.
      required: false
      type: action
    volume_set:
      description: Defines an action to run when the volume is set. The new volume level, between `0` and `1`, is available in the `volume_level` variable.
      required: false
      type: action
    volume_up:
      description: Defines an action to run when the volume is turned up. Requires `volume_down`.
      required: inclusive
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - media_player:
      - name: "Living room TV"
        device_class: tv
        state: "{{ states('remote.living_room_tv') }}"
        turn_on:
          action: remote.turn_on
          target:
            entity_id: remote.living_room_tv
        turn_off:
          action: remote.turn_off
          target:
            entity_id: remote.living_room_tv
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: remote.living_room_tv
    media_player:
      - name: "Living room TV"
        device_class: tv
        state: "{{ trigger.to_state.state }}"
        turn_on:
          action: remote.turn_on
          target:
            entity_id: remote.living_room_tv
        turn_off:
          action: remote.turn_off
          target:
            entity_id: remote.living_room_tv
```

### Media player optimistic mode

In optimistic mode, the media player assumes each command succeeds and updates its state right away:

- **Turn on** sets the state to `on`.
- **Turn off** sets the state to `off`.
- **Play** and **Play media** set the state to `playing`.
- **Pause** sets the state to `paused`.
- **Stop** sets the state to `idle`.

The volume level, muted, source, sound mode, shuffle, and repeat values work the same way. If you define the action for one of these, but not its template, the value updates right away when the action runs. For example, if you define `volume_set` but not `volume_level`, the volume level changes to the new value as soon as you set the volume.

### Media player volume steps

If you define `volume_set` and `volume_level`, but not `volume_up` and `volume_down`, the volume up and volume down commands still work. They change the volume level by 10% and run the `volume_set` action.

## Number

The template number platform allows you to create number entities with templates to define the state and scripts to define each action.

Number entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the number entity.
Device class:
  description: The [device class](/integrations/number/#device-class) used to pick the number's wording and icon.
State:
  description: A template that gets the number's current value.
Minimum value:
  description: The number's minimum allowed value.
Maximum value:
  description: The number's maximum allowed value.
Step value:
  description: The increment or decrement step size.
Unit of measurement:
  description: The unit shown alongside the value.
Actions on set value:
  description: The action run when the number is changed.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration number %}
number:
  description: List of numbers
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `min`, `max`, `step`, `mode`, and `device_class`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    device_class:
      description: Sets the [device class](/integrations/number/#device-class), changing the device state and icon that is displayed in the UI.
      required: false
      type: device_class
    max:
      description: Template for the number's maximum value.
      required: false
      type: template
      default: 100.0
    min:
      description: Template for the number's minimum value.
      required: false
      type: template
      default: 0.0
    optimistic:
      description: Flag that defines if the number works in optimistic mode. When enabled, the number's state updates immediately when changed through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the number updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the number works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    set_value:
      description: Defines actions to run when the number value changes. The variable `value` contains the number entered.
      required: true
      type: action
    state:
      description: Template for the number's current value. When omitted, the state is set to the `value` provided by the `set_value` action.
      required: false
      type: template
      default: optimistic
    unit_of_measurement:
      description: Defines the units of measurement of the number, if any. When a `device_class` is set, the unit must be one of the [units listed for that device class](/integrations/number/#list-of-available-device-classes).
      required: false
      type: string
      default: None
    step:
      description: Template for the number's increment/decrement step.
      required: false
      type: template
      default: 1.0

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - number:
      - name: Desk Height
        unit_of_measurement: "in"
        state: "{{ states('sensor.desk_height') }}"
        set_value:
          - action: script.set_desk_height
            data:
              value: "{{ value }}"
        step: 0.5
        min: 1
        max: 24
        icon: mdi:ruler
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.desk_height
    number:
      - name: Desk Height
        unit_of_measurement: "in"
        state: "{{ states('sensor.desk_height') }}"
        set_value:
          - action: script.set_desk_height
            data:
              value: "{{ value }}"
        step: 0.5
        min: 1
        max: 24
        icon: mdi:ruler
```

### State based number - Changing the unit of measurement of another number

This example demonstrates the usage of a template number with a unit of measurement set to change a unit-less value of another number entity.

```yaml
template:
  - number:
      - name: "Cutting Height"
        unit_of_measurement: "cm"
        unique_id: automower_cutting_height
        state: "{{ states('number.automower_cutting_height_raw') | int(0) * 0.5 + 1.5 }}"
        set_value:
          - action: number.set_value
            target:
              entity_id: number.automower_cutting_height_raw
            data:
              value: "{{ (value - 1.5) * 2 }}"
        step: 0.5
        min: 2
        max: 6
        icon: mdi:ruler
```

## Select

The template select platform allows you to create select entities with templates to define the state and scripts to define each action.

Select entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the select entity.
State:
  description: A template that gets the currently selected option.
Available options:
  description: A template that produces the list of options the select offers.
Actions on select:
  description: The action or actions run when an option is selected. It receives the chosen option as `option`.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration select %}
select:
  description: List of selects
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `options` attribute is not allowed inside the attributes map.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    optimistic:
      description: Flag that defines if the select works in optimistic mode. When enabled, the select's state updates immediately when a new option is chosen through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the select updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the select works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    options:
      description: Template for the select's available options.
      required: true
      type: template
    select_option:
      description: Defines actions to run to select an option from the `options` list. The variable `option` contains the option selected.
      required: false
      type: action
    state:
      description: Template for the select's current value. When omitted, the state is set to the `option` provided by the `select_option` action.
      required: false
      type: template
      default: optimistic
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - select:
      - name: Camera Day-Night Mode
        state: "{{ state_attr('camera.porch', 'day_night_mode') }}"
        options: "{{ ['off', 'on', 'auto'] }}"
        select_option:
          - action: script.porch_camera_day_night_mode
            data:
              day_night_mode: "{{ option }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: camera.porch
        attribute: day_night_mode
    select:
      - name: Camera Day-Night Mode
        state: "{{ state_attr('camera.porch', 'day_night_mode') }}"
        options: "{{ ['off', 'on', 'auto'] }}"
        select_option:
          - action: script.porch_camera_day_night_mode
            data:
              day_night_mode: "{{ option }}"
```

### State based select - Control Day/Night mode of a camera

This shows how a state based template select can be used to perform an action.

```yaml
template:
  select:
    - name: "Porch Camera Day-Night Mode"
      unique_id: porch_camera_day_night_mode
      state: "{{ state_attr('camera.porch_camera_sd', 'day_night_mode') }}"
      options: "{{ ['off', 'on', 'auto'] }}"
      select_option:
        - action: tapo_control.set_day_night_mode
          data:
            day_night_mode: "{{ option }}"
          target:
            entity_id: camera.porch_camera_sd
```

## Sensor

The template sensor platform allows you to create sensors with templates to define the state and attributes.

Sensor entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the sensor.
State:
  description: A template that gets the sensor's value.
Unit of measurement:
  description: The unit of measurement for the sensor, if any.
Device class:
  description: The [device class](/integrations/sensor/#device-class) used to pick display formatting and the icon.
State class:
  description: The [state class](/integrations/sensor/#state-class), which controls whether the sensor's history is kept as long-term statistics.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration sensor %}
sensor:
  description: List of sensors
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `device_class`, `state_class`, and `last_reset` attributes are not allowed inside the attributes map. Use the options with the same names instead.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    device_class:
      description: Sets the [device class](/integrations/sensor/#device-class), which is used to pick display formatting and the icon in the UI. It does not set the `unit_of_measurement`.
      required: false
      type: string
      default: None
    last_reset:
      description: "Defines a template that describes when the state of the sensor was last reset. Must render to a valid `datetime`. Only available when `state_class` is set to `total`"
      required: false
      type: template
      default: None
    state:
      description: "Defines a template to get the state of the sensor. If the sensor is numeric, that is, it has a `state_class` or a `unit_of_measurement`, the state template must render to a number or to `none`. The state template must not render to a string, including `unknown` or `unavailable`. An `availability` template may be defined to suppress rendering of the state template."
      required: true
      type: template
    state_class:
      description: "The [state_class](/integrations/sensor/#state-class) of the sensor. This also displays the value based on the user profile number format setting and influences the graphical presentation in the history visualization as a continuous value. If you desire to include the sensor in {% term "Long-term statistics" %}, include this key and assign the appropriate value."
      required: false
      type: string
      default: None
    unit_of_measurement:
      description: "Defines the units of measurement of the sensor, if any. When a `device_class` is set, the unit must be one of the [units listed for that device class](/integrations/sensor/#list-of-available-device-classes). This also displays the value based on the user profile number format setting and influences the graphical presentation in the history visualization as a continuous value."
      required: false
      type: string
      default: None

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - sensor:
      - name: "Kettle"
        state: >
          {% if is_state('switch.kettle', 'off') %}
            off
          {% elif state_attr('switch.kettle', 'W') | float < 1000 %}
            standby
          {% elif is_state('switch.kettle', 'on') %}
            on
          {% else %}
            failed
          {% endif %}
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.outside_temperature
        not_to:
          - unknown
          - unavailable
    sensor:
      - name: Outside Temperature
        device_class: temperature
        unit_of_measurement: °C
        state: "{{ (states('sensor.outside_temperature') | float - 32) * 5/9 }}"
```

### State based sensor - Exposing sun angle

This example shows the sun angle in the frontend.

```yaml
template:
  - sensor:
      - name: Sun Angle
        unit_of_measurement: "°"
        state: "{{ '%+.1f' | format(state_attr('sun.sun', 'elevation')) }}"
```

### State based sensor - Modifying another sensor's output

If you don't like the wording of a sensor output, then the Template Sensor can help too. Let's rename the output of the [Sun integration](/integrations/sun/) as a simple example:

```yaml
template:
  - sensor:
      - name: "Sun State"
        state: >
          {% if is_state('sun.sun', 'above_horizon') %}
            up
          {% else %}
            down
          {% endif %}
```

### State based sensor - Changing the unit of measurement of another sensor

With a Template Sensor, it's easy to convert given values into others if the unit of measurement doesn't fit your needs.
Because the sensors do math on the source sensor's state and need to render to a numeric value, an availability template is used
to suppress rendering of the state template if the source sensor does not have a valid numeric state.

```yaml
template:
  - sensor:
      - name: "Transmission Down Speed"
        unit_of_measurement: "kB/s"
        state: "{{ states('sensor.transmission_down_speed') | float * 1024 }}"
        availability: "{{ is_number(states('sensor.transmission_down_speed')) }}"

      - name: "Transmission Up Speed"
        unit_of_measurement: "kB/s"
        state: "{{ states('sensor.transmission_up_speed') | float * 1024 }}"
        availability: "{{ is_number(states('sensor.transmission_up_speed')) }}"
```

### State based sensor - Reduce attribute template repetition

To avoid repeating the same template in multiple attributes, you can template the entire `attributes` field.

#### Before

```yaml
template:
  - sensor:
      - name: "Light Diagnostics"
        state: "{{ states.light | count }}"
        attributes:
          outside_lights: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | list }}
          lights_on: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | select('is_state', 'on') | list }}
          lights_off: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | select('is_state', 'off') | list }}
```

#### After

```yaml
template:
  - sensor:
      - name: "Light Diagnostics"
        state: "{{ states.light | count }}"
        attributes: >
          {% set lights = states.light | map(attribute='entity_id') | match('search', '*outside') | list %}
          {{
            {
              "outside_lights": lights,
              "lights_on": lights | select('is_state', 'on') | list,
              "lights_off": lights | select('is_state', 'off') | list,
            }
          }}
```

### Trigger based sensor - Using conditions to control updates

This example shows how to store the last valid value of a temperature sensor. It updates as long as the source sensor has a valid (numeric) state. Otherwise, the template sensor's state remains unchanged.

```yaml
template:
  - triggers:
      trigger: state
      entity_id: sensor.outside_temperature
    conditions:
      - condition: template
        value_template: "{{ is_number(states('sensor.outside_temperature')) }}"
    sensor:
      - name: Outside Temperature last known value
        state: "{{ states('sensor.outside_temperature') }}"
```

This example shows how to filter negative and positive values from an existing sensor. The same trigger will conditionally update a sensor that contains the positive values and a sensor that contains the negative values.

```yaml
template:
  - triggers:
      trigger: state
      entity_id: sensor.source_value
    sensor:
      - name: Positive values
        conditions:
          - condition: numeric_state
            entity_id: sensor.source_value
            above: 0
        state: "{{ states('sensor.source_value') }}"

      - name: Negative values
        conditions:
          - condition: numeric_state
            entity_id: sensor.source_value
            below: 0
        state: "{{ states('sensor.source_value') | float | abs }}"
```

## Switch

The template switch platform allows you to create switches with templates to define the state and scripts to define each action.

Switch entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the switch.
State:
  description: A template that sets if the switch is on or off. If left blank, the switch assumes commands succeed (optimistic mode).
Actions on turn on:
  description: The action or actions run when the switch is turned on.
Actions on turn off:
  description: The action or actions run when the switch is turned off.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration switch %}
switch:
  description: List of switches
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `device_class` attribute is not allowed inside the attributes map.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    optimistic:
      description: Flag that defines if the switch works in optimistic mode. When enabled, the switch's state updates immediately when it's turned on or off through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the switch updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the switch works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: Defines a template to set the state of the switch. If not defined, the switch optimistically assumes all commands are successful. The switch is `on` if the template evaluates to `1`, `true`, `yes`, `on`, or `enable`.  The switch is `off` if the template evaluates to `0`, `false`, `no`, `off`, or `disable`. The switch is `unknown` if the template evaluates as `None`.
      required: false
      type: template
      default: optimistic
    turn_off:
      description: Defines an action or list of actions to run when the switch is turned off.
      required: false
      type: action
    turn_on:
      description: Defines an action or list of actions to run when the switch is turned on.
      required: false
      type: action

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - switch:
      - name: Skylight
        state: "{{ is_state('binary_sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_off
          target:
            entity_id: switch.skylight_close
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: binary_sensor.skylight
    switch:
      - name: Skylight
        state: "{{ is_state('binary_sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_off
          target:
            entity_id: switch.skylight_close
```

### State based switch - Invert a Switch

This example shows a switch that is the inverse of another switch.

```yaml
template:
  - switch:
      - state: "{{ not is_state('switch.target', 'on') }}"
        availability: "{{ has_value('switch.target') }}"
        turn_on:
          action: switch.turn_off
          target:
            entity_id: switch.target
        turn_off:
          action: switch.turn_on
          target:
            entity_id: switch.target
```

### State based switch - Toggle Switch

This example shows a switch that takes its state from a sensor and toggles a switch.

```yaml
template:
  - switch:
      - name: "Blind"
        state: "{{ is_state_attr('switch.blind_toggle', 'sensor_state', 'on') }}"
        turn_on:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
        turn_off:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
```

### State based switch - Sensor and Two Switches

This example shows a switch that takes its state from a sensor, and uses two
momentary switches to control a device.

```yaml
template:
  - switch:
      - name: "Skylight"
        state: "{{ is_state('sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_close
```

### State based switch - Optimistic Switch

This example switch with an assumed state based on the actions performed. This switch immediately changes state after a `turn_on`/`turn_off` command.

```yaml
template:
  - switch:
      - name: "Blind"
        turn_on:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
        turn_off:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
```

## Update

The template update platform allows you to create update entities with templates to define the state and a script to define the install action.

Update entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the update entity.
Installed version:
  description: A template that gets the currently installed version.
Latest version:
  description: A template that gets the latest available version. When it is newer than the installed version, the entity's state turns on.
Actions on install:
  description: The action or actions run when the update is installed. Receives `specific_version` and `backup` when those are enabled.
In progress:
  description: A template that gets the in-progress state.
Release summary:
  description: A template that gets the release summary.
Release URL:
  description: A template that gets the release URL.
Title:
  description: A template that gets the update title.
Update percentage:
  description: A template that gets the update completion percentage.
Backup:
  description: Enables or disables the automatic backup before an update. Defaults to disabled.
Specific version:
  description: Enables or disables using a specific version (`specific_version`) in the installation actions **Actions on install**. Defaults to disabled.
Device class:
  description: The [device class](/integrations/update/#device-class) of the update.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration update %}
update:
  description: List of update entities
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `auto_update`, `display_precision`, `installed_version`, `in_progress`, `latest_version`, `release_summary`, `release_url`, `skipped_version`, `title`, `update_percentage`, and `device_class`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    backup:
      default: false
      description: Enable or disable the `automatic backup before update` option in the update repair. When disabled, the `backup` variable always provides `False` during the `install` action, and it does not accept the `backup` option.
      required: false
      type: boolean
    device_class:
      description: Sets the [device class](/integrations/update/#device-class) of the update.
      required: false
      type: device_class
      default: None
    in_progress:
      description: Defines a template to get the in-progress state.
      required: false
      type: template
    install:
      description: Defines actions to run when the update is installed. Receives variables `specific_version` and `backup` when enabled.
      required: false
      type: action
    installed_version:
      description: Defines a template to get the installed version. When `latest_version` is newer than `installed_version`, the update entity state is `on`.
      required: true
      type: template
    latest_version:
      description: Defines a template to get the latest version. When `latest_version` is newer than `installed_version`, the update entity state is `on`.
      required: true
      type: template
    release_summary:
      description: Defines a template to get the release summary.
      required: false
      type: template
    release_url:
      description: Defines a template to get the release URL.
      required: false
      type: template
    specific_version:
      default: false
      description: Enable or disable using the `version` variable with the `install` action. When disabled, the `specific_version` variable always provides `None` in the `install` actions.
      required: false
      type: boolean
    title:
      description: Defines a template to get the update title.
      required: false
      type: template
    update_percentage:
      description: Defines a template to get the update completion percentage.
      required: false
      type: template
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - update:
      - name: Frigate
        installed_version: "{{ states('sensor.installed_version') }}"
        latest_version: "{{ states('sensor.latest_version') }}"
        install:
          action: script.update_frigate
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: time
        at: "00:00:00"
    update:
      - name: Frigate
        installed_version: "{{ states('sensor.installed_version') }}"
        latest_version: "{{ states('sensor.latest_version') }}"
        install:
          action: script.update_frigate
```

## Vacuum

The template vacuum platform allows you to create vacuum entities with templates to define the state and scripts to define each action.

Vacuum entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the vacuum.
State:
  description: A template that gets the vacuum's state.
Actions on start:
  description: The action or actions run when the vacuum is started.
Fan speed:
  description: A template that gets the vacuum's current fan speed. Requires **Fan speeds** and **Actions on set fan speed**.
Fan speeds:
  description: The list of fan speeds the vacuum supports. Requires **Actions on set fan speed**.
Actions on set fan speed:
  description: The action or actions run when the fan speed is changed. Requires **Fan speeds**.
Actions on stop:
  description: The action or actions run when the vacuum is stopped.
Actions on pause:
  description: The action or actions run when the vacuum is paused.
Actions on return to dock:
  description: The action or actions run when the vacuum is sent to dock.
Actions on clean spot:
  description: The action or actions run for a spot-clean command.
Actions on locate:
  description: The action or actions run for a locate command.
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration vacuum %}
vacuum:
  description: List of vacuum entities
  required: true
  type: list
  keys:
    attributes:
      description: Defines templates for attributes of the entity. The `fan_speed` and `fan_speed_list` attributes are not allowed inside the attributes map. Use the `fan_speed` and `fan_speeds` options instead.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    clean_segments:
      description: Defines an action to run when the vacuum is given a clean area command. The action receives the `segment_ids` variable, which contains the list of selected area segment IDs. Requires `unique_id` and `segments`.
      required: inclusive
      type: action
    clean_spot:
      description: Defines an action to run when the vacuum is given a clean spot command.
      required: false
      type: action
    fan_speed:
      description: Defines a template to get the fan speed of the vacuum. Must render a value in `fan_speeds`. If `fan_speed` is specified, `fan_speeds` and `set_fan_speed` must also be specified.
      required: false
      type: template
      default: optimistic
    fan_speeds:
      description: List of fan speeds supported by the vacuum. If `fan_speeds` is specified, `set_fan_speed` must also be specified.
      required: false
      type: [string, list]
    locate:
      description: Defines an action to run when the vacuum is given a locate command.
      required: false
      type: action
    optimistic:
      description: Flag that defines if the vacuum works in optimistic mode. When enabled, the vacuum's state updates immediately when a command is sent through the UI or actions, without waiting for the template defined in `state` to update. When disabled, the vacuum updates only when the `state` template returns a new value. If you don't set `optimistic` and don't define a `state` template, the vacuum works in optimistic mode.
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    pause:
      description: Defines an action to run when the vacuum is paused.
      required: false
      type: action
    return_to_base:
      description: Defines an action to run when the vacuum is given a return to base command.
      required: false
      type: action
    segments:
      description: Defines a template to get the segments of the vacuum. Expects a list of dictionaries with keys `id`, `name`, and optional `group`. Requires `unique_id` and `clean_segments`.
      required: inclusive
      type: template
    set_fan_speed:
      description: Defines an action to run when the vacuum is given a command to set the fan speed. Receives the variable `fan_speed`. If `set_fan_speed` is specified, `fan_speeds` must also be specified.
      required: false
      type: action
    start:
      description: Defines an action to run when the vacuum is started.
      required: true
      type: action
    state:
      description: "Defines a template to get the state of the vacuum. Valid values are `cleaning`, `docked`, `idle`, `paused`, `returning`, and `error`."
      required: false
      default: optimistic
      type: template
    stop:
      description: Defines an action to run when the vacuum is stopped.
      required: false
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - vacuum:
      - name: "Living Room Vacuum"
        start:
          action: script.vacuum_start
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.living_room_vacuum_state
    vacuum:
      - name: "Living Room Vacuum"
        state: "{{ states('sensor.living_room_vacuum_state') }}"
        start:
          action: script.vacuum_start
```

```yaml
# Example state-based configuration.yaml entry with segment cleaning
template:
  - vacuum:
      - name: "Living Room Vacuum"
        clean_segments:
          action: script.vacuum_start
          data:
            segment_ids: "{{ segment_ids }}"
        segments: >-
          {{ [
            {'id': '1', 'name': 'Kitchen'},
            {'id': '2', 'name': 'Living room', 'group': 'Upstairs'},
          ] }}
        start:
          action: script.vacuum_start
        unique_id: living_room_vacuum

```

### State based vacuum - Control vacuum with Harmony Hub

This example shows how you can use a Template Vacuum to control an IR vacuum cleaner using the [Harmony Hub Remote integration](/integrations/harmony).

```yaml
template:
  - vacuum:
      - name: "Living Room Vacuum"
        start:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: Clean
              device: 52840686
        return_to_base:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: Home
              device: 52840686
        clean_spot:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: SpotCleaning
              device: 52840686
```

### State based vacuum - Custom attributes

This example shows how to add custom attributes.

```yaml
template:
  - vacuum:
      - name: "Living Room Vacuum"
        state: "{{ states('sensor.vacuum_state') }}"
        start:
          action: script.vacuum_start
        attributes:
          status: >-
            {% if (states('sensor.robot_vacuum_robot_cleaner_movement') == "after" and states('sensor.robot_vacuum_robot_cleaner_cleaning_mode') == "stop")  %}
              Charging to Resume
            {% elif states('sensor.robot_vacuum_robot_cleaner_cleaning_mode') == "auto" %}
              Cleaning
            {% else %}
              Charging
            {% endif %}
```

## Water heater

The template water heater platform allows you to create water heater entities with templates to define the state and scripts to define each action.

Water heater entities can be created from the frontend in the Helpers section or via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the water heater.
  required: true
Operation modes:
  description: A template for the list of operation modes the water heater supports, for example `eco`, `electric`, or `heat_pump`.
  required: true
Operation mode:
  description: A template for the water heater's current operation mode. The result must be one of the **Operation modes**. If you leave this empty, the water heater assumes the last mode you selected.
  required: false
Actions on set operation mode:
  description: The action or actions run when an operation mode change is requested. The `operation_mode` variable holds the requested mode.
  required: true
Current temperature:
  description: A template for the water heater's current water temperature.
  required: false
Target temperature:
  description: A template for the water heater's target temperature. Requires **Actions on set temperature**.
  required: false
Actions on set temperature:
  description: The action or actions run when a target temperature change is requested. The `temperature` variable holds the requested temperature, and the `operation_mode` variable holds the requested operation mode, if one was given.
  required: false
Away mode:
  description: A template that gets the away mode state. Requires **Actions on turn away mode on** and **Actions on turn away mode off**. You find this option under **Additional options**.
  required: false
Actions on turn away mode on:
  description: The action or actions run when away mode is turned on. You find this option under **Additional options**.
  required: false
Actions on turn away mode off:
  description: The action or actions run when away mode is turned off. You find this option under **Additional options**.
  required: false
Actions on turn on:
  description: The action or actions run when the water heater is turned on.
  required: false
Actions on turn off:
  description: The action or actions run when the water heater is turned off.
  required: false
Temperature unit:
  description: The unit the temperature templates' output is in. One of **°C**, **°F**, or **K**.
  required: false
Device:
  description: An existing device to attach this helper to.
  required: false
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
  required: false
Minimum temperature:
  description: The lowest target temperature you can set. You find this option under **Additional options**.
  required: false
Maximum temperature:
  description: The highest target temperature you can set. You find this option under **Additional options**.
  required: false
{% endconfiguration_basic %}

### Options in YAML

{% configuration water_heater %}
water_heater:
  description: List of water heater entities
  required: true
  type: list
  keys:
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `away_mode`, `current_temperature`, `max_temp`, `min_temp`, `operation_list`, `operation_mode`, `target_temp_high`, `target_temp_low`, `target_temp_step`, `temperature`, and `temperature_unit`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    away_mode:
      description: Defines a template to get the away mode state of the water heater. If `away_mode` is specified, `turn_away_mode_on` and `turn_away_mode_off` must also be specified.
      required: false
      type: template
      default: optimistic
    current_temperature:
      description: Defines a template to get the current water temperature.
      required: false
      type: template
    max_temperature:
      description: The water heater's maximum target temperature. Unit is defined with `temperature_unit`.
      required: false
      type: float
    min_temperature:
      description: The water heater's minimum target temperature. Unit is defined with `temperature_unit`.
      required: false
      type: float
    operation_list:
      description: Defines a template to get the list of supported operation modes. Must render a list.
      required: true
      type: template
    operation_mode:
      description: Defines a template to get the current operation mode of the water heater. Must render a value in `operation_list`.
      required: false
      type: template
      default: optimistic
    optimistic:
      description: Flag that defines if the water heater's operation mode works in optimistic mode. When enabled, the operation mode updates immediately when a change is requested through the UI or actions, without waiting for the `operation_mode` template to update. When disabled, the operation mode updates only when that template returns a new value.
      required: false
      type: boolean
      default: "`true` if `operation_mode` is omitted, otherwise `false`."
    set_operation_mode:
      description: Defines an action or actions to set the operation mode. Receives variable `operation_mode`.
      required: true
      type: action
    set_temperature:
      description: Defines an action or actions to set the target temperature. Receives variables `temperature` and `operation_mode`. If `target_temperature_step` is specified, `temperature` is rounded to the nearest `target_temperature_step`.
      required: false
      type: action
    target_temperature:
      description: Defines a template to get the target temperature of the water heater. If `target_temperature` is specified, `set_temperature` must also be specified.
      required: false
      type: template
      default: optimistic
    target_temperature_step:
      description: Round the `target_temperature` to the nearest `target_temperature_step`. Must be a number of at least `0.1`.
      required: false
      type: float
    temperature_unit:
      description: Unit for `current_temperature` and `target_temperature` output. Valid options are `°C`, `°F`, and `K`. Defaults to the unit system of your Home Assistant installation.
      required: false
      type: string
    turn_away_mode_off:
      description: Defines an action or actions to run when away mode is turned off. Must be used together with `turn_away_mode_on`.
      required: inclusive
      type: action
    turn_away_mode_on:
      description: Defines an action or actions to run when away mode is turned on. Must be used together with `turn_away_mode_off`.
      required: inclusive
      type: action
    turn_off:
      description: Defines an action or actions to run when the water heater is turned off. Must be used together with `turn_on`.
      required: inclusive
      type: action
    turn_on:
      description: Defines an action or actions to run when the water heater is turned on. Must be used together with `turn_off`.
      required: inclusive
      type: action
{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - water_heater:
      - name: Boiler
        operation_list: "{{ ['eco', 'electric'] }}"
        operation_mode: "{{ states('input_select.boiler_mode') }}"
        set_operation_mode:
          - action: input_select.select_option
            target:
              entity_id: input_select.boiler_mode
            data:
              option: "{{ operation_mode }}"
        current_temperature: "{{ states('sensor.boiler_temperature') }}"
```

## Weather

The template weather platform allows you to create weather entities with templates to define the state and attributes.

State-based templates of weather entities can be created from the frontend in the helpers section or using YAML. Trigger-based weather templates can only be created via YAML.

### Options in the UI

{% configuration_basic %}
Name:
  description: The name of the weather entity.
Condition:
  description: A template that gets the current weather condition. It must resolve to one of Home Assistant's [recognized weather conditions](/integrations/weather/#condition-mapping), otherwise the state becomes `unknown` and won't display on a dashboard.
Humidity:
  description: A template that gets the current humidity.
Temperature:
  description: A template that gets the current temperature.
Temperature unit:
  description: The unit the temperature template's output is in. One of **°C**, **°F**, or **K**.
Forecast daily:
  description: A template that gets the [daily forecast data](/integrations/template/#daily-weather-forecast).
Forecast hourly:
  description: A template that gets the [hourly forecast data](/integrations/template/#hourly-weather-forecast).
Device:
  description: An existing device to attach this helper to.
Availability:
  description: A template that gets the available state of the entity. You find this option under **Additional options**.
{% endconfiguration_basic %}

### Options in YAML

{% configuration weather %}
weather:
  description: List of weather entities
  required: true
  type: list
  keys:
    apparent_temperature:
      description: The current apparent (feels-like) temperature.
      required: false
      type: template
    attributes:
      description: >
        Defines templates for attributes of the entity. The following attributes are not allowed inside the attributes map: `temperature`, `apparent_temperature`, `dew_point`, `temperature_unit`, `humidity`, `ozone`, `cloud_coverage`, `uv_index`, `pressure`, `pressure_unit`, `wind_bearing`, `wind_gust_speed`, `wind_speed`, `wind_speed_unit`, `visibility`, `visibility_unit`, and `precipitation_unit`.
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: The attribute and corresponding template.
          required: true
          type: template
    attribution:
      description: Defines a template for the attribution text of the weather data, such as the name of the data provider.
      required: false
      type: template
    cloud_coverage:
      description: The current cloud coverage.
      required: false
      type: template
    condition:
      description: The current weather condition. It must resolve to one of Home Assistant's [recognized weather conditions](/integrations/weather/#condition-mapping).
      required: true
      type: template
    dew_point:
      description: The current dew point.
      required: false
      type: template
    forecast_daily:
      description: Daily forecast data.
      required: false
      type: template
    forecast_hourly:
      description: Hourly forecast data.
      required: false
      type: template
    forecast_twice_daily:
      description: Twice daily forecast data.
      required: false
      type: template
    humidity:
      description: The current humidity.
      required: true
      type: template
    ozone:
      description: The current ozone level.
      required: false
      type: template
    precipitation_unit:
      description: Unit for the precipitation values. Valid options are km, mi, nmi, ft, m, cm, mm, in, and yd.
      required: false
      type: string
    pressure:
      description: The current air pressure.
      required: false
      type: template
    pressure_unit:
      description: Unit for the `pressure` value. Valid options are mPa, Pa, hPa, kPa, bar, cbar, mbar, mmHg, inHg, inH₂O, psi, and atm.
      required: false
      type: string
    temperature:
      description: The current temperature.
      required: true
      type: template
    temperature_unit:
      description: Unit for the `temperature` value. Valid options are °C, °F, and K.
      required: false
      type: string
    uv_index:
      description: The current UV index.
      required: false
      type: template
    visibility:
      description: The current visibility.
      required: false
      type: template
    visibility_unit:
      description: Unit for the `visibility` value. Valid options are km, mi, nmi, ft, m, cm, mm, in, and yd.
      required: false
      type: string
    wind_gust_speed:
      description: The current wind gust speed.
      required: false
      type: template
    wind_speed:
      description: The current wind speed.
      required: false
      type: template
    wind_speed_unit:
      description: Unit for the `wind_speed` value. Valid options are m/s, km/h, mph, kn, m/min, ft/s, in/s, mm/s, mm/d, mm/h, in/d, in/h, and Beaufort.
      required: false
      type: string
    wind_bearing:
      description: The current wind bearing.
      required: false
      type: template

{% endconfiguration %}

### YAML examples

```yaml
# Example state-based configuration.yaml entry
template:
  - weather:
      - name: "My Weather Station"
        condition: "{{ states('weather.my_region') }}"
        temperature: "{{ states('sensor.temperature') | float }}"
        temperature_unit: "°C"
        humidity: "{{ states('sensor.humidity') | float }}"
        forecast_daily: "{{ state_attr('weather.my_region', 'forecast_data') }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - weather.my_region
          - sensor.temperature
          - sensor.humidity
    weather:
      - name: "My Weather Station"
        condition: "{{ states('weather.my_region') }}"
        temperature: "{{ states('sensor.temperature') | float }}"
        temperature_unit: "°C"
        humidity: "{{ states('sensor.humidity') | float }}"
        forecast_daily: "{{ state_attr('weather.my_region', 'forecast_data') }}"
```

### Condition

The `condition` *must* match one of the Home Assistant defined conditions. See the [weather condition mapping](/integrations/weather/#condition-mapping). If it does not, the state will be 'unknown' so will not be usable in a dashboard.

### Weather Forecast data

The weather forecast options should return a list of dictionaries, where each dictionary contains [forecast information](/integrations/weather/#action-weatherget_forecasts) for the current timeframe. The data is slightly different for each forecast type: `hourly`, `daily`, and `twice_daily`.

#### Hourly Weather Forecast

The `hourly` forecast should contain 24 dictionaries, where each dictionary represents a specific hour within the next 24 hour period. The `hourly` data should start at the current hour and end 24 hours from that point. The `datetime` in each dictionary should represent the start of the hour in your local timezone.

#### Daily Weather Forecast

The `daily` forecast should contain dictionaries, where each dictionary represents a specific day within any desired timeframe. The `daily` data should start at midnight tonight and end on the last day of your desired timeframe, incrementing 1 day at a time. The `datetime` in each dictionary should represent midnight for each night in your local timezone.

#### Twice Daily Weather Forecast

The `twice_daily` forecast should contain dictionaries, where each dictionary represents a specific 12 hour period within any desired timeframe. The `twice_daily` should start at the closest 12 hour period and end on the last 12 hour period of your desired timeframe. The `datetime` in each dictionary should represent midnight or noon for each day in your local timezone. Keep in mind, `is_daytime` is mandatory in every dictionary output to `twice_daily` forecasts.

### Trigger based weather - Weather Forecast from response data

This example demonstrates how to use an `action` to call an [action with response data](/docs/automation/action/#action-response-data)
and use the response in a template.

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: weather.get_forecasts
        data:
          type: hourly
        target:
          entity_id: weather.home
        response_variable: hourly
    sensor:
      - name: Weather Forecast Hourly
        unique_id: weather_forecast_hourly
        state: "{{ now().isoformat() }}"
        attributes:
          forecast: "{{ hourly['weather.home'].forecast }}"
```

#### Video tutorial

This video tutorial explains how to set up a trigger based template that uses an action to retrieve the weather forecast (precipitation).

<lite-youtube videoid="zrWqDjaRBf0" videotitle="How to create Action Template Sensors in Home Assistant" posterquality="maxresdefault"></lite-youtube>

## Combining multiple template entities

The template integration allows defining multiple sections.

```yaml
# Example configuration.yaml entry with two sections
template:
  # Define state-based template entities
  - sensor:
      ...
  - binary_sensor:
      ...

  # Define trigger-based template entities
  - triggers:
      ...
    sensor:
      ...
    binary_sensor:
      ...
```

[trigger-doc]: /docs/automation/trigger

### Trigger based sensor and binary sensor storing webhook information

Template entities can be triggered using any automation trigger, including webhook triggers. Use a trigger-based template entity to store this information in template entities.

```yaml
template:
  - triggers:
      - trigger: webhook
        webhook_id: my-super-secret-webhook-id
    sensor:
      - name: "Webhook Temperature"
        state: "{{ trigger.json.temperature }}"
        unit_of_measurement: °C

      - name: "Webhook Humidity"
        state: "{{ trigger.json.humidity }}"
        unit_of_measurement: "%"

    binary_sensor:
      - name: "Motion"
        state: "{{ trigger.json.motion }}"
        device_class: motion
```

You can test this trigger entity with the following CURL command:

```bash
curl --header "Content-Type: application/json" \
  --request POST \
  --data '{"temperature": 5, "humidity": 34, "motion": true}' \
  http://homeassistant.local:8123/api/webhook/my-super-secret-webhook-id
```

## Template and action variables

State-based and trigger-based template entities have the special template variable `this` available in their templates and actions. The `this` variable is the current [state object](/docs/configuration/state_object) of the entity and aids [self-referencing](#self-referencing) of an entity's state and attributes in templates and actions. Trigger-based entities also provide [the trigger data](/docs/automation/trigger-data/).

Trigger-based entities can also use `this` in the `variables` of an entity.
State-based entities can't use `this` in their `variables`.
`this` also isn't available in `variables` defined for a whole block of trigger-based entities, because those variables aren't tied to a single entity.

{% note %}
Self-referencing using `this` provides the state and attributes for the entity before rendering the templates to calculate a new state. In other words, it contains the previous state.
{% endnote %}

### Self referencing

This example demonstrates how the `this` variable can be used in templates for self-referencing.

```yaml
template:
  - sensor:
      - name: test
        state: "{{ this.attributes.test | default('Value when missing') }}"
        # not: "{{ state_attr('sensor.test', 'test') }}"
        attributes:
          test: "{{ now() }}"
```

With trigger-based template entities, you can also use `this` in the entity's `variables`.
This example stores the sensor's previous state in a variable and shows it as an attribute.

```yaml
template:
  - triggers:
      - trigger: state
        entity_id: sensor.source
    sensor:
      - name: Example
        state: "{{ trigger.to_state.state }}"
        variables:
          previous: "{{ this.state }}"
        attributes:
          previous: "{{ previous }}"
```

## Optimistic mode

For template entities that support interactivity, such as `number`, `select`, `switch`, or `light`, you can enable optimistic mode by setting the `optimistic` parameter to `true`. If you don't set `optimistic`, optimistic mode is on automatically when the entity has no template for its state. For most entities, that's the `state` template. For a climate entity, it's `hvac_mode`. A cover is only optimistic automatically when it has neither `state` nor `position`. This affects how the entity's state updates when you interact with it:

- **With optimistic mode disabled**: When you interact with the entity (for example, selecting a new option in a dropdown or setting a new number value), the entity's state in Home Assistant updates only after the underlying template defined in the `state` parameter returns the new value.

- **With optimistic mode enabled**: When you interact with the entity, the entity's state in Home Assistant immediately updates to reflect your change, without waiting for the `state` template to update. This provides a more responsive UI experience but may not reflect the actual state if the underlying action fails or takes time to complete.

Optimistic mode is particularly useful when:

- The underlying system doesn't provide immediate feedback
- You want a more responsive UI experience
- You're confident the action succeeds

When optimistic mode is disabled, you get more accuracy but potentially a less responsive UI, as the entity only updates after confirmation from the underlying system.

## Rate limiting updates

When there are entities present in the template and no triggers are defined, the template re-renders when one of the entities changes states. To avoid this taking up too many resources in Home Assistant, rate limiting is automatically applied if too many states are observed.

{% tip %}
[Define a trigger](#trigger-based-template-entities) to avoid a rate limit and get more control over entity updates.
{% endtip %}

When [`states`](/template-functions/states/) is used in a template by itself to iterate all states on the system, the template is re-rendered each
time any state changed event happens if any part of the state is accessed. When merely counting states, the template
is only re-rendered when a state is added or removed from the system. On busy systems with many entities or hundreds of
thousands state changed events per day, templates may re-render more than desirable.

In the below example, re-renders are limited to once per minute because we iterate over all available entities:

```yaml
template:
  - binary_sensor:
      - name: "Has Unavailable States"
        state: "{{ states | selectattr('state', 'in', ['unavailable', 'unknown', 'none']) | list | count }}"
```

In the below example, re-renders are limited to once per second because we iterate over all entities in a single domain (sensor):

```yaml
template:
  - binary_sensor:
      - name: "Has Unavailable States"
        state: "{{ states.sensor | selectattr('state', 'in', ['unavailable', 'unknown', 'none']) | list | count }}"
```

If the template accesses every state on the system, a rate limit of one update per minute is applied. If the template accesses all states under a specific domain, a rate limit of one update per second is applied. If the template only accesses specific states, receives update events for specifically referenced entities, or the `homeassistant.update_entity` action is used, no rate limit is applied.

## Automation template trigger

The automation template trigger runs an automation when a template changes from false to true. It is useful when the condition you need cannot be expressed with a state, numeric state, or device trigger.

A template is considered true when it renders `true`, `yes`, `on`, `enable`, or a non-zero number. It is considered false when it renders any other value.

{% example %}
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for:
    minutes: 5
{% endexample %}

Home Assistant tracks the entities that are referenced in the template and evaluates the template again when one of those entities changes state. If the template uses the time, for example with `now()`, it's also evaluated at the start of every minute. A template that references neither an entity nor the time isn't evaluated again.

You can use `for` to require the template to stay true for a set time. Templates in `for` are evaluated when `value_template` becomes true.

{% note %}
The `for` option does not survive a Home Assistant restart or the reload of automations. To keep a time target across restarts, store the target time in an `input_datetime` helper and use that helper in your automation.
{% endnote %}

## Considerations

### Startup

If you are using the state of a platform that might not be available during startup, the Template Sensor may get an `unknown` state. To avoid this, use the [`states()`](/template-functions/states/) function in your template. For example, you should replace {% raw %}`{{ states.sensor.moon.state }}`{% endraw %} with this equivalent, which doesn't cause an error while the entity isn't available yet: {% raw %}`{{ states('sensor.moon') }}` {% endraw %}. Until the entity exists, it returns `unknown`.

The same would apply to the [`is_state()`](/template-functions/is_state/) function. You should replace {% raw %}`{{ states.switch.source.state == 'on' }}`{% endraw %} with this equivalent, which returns `true` or `false` instead of an error:

```jinja2
{{ is_state('switch.source', 'on') }}
```

## Using blueprints

If you're just starting out and are not really familiar with templates, we recommend that you start with {% term blueprint %} template entities. These are template entities which are ready-made by the community and that you only need to configure.

Each blueprint contains the "recipe" for creating a single template entity, but you can create multiple template entities based on the same blueprint.

To create your first template entity based on a blueprint, open up your `configuration.yaml` file and add:

```yaml
# Example configuration.yaml template entity based on a blueprint located in config/blueprints/template/homeassistant/inverted_binary_sensor.yaml
template:
  - use_blueprint:
      path: homeassistant/inverted_binary_sensor.yaml # relative to config/blueprints/template/
      input:
        reference_entity: binary_sensor.foo
    name: Inverted foo
    unique_id: inverted_foo
```

If you look at the blueprint definition, you notice it has one input defined (`reference_entity`), which expects a `binary_sensor` entity ID. When you create a template entity based on that blueprint, you have to tell it which of your `binary_sensor` entities it should use to fill that spot.

### Importing blueprints

Home Assistant can import blueprints from the Home Assistant forums, GitHub, and GitHub gists.

1. To import a blueprint, first [find a blueprint you want to import][blueprint-forums].
   - If you just want to practice importing, you can use this URL:

      ```text
      https://github.com/home-assistant/core/blob/dev/homeassistant/components/template/blueprints/inverted_binary_sensor.yaml
      ```

2. Download the file and place it under `config/blueprints/template/<source or author>/<blueprint name>.yaml`
3. Use a config similar to the one above to create a new template entity based on the blueprint you just imported.
4. Make sure to fill in all required inputs.

The blueprint can now be used for creating template entities.

[blueprint-forums]: /get-blueprints

{% include integrations/actions.md %}

## Event `event_template_reloaded`

Event `event_template_reloaded` is fired when Template entities have been reloaded and entities thus might have changed.

This event has no additional data.
