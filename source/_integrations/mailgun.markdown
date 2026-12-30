---
description: Instructions on how to add Mailgun mail notifications to Home Assistant.
ha_release: 0.38
ha_domain: mailgun
---

To be able to receive webhooks from Mailgun, your Home Assistant instance needs to be accessible from the web and you need to have the external URL [configured](/integrations/homeassistant/#allowlist_external_urls).

To set it up, go to the integrations page in the configuration screen and find Mailgun. Click on configure. Follow the instructions on the screen to configure Mailgun.

You will get a URL of the following format: `https://<home-assistant-domain>/api/webhook/9940e99a26fae4dcf6fe0a478124b6b58b578ea4c55c9a584beb1c9f5057bb91`. To receive webhooks from Mailgun, you need to provide that URL as a callback URL in the Webhooks tab of the Mailgun Control Panel.

There is currently support for the following device types within Home Assistant:

- [Notifications](#notifications).

## Configuration

```yaml
# Example configuration.yaml entry
mailgun:
  domain: EXAMPLE.COM
  api_key: YOUR_API_KEY
```

{% configuration %}
domain:
  description: This is the domain name to be used when sending out mail. Needs to be the first custom domain you have set up.
  required: true
  type: string
api_key:
  description: This is the API token that has been generated in your Mailgun account.
  required: true
  type: string
sandbox:
  description: "(**Deprecated**) Whether to use the sandboxed domain for outgoing mail. Since the `domain` item is required, it should be set to the sandbox domain name, so this isn't needed."
  required: false
  default: false
  type: boolean
{% endconfiguration %}

Events coming in from Mailgun will be available as events in Home Assistant and are fired as `mailgun_message_received`. The [data specified by Mailgun](https://documentation.mailgun.com/en/latest/api-events.html#event-structure) will be available as the event data. You can use this event to trigger automations.

For an example, see the [automation that turns on a light when a message arrives](#automation-turning-on-a-light-when-a-message-arrives).

## Notifications

The Mailgun notification action allows you to send emails via Mailgun's REST API. It requires the [Mailgun component](#configuration) to be set up.

### Notifications configuration

```yaml
# Example configuration.yaml entry
notify:
  - name: mailgun
    platform: mailgun
    recipient: CHANGE@EXAMPLE.COM
```

{% configuration %}
name:
  description: "The optional parameter name allows multiple notifiers to be created. The notifier will bind to the `notify.NOTIFIER_NAME` action."
  required: false
  type: string
  default: notify
recipient:
  description: The email address of the recipient.
  required: true
  type: string
sender:
  description: The sender's email address.
  required: false
  default: "`hass@DOMAIN`, where `DOMAIN` is the outgoing mail domain, as defined by the `domain` configuration entry."
  type: string
{% endconfiguration %}

## Mailgun automation examples

Use the Mailgun events and notifications to react to incoming email and to send email. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on a light when a message arrives

Turn on a light when Mailgun forwards a message with `action` set to `call_service` in its event data.

- **Trigger**: Manual event received
  - **Event type**: `mailgun_message_received`
  - **Event data**: `action: call_service`
- **Action**: Turn on light
  - **Target**: Office (`light.office`)

{% details "YAML example for turning on a light when a message arrives" %}

Replace the entity ID with the one of your light.

{% example %}
automation: |
  alias: "Turn on the office light on a Mailgun message"
  triggers:
    - trigger: event
      event_type: mailgun_message_received
      event_data:
        action: call_service
  actions:
    - action: light.turn_on
      target:
        entity_id: light.office
{% endexample %}

{% enddetails %}

### Automation: Sending an email with attachments

Send an email with two images attached when an event is fired.

- **Trigger**: Manual event received
  - **Event type**: `SPECIAL_EVENT`
- **Action**: Send a notification with mailgun
  - **Title**: `Something special has happened`
  - **Message**: `This is a test message from Home Assistant`
  - **Data**: `images` with `/home/pi/pic_test1.png` and `/home/pi/pic_test2.png`

{% details "YAML example for sending an email with attachments" %}

Replace `SPECIAL_EVENT` with the event that should send the email, and the image paths with the paths of your images.

{% example %}
automation: |
  alias: "Send an email with attachments"
  triggers:
    - trigger: event
      event_type: SPECIAL_EVENT
  actions:
    - action: notify.mailgun
      data:
        title: "Something special has happened"
        message: "This is a test message from Home Assistant"
        data:
          images:
            - /home/pi/pic_test1.png
            - /home/pi/pic_test2.png
{% endexample %}

{% enddetails %}
