---
title: "Cancel absence"
action: overkiz.cancel_absence
domain: overkiz
description: "Ends the running absence of an Atlantic zone control or cancels the planned one."
since: "2027.1"
related_actions:
  - overkiz.set_absence
---

Use this action to end the running absence of an Atlantic zone control (Pass APC), or to cancel an absence that was planned but hasn't started yet. The zones go back to their time programs.

This is useful when you come home earlier than planned. To plan an absence, use the [Set absence](/actions/overkiz.set_absence/) action.

This action is available only for the zone control itself, not for its zones. For any other climate entity, the action returns an error.

{% include actions/ui_header.md %}

To cancel an absence from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the zone control.
6. From the actions shown for that target, under **Overkiz**, select **Cancel absence**.
7. Select **Save**.

This action has no options.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `overkiz.cancel_absence`. A basic example looks like this:

{% example %}
action: |
  action: overkiz.cancel_absence
  target:
    entity_id: climate.zone_control
{% endexample %}

{% include actions/targets.md domain="climate" %}

## Good to know

- If no absence is planned or running, the action changes nothing.
- An absence that you just planned or changed takes a few seconds to reach the heating system. Until Home Assistant has received the new dates, this action returns an error. Try again a few seconds later.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: end the absence when the first person comes home

When you come back earlier than planned, the heating goes back to its time programs as soon as the first person is home.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Home (`zone.home`)
  - **Above**: `0`
- **Action**: Cancel absence
  - **Target**: Zone control

{% details "YAML example for ending the absence when someone comes home" %}

{% example %}
automation: |
  alias: "End the heating absence when someone is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      above: 0
  actions:
    - action: overkiz.cancel_absence
      target:
        entity_id: climate.zone_control
{% endexample %}

{% enddetails %}

### Automation: end the absence with a toggle

This example uses a toggle {% term helper %} named **Away**, which you need to create separately. You can use the same helper to start the absence with the [Set absence](/actions/overkiz.set_absence/) action. When you turn it off, the absence ends.

- **Trigger**: State changed
  - **Entity**: Away (`input_boolean.away`)
  - **To**: Off
- **Action**: Cancel absence
  - **Target**: Zone control

{% details "YAML example for ending the absence with a toggle" %}

{% example %}
automation: |
  alias: "End the heating absence when Away is turned off"
  triggers:
    - trigger: state
      entity_id: input_boolean.away
      to: "off"
  actions:
    - action: overkiz.cancel_absence
      target:
        entity_id: climate.zone_control
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
