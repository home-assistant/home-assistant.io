---
title: "Remove message reaction"
action: telegram_bot.remove_message_reaction
domain: telegram_bot
description: "Removes a Telegram bot's emoji reaction from a message."
---

Use this action to remove a reaction your Telegram bot previously set on a message. You need the ID of the message you want to remove the reaction from.

{% include actions/ui_header.md %}

To remove a reaction from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Telegram bot: Remove message reaction**.
6. Enter the **Message ID**.
7. Choose where the message lives, then select **Save**.

This action does not use a standard target. Instead, you point at the message in one of these ways:

- Select a **Notify target** entity that points at the bot and chat holding the message.
- Provide a **Config entry ID** together with the **Chat ID** of the chat holding the message.
- If you have a single bot and provide neither, the bot's first chat is used by default.

### Options in the UI

{% options_ui %}
Notify target:
  description: "One or more Telegram notify entities that point at the bot and chat holding the message."
Message ID:
  description: "The ID of the message to remove the reaction from. You can also use last to target the most recently sent message."
  required: true
Config entry ID:
  description: "The Telegram bot to use. Required if you have more than one bot."
Chat ID:
  description: "The pre-authorized chat ID where the message lives. Defaults to the bot's first allowed chat."
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `telegram_bot.remove_message_reaction`:

{% example %}
action: |
  action: telegram_bot.remove_message_reaction
  data:
    message_id: last
{% endexample %}

### Options in YAML

{% options_yaml %}
entity_id:
  description: "One or more Telegram notify entities that point at the bot and chat holding the message."
  required: false
  type: [string, list]
message_id:
  description: "The ID of the message to remove the reaction from. You can also use last to target the most recently sent message."
  required: true
  type: [integer, string]
config_entry_id:
  description: "The Telegram bot to use. Required if you have more than one bot."
  required: false
  type: string
chat_id:
  description: "The pre-authorized chat ID where the message lives. Defaults to the bot's first allowed chat."
  required: false
  type: [integer, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
