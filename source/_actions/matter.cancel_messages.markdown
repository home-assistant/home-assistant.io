---
title: "Cancel messages"
action: matter.cancel_messages
domain: matter
description: "Cancels all messages from Home Assistant that are queued or showing on a Matter device."
related_actions:
  - matter.present_message
  - notify.send_message
---

Use this action to remove the messages that Home Assistant sent to a Matter device, such as a TV, before their duration ends. A common use is to clear an alert from the screen once the problem is solved.

{% include actions/ui_header.md %}

To cancel messages from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the notify entity of your Matter device.
6. From the actions shown for that target, under **Matter**, select **Cancel messages**.
7. Select **Save**.

### Options in the UI

This action has no additional options beyond the target.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.cancel_messages`. A basic example looks like this:

{% example %}
action: |
  action: matter.cancel_messages
  target:
    entity_id: notify.living_room_tv_messages
{% endexample %}

### Options in YAML

This action has no additional YAML options beyond the target.

{% include actions/targets.md entity_type="Matter notify entity" example="notify.living_room_tv_messages" %}

## Good to know

- This action cancels all messages from Home Assistant on the device, both those on the screen and those still waiting to be shown. You can't choose a single message to cancel.
- Messages from other Matter platforms stay on the device.
- If there are no messages from Home Assistant, nothing happens.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: clear the leak alert when the leak is gone

When the kitchen is dry again, remove the leak alert from the living room TV.

- **Trigger**: Moisture cleared
  - **Target**: Kitchen leak (`binary_sensor.kitchen_leak`)
- **Action**: Cancel messages
  - **Target**: Living room TV Messages (`notify.living_room_tv_messages`)

{% details "YAML example for clearing the leak alert from the TV" %}

{% example %}
automation: |
  alias: "Clear the leak alert from the TV"
  triggers:
    - trigger: moisture.cleared
      target:
        entity_id: binary_sensor.kitchen_leak
  actions:
    - action: matter.cancel_messages
      target:
        entity_id: notify.living_room_tv_messages
{% endexample %}

{% enddetails %}

### Automation: clear messages from the TV at bedtime

Every night, remove any messages that are still waiting on the living room TV.

- **Trigger**: Time
  - **At time**: `23:00`
- **Action**: Cancel messages
  - **Target**: Living room TV Messages (`notify.living_room_tv_messages`)

{% details "YAML example for clearing messages from the TV at bedtime" %}

{% example %}
automation: |
  alias: "Clear messages from the TV at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: matter.cancel_messages
      target:
        entity_id: notify.living_room_tv_messages
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
