---
description: Instructions on how to integrate the input number integration into Home Assistant.
ha_release: 0.55
ha_domain: input_number
---

The **Input number** {% term integration %} lets you create a number {% term helper %}: an entity that stores a numeric value you can set yourself. Because the value is not tied to a physical device, you can use it as an adjustable setting for your automations, scripts, and dashboards. For example, you can create a number helper for a target temperature, a brightness level, or a delay in minutes, then read or change that value from anywhere in Home Assistant.

On a dashboard, a number helper appears as a slider or a numeric input box, so you can adjust the value directly. Each time the value changes, Home Assistant records a new {% term state %}, which you can use as a trigger or a condition in your automations. Your automations and scripts can also change the value, which makes a number helper a convenient way to share a setting between the UI and your automations.

## Creating a number helper

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}, and select **Create helper**.
2. Select **{% my config_flow_start domain="input_number" title="Number" %}**.

## YAML configuration

Input numbers can also be configured via {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
input_number:
  slider1:
    name: Slider
    initial: 30
    min: -20
    max: 35
    step: 1
  box1:
    name: Numeric Input Box
    initial: 30
    min: -20
    max: 35
    step: 1
    mode: box
```

{% configuration %}
  input_number:
    description: Alias for the input. Multiple entries are allowed.
    required: true
    type: map
    keys:
      min:
        description: Minimum value.
        required: true
        type: float
      max:
        description: Maximum value.
        required: true
        type: float
      name:
        description: Friendly name of the input.
        required: false
        type: string
      initial:
        description: Initial value when Home Assistant starts.
        required: false
        type: float
        default: The value at shutdown
      step:
        description: Step value. Smallest value `0.001`.
        required: false
        type: float
        default: 1
      mode:
        description: Can specify `box` or `slider`.
        required: false
        type: string
        default: slider
      device_class:
        description: The [type/class](/integrations/number/#device-class) of the number, used to pick the number's wording and icon in the frontend.
        required: false
        type: device_class
      unit_of_measurement:
        description: Unit of measurement in which the value of the slider is expressed. When a `device_class` is set, the unit must be one of the [units listed for that device class](/integrations/number/#list-of-available-device-classes). Otherwise, a warning is logged, and starting with Home Assistant 2027.5 the configuration is invalid.
        required: false
        type: string
      icon:
        description: Icon to display in front of the input element in the frontend.
        required: false
        type: icon
{% endconfiguration %}

{% include integrations/actions.md %}

## Unit conversion

When a `device_class` is set, Home Assistant can show the state in another unit, based on your unit system or the unit selected in the entity settings. The configured `unit_of_measurement` stays the helper's own unit:

- `min`, `max`, `step`, and `initial` are always in the helper's own unit.
- The `min` and `max` attributes are converted to the shown unit. The `step` attribute is not.
- The `input_number.set_value` action takes the value in the shown unit.
- The `input_number.increment` and `input_number.decrement` actions change the value by `step` in the helper's own unit.

## Restore state

If you set a valid value for `initial` this integration will start with the state set to that value. Otherwise, it will restore the state it had before Home Assistant stopping. `initial` is only available in a YAML configuration and not via the Home Assistant user interface.

## Scenes

To set the value of an input_number in a [Scene](/integrations/scene/):

```yaml
# Example configuration.yaml entry
scene:
  - name: Example Scene
    entities:
      input_number.example_number: 13
```

## Input number automation examples

Use a number helper as a trigger, or use its value in the actions of an automation. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Adjusting the brightness with a number helper

Set the brightness of the bedroom light each time you change a number helper. The helper in this example is named **Brightness** and goes from 0 to 254, in steps of 1.

- **Trigger**: State changed
  - **Entity**: Brightness (`input_number.bedroom_brightness`)
- **Action**: Turn on light
  - **Target**: Bedroom (`light.bedroom`)
  - **Brightness value**: The value of the helper, using the template from the YAML example

{% details "YAML example for adjusting the brightness with a number helper" %}

Replace the entity IDs with the ones of your number helper and light.

{% example %}
automation: |
  alias: "Adjust the bedroom light brightness"
  triggers:
    - trigger: state
      entity_id: input_number.bedroom_brightness
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness: "{{ trigger.to_state.state | int }}"
{% endexample %}

{% enddetails %}

### Automation: Using the value of a number helper in an action

Turn on the bedroom light with the brightness from a number helper when you select **Custom** in a dropdown helper. The number helper in this example is named **Brightness** and goes from 0 to 254, in steps of 1. The dropdown helper is named **Scene** and has a **Custom** option.

- **Trigger**: State changed
  - **Entity**: Scene (`input_select.scene_bedroom`)
  - **To**: Custom
- **Action**: Turn on light
  - **Target**: Bedroom (`light.bedroom`)
  - **Brightness value**: The value of the number helper, using the template from the YAML example

{% details "YAML example for using the value of a number helper in an action" %}

Replace the entity IDs with the ones of your dropdown helper, number helper, and light.

{% example %}
automation: |
  alias: "Set a custom bedroom light brightness"
  triggers:
    - trigger: state
      entity_id: input_select.scene_bedroom
      to: "Custom"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness: "{{ states('input_number.bedroom_brightness') | int }}"
{% endexample %}

{% enddetails %}

### Automation: Setting a number helper from MQTT

Set a number helper to the value received on the retained MQTT topic `setTemperature`. Together with the next automation, the helper is both set by and controls the MQTT topic. The helper in this example is named **Target Heater Temperature Slider** and goes from 1 to 30, in steps of 1.

- **Trigger**: MQTT
  - **Topic**: `setTemperature`
- **Action**: Set input number value
  - **Target**: Target Heater Temperature Slider (`input_number.target_temp`)
  - **Value**: The payload of the MQTT message, using the template from the YAML example

{% details "YAML example for setting a number helper from MQTT" %}

Replace the entity ID with the one of your number helper, and `setTemperature` with your MQTT topic.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Set the temperature slider from MQTT"
  triggers:
    - trigger: mqtt
      topic: "setTemperature"
  actions:
    - action: input_number.set_value
      target:
        entity_id: input_number.target_temp
      data:
        value: "{{ trigger.payload }}"
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Publishing the value of a number helper to MQTT

When you move the slider of the number helper, publish its value to the same MQTT topic that the previous automation subscribes to.

- **Trigger**: State changed
  - **Entity**: Target Heater Temperature Slider (`input_number.target_temp`)
- **Action**: Publish
  - **Topic**: `setTemperature`
  - **Retain**: On
  - **Payload**: The value of the helper, using the template from the YAML example

{% details "YAML example for publishing the value of a number helper to MQTT" %}

Replace the entity ID with the one of your number helper, and `setTemperature` with your MQTT topic.

{% example %}
automation: |
  alias: "Publish the temperature slider to MQTT"
  triggers:
    - trigger: state
      entity_id: input_number.target_temp
  actions:
    - action: mqtt.publish
      data:
        topic: "setTemperature"
        retain: true
        payload: "{{ states('input_number.target_temp') | int }}"
{% endexample %}

{% enddetails %}

### Automation: Using number helpers as a delay

Turn off a switch some time after it turns on. Two number helpers set the delay: **Minutes** goes from 0 to 6, and **Seconds** goes from 0 to 59, in steps of 10.

- **Trigger**: State changed
  - **Entity**: Something (`switch.something`)
  - **To**: On
- **Action**: Wait for time to pass (delay)
  - **Duration**: The minutes and seconds from the helpers, using the templates from the YAML example
- **Action**: Turn off switch
  - **Target**: Something (`switch.something`)

{% details "YAML example for using number helpers as a delay" %}

Replace the entity IDs with the ones of your switch and number helpers.

{% example %}
automation: |
  alias: "Turn off something after a delay"
  triggers:
    - trigger: state
      entity_id: switch.something
      to: "on"
  actions:
    - delay:
        minutes: "{{ states('input_number.minutes') | int }}"
        seconds: "{{ states('input_number.seconds') | int }}"
    - action: switch.turn_off
      target:
        entity_id: switch.something
{% endexample %}

{% enddetails %}

## Troubleshooting

### The Number helper option is missing from the user interface

#### Symptom

When you go to **{% my helpers title="Settings > Devices & services > Helpers" %}** to add a helper, the **Number** option is not listed.

#### Description

Number helpers are provided through [`default_config:`](/integrations/default_config/), which is part of your {% term "`configuration.yaml`" %} by default. If you removed `default_config:`, the option is no longer available.

#### Resolution

1. Add `input_number:` to your {% term "`configuration.yaml`" %}.
2. Restart Home Assistant.
3. After the restart, create your number helpers from the user interface.
