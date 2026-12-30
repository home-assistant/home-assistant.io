---
title: "Get messages"
action: rehlko.get_messages
domain: rehlko
response: required
description: "Retrieves the alerts, events, or notifications of a Rehlko generator, newest first."
---

Use this action to retrieve the messages a Rehlko generator keeps, newest first. There are three types:

- **Events**: The generator's event log, such as engine starts and stops, exercises, warnings, and shutdowns. It can go back several years.
- **Notifications**: The messages the Rehlko app sends you, such as the engine starting or the generator going offline. Rehlko keeps them for about a month.
- **Alerts**: The alerts reported for the generator, such as the generator not being connected.

For example, you can show the latest events on a dashboard, or check regularly for new events and send them to your phone.

{% include actions/ui_header.md %}

To get messages from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Rehlko: Get messages**.
6. Select the **Generator** and the **Message type**.
7. Optionally, enter a **Last message ID** or a **Limit**.
8. In the **Response variable** field, enter a name to store the messages in, such as `generator_events`.
9. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label.

### Options in the UI

{% options_ui %}
Generator:
  description: The generator to get the messages of.
  required: true
Message type:
  description: The type of messages to get. One of alerts, events, or notifications.
  required: true
Last message ID:
  description: Only return the messages newer than the message with this ID. If the message is no longer listed, all messages are returned.
  required: false
Limit:
  description: The maximum number of messages to return, newest first.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `rehlko.get_messages`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: rehlko.get_messages
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    message_type: events
    limit: 10
  response_variable: generator_events
{% endexample %}

This fetches the 10 latest events of the generator.

### Options in YAML

{% options_yaml %}
device_id:
  description: >
    The generator to get the messages of.
  required: true
  type: string
message_type:
  description: >
    The type of messages to get. One of `alerts`, `events`, or
    `notifications`.
  required: true
  type: string
last_message_id:
  description: >
    Only return the messages newer than the message with this ID. If the
    message is no longer listed, all messages are returned.
  required: false
  type: integer
limit:
  description: >
    The maximum number of messages to return, newest first.
  required: false
  type: integer
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response contains a `messages` list, newest first. The messages are returned as Rehlko reports them, so the fields depend on the message type.

Each event includes the following fields:

- `id`: The ID of the event.
- `timestamp`: When the event happened.
- `deviceEventId`: The code of the event, such as `EngineStarted`, `NotInAuto`, or `EmergencyStop`. Use it to check for a specific kind of event.
- `event`: The event as text, such as `Engine Started`.
- `name`: A description of the event, such as `Open Circuit Engine Oil Pressure Warning`.
- `level`: The severity of the event, such as `Status`, `Warning`, or `Shutdown`.
- `isCriticalFault`: Whether the event is a critical fault.
- `parameter` and `fmi`: For events about a measurement, the measurement and what was wrong with it, such as `Engine Oil Pressure` and `OpenCircuit`.

Each notification includes the following fields:

- `id`: The ID of the notification.
- `timestamp`: When the notification was sent.
- `type`: The type of the notification, such as `EngineStartedNotice` or `OfflineNotice`.
- `message`: The text of the notification, as shown in the Rehlko app.

Each alert includes the following fields:

- `id`: The ID of the alert.
- `timestamp`: When the alert was reported.
- `type`: The type of the alert, such as `notice`.
- `event` and `name`: The alert as text, such as `Not Connected`.
- `level`: The severity of the alert. It can be `None`.
- `isCriticalFault`: Whether the alert is a critical fault.
- `canRemoteResetFault`: Whether the fault can be reset remotely. It can be empty.
- `parameter`, `parameterId`, and `fmi`: For alerts about a measurement, the measurement, its ID, and what was wrong with it.

A shortened example of the response for events looks like this:

