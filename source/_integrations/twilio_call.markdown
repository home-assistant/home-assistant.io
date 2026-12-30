---
description: Instructions on how to add Twilio Call notifications to Home Assistant.
ha_release: 0.37
ha_domain: twilio_call
---

The **Twilio Call** {% term integration %} enables sending notifications via Voice, powered by [Twilio](https://twilio.com).
Passed message will be read by Text-to-speech service.

The requirement is that you have set up [Twilio](/integrations/twilio/).

## Configuration

To use this notification platform in your installation, add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: twilio_call
    from_number: "E164_PHONE_NUMBER"
```

{% configuration %}
from_number:
  description: "An [E.164](https://en.wikipedia.org/wiki/E.164) formatted phone number, like `+14151234567`. Always put the number in quotes, because YAML reads an unquoted number that starts with `+` as an integer and drops the `+`. See [Twilio's guide to formatting phone numbers](https://www.twilio.com/help/faq/phone-numbers/how-do-i-format-phone-numbers-to-work-internationally) for more information."
  required: true
  type: string
name:
  description: Setting the optional parameter `name` allows multiple notifiers to be created. The notifier will bind to the `notify.NOTIFIER_NAME` action.
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

### Usage

Twilio is a notification platform and thus can be controlled by calling the notify action [as described here](/integrations/notify/). It will send a notification to all E.164 phone numbers in the notification **target**. See the notes above regarding the `from_number` configuration variable for information about formatting phone numbers.

## Twilio Call automation examples

Use the Twilio Call notifier to call phone numbers from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Calling when the sun sets

Call two phone numbers when the sun sets. The message is read out by a text-to-speech service.

- **Trigger**: Sunset
- **Action**: Send a notification with twilio_call
  - **Message**: `The sun has set`
  - **Target**: `+14151234567` and `+15105555555`

{% details "YAML example for calling when the sun sets" %}

Replace `twilio_call` with the name of your notifier, and the phone numbers with the ones to call.

{% example %}
automation: |
  alias: "The sun has set"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: notify.twilio_call
      data:
        message: "The sun has set"
        target:
          - "+14151234567"
          - "+15105555555"
{% endexample %}

{% enddetails %}
