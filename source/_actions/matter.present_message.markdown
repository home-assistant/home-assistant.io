---
title: "Present message"
action: matter.present_message
domain: matter
description: "Shows a message on a Matter device with a specific priority and duration."
related_actions:
  - matter.cancel_messages
  - notify.send_message
---

Use this action to show a text message on a Matter device with a screen, such as a TV, and choose how important the message is and how long it's available. A common use is to show an alert on the TV when a leak is detected.

If you don't need to set the priority or the duration, you can use the [Send a notification message](/actions/notify.send_message/) action instead. It shows the message with medium priority for 60 seconds.

{% include actions/ui_header.md %}

To show a message from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the notify entity of your Matter device.
6. From the actions shown for that target, under **Matter**, select **Present message**.
7. In **Message**, enter the text to show.
8. Optionally, set the **Priority** and the **Duration**.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Message:
  description: The text to show, up to 256 bytes. That is 256 characters in plain English text. Accented letters, other scripts, and emoji take up more than one byte each.
  required: true
Priority:
  description: The importance of the message. Can be **Low**, **Medium**, **High**, or **Critical**. The device decides how each priority is shown. Defaults to **Medium**.
  required: false
Duration:
  description: How long the message is available to be shown, in seconds. Can be up to 86400 seconds (24 hours). Defaults to 60 seconds.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `matter.present_message`. A basic example looks like this:

{% example %}
action: |
  action: matter.present_message
  target:
    entity_id: notify.living_room_tv_messages
  data:
    message: "The laundry is done."
    priority: low
    duration: 30
{% endexample %}

### Options in YAML

{% options_yaml %}
message:
  description: The text to show, up to 256 bytes in UTF-8.
  required: true
  type: string
priority:
  description: "The importance of the message: `low`, `medium`, `high`, or `critical`."
  required: false
  type: string
  default: medium
duration:
  description: How long the message is available to be shown, in seconds, from `1` to `86400`.
  required: false
  type: integer
  default: 60
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter notify entity" example="notify.living_room_tv_messages" %}

## Good to know

- This action can't turn on a device. If your TV is off, the message may expire before you turn it on. Set a longer duration if the message still matters later.
- A message that is too long isn't sent, and the action fails with an error.
- A device can only hold a limited number of messages. If it's full, the action fails until a message expires or is canceled.
- To remove a message before its duration ends, use the [Cancel messages](/actions/matter.cancel_messages/) action.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: show a leak alert on the TV

When a leak is detected in the kitchen, show a critical message on the living room TV for five minutes.

- **Trigger**: Moisture detected
  - **Target**: Kitchen leak (`binary_sensor.kitchen_leak`)
- **Action**: Present message
  - **Target**: Living room TV Messages (`notify.living_room_tv_messages`)
  - **Message**: Water leak detected in the kitchen.
  - **Priority**: Critical
  - **Duration**: 300

{% details "YAML example for showing a leak alert on the TV" %}

{% example %}
automation: |
  alias: "Show a leak alert on the TV"
  triggers:
    - trigger: moisture.detected
      target:
        entity_id: binary_sensor.kitchen_leak
  actions:
    - action: matter.present_message
      target:
        entity_id: notify.living_room_tv_messages
      data:
        message: "Water leak detected in the kitchen."
        priority: critical
        duration: 300
{% endexample %}

{% enddetails %}

### Automation: show a bedtime reminder on the TV

Every evening, show a short reminder on the living room TV.

- **Trigger**: Time
  - **At time**: `21:00`
- **Action**: Present message
  - **Target**: Living room TV Messages (`notify.living_room_tv_messages`)
  - **Message**: Time to get ready for bed.
  - **Priority**: Low

{% details "YAML example for showing a bedtime reminder on the TV" %}

{% example %}
automation: |
  alias: "Show a bedtime reminder on the TV"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: matter.present_message
      target:
        entity_id: notify.living_room_tv_messages
      data:
        message: "Time to get ready for bed."
        priority: low
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
