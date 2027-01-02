---
title: "Set time program"
action: overkiz.set_time_program
domain: overkiz
description: "Sets the comfort periods of one weekly time program of an Atlantic zone control."
since: "2027.1"
related_actions:
  - overkiz.get_time_programs
---

The **Overkiz: Set time program** action changes one of the four weekly time programs of an Atlantic zone control (Pass APC). A time program holds up to three comfort periods per day. Outside these periods, the zones that follow the program are at their eco temperature.

You only give the days you want to change. Days that you leave out keep their periods, and a day with an empty list has no comfort period at all.

This action is available only for the zone control itself, not for its zones. For any other climate entity, the action returns an error.

{% include actions/ui_header.md %}

To use this action in an automation or script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're creating an automation, add a trigger in the **When** section.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the zone control.
6. From the actions shown for that target, under **Overkiz**, select **Set time program**.
7. Under **Program**, enter the number of the program. Under **Schedule**, enter the comfort periods per day.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Program:
  description: Number of the time program to change, from 1 to 4.
  required: true
Schedule:
  description: Comfort periods per day of the week, up to three per day, each with a start and an end time. Days that are not given keep their periods. An empty list removes the periods of that day.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `overkiz.set_time_program`. A basic example looks like this:

{% example %}
action: |
  action: overkiz.set_time_program
  target:
    entity_id: climate.zone_control
  data:
    program: 1
    schedule:
      monday:
        - start: "06:00"
          end: "08:00"
        - start: "17:00"
          end: "22:00"
      sunday: []
{% endexample %}

This gives program 1 two comfort periods on Monday and none on Sunday. The other days of program 1 stay as they are.

### Options in YAML

{% options_yaml %}
program:
  description: Number of the time program to change, from 1 to 4.
  required: true
  type: integer
schedule:
  description: Comfort periods per day of the week (`monday` to `sunday`). Each day is a list of up to three periods with a `start` and an `end` time. Days that are not given keep their periods. An empty list removes the periods of that day.
  required: true
  type: map
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## Good to know

- A period must end after it starts, and the periods of one day can't overlap. The latest end time is `23:59`.
- Times are stored in hours and minutes. Seconds are ignored.
- The change takes a few seconds to reach the heating system. Until Home Assistant has received the changed program, another change of the same program returns an error. Wait until the first change is done, or put all days in one action.
- Days that are not given are taken from the program as Home Assistant last received it. If it hasn't received the program yet, the action returns an error. Give all seven days, or try again later.
- To choose which program a zone follows, use the time program select entities of that zone.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: longer comfort periods during the school holidays

This example uses a toggle {% term helper %} named **School holidays**, which you need to create separately. When the children are at home all day, turn it on to keep their rooms at the comfort temperature during the day.

- **Trigger**: State changed
  - **Entity**: School holidays (`input_boolean.school_holidays`)
  - **To**: On
- **Action**: Set time program
  - **Target**: Zone control
  - **Program**: `2`
  - **Schedule**: one comfort period from 08:00 to 21:00 on Monday to Friday

{% details "YAML example for a holiday program" %}

{% example %}
automation: |
  alias: "Comfort all day during the school holidays"
  triggers:
    - trigger: state
      entity_id: input_boolean.school_holidays
      to: "on"
  actions:
    - action: overkiz.set_time_program
      target:
        entity_id: climate.zone_control
      data:
        program: 2
        schedule:
          monday:
            - start: "08:00"
              end: "21:00"
          tuesday:
            - start: "08:00"
              end: "21:00"
          wednesday:
            - start: "08:00"
              end: "21:00"
          thursday:
            - start: "08:00"
              end: "21:00"
          friday:
            - start: "08:00"
              end: "21:00"
{% endexample %}

{% enddetails %}

### Automation: back to the normal periods after the school holidays

This example uses the same toggle {% term helper %} named **School holidays**, which you need to create separately. When you turn it off, program 2 gets its morning and evening periods back.

- **Trigger**: State changed
  - **Entity**: School holidays (`input_boolean.school_holidays`)
  - **To**: Off
- **Action**: Set time program
  - **Target**: Zone control
  - **Program**: `2`
  - **Schedule**: comfort periods from 06:30 to 08:00 and from 16:30 to 21:00 on Monday to Friday

{% details "YAML example for the normal program" %}

{% example %}
automation: |
  alias: "Normal comfort periods after the school holidays"
  triggers:
    - trigger: state
      entity_id: input_boolean.school_holidays
      to: "off"
  actions:
    - action: overkiz.set_time_program
      target:
        entity_id: climate.zone_control
      data:
        program: 2
        schedule:
          monday:
            - start: "06:30"
              end: "08:00"
            - start: "16:30"
              end: "21:00"
          tuesday:
            - start: "06:30"
              end: "08:00"
            - start: "16:30"
              end: "21:00"
          wednesday:
            - start: "06:30"
              end: "08:00"
            - start: "16:30"
              end: "21:00"
          thursday:
            - start: "06:30"
              end: "08:00"
            - start: "16:30"
              end: "21:00"
          friday:
            - start: "06:30"
              end: "08:00"
            - start: "16:30"
              end: "21:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