```yaml
messages:
  - id: 711070538
    timestamp: "2026-11-30T14:20:07+00:00"
    deviceEventId: EngineStopped
    event: Engine Stopped
    name: Engine Stopped Status
    level: Status
    isCriticalFault: false
    parameter: null
    fmi: NotApplicable
  - id: -14932741
    timestamp: "2026-10-07T13:55:48+00:00"
    deviceEventId: NotInAuto
    event: Not In Auto
    name: Not In Auto Warning
    level: Warning
    isCriticalFault: false
    parameter: null
    fmi: NotApplicable
```

## Good to know

- The IDs of messages are not in order, and can be negative. To find newer messages, use **Last message ID** rather than comparing IDs.
- Notifications are shared by all generators of your Rehlko account. The action only returns the notifications of the selected generator.
- If Home Assistant is down for longer than Rehlko keeps the message with the **Last message ID**, all messages are returned. This can mean messages you already handled are returned again.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Send new generator warnings to your phone

Every 10 minutes, get the events that are newer than the last one seen, and send each warning or shutdown to your phone. The ID of the newest event is stored in a text helper, `input_text.generator_last_event_id`, which you need to create first. Use a text helper, not a number helper, because the IDs are too large for a number helper.

The first run only stores the ID of the newest event. This way, you don't get a notification for every warning from the past.

- **Trigger**: Time pattern
  - **Minutes**: `/10`
- **Action**: Get messages
  - **Generator**: Your generator
  - **Message type**: Events
  - **Last message ID**: The ID stored in the text helper
- **Action**: Send a notification message, for each new warning or shutdown
  - **Target**: My Device (`notify.my_device`)
- **Action**: Set the text helper to the ID of the newest event

{% details "YAML example for sending new generator warnings" %}

{% example %}
automation: |
  alias: "Send new generator warnings"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  actions:
    - action: rehlko.get_messages
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        message_type: events
        last_message_id: "{{ states('input_text.generator_last_event_id') | int(0) }}"
      response_variable: result
    - if:
        - condition: template
          value_template: "{{ states('input_text.generator_last_event_id') | int(0) != 0 }}"
      then:
        - repeat:
            for_each: "{{ result.messages | reverse | selectattr('level', 'in', ['Warning', 'Shutdown']) | list }}"
            sequence:
              - action: notify.send_message
                target:
                  entity_id: notify.my_device
                data:
                  title: "Generator {{ repeat.item.level | lower }}"
                  message: "{{ repeat.item.name }}"
    - if:
        - condition: template
          value_template: "{{ result.messages | count > 0 }}"
      then:
        - action: input_text.set_value
          target:
            entity_id: input_text.generator_last_event_id
          data:
            value: "{{ result.messages[0].id }}"
{% endexample %}

{% enddetails %}

Don't set a **Limit** in this automation. If more new events arrive between two runs than the limit allows, the older ones are skipped.

### Dashboard: Show the latest events

A dashboard card can't call an action itself. Instead, use a [template sensor](/integrations/template/) that gets the latest events every 10 minutes and stores them in an attribute. Add it to your {% term "`configuration.yaml`" %} file:

{% raw %}

```yaml
template:
  - triggers:
      - trigger: time_pattern
        minutes: "/10"
    actions:
      - action: rehlko.get_messages
        data:
          device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
          message_type: events
          limit: 20
        response_variable: result
    sensor:
      - name: Generator events
        state: "{{ result.messages | count }}"
        attributes:
          events: "{{ result.messages }}"
```

{% endraw %}

Then show the events in a table with a [Markdown card](/dashboards/markdown/):

{% raw %}

```yaml
type: markdown
content: |
  | Time | Event | Level |
  |---|---|---|
  {% for e in state_attr('sensor.generator_events', 'events') or [] -%}
  | {{ as_timestamp(e.timestamp) | timestamp_custom('%b %d %H:%M') }} | {{ e.name }} | {{ e.level }} |
  {% endfor %}
```

{% endraw %}

Keep the **Limit** small. Attributes larger than 16 KB aren't stored in the history.

{% include actions/stuck.md %}

{% include actions/related.md %}
