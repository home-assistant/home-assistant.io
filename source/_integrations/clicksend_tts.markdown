---
description: Instructions on how to add ClickSend text-to-speech (TTS) notifications to Home Assistant.
ha_release: 0.55
ha_domain: clicksend_tts
---

The **ClickSend TTS** {% term integration %} uses [ClickSend](https://clicksend.com) to deliver text-to-speech (TTS) notifications from Home Assistant.

After creating your account, you should now be able to obtain your `username` and `api_key` [here](https://dashboard.clicksend.com/account/subaccounts).

To add ClickSend to your installation, add the following to your Home Assistant {% term "`configuration.yaml`" %} file:

```yaml
notify:
  - platform: clicksend_tts
    username: CLICKSEND_USERNAME
    api_key: CLICKSEND_API_KEY
    recipient: PHONE_NO
```

{% configuration %}
name:
  description: "Setting the optional parameter name allows multiple notifiers to be created. The notifier will bind to the `notify.NOTIFIER_NAME` action."
  required: false
  default: clicksend_tts
  type: string
username:
  description: Your username (probably your email address).
  required: true
  type: string
api_key:
  description: Your API Key.
  required: true
  type: string
recipient:
  description: An [E.164](https://en.wikipedia.org/wiki/E.164) formatted phone number, like `+14151234567`. This is the phone number that you want to call and notify via TTS, see [ClickSend Documentation](https://developers.clicksend.com/docs/messaging/voice-messaging/other/send-voice-message) for more info.
  required: true
  type: string
language:
  description: The language you want to use to convert the message to audio. Accepted values are found in the [ClickSend Documentation](https://developers.clicksend.com/docs/messaging/voice-messaging/other/send-voice-message).
  required: false
  default: en-us
  type: string
voice:
  description: The voice that needs to be used to play the message to the recipient. Allowed values are `female` or `male`.
  required: false
  default: female
  type: string
{% endconfiguration %}

### Usage

ClickSend is a notify platform and thus can be controlled by calling the notify action [as described here](/integrations/notify/). It will send a notification to the E.164 phone number you configured as **recipient**.

## ClickSend TTS automation examples

Use the notify action to get a phone call from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Call when the sun sets

Call the recipient phone number and say that the sun has set.

- **Trigger**: Sunset
- **Action**: Send a notification with clicksend_tts
  - **Message**: The sun has set

{% details "YAML example for a call at sunset" %}

Replace `notify.clicksend_tts` with the notify action of your notifier (`notify.NOTIFIER_NAME`).

{% example %}
automation: |
  alias: "The sun has set"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: notify.clicksend_tts
      data:
        message: "The sun has set"
{% endexample %}

{% enddetails %}
