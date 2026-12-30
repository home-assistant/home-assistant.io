---
description: Instructions on how to integrate the input select integration into Home Assistant.
ha_release: 0.13
ha_domain: input_select
---

The **Input select** {% term integration %} lets you create a dropdown {% term helper %}: an entity that stores one value chosen from a list of options you define. Because the value is not tied to a physical device, you can use it as a selectable setting for your automations, scripts, and dashboards. For example, you can create a dropdown helper to pick who cooks today, choose a thermostat mode, or select a house scene.

On a dashboard, a dropdown helper appears as a dropdown menu you can select from. Each time you select a new option, Home Assistant records a new {% term state %}, which you can use as a trigger or a condition in your automations. Your automations and scripts can also change the selected option, which makes a dropdown helper a convenient way to share a setting between the UI and your automations.

## Creating a dropdown helper

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}, and select **Create helper**.
2. Select **{% my config_flow_start domain="input_select" title="Dropdown" %}**.

Input selects can also be configured via {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
input_select:
  who_cooks:
    name: Who cooks today
    options:
      - Paulus
      - Anne Therese
    initial: Anne Therese
    icon: mdi:panda
  living_room_preset:
    options:
      - Visitors
      - Visitors with kids
      - Home Alone
```

{% configuration %}
  input_select:
    description: Alias for the input. Multiple entries are allowed.
    required: true
    type: map
    keys:
      options:
        description: List of options to choose from.
        required: true
        type: list
      name:
        description: Friendly name of the input.
        required: false
        type: string
      initial:
        description: Initial value when Home Assistant starts.
        required: false
        type: map
        default: First element of options
      icon:
        description: Icon to display in front of the input element in the frontend.
        required: false
        type: icon
{% endconfiguration %}

{% note %}
Because YAML defines [booleans](https://yaml.org/type/bool.html) as equivalent, any variations of 'On', 'Yes', 'Y', 'Off', 'No', or 'N'  (regardless of case) used as option names will be replaced by True and False unless they are defined in quotation marks.
{% endnote %}

## Restore state

If you set a valid value for `initial` this integration will start with the state set to that value. Otherwise, it will restore the state it had before Home Assistant stopping.

## Scenes

Specifying a target option in a [Scene](/integrations/scene/) is simple:

```yaml
# Example configuration.yaml entry
scene:
  - name: Example1
    entities:
      input_select.who_cooks: Paulus
```

The list of options can also be set in a [Scene](/integrations/scene). In that case, you also need to specify what the new state will be.

```yaml
# Example configuration.yaml entry
scene:
  - name: Example2
    entities:
      input_select.who_cooks:
        options:
          - Alice
          - Bob
          - Paulus
        state: Bob
```

{% include integrations/triggers.md domain="select" %}

{% include integrations/conditions.md domain="select" %}

{% include integrations/actions.md %}

## Input select automation examples

Use the dropdown helper actions to change the selected option or the list of options from an automation. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Selecting an option

Select an option in a dropdown helper when a custom event is fired.

- **Trigger**: Manual event received
  - **Event type**: `MY_CUSTOM_EVENT`
- **Action**: Select input select option
  - **Target**: Who cooks (`input_select.who_cooks`)
  - **Option**: `Paulus`

{% details "YAML example for selecting an option" %}

Replace `MY_CUSTOM_EVENT` with your event type, and the entity ID with the one of your dropdown helper.

{% example %}
automation: |
  alias: "Select who cooks"
  triggers:
    - trigger: event
      event_type: MY_CUSTOM_EVENT
  actions:
    - action: input_select.select_option
      target:
        entity_id: input_select.who_cooks
      data:
        option: "Paulus"
{% endexample %}

{% enddetails %}

### Automation: Setting the options

Change the list of options of a dropdown helper when a custom event is fired.

- **Trigger**: Manual event received
  - **Event type**: `MY_CUSTOM_EVENT`
- **Action**: Set input select options
  - **Target**: Who cooks (`input_select.who_cooks`)
  - **Options**: `Item A`, `Item B`, and `Item C`

{% details "YAML example for setting the options" %}

Replace `MY_CUSTOM_EVENT` with your event type, and the entity ID with the one of your dropdown helper.

{% example %}
automation: |
  alias: "Set the options of who cooks"
  triggers:
    - trigger: event
      event_type: MY_CUSTOM_EVENT
  actions:
    - action: input_select.set_options
      target:
        entity_id: input_select.who_cooks
      data:
        options:
          - "Item A"
          - "Item B"
          - "Item C"
{% endexample %}

{% enddetails %}

### Automation: Setting a dropdown helper from MQTT

Select the option received on the retained MQTT topic `thermostatMode`. Together with the next automation, the dropdown helper is both set by and controls the MQTT topic. The helper in this example is named **Thermostat Mode** and has the options `auto`, `off`, `cool`, and `heat`.

- **Trigger**: MQTT
  - **Topic**: `thermostatMode`
- **Action**: Select input select option
  - **Target**: Thermostat Mode (`input_select.thermostat_mode`)
  - **Option**: The payload of the MQTT message, using the template from the YAML example

{% details "YAML example for setting a dropdown helper from MQTT" %}

Replace the entity ID with the one of your dropdown helper, and `thermostatMode` with your MQTT topic.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Set the thermostat mode selector from MQTT"
  triggers:
    - trigger: mqtt
      topic: "thermostatMode"
  actions:
    - action: input_select.select_option
      target:
        entity_id: input_select.thermostat_mode
      data:
        option: "{{ trigger.payload }}"
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Publishing the selected option to MQTT

When you change the selected option of the dropdown helper, publish it to the same MQTT topic that the previous automation subscribes to.

- **Trigger**: State changed
  - **Entity**: Thermostat Mode (`input_select.thermostat_mode`)
- **Action**: Publish
  - **Topic**: `thermostatMode`
  - **Retain**: On
  - **Payload**: The selected option, using the template from the YAML example

{% details "YAML example for publishing the selected option to MQTT" %}

Replace the entity ID with the one of your dropdown helper, and `thermostatMode` with your MQTT topic.

{% example %}
automation: |
  alias: "Publish the thermostat mode to MQTT"
  triggers:
    - trigger: state
      entity_id: input_select.thermostat_mode
  actions:
    - action: mqtt.publish
      data:
        topic: "thermostatMode"
        retain: true
        payload: "{{ states('input_select.thermostat_mode') }}"
{% endexample %}

{% enddetails %}

## Troubleshooting

### The Dropdown helper option is missing from the user interface

#### Symptom

When you go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} to add a helper, the **Dropdown** option is not listed.

#### Description

Dropdown helpers are provided through [`default_config:`](/integrations/default_config/), which is part of your {% term "`configuration.yaml`" %} by default. If you removed `default_config:`, the option is no longer available.

#### Resolution

1. Add `input_select:` to your {% term "`configuration.yaml`" %}.
2. Restart Home Assistant.
3. After the restart, create your dropdown helpers from the user interface.
