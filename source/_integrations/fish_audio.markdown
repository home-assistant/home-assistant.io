---
description: Instructions on how to set up Fish Audio integration with Home Assistant.
ha_release: 2026.1
ha_domain: fish_audio
---

The **Fish Audio** {% term integration %} brings high-quality voice cloning and a wide variety of public voices to Home Assistant. It provides a text-to-speech (<abbr title="text-to-speech">TTS</abbr>) service, allowing you to create expressive, human-like speech.

## Prerequisites

- A [Fish Audio](https://fish.audio) account is required.
- You will need an API key, which you can create from your [Fish Audio API keys dashboard](https://fish.audio/app/api-keys).
- Your Home Assistant instance must have internet access to reach the Fish Audio API.

{% include integrations/config_flow.md %}

The setup is a two-step process. First, you configure the integration with your API key, and then you can add one or more voices.

### Initial setup

You will be asked for your [Fish Audio](https://fish.audio) API key. After you provide it, the integration will be added.

### Adding a voice

To add a text-to-speech (TTS) voice, select the **Add TTS voice** button on the integration card. You can repeat this process to add multiple voices.

First, choose how to find the voice:

- **Search Fish Audio voices**: Filter Fish Audio's voices by name or language, or show only your private, cloned voices.
  Then pick a voice from the results.
- **Enter a voice ID**: Enter the ID of a specific voice, shown on the voice's page on [fish.audio](https://fish.audio).
  The ID is checked with Fish Audio before you continue, and the voice's name is filled in for you.

Then configure the voice:

{% configuration_basic %}
Voice:
  description: "The voice to use. You can also type a voice ID here; it is checked with Fish Audio in the same way."
AI voice model:
  description: "The model that generates the audio. The default for new voices is `s3-pro`. See [Models](#models)."
Latency mode:
  description: "Choose between `normal` (better quality) and `balanced` (lower latency)."
Speech speed:
  description: "How fast the voice speaks, from `0.5` (slower) to `2.0` (faster). The default is `1.0`. This setting is stored per voice, so it also applies when you use that voice in Assist pipelines."
Name:
  description: "The name for the TTS entity that will be created."
{% endconfiguration_basic %}

Each voice you add creates a new TTS entity.
The voice's device page shows the Fish Audio voice ID as its model ID.

### Changing a voice

To change a voice's model, latency, speed, or name, select **Reconfigure** for the voice on the Fish Audio integration page.
This opens the voice's settings directly.
To switch to a different Fish Audio voice, select **Search for a different voice** and submit the form.

### Models

- `s3-pro`: Recommended, and the default for new voices.
- `s3-pro-free`: The free tier of S3 Pro. It needs no credit, but has a fair-use limit and can take many seconds to start speaking.
- `drama-3`: An expressive model that can be directed. It is billed by text size.
- `s2.1-pro` and `s2-pro`: Legacy models.
- `s1`: Deprecated. Fish Audio retires it on 31 December 2026.

For current details and prices, see [Fish Audio's model documentation](https://docs.fish.audio).

Fish Audio replaced `s2.1-pro-free` with `s3-pro-free`.
Voices that used `s2.1-pro-free` are moved to `s3-pro-free` automatically.
Voices saved with a model Fish Audio no longer offers, such as `speech-1.6`, keep that model until you choose a different one.

### Language and accents

Fish Audio determines the spoken language based on the input text, not a fixed language setting for the voice. This means you can give English text to a Spanish voice, and it will speak English with a Spanish accent. Similarly, providing Spanish text to an English voice will result in Spanish spoken with an English accent.

Currently supported languages include:

- Arabic
- Chinese
- English
- French
- German
- Japanese
- Korean
- Spanish
- Any: Selecting **Any** allows Fish Audio to automatically determine the spoken language based on the input text, enabling the cross-language accent behavior described above.

## Text-to-speech (TTS)

The `tts.speak` service allows you to use Fish Audio voices in your automations and scripts. Select the `tts.fish_audio` entity, choose a media player, and enter your message.

Example of a `tts.speak` action in YAML:

```yaml
actions:
  - action: tts.speak
    target:
      entity_id: tts.fish_audio
    data:
      media_player_entity_id: media_player.living_room_speaker
      message: "Hello, this is a test of my new voice!"
      options:
        voice_id: "802e3bc2b27e49c2995d23ef70e6ac89"
        backend: "s3-pro"
        latency: "normal"
        speed: 1.15
```

The `backend` option must be one of the models listed under [Models](#models).
Fish Audio would otherwise use a different model without reporting an error, so Home Assistant rejects an unknown model instead.

### Using in Assist pipelines

The TTS entities you create can be set as the voice for your Assist pipelines. This allows your voice assistant to respond using the high-quality Fish Audio voices.

To configure this:

1. Go to {% my voice_assistants title="**Settings** > **Voice assistants**" %}.
2. Select the assistant you want to configure.
3. In the **Text-to-speech** section, choose one of your created voices from the dropdown menu.

Your assistant will now use the voice and settings you configured for its spoken responses.

When a conversation agent streams its response, Fish Audio starts speaking while the response is still being written.
The text is sent in groups of whole words, and each finished sentence is spoken right away.

### Using with Large Language Models (LLMs)

Fish Audio's models can produce highly expressive speech by using special markers for emotion and tone.
To leverage this with a Large Language Model (LLM), you can add instructions to your prompt that guide the LLM to generate these markers in its response.
For the markers each model supports and more advanced examples, refer to the [emotion control documentation](https://docs.fish.audio/developer-guide/core-features/emotions) to help you craft the perfect prompt for your needs.

For example, you could combine your main request with a set of instructions for the LLM like this:

**Prompt:**

> Announce that the house is now in movie mode. The lights are dimmed and the blinds are closed.

**Instructions for the LLM:**

```text
Apply emotion control by inserting markers before text.

- Use emotion markers: (angry), (sad), (excited), (surprised), (sarcastic),
  (joyful), (empathetic)
- Use tone markers: (in a hurry tone), (shouting), (screaming), (whispering),
  (soft tone)
- Use special markers: (laughing), (chuckling), (sobbing), (sighing), (panting),
  (crowd laughing)
- Optionally add onomatopoeia with markers, for example: "Ha,ha,ha" for
  laughter.
- Place markers immediately before the dialogue they modify.
- Default to neutral if no marker is specified.
```

The LLM might then generate a response like this:

`(soft tone) Movie mode has been activated. The lights are dimmed, and the blinds are closed. (empathetic) Enjoy the show.`

## Known limitations

- To stay within Fish Audio's limit on concurrent requests per account, the integration makes at most three requests at a time per account.
  Further messages wait until one finishes.
- If a streamed response stops arriving for 5 minutes after speech has started, for example because the conversation agent failed, the speech ends.

## Troubleshooting

{% details "Home Assistant asks you to re-authenticate Fish Audio" %}

### Symptom: A notification asks you to re-authenticate Fish Audio

Home Assistant shows a notification asking you to re-authenticate the Fish Audio integration, and speech fails.

#### Description

Fish Audio rejected the API key, for example because the key was deleted in your Fish Audio account.

#### Resolution

1. Create a new key in your [Fish Audio API keys dashboard](https://fish.audio/app/api-keys).
2. Select the notification and enter the new key.

Your voices are kept.

{% enddetails %}

{% details "Speech fails with \"Fish Audio account has insufficient credits\"" %}

### Symptom: "Fish Audio account has insufficient credits"

Speech fails, and the error says "Fish Audio account has insufficient credits".

#### Description

Your Fish Audio account has no credit left for the selected model.

#### Resolution

Add credit on the [Fish Audio billing page](https://fish.audio/app/billing/), or [change the voice](#changing-a-voice) to the `s3-pro-free` model.

{% enddetails %}

{% details "Speech fails with \"Rate limited by Fish Audio\"" %}

### Symptom: "Rate limited by Fish Audio"

Speech fails, and the error says "Rate limited by Fish Audio".

#### Description

Your Fish Audio account sent too many requests at once or in a short time.
Other apps using the same account count toward the limit.

#### Resolution

Wait a moment and try again.

{% enddetails %}

{% details "No private voices appear" %}

### Symptom: "No private voices available"

When trying to add a voice with the **Show only my private voices** option enabled, your cloned voices do not appear in the voice selection list.

#### Description

This means the private voices you created in your Fish Audio account are not yet available via the API, or they haven't been created yet.

#### Resolution

To resolve this issue, try the following steps:

1. Make sure you have created cloned voices in your [Fish Audio account](https://fish.audio/app/my-voices/).
2. Make sure the voices are fully processed and ready to use.
3. Wait a few minutes for new voices to become available via the API after creation.

You can also add a private voice directly with **Enter a voice ID**.

{% enddetails %}

{% details "TTS entity shows up as double named" %}

### Symptom: The entity name is shown twice

If a TTS entity is named "Adam", it might show up as "Adam Adam" in the interface, for example in the text-to-speech selector of a voice assistant.

#### Description

This is currently a known issue.
It only affects how the name is displayed; the voice works normally.

#### Resolution

There is currently no workaround.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
