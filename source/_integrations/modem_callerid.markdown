---
description: Instructions on how to integrate the Caller ID sensor into Home Assistant.
ha_release: '0.40'
ha_domain: modem_callerid
---

The **Phone Modem** {% term integration %} uses an available modem for collecting caller ID information. It requires a Hayes AT compatible modem that supports caller ID detection (via AT+VCID=1). Usually any modem that uses a CX93001 will support this.

When a call is detected, the sensor changes to `ring`. Caller ID information is reported separately and may not yet be available while the sensor is in the `ring` state. Once caller ID information is received, the sensor changes to `callerid`, and the available information is exposed in the `cid_name`, `cid_number`, and `cid_time` attributes. The sensor returns to `idle` once ringing stops.

Automations that use the caller's name or number should therefore trigger on the `callerid` state rather than `ring`.

This integration also offers a button to pick up and then hang up the call to properly reject it (via ATA and ATH).

{% include integrations/config_flow.md %}

## Compatibility

Reported models with this integration include that work:
- [StarTech.com USB56KEMH2](https://www.startech.com/en-us/networking-io/usb56kemh2)
- Zoom USB Modem Model 3095

Devices that did not work:
- [StarTech.com USB56KEM3](https://www.startech.com/en-us/networking-io/usb56kem3)

## Phone Modem automation examples

Use the Phone Modem sensor to get notified about incoming calls. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying on incoming calls

Send a notification with the name and number of the caller.

- **Trigger**: State changed
  - **Entity**: Phone Modem (`sensor.phone_modem`)
  - **To**: `callerid`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The caller's name and number, using the template from the YAML example

{% details "YAML example for a notification on incoming calls" %}

Replace the entity IDs with the ones of your phone modem sensor and notification device.

{% example %}
automation: |
  alias: "Notify CallerID"
  triggers:
    - trigger: state
      entity_id: sensor.phone_modem
      to: "callerid"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Call from {{ state_attr('sensor.phone_modem', 'cid_name') }}
          at {{ state_attr('sensor.phone_modem', 'cid_number') }}
{% endexample %}

{% enddetails %}

### Automation: Showing incoming calls in Home Assistant

Create a persistent notification in Home Assistant with the time, name, and number of the caller.

- **Trigger**: State changed
  - **Entity**: Phone Modem (`sensor.phone_modem`)
  - **To**: `callerid`
- **Action**: Create persistent notification
  - **Title**: `Call from`
  - **Message**: The time, name, and number of the caller, using the template from the YAML example

{% details "YAML example for showing incoming calls in Home Assistant" %}

Replace the entity ID with the one of your phone modem sensor.

{% example %}
automation: |
  alias: "Notify CallerID webui"
  triggers:
    - trigger: state
      entity_id: sensor.phone_modem
      to: "callerid"
  actions:
    - action: persistent_notification.create
      data:
        title: "Call from"
        message: >
          {% set s = 'sensor.phone_modem' %}
          {{ state_attr(s, 'cid_time').strftime('%I:%M %p') }}
          {{ state_attr(s, 'cid_name') }}
          {{ state_attr(s, 'cid_number') }}
{% endexample %}

{% enddetails %}

### Automation: Announcing incoming calls

Announce the name of the caller on a speaker.

- **Trigger**: State changed
  - **Entity**: Phone Modem (`sensor.phone_modem`)
  - **To**: `callerid`
- **Action**: Speak
  - **Target**: Google Translate en com (`tts.google_translate_en_com`)
  - **Media player entity**: Living room (`media_player.living_room`)
  - **Message**: The caller's name, using the template from the YAML example

{% details "YAML example for announcing incoming calls" %}

Replace the entity IDs with the ones of your phone modem sensor, text-to-speech entity, and media player.

{% example %}
automation: |
  alias: "Say CallerID"
  triggers:
    - trigger: state
      entity_id: sensor.phone_modem
      to: "callerid"
  actions:
    - action: tts.speak
      target:
        entity_id: tts.google_translate_en_com
      data:
        media_player_entity_id: media_player.living_room
        message: "Call from {{ state_attr('sensor.phone_modem', 'cid_name') }}"
{% endexample %}

{% enddetails %}
