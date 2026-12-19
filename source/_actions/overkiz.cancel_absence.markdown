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

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: end the absence when someone comes home

- **Trigger**: State changed
  - **Entity**: Away
  - **To**: Off
- **Action**: Overkiz: Cancel absence
  - **Target**: Zone control

{% details "YAML example for ending the absence" %}

{% example %}
automation: |
  alias: "End the heating absence when back home"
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
