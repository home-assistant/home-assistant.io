---
title: "Cancel bonus time"
action: nintendo_parental_controls.cancel_bonus_time
domain: nintendo_parental_controls
description: "Cancels today's bonus screen time on a Nintendo Switch."
---

The **Nintendo Switch parental controls: Cancel bonus time** action takes back the bonus screen time given to a Nintendo Switch today, so the normal maximum allowed screen time applies again.

This is useful when bonus time was granted by mistake, or when an automation should take it back, for example when homework is not finished after all.

This action does not support targets. In the UI, you are not prompted to choose an area, entity, or label. Instead, you select the Nintendo Switch through the **Device** option. Only users with administrator rights can run this action.

{% include actions/ui_header.md %}

To cancel bonus time from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Nintendo Switch parental controls: Cancel bonus time**.
6. Choose the **Device**.
7. Select **Save**.

### Options in the UI

{% options_ui %}
Device:
  description: The Nintendo Switch to cancel bonus time on.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `nintendo_parental_controls.cancel_bonus_time`. A basic example looks like this:

{% example %}
action: |
  action: nintendo_parental_controls.cancel_bonus_time
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
{% endexample %}

This cancels today's bonus screen time on the selected Nintendo Switch.

### Options in YAML

{% options_yaml %}
device_id:
  description: >
    The ID of the Nintendo Switch device to cancel bonus time on.
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Take back bonus time when homework is not done

This automation cancels the bonus screen time at 18:00 if a helper that tracks finished homework is still off.

- Trigger: the time is 18:00
- Condition: the homework-done helper is off
- Action: cancel bonus time on the Nintendo Switch
  - Device: the child's Nintendo Switch

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Cancel bonus screen time when homework is not done"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: state
      entity_id: input_boolean.homework_done
      state: "off"
  actions:
    - action: nintendo_parental_controls.cancel_bonus_time
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
