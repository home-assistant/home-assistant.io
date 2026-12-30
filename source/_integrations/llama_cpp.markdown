---
description: Instructions on how to integrate llama.cpp (and other OpenAI-compatible servers) as a conversation agent and to generate data with AI tasks.
ha_release: 2026.8
ha_domain: llama_cpp
related:
  - docs: /integrations/ai_task/
    title: AI Task
  - docs: /voice_control/voice_remote_expose_devices/
    title: Exposing entities to voice assistants
  - docs: /voice_control/assist_create_open_ai_personality/
    title: Create an AI personality
---

The **llama.cpp** {% term integration %} allows you to use a local or remote server that implements the OpenAI-compatible chat completions API as a conversation agent in Home Assistant. You can also use it to generate data with [AI tasks](/integrations/ai_task/) in your automations and scripts.

This integration lets you connect with self-hosted models running on servers such as llama.cpp, llama-cpp-python, vLLM, DeepSeek, or other compatible API backends.

{% note %}
If you are using Ollama, you should prefer the official [Ollama](/integrations/ollama/) integration.
{% endnote %}

{% note %}
If you are using OpenRouter, you should prefer the official [OpenRouter](/integrations/open_router/) integration.
{% endnote %}

Controlling Home Assistant is done by providing the AI access to the **Device control** set of tools. You can control what devices and entities it can access from the {% my voice_assistants title="exposed entities page" %}. The AI can provide you information about your devices and control them.

When you talk to a llama.cpp conversation agent through an {% term assistant %}, Home Assistant first checks your [sentence triggers](/triggers/conversation/). If one of them matches, the sentence trigger answers, and the conversation agent doesn't get the sentence. Sentence triggers don't run when you call the conversation agent directly, for example with the `conversation.process` action. They also don't run when you answer a follow-up question from the conversation agent.

## Prerequisites

This integration requires an external server running an OpenAI-compatible API. Standard examples of compatible servers and their typical URLs include:

- **llama.cpp**: Running on `http://localhost:8080/v1` or another port of your choosing. See the [llama.cpp quick start guide](https://github.com/ggml-org/llama.cpp/tree/master#quick-start) for more details.
- **llama-cpp-python**: Running on `http://localhost:8000/v1` or another port of your choosing. See the [llama-cpp-python installation guide](https://llama-cpp-python.readthedocs.io/en/latest/#installation) for more details.
- **vLLM**: Running on `http://localhost:8000/v1` or another port of your choosing. See the [vLLM installation guide](https://docs.vllm.ai/en/latest/getting_started/installation/) for more details.
- **LM Studio**: Running on `http://localhost:1234/v1` after you start the server in LM Studio. If Home Assistant runs on another device, turn on **Serve on Local Network** in LM Studio and use the IP address of that computer instead of `localhost`. See the [LM Studio OpenAI compatibility guide](https://lmstudio.ai/docs/developer/openai-compat) for more details.
- **DeepSeek**: Using the cloud API URL `https://api.deepseek.com`.

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "The base URL of your running OpenAI-compatible server. For example, `http://localhost:8080/v1`."
API key:
  description: "The API key to use when connecting to the server. This is optional if your server does not require authentication."
{% endconfiguration_basic %}

Once the connection is established, you will be prompted to select the chat model to use.

{% include integrations/option_flow.md %}

The integration provides the following types of subentries:

- [Conversation](/integrations/conversation/)
- [AI Task](/integrations/ai_task/)

When you set up the integration, it adds a conversation agent and an AI task, both using the chat model you selected. The AI task is named after the model, followed by **AI task**.

To add another conversation agent or AI task:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **llama.cpp** integration.
2. Select **Add conversation agent** or **Add AI task**.

The conversation agent has the following configuration options:

{% configuration_basic %}
Instructions:
  description: "Instructions for the AI on how it should respond to your requests. It is written using [Home Assistant Templating](/docs/templating/)."
AI tools:
  description: "**Device control** only accesses the entities you [expose](/voice_control/voice_remote_expose_devices/) to voice assistants. **Home Assistant** accesses everything and only works for administrators, not for voice satellites. For details, refer to [Sets of AI tools](/integrations/llm/#sets-of-ai-tools)."
Recommended model settings:
  description: "Select whether to use recommended model settings. If enabled, default values are used for max tokens, temperature, and top P."
{% endconfiguration_basic %}

The AI task has the same options, except **Instructions** and **AI tools**. The automation or script that runs the task provides the instructions.

If you choose not to use the recommended settings, you can configure the following options for both the conversation agent and the AI task:

{% configuration_basic %}
Model:
  description: "The language model used for text generation."
Maximum tokens to return in response:
  description: "The maximum number of tokens that the AI model should generate in its completion of the prompt."
Temperature:
  description: "A value that determines the level of creativity and risk-taking the model should use when generating text. A higher temperature means the model is more likely to generate unexpected results, while a lower temperature results in more deterministic results."
Top P:
  description: "An alternative to temperature, top P determines the proportion of the most likely word choices the model should consider when generating text."
{% endconfiguration_basic %}

## Supported functionality

The **llama.cpp** integration provides the following entities:

- **Conversation agent**: A conversation agent that can handle text-based queries, respond to requests, and control Home Assistant devices when configured to do so
- **AI task**: An AI task entity that generates data for your automations and scripts

### Generating data with AI

Use the [`ai_task.generate_data`](/actions/ai_task.generate_data/) action in your automations and scripts to generate text or structured data. You can also attach images, such as a camera snapshot. This only works if the model on your server supports image input.

## Known limitations

This integration requires an external server that implements the OpenAI-compatible chat completions API. Features that depend on specific proprietary API properties (such as billing or usage tracking) are not supported.

The AI task has the following limitations:

- It only accepts image attachments. Other files, such as PDF documents, cause the action to fail with an error.
- It cannot generate images.

## Troubleshooting

### Cannot connect to the server

#### Symptom: Connection failed or timed out during setup

When configuring the integration, you receive a connection error.

#### Resolution

To resolve this issue, try the following steps:

1. Confirm the server is running and reachable from the Home Assistant host.
2. Verify that the URL contains the correct protocol (HTTP or HTTPS), hostname, port, and path (such as `/v1`).
3. Ensure any firewall or network settings do not block connections between Home Assistant and the server.
4. If authentication is required, verify that the API key is correct.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
