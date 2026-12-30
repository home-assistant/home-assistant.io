---
title: "Delete SMS"
action: huawei_lte.delete_sms
domain: huawei_lte
description: "Permanently deletes SMS messages from the router."
related_actions:
  - huawei_lte.get_sms_list
  - huawei_lte.mark_sms_read
---

The **Huawei LTE: Delete SMS** action permanently deletes one or more messages from your router.
Use it to keep the router inbox from filling up. You can't restore a deleted message.

Only users with administrator rights can run it. The integration must be in authenticated mode.

{% include actions/ui_header.md %}

To delete messages from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Huawei LTE: Delete SMS**.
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

In YAML, refer to this action as `huawei_lte.delete_sms`. A basic example looks like this:

{% example %}
action: |
  action: huawei_lte.delete_sms
  data:
    config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
    sms_id:
      - 40000
      - 40001
{% endexample %}

This permanently deletes the messages with IDs 40000 and 40001.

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
- A long SMS that the router stores in several parts has one ID for each part. Passing only `sms_id` deletes just the first part.
- With a list of IDs, the action stops at the first error. Messages handled before the error stay deleted.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Deleting read messages every week

Make room in the inbox while keeping the messages you haven't read. It only deletes read messages among the 50 newest.

- **Trigger**: Time: at 03:00 on Mondays
- **Action**: Get SMS list
- **Action**: Delete SMS

{% details "YAML example for deleting read messages every week" %}

{% example %}
automation: |
  alias: "Delete read SMS every week"
  triggers:
    - trigger: time
      at: "03:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
  actions:
    - action: huawei_lte.get_sms_list
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        count: 50
      response_variable: inbox
    - action: huawei_lte.delete_sms
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        sms_id: >
          {{ inbox.messages | selectattr('read')
          | map(attribute='sms_ids') | flatten }}
{% endexample %}

{% enddetails %}

### Automation: Deleting messages when the storage is full

Free up space so the router can receive new messages. It only deletes read messages among the 50 newest.

- **Trigger**: State: SMS storage full turns on
- **Action**: Get SMS list
- **Action**: Delete SMS

{% details "YAML example for deleting messages when the storage is full" %}

{% example %}
automation: |
  alias: "Delete SMS when storage is full"
  triggers:
    - trigger: state
      entity_id: binary_sensor.e3372_sms_storage_full
      to: "on"
  actions:
    - action: huawei_lte.get_sms_list
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        count: 50
      response_variable: inbox
    - action: huawei_lte.delete_sms
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        sms_id: >
          {{ inbox.messages | selectattr('read')
          | map(attribute='sms_ids') | flatten }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
