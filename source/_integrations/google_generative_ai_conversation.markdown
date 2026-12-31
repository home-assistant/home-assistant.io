---
description: Instructions on how to integrate Google Gemini as a conversation agent, AI task, AI task evaluation, speech-to-text, and text-to-speech service
ha_release: 2023.6
ha_domain: google_generative_ai_conversation
related:
  - docs: /integrations/ai_task/
    title: AI Task
  - docs: /voice_control/voice_remote_expose_devices/
    title: Exposing entities to voice assistants
  - docs: /voice_control/assist_create_open_ai_personality/
    title: Create an AI personality
  - url: https://aistudio.google.com/app/apikey
    title: Google Gemini API key
  - url: https://ai.google.dev/
    title: Google AI
---

The **Google Gemini** {% term integration %} adds a conversation agent, [AI task](/integrations/ai_task/), AI task evaluation, speech-to-text, and text-to-speech entities powered by [Google Gemini](https://ai.google.dev/) to Home Assistant.
The conversation agent can optionally be allowed to control Home Assistant.

Controlling Home Assistant is done by providing the AI access to the **Device control** set of tools. You can control what devices and entities it can access from the {% my voice_assistants title="exposed entities page" %}. The AI can provide you information about your devices and control them.

When you talk to a Google Gemini conversation agent through an {% term assistant %}, Home Assistant first checks your [sentence triggers](/triggers/conversation/). If one of them matches, the sentence trigger answers, and the conversation agent doesn't get the sentence. Sentence triggers don't run when you call the conversation agent directly, for example with the `conversation.process` action. They also don't run when you answer a follow-up question from the conversation agent.

This integration requires an API key to use, [which you can generate here](https://aistudio.google.com/app/apikey), and to be in one of the [available regions](https://ai.google.dev/gemini-api/docs/available-regions).

{% include integrations/config_flow.md %}

## Generate an API Key

The API key is used to authenticate requests to the Google Gemini API. To generate an API key take the following steps:

- Visit the [API Keys page](https://aistudio.google.com/app/apikey) to retrieve the API key you'll use to configure the integration.

On the same page, you can see your plan: *free of charge* if the associated Google Cloud project doesn't have billing, or *pay-as-you-go* if the associated Google Cloud project has billing enabled.
Comparison of the plans is available [at this pricing page](https://ai.google.dev/pricing). The major differences include: the free of charge plan is rate limited, and free prompts/responses are used for product improvement.

{% include integrations/option_flow.md %}

{% configuration_basic %}
Instructions:
  description: Instructions for the AI on how it should respond to your requests. It is written using [Home Assistant Templating](/docs/templating/).
AI tools:
  description: "**Device control** only accesses the entities you [expose](/voice_control/voice_remote_expose_devices/) to voice assistants. **Home Assistant** accesses everything and only works for administrators, not for voice satellites. For details, refer to [Sets of AI tools](/integrations/llm/#sets-of-ai-tools)."
Recommended settings:
  description: If enabled, the recommended model and settings are chosen.
{% endconfiguration_basic %}

If you choose to not use the recommended settings, you can configure the following options:

{% configuration_basic %}
Model:
  description: Model used to generate response.
Temperature:
  description: Creativity allowed in the responses for models that support custom sampling. Higher values produce a more random and varied response.
Top P:
  description: Probability threshold for top-p sampling. This setting applies only to models that support custom sampling.
Top K:
  description: Number of top-scored tokens to consider during generation. This setting applies only to models that support custom sampling.
Maximum Tokens to Return in Response:
  description: The maximum number of words or "tokens" that the AI model should generate.
Thinking budget:
  description: The token budget for internal reasoning before the model generates a response (Gemini 2.5 models only). Set this to `-1` to let the model decide automatically, `0` to disable reasoning (not available for Gemini 2.5 Pro), or a positive number for a custom budget.
Thinking level:
  description: The level of internal reasoning for Gemini 3 and later text models, including the latest text aliases. You can select **Minimal**, **Auto**, **Low**, **Medium**, or **High**. **Minimal** is unavailable on Pro models, the latest text aliases, and Gemini 3.6 and later models, except Gemini 3.6 Flash (not Flash-Lite). If your selected level is unsupported, the integration uses the model default and keeps your saved choice. For example, Gemini 3.8 uses the model default when you select **Minimal**. Gemini 2.5 models use the thinking budget instead.
Safety settings:
  description: Thresholds for different [harmful categories](https://ai.google.dev/gemini-api/docs/safety-settings).
Enable Google Search tool:
  description: Enables the model to [query Google Search](https://ai.google.dev/gemini-api/docs/grounding). This can only be enabled when nothing is selected in **AI tools**. See below for a workaround to use it with **Device control**.
{% endconfiguration_basic %}

Temperature, top-p, and top-k apply to Gemini models with numeric versions before 3.6, except Gemini 3.5 Flash-Lite and Gemini 3.5 Transcribe. They also apply to Gemini Robotics-ER 1.6 and non-Gemini models. For other Gemini models, including the latest text aliases, the integration omits these settings from requests and uses the model defaults. Your saved values remain available when you switch back to a model that supports custom sampling. An unrecognized older Gemini model may use its defaults instead of your saved values.

For text-to-speech, the same model-specific behavior applies to temperature. Thinking settings apply to supported text models. Switching models keeps your saved settings, while selecting the recommended settings resets the configurable options.

### AI task evaluation options

During setup, Home Assistant creates a default **Google AI Evaluation** entity (`ai_task.google_ai_evaluation`).
**AI task evaluation** entries only have the following options and do not use **Recommended model settings**, **Instructions**, **AI tools**, sampling, token, thinking, or safety settings:

{% configuration_basic %}
Name:
  description: The name of the evaluation entity. Only shown when adding a new **AI task evaluation** entry. The default is `Google AI Evaluation`.
Model:
  description: The decision model used to evaluate questions. Home Assistant lists available models from the Google Gemini API that support `createDecision`. The default is `gemini-decision-2` (`models/gemini-decision-2`), and you can also enter a custom model name with or without the `models/` prefix.
{% endconfiguration_basic %}

## Supported functionality

### Sensors

Each conversation agent, live voice agent, AI task, AI task evaluation, speech-to-text, and text-to-speech subentry has the following sensors. They count the tokens that Google reports for its requests, so that you can follow your usage in Home Assistant, for example on a statistics card or in an automation.

- **Input tokens**
  - **Description**: Total number of tokens sent to the model. This includes tokens read from the cache and server-side tool results (such as Google Search grounding).
- **Cached input tokens**
  - **Description**: Number of input tokens served from [context caching](https://ai.google.dev/gemini-api/docs/caching). They are part of **Input tokens**.
- **Output tokens**
  - **Description**: Number of tokens generated in the model's response.
- **Thought tokens**
  - **Description**: Number of tokens the model used for internal reasoning ([thinking](https://ai.google.dev/gemini-api/docs/thinking)). They are not included in **Output tokens**.

All of these sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). A sensor counts from the moment you enable it, and keeps its value when Home Assistant restarts. Requests made while the sensor was disabled are not counted.

The sensors count tokens only. They don't calculate costs, because the price depends on the model and the service tier. To see what you are charged, check [Google AI Studio](https://aistudio.google.com/spend).

## AI task evaluation

**Google Gemini** provides **AI task evaluation** entities powered by the Google Gemini Decisions API for the [Evaluate](/actions/ai_task.evaluate/) (`ai_task.evaluate`) action.
They support `noul`, `choice`, and `score` questions.
Evaluation entities cannot generate data or images; use an **AI task** entity for those actions.

To add another evaluation entity, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **Google Gemini**, and select **Add AI task evaluation**.
To change the model of an existing evaluation entity, select **Reconfigure AI task evaluation** on that entry.

### Choosing a preferred evaluation entity

To use a Google Gemini evaluation entity when an action does not specify one:

1. Go to {% my config_ai title="**Settings** > **System** > **AI**" %}.
2. Under **Decisions**, select your **Google AI Evaluation** entity (or another **AI task evaluation** entity you added).
3. Select **Save**.

### Supported attachments

You can attach files alongside or instead of text or structured data in **State**.
Home Assistant strips MIME type parameters, normalizes common MIME type aliases, and passes image, audio, video, and other attachments (as documents) to the Google Gemini Decisions API.
Unsupported file types are rejected by the Gemini API.
Attachments are sent inline with the request and can be at most 75 MB combined per evaluation.

Normalized MIME type aliases:

- `image/jpg` to `image/jpeg`
- `audio/x-wav`, `audio/wave`, and `audio/vnd.wave` to `audio/wav`
- `audio/mp4` to `audio/m4a`
- `video/quicktime` to `video/mov`

Commonly supported attachment formats include:

- **Images**: PNG, JPEG, WebP, HEIC, HEIF, GIF, BMP, and TIFF
- **Audio**: WAV, MP3, AIFF, AAC, OGG, FLAC, MPEG, M4A, L16, Opus, A-law, mu-law, and WebM
- **Video**: MP4, MPEG, MPG, MOV, AVI, FLV, WebM, WMV, and 3GPP
- **Documents**: PDF, CSV, Microsoft Word (`.doc`, `.docx`, `.dotx`), Microsoft Excel (`.xls`, `.xlsx`), Microsoft PowerPoint (`.ppt`, `.pptx`), and OpenDocument (`.odt`, `.ods`, `.odp`)

## Google Search

Due to an API limitation we cannot have the [Google Search tool](https://ai.google.dev/gemini-api/docs/grounding) together with other tools. Request fails with `400 INVALID_ARGUMENT. {'error': {'code': 400, 'message': 'Tool use with function calling is unsupported', 'status': 'INVALID_ARGUMENT'}}`.
But you can do the following workaround that exposes a script to voice assistants. The script calls a Google Gemini Conversation that only has the Google Search tool enabled.

{% details "Workaround for Google Search tool" %}

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select **Google Gemini**.
2. Select **Add conversation agent**.
3. Under **AI tools**, clear **Device control** and any other selected sets of AI tools.
4. Clear **Recommended model settings**.
   - Result: More options appear.
5. Select **Enable Google Search tool**.
6. Increase **Maximum tokens to return in response**.
7. Select **Submit**.
8. Go to {% my scripts title="**Settings** > **Automations & scenes** > **Scripts**" %}, and select **Create script** > **Create new script**.
9. Select **Menu** {% icon "mdi:dots-vertical" %} > **Edit in YAML**, and enter the following. Change `conversation.google_generative_ai_2` to the entity ID of the conversation agent you added in step 2:

    ```yaml
    sequence:
      - action: conversation.process
        metadata: {}
        data:
          agent_id: conversation.google_generative_ai_2
          text: "{{ query }}"
        response_variable: result
      - variables:
          result:
            response: "{{ result.response.speech.plain.speech }}"
      - stop: ""
        response_variable: result
    alias: "Assist: Search Google"
    description: >-
      Uses Google Search to answer questions that are completely unrelated to
      the smart home, and focus on current events or information in real time,
      such as the current president, last night's game results, or release
      dates.
    fields:
      query:
        selector:
          text: null
        name: Query
        description: The query to search Google for
        required: true
    ```

10. Select **Save**.
11. Select **Menu** {% icon "mdi:dots-vertical" %} > **Settings** > **Voice assistants**.
12. Under **Expose**, turn on **Assist**.

{% enddetails %}

## Using Google Gemini text-to-speech in automations

The **Google Gemini** integration adds a text-to-speech entity. To play a spoken message from an automation or script, use the [**Speak**](/actions/tts.speak/) action and select your Google Gemini text-to-speech entity as the target.

To speak a message from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you are setting up a new automation, add a trigger in the **When** section. Scripts do not need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target**, select your Google Gemini text-to-speech entity.
6. From the actions shown for that target, select **Speak**. To choose a Gemini voice, set `voice` in **Options**. For supported options, see [Google Gemini text-to-speech action options](#google-gemini-text-to-speech-action-options).
7. Select the **Media player entity** to play the message on, set the **Message**, and set any other options you want to use.
8. Select **Save**.

{% details "Example YAML configuration" %}

```yaml
action: tts.speak
target:
  entity_id: tts.google_ai_tts
data:
  media_player_entity_id: media_player.living_room
  message: "Say cheerfully: Have a wonderful day!"
  options:
    voice: achernar
```

{% enddetails %}

### Google Gemini text-to-speech action options

{% configuration %}
voice:
  description: "The voice name to use for the generated speech. The default is `zephyr`. For available voices, see the [Google AI speech generation documentation](https://ai.google.dev/gemini-api/docs/speech-generation#voices)."
  required: false
  type: string
{% endconfiguration %}

Google Gemini detects the input language automatically. For supported languages, see the [Google AI speech generation documentation](https://ai.google.dev/gemini-api/docs/speech-generation#languages).

## Talking to Super Mario

You can use Google Gemini to follow the [Super Mario voice assistant tutorial](/voice_control/assist_create_open_ai_personality/) and let him control devices in your home.

The tutorial uses OpenAI, but you can follow the same approach with the Google Gemini integration.

## Video tutorial

This video tutorial explains how Google Gemini can be set up, how you can send an AI-generated message to your smart speaker when you arrive home, and how you can analyze an image taken from your doorbell camera as soon as someone rings the doorbell.

<lite-youtube videoid="ivoYNd2vMR0" videotitle="AI in Home Assistant - A Complete Guide!" posterquality="maxresdefault"></lite-youtube>

## Troubleshooting

- To aid in diagnosing issues it may help to turn up verbose logging by adding these to your {% term "`configuration.yaml`" %}:

```yaml
logger:
  logs:
    homeassistant.components.conversation: debug
    homeassistant.components.conversation.chat_log: debug
    homeassistant.components.google_generative_ai_conversation: debug
```

## Removing the integration

{% include integrations/remove_device_service.md %}
