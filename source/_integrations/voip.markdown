---
description: Voice over IP
ha_release: '2023.5'
ha_domain: voip
---

The **VoIP** {% term integration %} enables users to talk to [Assist](/voice_control/) using an analog phone and a VoIP adapter. Currently, the system works with the [Grandstream HT801](https://www.amazon.com/dp/B06XW1BQHC). See [the tutorial](/voice_control/worlds-most-private-voice-assistant) for detailed instructions.

As an alternative, the [Grandstream HT802](https://www.amazon.com/Grandstream-GS-HT802-Analog-Telephone-Adapter/dp/B01JH7MYKA/) can be used, which is basically the same as the previously mentioned HT801, but has two phone ports, of which Home Assistant currently support using only one of them.

Also, the Grandstream HT812 has been reported to work. Home Assistant supports using only one of the two phone ports.

If you are running Home Assistant on a machine with other VoIP software, you can configure the port the **VoIP** {%term integration %} listens on in the configuration. For outgoing calls, you can specify a **SIP user** value that will be sent to the phone in the **From** header, if required.

<p class='img'>
  <img src="/images/integrations/voip/voip_adapter.png" />
  Connecting a phone to Home Assistant requires an adapter.
</p>

{% include integrations/config_flow.md %}

## Configure a greeting for incoming calls

You can set a personalized greeting for the assistant assigned to your VoIP device.

1. Go to **Settings** > **Voice assistants** and select your assistant.
2. In the **Configuration** section, enter a message in **Greeting**.
   - Use up to 255 characters.
   - Leave the field blank to keep the default behavior.
3. Select **Update**.

When you call an assistant with a text-to-speech engine configured, Home Assistant speaks the greeting once using the selected voice, then listens for your first request. Without a text-to-speech engine, the call proceeds directly to listening. The greeting also appears at the start of a new conversation in the web Assist chat. Existing feedback tones and outgoing announcements are unchanged.
