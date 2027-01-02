---
description: Instructions on how to integrate Minut Point into Home Assistant.
ha_release: 0.83
ha_domain: point
related:
  - docs: /integrations/application_credentials/
    title: Application credentials
---

The Point hub enables integration with the [Minut Point](https://minut.com/).


## Prerequisites

Before adding the integration to Home Assistant, you need to get Minut Point application credentials.

1. Navigate to the [API-client | Minut](https://web.minut.com/settings/api-clients) dashboard and **Create client**:

   - Enter a **Name** for your client (this is just an identifier).
   - Enter `https://my.home-assistant.io/redirect/oauth` in the **Redirect URI** field.
2. Get the **ClientID** and **ClientSecret** for the new client and store them in a safe place. You need them to complete the integration setup in Home Assistant.

<div class='note'>

If you are a Kickstarter backer, you need to send an email to hello@minut.com to retrieve the **ClientID** and **ClientSecret**. Don't forget to mention that the **Redirect URI** should be `https://my.home-assistant.io/redirect/oauth`.

</div>

{% include integrations/config_flow.md %}

## Device types

The integration supports the following device types within Home Assistant:
  - [Alarm](#alarm)
  - [Binary sensor](#binary-sensor)
  - [Sensor](#sensor)

{% note %}
The Point is just active occasionally so the [sensors](#sensor) are only updated every hour or so. The [binary sensors](#binary-sensor) are however updated via [Cloud Push](/docs/configuration/iot-class/#cloud-push), making the changes close to instant.
{% endnote %}

## Alarm

Each home configured in the Point mobile application will show up as a separate alarm control panel. The panels allow **arming** and **disarming** of the Point home alarm system.

{% note %}
The Point only supports an Arm/Disarm action, so it is only `Arm Away` that is implemented.
{% endnote %}

## Binary sensor

Each Point exposes the following binary sensors:

- **alarm**: `On` means alarm sound was recognized, `Off` means normal
- **battery**: `On` means low, `Off` means normal
- **button_press**: `On` means the button was pressed, `Off` means normal
- **cold**: `On` means cold, `Off` means normal
- **connectivity**: `On` means connected, `Off` means disconnected
- **dry**: `On` means too dry, `Off` means normal
- **glass**: `On` means the sound of glass break was detected, `Off` means normal
- **heat**: `On` means hot, `Off` means normal
- **light**: `On` means light detected, `Off` means no light
- **moisture**: `On` means moisture detected (wet), `Off` means no moisture (dry)
- **motion**: `On` means motion was detected, `Off` means no motion
- **noise**: `On` means noise was detected, `Off` means noise levels have gone back to normal
- **sound**: `On` means sound detected, `Off` means no sound (clear)
- **tamper**: `On` means the point was removed, `Off` means normal
- **tamper_old**: `On` means the point was removed or attached, `Off` means normal (this is only supported on some "old" devices)

{% note %}
The binary sensors **button_press**, **sound** and **tamper** are switched `On` for a brief moment and are then switched back to `Off`.
{% endnote %}

### Webhook events

The events shown as [binary sensors](#binary-sensor) are sent to Home Assistant as webhooks with the `event_type` set to `point_webhook_received`. For example, the [automation that notifies about a button press from a webhook](#automation-notifying-about-a-button-press-from-a-webhook) uses `trigger.event.data.event.device_id`, which is the ID of the Point device that sent the event.

## Sensor

Each Point exposes the following sensors:

- **temperature**: Temperature in °C.
- **humidity**: Percentage of humidity in the air.
- **sound_level**: Sound level in dBA

## Minut Point automation examples

Use the Point binary sensors and webhook events to get notified about what your Point detects. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying about a button press

Create a notification when the button on your Point is pressed, using the **button_press** binary sensor.

- **Trigger**: State changed
  - **Entity**: Your Point button press binary sensor (`binary_sensor.point_button_press`)
  - **To**: On
- **Action**: Create persistent notification
  - **Title**: `Point button press`
  - **Message**: `Point button was pressed.`

{% details "YAML example for a button press notification" %}

Replace the entity ID with the one of your Point button press binary sensor.

{% example %}
automation: |
  alias: "Point button press"
  triggers:
    - trigger: state
      entity_id: binary_sensor.point_button_press
      to: "on"
  actions:
    - action: persistent_notification.create
      data:
        title: "Point button press"
        message: "Point button was pressed."
{% endexample %}

{% enddetails %}

### Automation: Notifying about a button press from a webhook

Create a notification when a Point sends a short button press as a [webhook event](#webhook-events). The notification includes the ID of the Point device that sent the event.

- **Trigger**: Manual event received
  - **Event type**: `point_webhook_received`
- **Condition**: Template
  - **Value template**: The template from the YAML example, which only continues when the event is a short button press
- **Action**: Create persistent notification
  - **Title**: `Point button press (webhook)`
  - **Message**: The ID of the Point device, using the template from the YAML example

{% details "YAML example for a button press notification from a webhook" %}

{% example %}
automation: |
  alias: "Point button press (webhook)"
  triggers:
    - trigger: event
      event_type: point_webhook_received
  conditions:
    - "{{ trigger.event.data.event.type == 'short_button_press' }}"
  actions:
    - action: persistent_notification.create
      data:
        title: "Point button press (webhook)"
        message: >
          Button press on Point {{ trigger.event.data.event.device_id }}
{% endexample %}

{% enddetails %}
