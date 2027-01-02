---
description: Telegram bot support
ha_release: 0.42
ha_domain: telegram_bot
---

Use Telegram on your mobile or desktop device to send and receive messages or commands to/from your Home Assistant.
This integration creates notification actions to send, edit, receive messages or download attachments from a [Telegram Bot account](https://core.telegram.org/bots).

## Introduction - Telegram bot platforms

Platforms are Telegram bot implementations for managing communications with Telegram for sending and receiving messages.
When setting up this integration, you should specify the platform which fits your environment and use case.

### Broadcast

Telegram implementation to support **sending messages only**. Your Home Assistant instance does not have to be exposed to the internet and there is no polling to receive messages or commands sent to the bot.

### Polling

Telegram chatbot polling implementation.
This implementation fetches data from Telegram via long polling with a timeout of 10 seconds.
(In long polling, the bot will wait until the timeout expires before fetching the data again if there are no updates from Telegram.)

Your Home Assistant instance does not have to be exposed to the internet.

### Webhooks

Telegram chatbot webhooks implementation as described in the Telegram [documentation](https://core.telegram.org/bots/webhooks).
This implementation allows Telegram to push updates directly to your server and requires your Home Assistant instance to be exposed to the internet.

## Prerequisites

### Create a bot in Telegram

To create your first [Telegram bot](https://core.telegram.org/bots#how-do-i-create-a-bot), follow these steps:

1. Tell Telegram to create a bot for you:
   - In Telegram, open a chat with [@BotFather](https://t.me/BotFather) and enter `/newbot`.
   - Follow the instructions on screen and give your bot a name.
   - BotFather will give you a link to your new bot and an HTTP **API token**.
   - Store the **API token** somewhere safe, it will be used for setting up the integration later.
2. Get your **chat ID**:
   - Send any message to [@id_bot](https://t.me/id_bot).
   - Note down the value of the **ID** field in the bot's response. You will need to add this ID to the allowlist after setting up the integration to permit your new bot to send/receive messages with this target.
3. Make the first contact with your new bot (bots are not allowed to initiate contact with users):
   - From the conversation with BotFather, select the link to open a chat.
   - In the chat, enter `/start`.

### Allow Telegram bot to access your Home Assistant files (Optional)

To enable Telegram bot to send local files, you must grant access to it by adding the file's folder to [`allowlist_external_dirs`](/integrations/homeassistant/#allowlist_external_dirs).

Example `configuration.yaml`:

```yaml
homeassistant:
  allowlist_external_dirs:
    - "/media"
```

### Allow Telegram to connect to your Home Assistant (Webhooks platform only)

{% note %}
This integration currently does not support self-signed certificates for HTTPS.
If you are using the *Reverse proxy* or *Direct* method, please ensure that your certificates are signed by a public Certificate Authority (CA).
{% endnote %}

If you plan to use the `Webhooks` platform, you will need to allow Telegram to connect to your Home Assistant using one of the following methods:

#### Home Assistant Link

If you have a Home Assistant Link subscription, you can [enable remote access](https://support.nabucasa.com/hc/articles/26474279202973#to-activate-remote-access-from-outside-your-network) to your Home Assistant.

#### Reverse proxy

If your Home Assistant is behind a publicly accessible reverse proxy (for example NGINX, Caddy, Traefik) with HTTPS enabled, do the following:

1. Go to {% my network title="**Settings** > **System** > **Network**" %} and configure **Home Assistant URL**.
2. In the **HTTP server** section, allow Home Assistant to accept connections from your reverse proxy:
   - Turn on **Trust X-Forwarded-For**.
   - Add the IP address or CIDR network of the reverse proxy to **Trusted proxies**.

#### Direct

If your Home Assistant is publicly accessible, do the following:

1. Go to {% my network title="**Settings** > **System** > **Network**" %} and configure **Home Assistant URL**.
2. In the **HTTP server** section, configure the settings needed for HTTPS, such as **Server port**, **Listen addresses**, **SSL certificate path**, and **SSL key path**.

{% include integrations/config_flow.md %}

{% note %}
When configuring the **API endpoint**, note the following protocol requirements:

- (Default) Official Telegram servers: HTTPS is required.
- Custom API endpoints: Both HTTP and HTTPS are supported.

{% endnote %}

{% configuration_basic %}
Platform:
  description: The Telegram bot type, either `Broadcast`, `Polling` or `Webhooks`.
API key:
  description: The API token of your bot.
API endpoint:
  description: The endpoint of the Telegram bot API server. You should only change this value if you are using a self-hosted or third-party [Telegram bot API server](https://core.telegram.org/bots/api#using-a-local-bot-api-server). Changing this value will result in a *10-minute lockout* on the official Telegram bot API server. Defaults to the official Telegram bot API server at `https://api.telegram.org`.
Proxy URL:
  description: Proxy URL if working behind one, optionally including username and password. (`socks5://username:password@proxy_ip:proxy_port`).
{% endconfiguration_basic %}

### Webhooks configuration

{% note %}
If you are using Home Assistant Link, you must include `127.0.0.1` in the **Trusted networks** field because the IP address of incoming requests is not forwarded to your Home Assistant.
{% endnote %}

{% note %}
If you are using a custom **API endpoint**, you must include the IP address or IP range of the server in CIDR notation, like `192.168.0.0/16`, in the **Trusted networks** field.
{% endnote %}

If you have selected the `Webhooks` Telegram bot type, the integration setup will continue with the webhooks configuration step.
{% configuration_basic %}
URL:
  description: Allow to overwrite the external URL from the Home Assistant [configuration](/integrations/homeassistant/#editing-the-general-settings-in-yaml) for different setups (`https://<public_url>:<port>`).
Trusted networks:
  description: Telegram server access ACL as list. Default is `149.154.160.0/20, 91.108.4.0/22`.
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}
{% configuration_basic %}
Parse mode:
  description: Default parser for messages if not explicit in message data, either `markdown` (legacy), `markdownv2`, `html` or `plain_text`. Refer to Telegram's [formatting options](https://core.telegram.org/bots/api#formatting-options) for more information.
{% endconfiguration_basic %}

## Allowlisting chat IDs via Subentries

A Telegram chat ID is a unique numerical identifier for an individual user (positive) or a chat group (negative).
You must allowlist the chat ID for the Telegram bot before it can send/receive messages for that chat.
To allowlist the chat ID, [retrieve the chat ID](#create-a-bot-in-telegram) and create a subentry:

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the Telegram bot integration.
3. Next to the entry, select the three dots {% icon "mdi:dots-vertical" %} menu. Then, select **Add allowed chat ID**.

{% configuration_basic %}
Chat ID:
  description: ID representing the user or group chat to which messages can be sent.
Message thread ID:
  description: Optional Telegram forum topic thread ID. Leave empty for chats without topics or to send messages to the default thread.
{% endconfiguration_basic %}

### Recipients of send actions

Actions that send content, such as `telegram_bot.send_message` and `telegram_bot.send_media_group`, send it to the chats that you can specify with these options:

- `entity_id`: One or more Telegram bot [notify entities](#notifiers). Each notify entity represents one allowed chat ID.
- `chat_id`: One or more allowed chat IDs. In the action dialog, **Chat ID** is under **Additional options**.
- `config_entry_id`: The Telegram bot. In the action dialog, **Config entry ID** is under **Additional options**.

When you have a single Telegram bot:

- If you don't specify any of the options above, the bot is selected automatically and the action sends to the first chat ID you allowlisted for the bot.
- If you want to send to other allowed chats, specify them with `entity_id` or `chat_id`.

If you have more than one Telegram bot, specify one of the following:

- `entity_id`: The action sends to the allowed chat ID of a specific bot notify entity or entities. If you also add a `chat_id`, the action ignores it.
- `config_entry_id`: The action sends to the first chat ID you allowlisted for that bot.
- `config_entry_id` and `chat_id`: The action sends to the specified allowed chat ID or IDs of that bot.

If you have more than one Telegram bot and specify neither `entity_id` nor `config_entry_id`, the action fails with the error "Please specify at least 1 notify entity."

## Notifiers

This integration will add a notify {% term entity %} for each configured chat ID.
When you set a message thread ID in an allowed chat ID subentry, messages sent through its notify entity are sent to that Telegram forum topic.
You can use the `notify.send_message` action to publish notifications.

{% details "Example YAML configuration" %}

```yaml
action: notify.send_message
data:
  message: "Reminder: Have you considered frogs?"
  entity_id: notify.telegram_bot_chat
```

{% enddetails %}

{% include integrations/actions.md %}

## Event entity

The **Telegram bot** integration provides an {% term event %} {% term entity %} which represents the state of the last message sent or received. It also provides several event attributes that can be used in automations.
For received messages that are replies to another message, the optional `reply_to_message_id` attribute contains the message ID (`id`) of the message being replied to. It is not present when the message is not a reply.

### Event: Attachment received

The `telegram_attachment` event is triggered when the bot receives a file.

Example event attributes:

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
date: "<message timestamp>"
event_type: "telegram_attachment"
file_id: "<unique identifier for the file>"
file_mime_type: "<MIME type of the file, if available>"
file_name: "<name of the file, if available>"
file_size: "<file size in bytes, if available>"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
text: "<caption of the file, if available>"
user_id: "<id of the sender>"
```

For an example, see the [automation that shows received files in a notification](#automation-showing-received-files-in-a-notification).

### Event: Callback query received

The `telegram_callback` event is triggered when the bot receives a callback query from an inline keyboard button.

{% tip %}
The `id` attribute is used as the `callback_query_id` parameter for the `answer_callback_query` action.
{% endtip %}

Example event attributes:

```yaml
# Callback query always have no args
args: []
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
chat_instance: "<chat instance id>"
command: "<callback query>"
data: "<data associated to action callback>"
event_type: "telegram_callback"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
friendly_name: "<name of the event entity>"
id: "<callback id>"
message: "<message origin of the action callback>"
user_id: "<id of the sender>"
```

For an example, see the [automation that shows callback queries in a notification](#automation-showing-callback-queries-in-a-notification).

### Event: Command received

The `telegram_command` event is triggered when the bot receives a command.
A command looks like `/thecommand` or `/othercommand with some args`.

Example event attributes:

```yaml
args: "<any other text following the command>"
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
command: "/thecommand"
date: "<message timestamp>"
event_type: "telegram_command"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
user_id: "<id of the sender>"
```

For an example, see the [automation that shows received commands in a notification](#automation-showing-received-commands-in-a-notification).

### Event: Text received

The `telegram_text` event is triggered when the bot receives a text message (any message that does not begin with `/`).

Example event attributes:

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<origin chat id>"
date: "<message timestamp>"
event_type: "telegram_text"
friendly_name: "<name of the event entity>"
from_first: "<first name of the sender>"
from_last: "<last name of the sender>"
id: "<message id>"
message_thread_id: "<message thread id>"
reply_to_message_id: "<id of the message being replied to, if applicable>"
text: "<the text received>"
user_id: "<id of the sender>"
```

For an example, see the [automation that shows received text messages in a notification](#automation-showing-received-text-messages-in-a-notification).

### Event: Message sent

The `telegram_sent` event is triggered when the bot sends a message of any type.

{% tip %}
The `message_id` attribute can be used with the edit, delete, `set_message_reaction`, and `remove_message_reaction` actions to interact with a previously sent message.
{% endtip %}

Example event attributes:

```yaml
bot:
  config_entry_id: "<config entry id of the bot>"
  first_name: "<first name of the bot>"
  id: "<id of the bot>"
  last_name: "<last name of the bot>"
  username: "<username of the bot>"
chat_id: "<id of the chat the message was sent to>"
message_id: "<message id>"
message_tag: "<message tag>"
message_thread_id: "<message thread id>"
```

`message_tag` and `message_thread_id` are only included when the action that sent the message set them.

For an example, see the [automation that shows sent messages in a notification](#automation-showing-sent-messages-in-a-notification).

## Sending and editing messages

The following examples show actions you can use in an automation or script to send, edit, and delete messages.

### Formatting the message text

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      title: Example message
      message: 'Message with *BOLD*, _ITALIC_ and `MONOSPACE` Text'
```

### Tagging a message

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      title: Example message
      message: "Message with tag"
      message_tag: "example_tag"
```

### Disabling the webpage preview

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: >-
        <a href="https://www.home-assistant.io/">HA site</a>
      parse_mode: html
      disable_web_page_preview: true
```

### Editing a message after a delay

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: testing
    response_variable: response
  - delay:
      seconds: 5
  - action: telegram_bot.edit_message
    data:
      message: done testing
      chat_id: "{{ response.chats[0].chat_id }}"
      message_id: "{{ response.chats[0].message_id }}"
```

### Deleting a message after a delay

The message is deleted from every chat it was sent to.

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: testing
    response_variable: response
  - delay:
      seconds: 5
  - repeat:
      sequence:
        - action: telegram_bot.delete_message
          data:
            message_id: "{{ repeat.item.message_id }}"
            chat_id: "{{ repeat.item.chat_id }}"
      for_each: "{{ response.chats }}"
```

### Sending a message to a topic within a group

```yaml
actions:
  - action: telegram_bot.send_message
    data:
      message: "Message to a topic"
      message_thread_id: 123
```

### Sending photos and videos as an album

The following example sends a photo and a video as one album to the allowed chat of a specific bot notify entity. Replace `notify.telegram_bot_chat` with your notify entity.
A media group must contain between 2 and 10 items. To learn how the action determines the chat, refer to [Recipients of send actions](#recipients-of-send-actions).

```yaml
actions:
  - action: telegram_bot.send_media_group
    data:
      entity_id: notify.telegram_bot_chat
      media:
        - url: https://example/image.jpg
          caption: My album
          media_type: photo
        - url: https://example/video.mp4
          media_type: video
```

## Telegram bot automation examples

Use the Telegram bot event entity to react to the messages, commands, and files your bot receives, and the Telegram bot actions to answer them. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Showing received files in a notification

Create a persistent notification with the details of each file the bot receives. For all the attributes of this event, see [Event: Attachment received](#event-attachment-received).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Attachment received
- **Action**: Send a persistent notification
  - **Message**: The file details, using the template from the YAML example

{% details "YAML example for showing received files in a notification" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Show received files"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_attachment"
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          Received a file.
          MIME type: {{ trigger.to_state.attributes.file_mime_type }}
          Size (bytes): {{ trigger.to_state.attributes.file_size }}
          File ID: {{ trigger.to_state.attributes.file_id }}
          File name: {{ trigger.to_state.attributes.file_name }}
{% endexample %}

{% enddetails %}

### Automation: Showing callback queries in a notification

Create a persistent notification for each callback query from an inline keyboard button. For all the attributes of this event, see [Event: Callback query received](#event-callback-query-received).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Callback query received
- **Action**: Send a persistent notification
  - **Message**: The callback ID and query, using the template from the YAML example

{% details "YAML example for showing callback queries in a notification" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Show callback queries"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_callback"
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          Received callback query.
          Callback ID: {{ trigger.to_state.attributes.id }}
          Callback query: {{ trigger.to_state.attributes.data }}
{% endexample %}

{% enddetails %}

### Automation: Showing received commands in a notification

Create a persistent notification for each command the bot receives. For all the attributes of this event, see [Event: Command received](#event-command-received).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Command received
- **Action**: Send a persistent notification
  - **Message**: The command and its arguments, using the template from the YAML example

{% details "YAML example for showing received commands in a notification" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Show received commands"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_command"
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          Received command.
          Command: {{ trigger.to_state.attributes.command }}
          Args: {{ trigger.to_state.attributes.args }}
{% endexample %}

{% enddetails %}

### Automation: Showing received text messages in a notification

Create a persistent notification for each text message the bot receives. For all the attributes of this event, see [Event: Text received](#event-text-received).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Text message received
- **Action**: Send a persistent notification
  - **Message**: The chat ID, the name of the sender, and the message, using the template from the YAML example

{% details "YAML example for showing received text messages in a notification" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Show received text messages"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_text"
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          Message received.
          Chat ID: {{ trigger.to_state.attributes.chat_id }}
          First name: {{ trigger.to_state.attributes.from_first }}
          Last name: {{ trigger.to_state.attributes.from_last }}
          Message: {{ trigger.to_state.attributes.text }}
{% endexample %}

{% enddetails %}

### Automation: Showing sent messages in a notification

Create a persistent notification for each message the bot sends. For all the attributes of this event, see [Event: Message sent](#event-message-sent).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Message sent
- **Action**: Send a persistent notification
  - **Message**: The chat ID and message ID, using the template from the YAML example

{% details "YAML example for showing sent messages in a notification" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Show sent messages"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_sent"
  actions:
    - action: notify.persistent_notification
      data:
        message: >
          Bot sent a message.
          Chat ID: {{ trigger.to_state.attributes.chat_id }}
          Message ID: {{ trigger.to_state.attributes.message_id }}
{% endexample %}

{% enddetails %}

### Automation: Repeating text messages with an inline keyboard

Repeat each text message the bot receives, with an inline keyboard of three buttons: **Edit message**, **Don't**, and **Remove this button**. The next three automations handle these buttons:

- Pressing **Edit message** changes the sent message.
- Pressing **Don't** only shows a brief notification (answering the callback query).
- Pressing **Remove this button** changes the inline keyboard, removing that button.

To learn which chat the bot sends the message to, refer to [Recipients of send actions](#recipients-of-send-actions).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Text message received
- **Action**: Send message
  - **Message**: The received text, using the template from the YAML example
  - **Title**: `*Text repeater*`
  - **Disable notification**: On
  - **Inline keyboard**: `Edit message:/edit_msg, Don't:/do_nothing` and `Remove this button:/remove_button`

{% details "YAML example for repeating text messages with an inline keyboard" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Telegram bot that repeats text"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_text"
  actions:
    - action: telegram_bot.send_message
      data:
        message: "You said: {{ trigger.to_state.attributes.text }}"
        title: "*Text repeater*"
        disable_notification: true
        inline_keyboard:
          - "Edit message:/edit_msg, Don't:/do_nothing"
          - "Remove this button:/remove_button"
{% endexample %}

{% enddetails %}

### Automation: Editing a message from an inline keyboard button

Change the message when someone presses the **Edit message** button from the [automation that repeats text messages](#automation-repeating-text-messages-with-an-inline-keyboard).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Callback query received
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Received command
  - **State**: `/edit_msg`
- **Action**: Answer callback query
  - **Show alert**: On
  - **Message**: `Editing the message!`
  - **Callback query ID**: The ID of the callback query, using the template from the YAML example
- **Action**: Edit message
  - **Inline keyboard**: `Edit message:/edit_msg, Don't:/do_nothing` and `Remove this button:/remove_button`
  - **Message ID**, **Chat ID**, and **Message**: The templates from the YAML example
  - **Title**: `*Message edit*`

{% details "YAML example for editing a message from an inline keyboard button" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Telegram bot that edits the last sent message"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_callback"
    - condition: state
      entity_id: event.bot_update_event
      attribute: command
      state: "/edit_msg"
  actions:
    - action: telegram_bot.answer_callback_query
      data:
        show_alert: true
        message: "Editing the message!"
        callback_query_id: "{{ trigger.to_state.attributes.id }}"
    - action: telegram_bot.edit_message
      data:
        inline_keyboard:
          - "Edit message:/edit_msg, Don't:/do_nothing"
          - "Remove this button:/remove_button"
        message_id: "{{ trigger.to_state.attributes.message.message_id }}"
        chat_id: "{{ trigger.to_state.attributes.chat_id }}"
        title: "*Message edit*"
        message: >
          Callback received from {{ trigger.to_state.attributes.from_first }}.
          Message id: {{ trigger.to_state.attributes.message.message_id }}.
          Data: {{ trigger.to_state.attributes.data | replace('_', '\_') }}
{% endexample %}

{% enddetails %}

### Automation: Removing a button from an inline keyboard

Remove the **Remove this button** button from the inline keyboard when someone presses it, in the [automation that repeats text messages](#automation-repeating-text-messages-with-an-inline-keyboard).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Callback query received
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Received command
  - **State**: `/remove_button`
- **Action**: Answer callback query
  - **Callback query ID**: The ID of the callback query, using the template from the YAML example
  - **Message**: `Callback received for editing the inline keyboard!`
- **Action**: Edit reply markup
  - **Inline keyboard**: `Edit message:/edit_msg, Don't:/do_nothing`
  - **Chat ID**: The chat, using the template from the YAML example
  - **Message ID**: `last`

{% details "YAML example for removing a button from an inline keyboard" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Telegram bot that edits the keyboard"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_callback"
    - condition: state
      entity_id: event.bot_update_event
      attribute: command
      state: "/remove_button"
  actions:
    - action: telegram_bot.answer_callback_query
      data:
        callback_query_id: "{{ trigger.to_state.attributes.id }}"
        message: "Callback received for editing the inline keyboard!"
    - action: telegram_bot.edit_replymarkup
      data:
        inline_keyboard:
          - "Edit message:/edit_msg, Don't:/do_nothing"
        chat_id: "{{ trigger.to_state.attributes.chat_id }}"
        message_id: last
{% endexample %}

{% enddetails %}

### Automation: Acknowledging an inline keyboard button

Only show a brief notification when someone presses the **Don't** button, in the [automation that repeats text messages](#automation-repeating-text-messages-with-an-inline-keyboard).

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Callback query received
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Received command
  - **State**: `/do_nothing`
- **Action**: Answer callback query
  - **Message**: `OK, you said no!`
  - **Callback query ID**: The ID of the callback query, using the template from the YAML example

{% details "YAML example for acknowledging an inline keyboard button" %}

Replace the entity ID with the one of your Telegram bot event entity.

{% example %}
automation: |
  alias: "Telegram bot that acknowledges"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_callback"
    - condition: state
      entity_id: event.bot_update_event
      attribute: command
      state: "/do_nothing"
  actions:
    - action: telegram_bot.answer_callback_query
      data:
        message: "OK, you said no!"
        callback_query_id: "{{ trigger.to_state.attributes.id }}"
{% endexample %}

{% enddetails %}

### Automation: Storing the IDs of sent messages

Store the `chat_id` and `message_id` of the last sent message, so you can use them in other **Telegram bot** actions. **Chat ID** and **Message ID** are number {% term helper %}s that you create separately under {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}. Set their minimum and maximum wide enough for Telegram IDs: chat IDs are large numbers, and group chat IDs are negative.

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Event type
  - **State**: Message sent
- **Action**: Set input number value
  - **Target**: Chat ID (`input_number.chat_id`)
  - **Value**: The chat ID, using the template from the YAML example
- **Action**: Set input number value
  - **Target**: Message ID (`input_number.message_id`)
  - **Value**: The message ID, using the template from the YAML example

{% details "YAML example for storing the IDs of sent messages" %}

Replace the entity IDs with the ones of your Telegram bot event entity and number helpers.

{% example %}
automation: |
  alias: "Notifications about messages sent by Telegram bot"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: event_type
      state: "telegram_sent"
  actions:
    - action: input_number.set_value
      target:
        entity_id: input_number.chat_id
      data:
        value: "{{ trigger.to_state.attributes.chat_id }}"
    - action: input_number.set_value
      target:
        entity_id: input_number.message_id
      data:
        value: "{{ trigger.to_state.attributes.message_id }}"
{% endexample %}

{% enddetails %}

### Automation: Reporting progress with draft messages

When you send **Start morning routine** to the bot, open the bedroom shades and set the bedroom temperature. Draft messages show the progress in the chat, and a message says when the routine is done.

- **Trigger**: State changed
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **From**: Is not Unknown and Unavailable
- **Condition**: State
  - **Entity**: Your bot Update event (`event.bot_update_event`)
  - **Attribute**: Received text/caption
  - **State**: `Start morning routine`
- **Action**: Send message draft
  - **Draft ID**: `1`
  - **Message**: `_Opening shades..._`
  - **Chat ID** and **Message thread ID**: The templates from the YAML example
- **Action**: Open cover
  - **Target**: Bedroom (`cover.bedroom`)
- **Action**: Send message draft
  - **Draft ID**: `1`
  - **Message**: `_Adjusting thermostat..._`
  - **Chat ID** and **Message thread ID**: The templates from the YAML example
- **Action**: Set thermostat target temperature
  - **Target**: Bedroom (`climate.bedroom`)
  - **Target temperature**: `24`
- **Action**: Send message
  - **Message**: `Done!`
  - **Chat ID** and **Message thread ID**: The templates from the YAML example

{% details "YAML example for reporting progress with draft messages" %}

Replace the entity IDs with the ones of your Telegram bot event entity, shades, and thermostat.

{% example %}
automation: |
  alias: "Morning routine with progress messages"
  triggers:
    - trigger: state
      entity_id: event.bot_update_event
      not_from:
        - "unknown"
        - "unavailable"
  conditions:
    - condition: state
      entity_id: event.bot_update_event
      attribute: text
      state: "Start morning routine"
  actions:
    - action: telegram_bot.send_message_draft
      data:
        draft_id: 1
        message: "_Opening shades..._"
        chat_id: "{{ trigger.to_state.attributes.chat_id }}"
        message_thread_id: >
          {{ trigger.to_state.attributes.message_thread_id }}
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom
    - action: telegram_bot.send_message_draft
      data:
        draft_id: 1
        message: "_Adjusting thermostat..._"
        chat_id: "{{ trigger.to_state.attributes.chat_id }}"
        message_thread_id: >
          {{ trigger.to_state.attributes.message_thread_id }}
    - action: climate.set_temperature
      target:
        entity_id: climate.bedroom
      data:
        temperature: 24
    - action: telegram_bot.send_message
      data:
        message: "Done!"
        chat_id: "{{ trigger.to_state.attributes.chat_id }}"
        message_thread_id: >
          {{ trigger.to_state.attributes.message_thread_id }}
{% endexample %}

{% enddetails %}

## Known limitations

The following features are not available in this integration:

- Editing the bot (You can edit the bot using [@BotFather](https://t.me/botfather) on the Telegram app instead)
- All payment related features such as Telegram Premium, Telegram Star and Telegram Gifts
- Telegram Business
- Telegram ADS
- Mini Bot Apps and Mini Bot Store
- Calls and live streaming
- Wallpapers and Themes

## Troubleshooting

{% details "The Telegram bot API token is invalid." %}

### Symptom: A Telegram bot action or notification fails

Home Assistant asks you to reauthenticate the bot and shows the error "The Telegram bot API token is invalid."

#### Description

This can happen if you revoked the bot's token in Telegram.
A missing message or webhook update alone doesn't mean the token is invalid.

#### Resolution

1. In Telegram, get the current API token for the same bot from [@BotFather](https://t.me/BotFather).
2. In Home Assistant, go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and select **Authentication expired for** followed by your bot's name.
3. In **Re-authenticate Telegram bot**, enter the token in **API key** and select **Submit**.
4. Send a test message and check that it arrives in Telegram.

{% enddetails %}

{% details "Error sending message: Can't parse entities" %}

When using send actions such as `telegram_bot.send_message` with the `markdownv2` parse mode, the action will fail with the "Can't parse entities" error if the user input in the `message` field contains malformed Markdown syntax.

You can perform any of the following steps to resolve this issue:

- Use the `plain_text` parse mode either by configuring the Telegram bot options or by specifying it via the action's `parse_mode` data attribute.
- Escape special characters in the `message` field with a preceding '\\' character.
- Format your message according to the [formatting options](https://core.telegram.org/bots/api#formatting-options).

{% enddetails %}

{% details "Telegram Webhook bot is unable to receive updates" %}

If your Telegram bot is unable to receive updates (for example, all events other than `telegram_sent` are not triggered), please follow the troubleshooting steps below:

1. Reconfigure your Telegram bot to use the **Polling** platform and test again to verify that the issue is not related to network connectivity between Telegram and your Home Assistant.
2. Check your firewall rules to verify that incoming connections are not blocked.
3. Verify that your webhook URL is public and accessible.

If the issue persists, please refer to the [Webhooks Guide](https://core.telegram.org/bots/webhooks) for more detailed troubleshooting.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
