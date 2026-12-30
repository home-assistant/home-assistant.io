---
title: "Mark SMS as read"
action: huawei_lte.mark_sms_read
domain: huawei_lte
description: "Marks SMS messages as read."
related_actions:
  - huawei_lte.get_sms_list
  - huawei_lte.delete_sms
---

The **Huawei LTE: Mark SMS as read** action marks one or more messages in your router inbox as read.
Use it to keep the unread count limited to messages you haven't handled yet.

Only users with administrator rights can run it. The integration must be in authenticated mode.

{% include actions/ui_header.md %}

To mark messages from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Huawei LTE: Mark SMS as read**.
6. Select the **Router**, and enter one or more values for **Message ID**.
7. Select **Save**.

This action does not support targets. In the UI, you select the **Router** instead of choosing an area, device, entity, or label.

### Options in the UI

{% options_ui %}
Router:
  description: The router that has the messages.
  required: true
Message ID:
  description: The ID of a message, or a list of IDs, as returned by the **Get SMS list** action. For a long message, enter all of its `sms_ids`.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `huawei_lte.mark_sms_read`. A basic example looks like this:

{% example %}
action: |
  action: huawei_lte.mark_sms_read
  data:
    config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
    sms_id:
      - 40000
      - 40001
{% endexample %}

This marks the messages with IDs 40000 and 40001 as read.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The ID of the Huawei LTE config entry.
  required: true
  type: string
sms_id:
  description: The ID of a message, or a list of IDs. For a long message, pass all of its `sms_ids`.
  required: true
  type: [integer, list]
{% endoptions_yaml %}

## Good to know

- The router can report success for an ID that doesn't exist, so a wrong ID might not give an error.
- The router reuses the IDs of deleted messages. An ID you saved earlier can point to a newer message.
- A long SMS that the router stores in several parts has one ID for each part. Passing only `sms_id` marks just the first part.
- With a list of IDs, the action stops at the first error. Messages handled before the error stay marked as read.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Marking messages as read every night

Start each day with an unread count of zero for the newest messages.

- **Trigger**: Time: at 23:00
- **Action**: Get SMS list
- **Action**: Mark SMS as read

{% details "YAML example for marking messages as read every night" %}

{% example %}
automation: |
  alias: "Mark SMS as read every night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: huawei_lte.get_sms_list
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        count: 50
      response_variable: inbox
    - action: huawei_lte.mark_sms_read
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        sms_id: >
          {{ inbox.messages | rejectattr('read')
          | map(attribute='sms_ids') | flatten }}
{% endexample %}

{% enddetails %}

### Automation: Marking messages from one sender as read

Handle routine messages, such as those from your mobile operator, without reading them.
Replace `YOUR_OPERATOR_SENDER` with the sender exactly as the `phone` value of **Get SMS list** shows it. It can be a phone number or a name.
The example checks only the newest 50 messages.
It runs only when the count goes from zero to above zero.
Replace `sensor.e3372_sms_unread` with your router's **SMS unread** sensor.

- **Trigger**: Numeric state: SMS unread above 0
- **Action**: Get SMS list
- **Action**: Mark SMS as read

{% details "YAML example for marking messages from one sender as read" %}

{% example %}
automation: |
  alias: "Mark operator SMS as read"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.e3372_sms_unread
      above: 0
  actions:
    - action: huawei_lte.get_sms_list
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        count: 50
      response_variable: inbox
    - action: huawei_lte.mark_sms_read
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        sms_id: >
          {{ inbox.messages | selectattr('phone', 'eq', 'YOUR_OPERATOR_SENDER')
          | map(attribute='sms_ids') | flatten }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
