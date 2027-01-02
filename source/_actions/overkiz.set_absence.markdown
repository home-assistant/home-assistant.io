---
title: "Set absence"
action: overkiz.set_absence
domain: overkiz
description: "Plans an absence on an Atlantic zone control. All zones are kept at the absence temperature during this period."
since: "2027.1"
related_actions:
  - overkiz.cancel_absence
---

Use this action to plan an absence on an Atlantic zone control (Pass APC), for example for a holiday. During the absence, the zone control keeps all zones at its absence temperature, whatever their time programs say. When the absence ends, the zones go back to their time programs by themselves.

This action is available only for the zone control itself, not for its zones. For any other climate entity, the action returns an error.

{% include actions/ui_header.md %}

To plan an absence from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the zone control.
6. From the actions shown for that target, under **Overkiz**, select **Set absence**.
7. Set the end of the absence and, if it doesn't start now, its start.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Start:
  description: Start of the absence. Defaults to now.
  required: false
End:
  description: End of the absence.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `overkiz.set_absence`. A basic example looks like this:

{% example %}
action: |
  action: overkiz.set_absence
  target:
    entity_id: climate.zone_control
  data:
    start: "2027-02-13 08:00:00"
    end: "2027-02-20 17:00:00"
{% endexample %}

This plans an absence from 13 February 08:00 to 20 February 17:00.

### Options in YAML

{% options_yaml %}
start:
  description: Start of the absence. Defaults to now.
  required: false
  type: datetime
end:
  description: End of the absence.
  required: true
  type: datetime
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## Good to know

- The absence must end after it starts.
- Dates are stored in hours and minutes. Seconds are ignored.
- The zone control has one absence. Planning a new one replaces the previous one.
- The absence temperature is a setting of the zone control. This action doesn't change it.
- A change takes a few seconds to reach the heating system. Until Home Assistant has received the new dates, another change or a cancellation returns an error. Try again a few seconds later.
- To end an absence early, use the [Cancel absence](/actions/overkiz.cancel_absence/) action.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: start an absence when you leave for more than a day

This example uses a toggle {% term helper %} named **Away**, which you need to create separately. When you turn it on, the heating goes to the absence temperature for the next seven days.

- **Trigger**: State changed
  - **Entity**: Away (`input_boolean.away`)
  - **To**: On
- **Action**: Set absence
  - **Target**: Zone control
  - **End**: seven days from now

{% details "YAML example for a seven-day absence" %}

{% example %}
automation: |
  alias: "Heating absence while away"
  triggers:
    - trigger: state
      entity_id: input_boolean.away
      to: "on"
  actions:
    - action: overkiz.set_absence
      target:
        entity_id: climate.zone_control
      data:
        end: "{{ now() + timedelta(days=7) }}"
{% endexample %}

{% enddetails %}

### Automation: plan the absence from a calendar event

If you keep your trips in a calendar, the heating can follow them. When an event with *holiday* in its title starts, this automation plans an absence that lasts until the end of that event.

- **Trigger**: Calendar event started
  - **Entity**: Family calendar
- **Condition**: The title of the event contains *holiday*
- **Action**: Set absence
  - **Target**: Zone control
  - **End**: the end of the calendar event

{% details "YAML example for an absence from a calendar event" %}

{% example %}
automation: |
  alias: "Heating absence during calendar holidays"
  triggers:
    - trigger: calendar
      entity_id: calendar.family
      event: start
  conditions:
    - condition: template
      value_template: "{{ 'holiday' in trigger.calendar_event.summary | lower }}"
  actions:
    - action: overkiz.set_absence
      target:
        entity_id: climate.zone_control
      data:
        end: "{{ trigger.calendar_event.end }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
