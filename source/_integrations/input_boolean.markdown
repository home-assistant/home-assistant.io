---
description: Instructions on how to use the input boolean helper with Home Assistant.
ha_release: 0.11
ha_domain: input_boolean
---

The **Input boolean** {% term integration %} lets you create a toggle {% term helper %}: an entity that stores an on or off {% term state %} you can set yourself. Because the value is not tied to a physical device, you can use it as an adjustable switch for your automations, scripts, and dashboards. For example, you can create a toggle helper to enable or disable a set of automations, mark guest mode as active, or track whether you are on vacation.

On a dashboard, a toggle helper appears as a switch you can turn on or off. Each time the value changes, Home Assistant records a new state, which you can use as a trigger or a {% term condition %} in your automations. Your automations and scripts can also change the value, which makes a toggle helper a convenient way to share a setting between the user interface and your automations.

## Configuration


1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}, and select **Create helper**.
2. Select **{% my config_flow_start domain="input_boolean" title="Toggle" %}**.
3. Enter a **Name**, and select an **Icon** if you like.
4. Optional: To choose the state of the toggle when Home Assistant starts, expand **More options**. Under **Each time Home Assistant starts**, select one of the options:
   - **Restore previous state**: the toggle keeps the state it had before Home Assistant stopped. This is the default.
   - **Turn on**: the toggle is always on after Home Assistant starts.
   - **Turn off**: the toggle is always off after Home Assistant starts.

   Changing this option does not change the current state of the toggle. It only applies the next time Home Assistant starts.
5. Select **Create**.

Input booleans can also be configured via {% term "`configuration.yaml`" %} file:

{% configuration %}
  input_boolean:
    description: Alias for the input. Multiple entries are allowed.
    required: true
    type: map
    keys:
      name:
        description: Friendly name of the input.
        required: false
        type: string
      initial:
        description: Initial value when Home Assistant starts.
        required: false
        type: boolean
        default: a previous value is restored if available
      icon:
        description: Icon to display in front of the input element in the frontend.
        required: false
        type: icon
{% endconfiguration %}

```yaml
# Example configuration.yaml entry
input_boolean:
  notify_home:
    name: Notify when someone arrives home
    icon: mdi:car
```

{% include integrations/actions.md %}

## Restore state

By default, a toggle helper restores the state it had before Home Assistant stopped. If there is no state to restore, the toggle starts as off.

To always start with the same state, set **Each time Home Assistant starts** to **Turn on** or **Turn off**, as described in [Configuration](#configuration). To change this for an existing toggle helper, go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select the toggle helper. Select **Settings** {% icon "mdi:cog-outline" %}, then expand **More options**. In YAML, use the `initial` option.

## Input boolean automation examples

Use a toggle helper to turn parts of an automation on or off. To change the state of a toggle helper from an automation, use one of the actions from the [List of actions](#list-of-actions). Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when someone arrives home

Send a notification when the garage motion sensor detects motion, but only if the toggle helper from the [Configuration](#configuration) example is on.

- **Trigger**: State changed
  - **Entity**: Motion garage (`binary_sensor.motion_garage`)
  - **To**: Detected
- **Condition**: State
  - **Entity**: Notify when someone arrives home (`input_boolean.notify_home`)
  - **State**: On
- **Action**: Send a notification with pushbullet
  - **Message**: `Honey, I'm home!`

{% details "YAML example for notifying when someone arrives home" %}

Replace the entity IDs with the ones of your motion sensor and toggle helper.

{% example %}
automation: |
  alias: "Arriving home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_garage
      to: "on"
  conditions:
    - condition: state
      entity_id: input_boolean.notify_home
      state: "on"
  actions:
    - action: notify.pushbullet
      data:
        message: "Honey, I'm home!"
{% endexample %}

{% enddetails %}

## Troubleshooting

### The toggle helper option is missing from the user interface

#### Symptom

When you go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} to add a helper, the **Toggle** option is not listed.

#### Description

Toggle helpers are available when [`default_config:`](/integrations/default_config/) is enabled (this is the default), or when you configure `input_boolean:` manually in your {% term "`configuration.yaml`" %}. If you removed `default_config:` and have not configured `input_boolean:`, the option is no longer available.

#### Resolution

1. Add `input_boolean:` to your {% term "`configuration.yaml`" %}.
2. Restart Home Assistant.
3. After the restart, create your toggle helpers from the user interface.
