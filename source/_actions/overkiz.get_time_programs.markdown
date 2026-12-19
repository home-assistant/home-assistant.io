---
title: "Get time programs"
action: overkiz.get_time_programs
domain: overkiz
response: required
description: "Retrieves the weekly time programs of an Atlantic zone control: the comfort periods of each day."
since: "2027.1"
related_actions:
  - overkiz.set_time_program
---

Use this action to read the weekly time programs of an Atlantic zone control (Pass APC). The zone control has four time programs, and each zone follows one of them. A time program holds up to three comfort periods per day. Outside these periods, the zones are at their eco temperature.

The result is useful to show the programs on a dashboard, or to check a program before you change it with the [Set time program](/actions/overkiz.set_time_program/) action.

This action is available only for the zone control itself, not for its zones. For any other climate entity, the action returns an error.

{% include actions/ui_header.md %}

To get the time programs from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the zone control.
6. From the actions shown for that target, under **Overkiz**, select **Get time programs**.
7. In the **Response variable** field, enter a name to store the data in, such as `programs`.
8. Select **Save**.

### Options in the UI

This action has no additional options in the UI.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `overkiz.get_time_programs`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: overkiz.get_time_programs
  target:
    entity_id: climate.zone_control
  response_variable: programs
{% endexample %}

This stores the time programs of `climate.zone_control` in `programs`.

{% include actions/targets.md domain="climate" %}

## Response data

{% include actions/response.md %}

The response is keyed by the entity ID of each targeted zone control. For every zone control, `time_programs` holds the four programs by their number. Each program lists the comfort periods of every day of the week:

- `start`: The time the comfort period starts, as `HH:MM`.
- `end`: The time the comfort period ends, as `HH:MM`.

A day without comfort periods has an empty list.

```yaml
climate.zone_control:
  time_programs:
    "1":
      monday:
        - start: "06:00"
          end: "08:00"
        - start: "17:00"
          end: "22:00"
      tuesday:
        - start: "06:00"
          end: "08:00"
        - start: "17:00"
          end: "22:00"
      saturday:
        - start: "08:00"
          end: "23:00"
      sunday: []
    "2":
      monday:
        - start: "08:00"
          end: "18:00"
```

The example is shortened: the response always has all four programs, and a program normally has all seven days. A program that the heating system hasn't reported to Home Assistant yet has no days.

## Good to know

- The action returns the programs as Home Assistant last received them. It doesn't send a request to the Atlantic cloud.
- To see which program a zone follows, use the time program select entities of that zone.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: send today's comfort periods in the morning

Get a message every morning with the comfort periods that program 1 has for today.

- **Trigger**: Time: 07:00
- **Action**: Get time programs
  - **Target**: Zone control
  - **Response variable**: `programs`
- **Action**: Define variables
  - `day`: the name of today's day of the week
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: the comfort periods of program 1 for today

{% details "YAML example for a morning message with the comfort periods" %}

{% example %}
automation: |
  alias: "Morning message with today's comfort periods"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: overkiz.get_time_programs
      target:
        entity_id: climate.zone_control
      response_variable: programs
    - variables:
        day: >
          {{ ['monday', 'tuesday', 'wednesday', 'thursday', 'friday',
              'saturday', 'sunday'][now().weekday()] }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: |
          Comfort periods today:
          {% for period in programs['climate.zone_control'].time_programs['1'][day] -%}
          {{ period.start }} to {{ period.end }}
          {% else -%}
          none
          {% endfor %}
{% endexample %}

{% enddetails %}

### Automation: reminder when tomorrow has no comfort period

If you removed the comfort periods of a day and forgot about it, the rooms stay at the eco temperature all day. This automation checks program 1 every evening and sends a message when tomorrow has no comfort period.

- **Trigger**: Time: 20:00
- **Action**: Get time programs
  - **Target**: Zone control
  - **Response variable**: `programs`
- **Action**: Define variables
  - `tomorrow`: the name of tomorrow's day of the week
- **Condition**: Program 1 has no comfort period tomorrow
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Time program 1 has no comfort period tomorrow.`

{% details "YAML example for a reminder about a day without comfort periods" %}

{% example %}
automation: |
  alias: "Reminder when tomorrow has no comfort period"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: overkiz.get_time_programs
      target:
        entity_id: climate.zone_control
      response_variable: programs
    - variables:
        tomorrow: >
          {{ ['tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
              'sunday', 'monday'][now().weekday()] }}
    - condition: template
      value_template: >
        {{ programs['climate.zone_control'].time_programs['1'][tomorrow]
           | length == 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Time program 1 has no comfort period tomorrow."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
