---
description: Summary of errors and warnings in Home Assistant during runtime.
ha_release: 0.58
ha_domain: system_log
---

The **System Log** {% term integration %} stores information about all logged errors and warnings in Home Assistant. To view your logs, navigate to {% my logs title="**Settings** > **System** > **Logs**" %} (condensed and full raw logs are available). To not overload Home Assistant with log data, only the 50 last errors and warnings will be stored inside a condensed log. Older entries are automatically discarded from a condensed log; a full raw log keeps all records. It is possible to change the number of stored log entries in a condensed log using the parameter `max_entries`.

## Configuration

This integration is automatically loaded by the `frontend` (so no need to do anything if you are using the frontend). If you are not doing so, or if you wish to change a parameter, add the following section to your {% term "`configuration.yaml`" %} file:

```yaml
system_log:
  max_entries: MAX_ENTRIES
```

{% configuration %}
max_entries:
  description: Number of entries to store in a condensed log (older entries are discarded).
  required: false
  type: integer
  default: 50
fire_event:
  description: Whether events are fired (required when used for triggers).
  required: false
  type: string
  default: false
{% endconfiguration %}

{% include integrations/actions.md %}

## Events

Errors and warnings are posted as the event `system_log_event`, so it is possible to write automations that trigger whenever a warning or error occurs. The following information is included in each event:

| Field       | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `level`     | Either `WARNING` or `ERROR` depending on severity.                          |
| `source`    | File that triggered the error, e.g., `core.py` or `media_player/yamaha.py`. |
| `exception` | Full stack trace if available, an empty string otherwise.                   |
| `message`   | Descriptive message of the error, e.g., "Error handling request".           |
| `name`      | Name of the integration, e.g., `homeassistant.components.device_tracker`    |
| `timestamp` | Unix timestamp with as a double, e.g., 1517241010.237416.                   |

Live examples of these events can be found in the [Home Assistant logs](/integrations/logger/#viewing-logs). An example could, for instance, look like this:

```text
2019-02-14 16:20:35 ERROR (MainThread) [homeassistant.loader] Unable to find integration system_healt
2019-02-14 16:20:36 ERROR (MainThread) [homeassistant.components.device_tracker] Error setting up platform google_maps
Traceback (most recent call last):
  File "/home/fab/Documents/repos/ha/home-assistant/homeassistant/integrations/device_tracker/__init__.py", line 184, in
[...]
```

The message ("Unable to find integration system_healt"), name (`homeassistant.loader`) and level (`ERROR`) can easily be extracted from the log. The exact timestamp and if there is a stack trace that's shown as well. 

## System Log automation examples

Use the `system_log_event` events to react to warnings and errors, and the **Write to system log** action to add your own log entries. The first two examples need `fire_event` set to `true` (see [Configuration](#configuration)). Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Counting warnings

Increase a counter every time a warning is logged. The counter is a {% term helper %} named **Warnings** that you create separately under {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}.

- **Trigger**: Manual event received
  - **Event type**: `system_log_event`
  - **Event data**: `level: WARNING`
- **Action**: Increment counter
  - **Target**: Warnings (`counter.warnings`)

{% details "YAML example for counting warnings" %}

Replace the entity ID with the one of your counter helper.

{% example %}
automation: |
  alias: "Count warnings"
  triggers:
    - trigger: event
      event_type: system_log_event
      event_data:
        level: WARNING
  actions:
    - action: counter.increment
      target:
        entity_id: counter.warnings
{% endexample %}

{% enddetails %}

### Automation: Notifying about errors that mention actions

Create a persistent notification whenever an error or warning is logged that has the word "action" in the message.

- **Trigger**: Manual event received
  - **Event type**: `system_log_event`
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the message contains the word "action"
- **Action**: Create persistent notification
  - **Title**: `Something bad happened`
  - **Message**: The logged message, using the template from the YAML example

{% details "YAML example for notifying about errors that mention actions" %}

{% example %}
automation: |
  alias: "Create notifications for 'action' errors"
  triggers:
    - trigger: event
      event_type: system_log_event
  conditions:
    - "{{ 'action' in trigger.event.data.message[0] }}"
  actions:
    - action: persistent_notification.create
      data:
        title: "Something bad happened"
        message: "{{ trigger.event.data.message[0] }}"
{% endexample %}

{% enddetails %}

### Automation: Writing to the log when the door opens

Add a log entry when the door is opened.

- **Trigger**: State changed
  - **Entity**: Door (`binary_sensor.door`)
  - **From**: Closed
  - **To**: Open
- **Action**: Write to system log
  - **Message**: `Door opened!`
  - **Level**: Info

{% details "YAML example for writing to the log when the door opens" %}

Replace the entity ID with the one of your door sensor.

{% example %}
automation: |
  alias: "Log door opened"
  triggers:
    - trigger: state
      entity_id: binary_sensor.door
      from: "off"
      to: "on"
  actions:
    - action: system_log.write
      data:
        message: "Door opened!"
        level: info
{% endexample %}

{% enddetails %}
