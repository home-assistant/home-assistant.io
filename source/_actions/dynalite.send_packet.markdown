---
title: "Send packet"
action: dynalite.send_packet
domain: dynalite
description: "Sends a raw DyNet packet to the Dynalite network."
related_actions:
  - dynalite.request_area_preset
  - dynalite.request_channel_level
---

Use this action to send a raw DyNet packet on the Dynalite network. It covers DyNet features that have no entity in Home Assistant, such as updating the display of a panel or sending an opcode the integration does not handle.

To see which packets your system uses, listen to the [`dynalite_packet` event](/integrations/dynalite/#event-dynalite_packet).

{% warning %}
This action sends the packet as given. A wrong packet can change the state or settings of any device on the network. Only send packets you understand.
{% endwarning %}

{% include actions/ui_header.md %}

To send a packet from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Philips Dynalite: Send packet**.
6. Enter the **Packet**, and optionally the **Host**.
7. Select **Save**.

This action does not support targets. In the UI, you enter the packet bytes instead of selecting an entity.

### Options in the UI

{% options_ui %}
Host:
  description: The IP address of the gateway to send the packet to. When left empty, the packet is sent to all configured gateways.
  required: false
Packet:
  description: A list of 7 or 8 bytes, each 0-255. With 7 bytes, the checksum is added. With 8 bytes, the last byte must be the correct checksum. The first byte is the sync byte, 28 (`0x1C`) for a logical packet or 92 (`0x5C`) for a device packet.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `dynalite.send_packet`. A basic example looks like this:

{% example %}
action: |
  action: dynalite.send_packet
  data:
    packet: [28, 1, 100, 0, 0, 0, 255]
{% endexample %}

This selects preset 1 in area 1 with a fade of 2 seconds, on all configured gateways. The checksum (128) is added before sending.

Bytes can also be written in hexadecimal. This example shows 22 °C on the setpoint display of the panels in area 10, using the Set User Preference opcode (`0x48`) with preference `0x0D` (setpoint), on one gateway:

{% example %}
action: |
  action: dynalite.send_packet
  data:
    host: 192.168.1.50
    packet: [0x1C, 10, 0x0D, 0x48, 22, 0, 0xFF]
{% endexample %}

### Options in YAML

{% options_yaml %}
host:
  description: >
    The IP address of the gateway to send the packet to. When left empty, the
    packet is sent to all configured gateways.
  required: false
  type: string
packet:
  description: >
    A list of 7 or 8 integers, each 0-255. With 7 bytes, the checksum is
    added. With 8 bytes, the last byte must be the correct checksum. The first
    byte is the sync byte, 28 (`0x1C`) for a logical packet or 92 (`0x5C`) for
    a device packet.
  required: true
  type: list
{% endoptions_yaml %}

The action fails with an error if the packet has the wrong length, a byte is out of range, the sync byte is not supported, the checksum is wrong, or no loaded gateway matches the host.

## Good to know

- Only administrators can call this action directly. Automations and scripts can use it.
- Packet bytes must be whole numbers. If a template produces a decimal number, such as a temperature, add `| int` to it.
- Home Assistant doesn't see the packets it sends. If a packet changes a light, cover or preset, the matching entities don't update until the device reports its new state or something asks for it.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: show the climate target on the panels' setpoint display

When the target temperature of the office thermostat changes, show it on the setpoint display of the panels in area 10.

- **Trigger**: State changed
  - **Entity**: Office thermostat (`climate.office`)
  - **Attribute**: Target temperature
- **Action**: Philips Dynalite: Send packet
  - **Packet**: `[0x1C, 10, 0x0D, 0x48, "{{ trigger.to_state.attributes.temperature | int }}", 0, 0xFF]`

{% details "YAML example for showing the climate target on the panels" %}

{% example %}
automation: |
  alias: "Show office target on panels"
  triggers:
    - trigger: state
      entity_id: climate.office
      attribute: temperature
  actions:
    - action: dynalite.send_packet
      data:
        packet:
          - 0x1C
          - 10
          - 0x0D
          - 0x48
          - "{{ trigger.to_state.attributes.temperature | int }}"
          - 0
          - 0xFF
{% endexample %}

{% enddetails %}

### Automation: repeat a panel's button press on a second gateway

When a packet for area 20 arrives on one gateway, send the same packet on a second gateway.

- **Trigger**: Manual event received
  - **Event type**: `dynalite_packet`
  - **Event data**: `host: 192.168.1.50`
- **Condition**: Template
  - **Value template**: `{{ trigger.event.data.packet[1] == 20 }}`
- **Action**: Philips Dynalite: Send packet
  - **Host**: `192.168.1.51`
  - **Packet**: `{{ trigger.event.data.packet }}`

{% details "YAML example for repeating a button press on a second gateway" %}

{% example %}
automation: |
  alias: "Repeat area 20 packets on second gateway"
  triggers:
    - trigger: event
      event_type: dynalite_packet
      event_data:
        host: 192.168.1.50
  conditions:
    - condition: template
      value_template: "{{ trigger.event.data.packet[1] == 20 }}"
  actions:
    - action: dynalite.send_packet
      data:
        host: 192.168.1.51
        packet: "{{ trigger.event.data.packet }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
