---
description: Instructions on how to integrate QR Code Recognition into Home Assistant.
ha_release: 0.87
ha_domain: qrcode
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **QR Code** {% term integration %} enables QR code recognition from cameras.

## Configuration

To enable this, add the following lines to your {% term "`configuration.yaml`" %} file.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
  - platform: qrcode
    source:
      - entity_id: camera.door
```

{% configuration %}
source:
  description: List of image sources.
  required: true
  type: list
  keys:
    entity_id:
      description: A camera entity id to get picture from.
      required: true
      type: string
    name:
      description: This parameter allows you to override the name of your `image_processing` entity.
      required: false
      type: string
{% endconfiguration %}

## QR Code automation examples

Use the QR codes your camera sees to control your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Arming the alarm with a QR code

Arm the alarm system when the camera sees a specific QR code.

- **Trigger**: State changed
  - **Entity**: QR door (`image_processing.qr_door`)
  - **To**: `ARM_QR_CODE_VALUE`
- **Action**: Arm alarm away
  - **Target**: Home alarm (`alarm_control_panel.home_alarm`)
  - **Code**: `MY_ALARM_CODE`

{% details "YAML example for arming the alarm with a QR code" %}

Replace the entity IDs with the ones of your QR code entity and alarm panel, `ARM_QR_CODE_VALUE` with the text in your QR code, and `MY_ALARM_CODE` with your alarm code.

{% example %}
automation: |
  alias: "Catch QR code and arm the alarm system"
  triggers:
    - trigger: state
      entity_id: image_processing.qr_door
      to: "ARM_QR_CODE_VALUE"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "MY_ALARM_CODE"
{% endexample %}

{% enddetails %}
