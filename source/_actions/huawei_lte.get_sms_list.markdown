---
title: "Get SMS list"
action: huawei_lte.get_sms_list
domain: huawei_lte
response: required
description: "Gets SMS messages from the router inbox."
related_actions:
  - huawei_lte.mark_sms_read
  - huawei_lte.delete_sms
---

The **Huawei LTE: Get SMS list** action gets the messages in your router inbox, newest first.
Use it to read messages in an automation, or to find the ID of a message you want to mark as read or delete.

Only users with administrator rights can run it. The integration must be in authenticated mode.

{% include actions/ui_header.md %}

To get messages from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Huawei LTE: Get SMS list**.
6. Select the **Router**, and fill in the options you want.
7. In the **Response variable** field, enter a name to store the messages in, such as `inbox`.
8. Select **Save**.

This action does not support targets. In the UI, you select the **Router** instead of choosing an area, device, entity, or label.

### Options in the UI

{% options_ui %}
Router:
  description: The router to get messages from.
  required: true
Page:
  description: The page of the inbox to get. A long message split across two pages is returned in part on each. Defaults to 1.
  required: false
Count:
  description: The number of messages per page, up to 50. Each part of a long message counts, so fewer messages may be returned. Defaults to 20.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `huawei_lte.get_sms_list`. A basic example looks like this:

{% example %}
action: |
  action: huawei_lte.get_sms_list
  data:
    config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
  response_variable: inbox
{% endexample %}

This stores up to 20 of the newest messages in the `inbox` response variable.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The ID of the Huawei LTE config entry.
  required: true
  type: string
page:
  description: The page of the inbox to get. A long message split across two pages is returned in part on each.
  required: false
  type: integer
  default: 1
count:
  description: The number of messages per page, from 1 to 50. Each part of a long message counts, so fewer messages may be returned.
  required: false
  type: integer
  default: 20
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response contains a `messages` list. Each message has these values:

- `sms_id`: The ID of the message. For a long message, it's the first ID in `sms_ids`.
- `sms_ids`: The IDs of the parts of the message found on this page. A short message has one ID.
- `phone`: The sender of the message.
- `content`: The text of the message. It can be empty.
- `date`: The date and time of the message, as reported by the router.
- `read`: Whether the message has been read. For a long message, all its parts must be read.

## Good to know

- A long SMS that the router stores in several parts is listed as one message with the full text. The parts are matched by sender and date.
- If a long SMS is split across two pages, each page only has the text and IDs of its own parts. Get both pages to collect all of its `sms_ids`.
- The router reuses the IDs of deleted messages. Use an ID soon after you get it.
- One call returns one page. To get older messages, increase **Page**.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Sending yourself the number of unread messages

Get a reminder in the evening when messages are waiting on your router.

- **Trigger**: Time: at 18:00
- **Action**: Get SMS list
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for an unread messages reminder" %}

{% example %}
automation: |
  alias: "Unread SMS reminder"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: huawei_lte.get_sms_list
      data:
        config_entry_id: "YOUR_HUAWEI_LTE_CONFIG_ENTRY_ID"
        count: 50
      response_variable: inbox
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ inbox.messages | rejectattr('read') | list | count }} unread SMS among
          the newest {{ inbox.messages | count }}.
{% endexample %}

{% enddetails %}

### Automation: Forwarding the newest unread message

Send the newest unread message to your phone when the unread count goes above zero.
It runs only when the count goes from zero to above zero.
Replace `sensor.e3372_sms_unread` with your router's **SMS unread** sensor.

- **Trigger**: Numeric state: SMS unread above 0
- **Action**: Get SMS list
- **Condition**: Template: an unread message is in the list
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for forwarding the newest unread message" %}

{% example %}
automation: |
  alias: "Forward newest unread SMS"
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
    - condition: template
      value_template: >
        {{ inbox.messages | rejectattr('read') | list | count > 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set unread = inbox.messages | rejectattr('read') | first %}
          {{ unread.phone }}: {{ unread.content }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
