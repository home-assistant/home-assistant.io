---
description: Instructions on how to integrate OVHcloud AI Endpoints as a conversation agent and a speech-to-text service in Home Assistant.
ha_release: 2026.6
ha_domain: ovhcloud_ai_endpoints
related:
  - docs: /voice_control/voice_remote_expose_devices/
    title: Exposing entities to voice assistants
  - docs: /voice_control/assist_create_open_ai_personality/
    title: Create an AI personality
---

The **OVHcloud AI Endpoints** {% term integration %} adds a conversation agent and a {% term "speech-to-text" %} service powered by [OVHcloud AI Endpoints](https://endpoints.ai.cloud.ovh.net/) to Home Assistant.
OVHcloud AI Endpoints is a serverless inference platform that gives you access to a curated catalog of open-weight large language models hosted in Europe.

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

{% include integrations/option_flow.md %}

The integration supports adding one or more conversation agents as subentries. Each conversation agent is bound to a model from the OVHcloud AI Endpoints catalog. To add a conversation agent, go to {% my integrations title="**Settings** > **Devices & services**" %}, open the **OVHcloud AI Endpoints** integration, and select **Add conversation agent**.

A conversation agent has the following configuration options:

{% configuration_basic %}
Model:
  description: "The model used for the conversation agent. The list of available models is fetched directly from the OVHcloud AI Endpoints catalog. Refer to the [OVHcloud AI Endpoints documentation](https://endpoints.ai.cloud.ovh.net/) for details about each model."
Instructions:
  description: "Instructions for the AI on how it should respond to your requests. It is written using [Home Assistant Templating](/docs/templating/)."
AI tools:
  description: "**Device control** only accesses the entities you [expose](/voice_control/voice_remote_expose_devices/) to voice assistants. **Home Assistant** accesses everything and only works for administrators, not for voice satellites. For details, refer to [Sets of AI tools](/integrations/llm/#sets-of-ai-tools)."
{% endconfiguration_basic %}

### Adding a speech-to-text service

The integration also supports adding one or more speech-to-text services as subentries.
Each speech-to-text service is bound to a model from the OVHcloud AI Endpoints catalog, and turns what you say to a voice assistant into text.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select **OVHcloud AI Endpoints**.
2. Select **Add speech-to-text service**.
3. Select a **Model**.
4. Optional: enter **Instructions**, such as the names of your rooms and devices.
5. Select **Submit**.
   - Result: The speech-to-text service is added, with the name of its model.

To use the speech-to-text service, select it in a voice assistant.
For the steps, refer to [Using speech-to-text in a voice assistant](#using-speech-to-text-in-a-voice-assistant).

### Speech-to-text service options

A speech-to-text service has the following configuration options:

{% configuration_basic %}
Model:
  description: "The model that turns your speech into text. The list shows the models of the OVHcloud AI Endpoints catalog that have `whisper` in their name. The default is `whisper-large-v3-turbo`. You can also enter the exact name of another speech-to-text model offered by OVHcloud AI Endpoints. A name you enter is not checked until the first transcription."
Instructions:
  description: "Optional text that is sent to the model as a prompt with each transcription. Use it to help the model, for example with the names of your rooms and devices. Write it in the language you speak to the assistant. Whisper models only use the end of a long prompt, so keep it short. Templates are not supported here."
{% endconfiguration_basic %}

A speech-to-text service has no language option.
It uses the language of the voice assistant.

### Changing a speech-to-text service

You can change the **Instructions** of a speech-to-text service, but not its model.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select **OVHcloud AI Endpoints**.
2. In the row of the speech-to-text service, select the cogwheel {% icon "mdi:cog-outline" %}.
3. Change the **Instructions**, and select **Submit**.

To use another model, add a new speech-to-text service with that model, as described in [Adding a speech-to-text service](#adding-a-speech-to-text-service).
Then select the new service in your voice assistant.

## Supported functionality

The integration provides a [conversation](/integrations/conversation/) entity for each configured conversation agent. You can use this entity to:

- Chat with the model through the Home Assistant interface.
- Use the model as a conversation agent in an [Assist pipeline](/integrations/assist_pipeline/).
- Trigger the model from automations and scripts with the `conversation.process` action.

The integration also provides a [speech-to-text](/integrations/stt/) entity for each speech-to-text service.
A voice assistant can use this entity to turn what you say into text.

### Assist pipeline

You can set up your OVHcloud AI Endpoints conversation agent in an [Assist pipeline](/integrations/assist_pipeline/), as described in the [voice guide](/voice_control/assist_create_open_ai_personality/). You can then chat through the Home Assistant web interface, or on [Android](/voice_control/android/) or [Apple](/voice_control/apple/) devices using the [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/), or by voice using an [Assist satellite](/integrations/assist_satellite/).

[Expose entities](/voice_control/voice_remote_expose_devices/) and configure aliases for the entities you want the model to control.

### Using speech-to-text in a voice assistant

A voice assistant uses your speech-to-text service when you select it as its speech-to-text engine.

Prerequisites:

- A speech-to-text service. For the steps, refer to [Adding a speech-to-text service](#adding-a-speech-to-text-service).

To select the speech-to-text service in a voice assistant:

1. Go to {% my voice_assistants title="**Settings** > **Voice assistants**" %}, and select your assistant, or select **Add assistant**.
2. Under **Configuration**, make sure that **Language** is set to the language you speak.
   - The speech-to-text service transcribes this language. It must be one of the supported languages listed below.
3. Under **Speech-to-text**, select your speech-to-text service.
   - By default, it has the name of its model.
   - If you can't select it, the language of the assistant isn't one of the supported languages.
   - The **Language** in this section is set to the matching language of the service.
4. Select **Update**, or **Create** for a new assistant.

{% details "Supported languages" %}

- Afrikaans
- Arabic
- Armenian
- Azerbaijani
- Belarusian
- Bosnian
- Bulgarian
- Catalan
- Chinese (Mandarin)
- Croatian
- Czech
- Danish
- Dutch
- English
- Estonian
- Filipino (Tagalog)
- Finnish
- French
- Galician
- German
- Greek
- Hebrew
- Hindi
- Hungarian
- Icelandic
- Indonesian
- Italian
- Japanese
- Kannada
- Kazakh
- Korean
- Latvian
- Lithuanian
- Macedonian
- Malay
- Maori
- Marathi
- Nepali
- Norwegian
- Persian
- Polish
- Portuguese
- Romanian
- Russian
- Serbian
- Slovak
- Slovenian
- Spanish
- Swahili
- Swedish
- Tamil
- Thai
- Turkish
- Ukrainian
- Urdu
- Vietnamese
- Welsh

{% enddetails %}

## Known limitations

- For conversation agents, only models that support the OpenAI-compatible chat completions API of OVHcloud AI Endpoints can be used.
- For speech-to-text services, only models that support the OpenAI-compatible audio transcription API of OVHcloud AI Endpoints can be used.
- Tool calling is required for the **AI tools** setting to work. If the selected model does not support tool calling, the agent will still answer questions but won't be able to control your devices.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
