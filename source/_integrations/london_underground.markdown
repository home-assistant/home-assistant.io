---
description: Display the current status of London underground & overground lines within Home Assistant.
ha_release: 0.49
ha_domain: london_underground
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **London Underground** {% term integration %} will display the status of London underground lines, as well as the overground lines and the DLR.

There 20 possible values that the line can report:
- `Special Service`
- `Closed`
- `Suspended`
- `Part Suspended`
- `Planned Closure`
- `Part Closure`
- `Severe Delays`
- `Reduced Service`
- `Bus Service`
- `Minor Delays`
- `Good Service`
- `Part Closed`
- `Exit Only`
- `No Step Free Access`
- `Change of frequency`
- `Diverted`
- `Not Running`
- `Issues Reported`
- `No Issues`
- `Information`
- `No Service`

Each line also has an associated `Description` attribute which describes any issues in free text - this can be helpful for notifying users.

{% include integrations/config_flow.md %}

{% configuration_basic %}
line:
    description: "A list of the lines to be monitored"
{% endconfiguration_basic %}

## London Underground automation examples

Use the line status sensors to get notified about issues on your commute. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Getting notified about issues on the Victoria line

Send a notification when the status of the Victoria line changes to something significant, and just before commutes are likely to begin. To avoid spam, it only runs if the commuter is at home in the morning or away from home in the evening.

- **Trigger**: State changed
  - **Entity**: London Underground Victoria (`sensor.london_underground_victoria`)
- **Trigger**: Time
  - **At time**: `08:00`
- **Trigger**: Time
  - **At time**: `16:30`
- **Condition**: Not
  - **Condition**: State
    - **Entity**: London Underground Victoria (`sensor.london_underground_victoria`)
    - **State**: `Good Service`, `Minor Delays`, Unavailable, and Unknown
- **Condition**: Or
  - **Condition**: And
    - **Condition**: Time, after `07:00` and before `14:00`
    - **Condition**: State, Paulus (`person.paulus`) is Home
  - **Condition**: And
    - **Condition**: Time, after `13:00` and before `19:00`
    - **Condition**: State, Paulus (`person.paulus`) is Away
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title** and **Message**: The line status and its description, using the templates from the YAML example

{% details "YAML example for a notification about issues on the Victoria line" %}

Replace the entity IDs with the ones of your line sensor, person, and notification device.

{% example %}
automation: |
  alias: "Notify Paulus if there are issues on the Victoria line"
  triggers:
    - trigger: state
      entity_id: sensor.london_underground_victoria
    - trigger: time
      at: "08:00:00"
    - trigger: time
      at: "16:30:00"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: sensor.london_underground_victoria
          state:
            - "Good Service"
            - "Minor Delays"
            - unavailable
            - unknown
    - condition: or
      conditions:
        - condition: and
          conditions:
            - condition: time
              after: "07:00:00"
              before: "14:00:00"
            - condition: state
              entity_id: person.paulus
              state: home
        - condition: and
          conditions:
            - condition: time
              after: "13:00:00"
              before: "19:00:00"
            - condition: state
              entity_id: person.paulus
              state: not_home
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Victoria Line: {{ states('sensor.london_underground_victoria') }}"
        message: >
          {{ state_attr('sensor.london_underground_victoria', 'Description') }}
{% endexample %}

{% enddetails %}

Powered by TfL Open Data [TFL](https://api.tfl.gov.uk/).
