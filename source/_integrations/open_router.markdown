---
description: Instructions on how to integrate OpenRouter as a conversation agent, AI task, and AI task evaluation service
ha_release: 2025.8
ha_domain: open_router
---

The [OpenRouter](https://openrouter.ai/) {% term integration %} allows you to use the OpenRouter API for conversation agents, AI tasks, and AI task evaluation in Home Assistant.

This integration provides a way to interact with a wide range of AI models available on OpenRouter, while billing is handled by OpenRouter.
You can even use your own third-party (like OpenAI) API key.

{% include integrations/config_flow.md %}

The integration provides the following types of subentries. Each type has its own button on the integration page, for example, **Add conversation agent**.

- [Conversation agent](/integrations/conversation/)
- [AI task](/integrations/ai_task/)
- AI task evaluation

## Generate an API Key

The API key is used to authenticate requests to OpenRouter. To generate an API key take the following steps:

- Log in to [OpenRouter](https://openrouter.ai/) or sign up for an account.
- Go to the **API Keys** section in your account settings.
- To generate a new key, select **Create API Key**.
- Give the key a name, and be sure to set up billing limits.

## Conversation agent options

When you add or reconfigure a conversation agent, you can set the following options. You can type in the model list to filter it:

{% configuration_basic %}
Model:
  description: The OpenRouter model the agent uses. See the [OpenRouter models](https://openrouter.ai/models) page for details.
Instructions:
  description: Instructions for the AI on how it should respond to your requests. It is written using [Home Assistant Templating](/docs/templating/).
AI tools:
  description: "**Device control** only accesses the entities you [expose](/voice_control/voice_remote_expose_devices/) to voice assistants. **Home Assistant** accesses everything and only works for administrators, not for voice satellites. For details, refer to [Sets of AI tools](/integrations/llm/#sets-of-ai-tools)."
Reasoning:
  description: "Whether the model reasons before it answers, and how much. **Auto** (the default) uses the model's own default. **Off** turns reasoning off, which usually makes answers faster. **On** turns reasoning on at the model's default level. **Minimal**, **Low**, **Medium**, **High**, **X-High**, and **Max** set the reasoning effort: higher levels can improve answers to complex requests, but take longer and cost more. Not every model supports every setting. Models without reasoning support only accept **Auto**, models that always reason cannot be set to **Off**, and only the effort levels a model offers are accepted. Routers such as **Auto Router** accept every setting except **Off**. If the model does not support your choice, an error is shown when you save. See [reasoning tokens](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens) for details."
{% endconfiguration_basic %}

## Adding an AI task evaluation

An AI task evaluation answers questions about text, structured data, or images. Use it with the [`ai_task.evaluate`](/actions/ai_task.evaluate/) action. The action uses the model configured in the selected evaluation subentry.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select your OpenRouter entry.
2. Select **Add AI task evaluation**.
3. By default, only OpenRouter Decisions API models are listed. To also list chat models that support structured outputs, turn on **Show structured output models**.
4. Select a model. You can type in the model list to filter it.

Decision models use the [OpenRouter Decisions API](https://openrouter.ai/docs/guides/features/decisions). Chat models use structured outputs with a JSON schema. You can attach JPEG, PNG, WebP, and GIF images only when the selected model accepts image input. Other attachment types are rejected.

The evaluation appears as an AI task entity named after the model. To use it when an action does not set an entity, select it under **Decisions** in the [AI task](/integrations/ai_task/) settings. To change the model later, select the AI task evaluation and choose **Reconfigure AI task evaluation**.

## Supported functionality

### Generating data with AI

The OpenRouter integration allows you to generate data using AI models available on OpenRouter. To add an AI task, select **Add AI task** on the integration page and choose a model that supports structured outputs. You can type in the model list to filter it. You can use this functionality in automations, scripts, or directly in the Home Assistant UI.

### Generating images with AI

If you choose a model that can create images when you add an AI task, you can also use it to generate images. Use the [`ai_task.generate_image`](/actions/ai_task.generate_image/) action in your automations and scripts. Models that cannot create images only support generating data.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
