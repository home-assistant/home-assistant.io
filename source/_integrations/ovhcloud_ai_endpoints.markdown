---
description: Instructions on how to use OVHcloud AI Endpoints for conversation agents and AI tasks in Home Assistant.
ha_release: 2026.6
ha_domain: ovhcloud_ai_endpoints
related:
  - docs: /integrations/ai_task/
    title: AI Task
  - docs: /voice_control/voice_remote_expose_devices/
    title: Exposing entities to voice assistants
  - docs: /voice_control/assist_create_open_ai_personality/
    title: Create an AI personality
---

The **OVHcloud AI Endpoints** {% term integration %} adds conversation agents and [AI tasks](/integrations/ai_task/) powered by [OVHcloud AI Endpoints](https://endpoints.ai.cloud.ovh.net/) to Home Assistant. OVHcloud AI Endpoints is a serverless inference platform that gives you access to a curated catalog of open-weight large language models hosted in Europe.

Controlling Home Assistant is done by providing the AI access to the **Device control** set of tools. You can control what devices and entities it can access from the {% my voice_assistants title="exposed entities page" %}. The AI can provide you with information about your devices and control them.

When you talk to an OVHcloud AI Endpoints conversation agent through an {% term assistant %}, Home Assistant first checks your [sentence triggers](/triggers/conversation/). If one of them matches, the sentence trigger answers, and the conversation agent doesn't get the sentence. Sentence triggers don't run when you call the conversation agent directly, for example with the `conversation.process` action. They also don't run when you answer a follow-up question from the conversation agent.

This integration is useful if you want to keep your conversation data within a European cloud provider, or if you want to use a specific open-weight model from the OVHcloud AI Endpoints catalog.

## Prerequisites

- You need an [OVHcloud account](https://www.ovhcloud.com/) with access to the AI Endpoints product.
- This is a paid service. Monitor your usage and costs in the [OVHcloud Control Panel](https://manager.eu.ovhcloud.com/) to avoid unwanted charges.

### Generating an API key

The API key is used to authenticate requests to OVHcloud AI Endpoints. To generate an API key, follow the [official guide](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started).

The guide includes the following steps:

1. Log in to the [OVHcloud Control Panel](https://manager.eu.ovhcloud.com/#/hub/).
2. Go to the **Public Cloud** section and select your project or create a new one.
3. In the left menu, under **AI & Machine Learning**, select **AI Endpoints**.
4. Open the **API keys** tab and create a new API key.
5. Copy the generated key. You'll use it to configure the integration.

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "API key from OVHcloud AI Endpoints used to authenticate requests."
{% endconfiguration_basic %}

To change the API key later, go to {% my integrations title="**Settings** > **Devices & services**" %}, select the three dots {% icon "mdi:dots-vertical" %} menu on the **OVHcloud AI Endpoints** integration, and select **Reconfigure**.

## Configuration options

You can add conversation agents and AI tasks to the integration. Each one uses a model from your OVHcloud AI Endpoints catalog.

To add one, go to {% my integrations title="**Settings** > **Devices & services**" %}, open the **OVHcloud AI Endpoints** integration, and select **Add conversation agent** or **Add AI task**.
Select a model that supports chat completions.

{% configuration_basic %}
Model:
  description: "Required for conversation agents and AI tasks. Select a model from the OVHcloud AI Endpoints catalog. The list is not filtered by model capabilities. Select a model that supports chat completions. For details about a model, refer to the [OVHcloud AI Endpoints documentation](https://endpoints.ai.cloud.ovh.net/)."
Instructions:
  description: "Conversation agents only. Instructions for how the agent should respond to your requests. The field uses [Home Assistant templating](/docs/templating/) and defaults to Home Assistant's standard instruction template."
AI tools:
  description: "Conversation agents only. Select the Home Assistant APIs the agent can use. **Device control** is selected by default. It only accesses entities you [expose](/voice_control/voice_remote_expose_devices/) to voice assistants. **Home Assistant** can access all entities and is available only to administrators, not voice satellites. The selected model must support tool calling to use AI tools. For details, refer to [Sets of AI tools](/integrations/llm/#sets-of-ai-tools)."
{% endconfiguration_basic %}

To change the **Instructions** or **AI tools** settings later, select **Reconfigure conversation agent** {% icon "mdi:cog-outline" %} in the row of the conversation agent.
AI tasks can't be reconfigured after they are added.

You can't change the model of an existing conversation agent or AI task.
To use another model, add a new conversation agent or AI task and select that model.

## Supported functionality

### Conversation

The integration provides a [conversation](/integrations/conversation/) entity for each configured conversation agent. You can use this entity to:

- Chat with the model through the Home Assistant interface.
- Use the model as a conversation agent in an [Assist pipeline](/integrations/assist_pipeline/).
- Trigger the model from automations and scripts with the `conversation.process` action.

### AI Task

The integration provides an [AI task](/integrations/ai_task/) entity for each configured AI task. You can use this entity to:

- Generate text or structured data with the [Generate data](/actions/ai_task.generate_data/) action in automations and scripts.
- Select it as the preferred data generation task for AI suggestions in Home Assistant. For details, refer to [AI Task](/integrations/ai_task/).

### Assist pipeline

You can set up your OVHcloud AI Endpoints conversation agent in an [Assist pipeline](/integrations/assist_pipeline/), as described in the [voice guide](/voice_control/assist_create_open_ai_personality/). You can then chat through the Home Assistant web interface, or on [Android](/voice_control/android/) or [Apple](/voice_control/apple/) devices using the [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/), or by voice using an [Assist satellite](/integrations/assist_satellite/).

[Expose entities](/voice_control/voice_remote_expose_devices/) and configure aliases for the entities you want the model to control.

## Known limitations

- Only models that support the OpenAI-compatible chat completions API of OVHcloud AI Endpoints can be used.
- Tool calling is required for the **AI tools** setting to work. If the selected model does not support tool calling, the agent will still answer questions but won't be able to control your devices.
- AI tasks do not support attachments, image generation, or decisions.
- Structured data generation in AI tasks requires a model that supports the requested response format.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
