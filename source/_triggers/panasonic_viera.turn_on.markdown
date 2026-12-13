---
title: "TV turn on requested"
trigger: panasonic_viera.turn_on
domain: panasonic_viera
description: "Triggers when one or more Panasonic Viera TVs are requested to turn on."
related_triggers:
  - media_player.turned_on
---

The **TV turn on requested** trigger fires when Home Assistant requests a Panasonic Viera TV to power on, with the `media_player.turn_on` or `remote.turn_on` action. Use it to react to that request and carry out the actual turn-on step, such as sending a Wake-on-LAN packet, switching a smart plug or sending an infrared command.

Most Panasonic Viera TVs stop answering on the network once they are in standby, so the integration cannot turn them on by itself. While an automation listens to this trigger, Home Assistant runs the automation instead of sending the power key to the TV, and the TV stays available in Home Assistant even when it does not answer.
The automation takes priority, so its actions must include a method that powers on the TV.

{% include triggers/ui_header.md %}

To use this trigger in an automation:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation, or select **Create automation** > **Create new automation**.
3. In the **When** section, select **Add trigger**.
4. Search for **TV turn on requested** and select it.
5. Under **Devices**, **Entities**, or both, select the Panasonic Viera TVs you want to monitor.
6. Select **Save**.

### Options in the UI

Select at least one device or entity.

{% options_ui %}
Devices:
  description: The Panasonic Viera TVs to monitor. At least one of `device_id` or `entity_id` must be set.
Entities:
  description: The Panasonic Viera TV media players or remotes to monitor. At least one of `device_id` or `entity_id` must be set.
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

In YAML, refer to this trigger as `panasonic_viera.turn_on`. A basic example looks like this:

{% example %}
trigger: |
  trigger: panasonic_viera.turn_on
  options:
    entity_id: media_player.living_room_tv
{% endexample %}

This fires every time Home Assistant requests `media_player.living_room_tv` to turn on.

### Options in YAML

{% options_yaml %}
device_id:
  description: One or more device IDs of Panasonic Viera TVs to monitor. At least one of `device_id` or `entity_id` must be set.
  required: false
  type: [string, list]
entity_id:
  description: One or more entity IDs of Panasonic Viera TV media players or remotes to monitor. At least one of `device_id` or `entity_id` must be set.
  required: false
  type: [string, list]
{% endoptions_yaml %}

## Trigger variables

When the trigger reacts, the `trigger` variable contains the following data:

- `trigger.device_id`: The device ID of the TV requested to turn on.

This trigger doesn't include `trigger.entity_id`, `trigger.from_state`, or `trigger.to_state`. For the data that all triggers include, refer to [Trigger data in templates](/docs/automation/trigger-data/#properties-of-all-triggers).

## Good to know

- An automation using this trigger replaces the power key the integration sends otherwise, and the `turn_on_action` of the YAML configuration if there is one. If the automation only sends a notification, the TV will not turn on.
- This trigger fires when Home Assistant _requests_ the TV to turn on, not when the TV reports that it turned on. It does not fire when the TV is turned on with its own remote control. To react to the TV actually reporting that it is on, use [Media player turned on](/triggers/media_player.turned_on/) instead.
- To turn on the TV from this trigger, add an action that can power it on, such as [Wake-on-LAN](/integrations/wake_on_lan/). For Wake-on-LAN, enable **Powered On By Apps** in the TV settings, under **Network** > **TV Remote App Settings**, and use the MAC address of the network interface the TV is connected with.
- Wake-on-LAN usually only works when Home Assistant and the TV are on the same subnet.

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### Automation: turn on the TV with Wake-on-LAN

When something requests the Panasonic Viera TV to turn on, the automation sends a Wake-on-LAN magic packet.
Set up the [Wake-on-LAN integration](/integrations/wake_on_lan/) before using this example.

- **Trigger**: TV turn on requested
  - **Entities**: Living room TV (`media_player.living_room_tv`)
- **Action**: Send magic packet
  - **MAC address**: `AA:BB:CC:DD:EE:FF`

{% details "YAML example for turning on the TV with Wake-on-LAN" %}

{% example %}
automation: |
  alias: "Turn on the living room TV with Wake-on-LAN"
  triggers:
    - trigger: panasonic_viera.turn_on
      options:
        entity_id: media_player.living_room_tv
  actions:
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
{% endexample %}

{% enddetails %}

### Automation: turn on the TV with a smart plug

When something requests the Panasonic Viera TV to turn on, the automation switches on the smart plug the TV is connected to. The TV must be set to start when it gets power.

- **Trigger**: TV turn on requested
  - **Devices**: Living room TV
- **Action**: Turn on switch
  - **Target**: TV plug (`switch.tv_plug`)

{% details "YAML example for turning on the TV with a smart plug" %}

{% example %}
automation: |
  alias: "Turn on the living room TV with its smart plug"
  triggers:
    - trigger: panasonic_viera.turn_on
      options:
        device_id: 1234567890abcdef1234567890abcdef
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.tv_plug
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
