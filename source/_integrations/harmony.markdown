---
description: Instructions on how to integrate Harmony Hub remotes into Home Assistant.
ha_release: 0.34
ha_domain: harmony
---

The **Logitech Harmony Hub** {% term integration %} allows you to control the state of your [Harmony Hub Device](https://support.myharmony.com/hub).

Supported units:

- Harmony Hub
- Harmony Companion
- Harmony Pro
- Harmony Elite
- Harmony Pro 2400

{% include integrations/config_flow.md %}

**Note:** Depending on the firmware, you may need to enable XMPP for this integration to work. From your Harmony app, go to: **Menu** > **Harmony Setup** > **Add/Edit Devices & Activities** > **Remote & Hub** > **Enable XMPP**.

Once the Logitech Harmony Hub has been configured, the default activity and duration in seconds between sending commands to a device can be adjusted in the settings via {% my integrations title="**Settings** > **Devices & services**" %} > **Your Logitech Harmony Hub**

### Configuration file

Upon startup one file will be written to the `.storage/harmony` folder of your Home Assistant configuration directory per device in the following format: `harmony_UNIQUE_ID.conf`. The file will contain:

- List of all programmed activity names and ID numbers
- List of all programmed device names and ID numbers
- List of all available commands per programmed device

This file will be overwritten whenever the Harmony HUB has a new configuration, there is no need to restart Home Assistant.

### Action `remote.turn_off`

Turn off all devices that were switched on from the start of the current activity.

| Data attribute | Optional | Description          |
| ---------------------- | -------- | -------------------- |
| `entity_id`            | no       | Entity ID to target. |

### Action `remote.turn_on`

Start an activity. Will start the default `activity` from {% term "`configuration.yaml`" %} if no activity is specified. The specified activity can either be the activity name or the activity ID from the configuration file written to your [Home Assistant configuration directory](/docs/configuration/).

| Data attribute | Optional | Description                            |
| ---------------------- | -------- | -------------------------------------- |
| `entity_id`            | no       | Entity ID to target.                   |
| `activity`             | yes      | Activity ID or Activity Name to start. |

#### Example

In the file 'harmony_REMOTENAME.conf' you can find the available activities, for example:

```text
{
    "Activities": {
        "-1": "PowerOff",
        "20995306": "Watch TV",
        "20995307": "Play Games",
        "20995308": "Listen Music"
    }
}
```

Using the activity name 'Watch TV', you can perform an action via automation to switch this activity on:

```yaml
actions:
  - action: remote.turn_on
    target:
      entity_id: remote.bed_room_hub
    data:
       activity: "Watch TV"
```

### Action `remote.send_command`

Send a single command or a set of commands to one device, device ID and available commands are written to the configuration file at startup. You can optionally specify the number of times you wish to repeat the command(s) and delay you want between repeated command(s).

| Data attribute | Optional | Description                                         |
| ---------------------- | -------- | --------------------------------------------------- |
| `entity_id`            | no       | Entity ID to target.                                |
| `device`               | no       | Device ID or Device Name to send the command to.    |
| `command`              | no       | A single command or a list of commands to send.     |
| `num_repeats`          | yes      | The number of times to repeat the command(s).       |
| `delay_secs`           | yes      | The number of seconds between sending each command. |
| `hold_secs`            | yes      | The number of seconds the button on the remote is held before the release is sent. |

In the file 'harmony_REMOTENAME.conf' you can find the available devices and commands, for example:

```text
{
    "Devices": {
        "TV": {
            "commands": [
                "PowerOff",
                "PowerOn"
            ],
            "id": "327297814"
        },
        "Receiver": {
            "commands": [
                "PowerOff",
                "PowerOn",
                "VolumeUp",
                "VolumeDown",
                "Mute"
            ],
            "id": "428297615"
        }
    }
}
```

A typical action for sending several button presses looks like this:

```yaml
action: remote.send_command
target:
  entity_id: remote.tv_room
data:
  command:
    - PowerOn
    - Mute
  device: Receiver
  delay_secs: 0.6
```
OR
```yaml
action: remote.send_command
target:
  entity_id: remote.tv_room
data:
  command:
    - PowerOn
    - Mute
  device: 428297615
  delay_secs: 0.6
```

{% include integrations/actions.md %}

### Showing the current activity

Template sensors can be utilized to display current activity in the frontend.

```yaml
template:
  - sensor:
    - name: 'Family Room Harmony Remote'
      state: >
        {{ state_attr('remote.family_room', 'current_activity') }}
    - name: 'Bedroom Harmony Remote'
      state: >
        {{ state_attr('remote.bedroom', 'current_activity') }}
```

## Logitech Harmony Hub automation examples

Use the current activity of your Harmony remote to control other entities. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turn on an input boolean when Kodi starts

Turn on the input boolean when the remote's state changes and the Kodi activity is started.

- **Trigger**: State changed
  - **Entity**: Family room (`remote.family_room`)
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the current activity is `Kodi`
- **Action**: Turn on input boolean
  - **Target**: Notify (`input_boolean.notify`)

{% details "YAML example for turning on an input boolean when Kodi starts" %}

Replace the entity IDs with the ones of your Harmony remote and input boolean.

{% example %}
automation: |
  alias: "Watch TV started from Harmony Hub"
  triggers:
    - trigger: state
      entity_id: remote.family_room
  conditions:
    - "{{ trigger.to_state.attributes.current_activity == 'Kodi' }}"
  actions:
    - action: input_boolean.turn_on
      target:
        entity_id: input_boolean.notify
{% endexample %}

{% enddetails %}

### Automation: Turn off an input boolean on PowerOff

Turn off the input boolean when the remote's state changes and the current activity is "PowerOff".

- **Trigger**: State changed
  - **Entity**: Family room (`remote.family_room`)
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the current activity is `PowerOff`
- **Action**: Turn off input boolean
  - **Target**: Notify (`input_boolean.notify`)

{% details "YAML example for turning off an input boolean on PowerOff" %}

Replace the entity IDs with the ones of your Harmony remote and input boolean.

{% example %}
automation: |
  alias: "PowerOff started from Harmony Hub"
  triggers:
    - trigger: state
      entity_id: remote.family_room
  conditions:
    - "{{ trigger.to_state.attributes.current_activity == 'PowerOff' }}"
  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.notify
{% endexample %}

{% enddetails %}
