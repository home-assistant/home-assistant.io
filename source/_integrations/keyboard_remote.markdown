---
description: Instructions on how to use a keyboard or remote control as an input device for automations in Home Assistant.
ha_release: 0.29
ha_domain: keyboard_remote
---

The **Keyboard Remote** {% term integration %} lets you use a USB or Bluetooth keyboard, remote control, or any Linux `evdev`-compatible input device to trigger automations in Home Assistant. The integration fires events whenever a key is pressed, released, or held down, and it can add an event entity for each key you choose. You can use either in your automations to control lights, media players, or anything else in your smart home.

Each input device is added as a separate integration entry, so you can connect multiple keyboards or remotes and configure them independently.

Because the integration uses the Linux `evdev` interface, it works only on Linux-based Home Assistant installations. By default, the integration captures the device exclusively. This means a keyboard you add here can no longer be used for regular typing. If other programs should keep receiving the device's events, for example a gamepad that is also used to play games, turn off **Exclusive access** in the [configuration options](#configuration-options).

## Prerequisites

Before setting up the integration, make sure you meet the following requirements:

- Your Home Assistant instance runs on a Linux-based system (Home Assistant OS, or Home Assistant Container on Linux).
- The input device you want to use is connected to your system and recognized by Linux. For Bluetooth devices, pair them first using your operating system's Bluetooth settings.
- The Home Assistant process has read access to the device files under `/dev/input/`. Write access is not needed, even for exclusive access. On [Home Assistant Operating System](#running-on-home-assistant-operating-system) this is handled for you. For [Home Assistant Container](#running-in-a-container) you have to pass the devices in yourself.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Input device:
  description: "The input device to use. The dropdown lists the connected devices that can send key events and are not set up yet. A device with a `/dev/input/by-id/` link is shown as `Device Name (link-name)` and is identified by that link. A device without one, such as a Bluetooth remote or a PS/2 keyboard, is shown as `Device Name (address)` and is identified by its address and name. If it reports no address, it is shown as `Device Name (eventN)` and is identified by name alone. If your device is not listed, see [Device not listed during setup](#device-not-listed-during-setup). Add a separate integration entry for each device you want to use."
{% endconfiguration_basic %}

## Configuration options

After setup, you can adjust the following options for each device. To access them, go to {% my integrations title="**Settings** > **Devices & services**" %}, find your **Keyboard Remote** entry, and select **Configure**.

{% configuration_basic %}
Key event types:
  description: "Which key events the integration listens for. You can select one or more of: `key_up` (key released), `key_down` (key pressed), and `key_hold` (key held down). By default, only `key_up` is enabled. Be aware that `key_hold` can generate a large number of events very quickly."
Keys with an event entity:
  description: "The keys that get an [event entity](#key-entities). The list shows the keys of the device with their name and key code, and is only filled while the device is connected. No keys are selected by default. Removing a key from the selection deletes its entity."
Exclusive access:
  description: "When enabled, the integration grabs the device so that no other program, including the operating system, receives its key presses. Enabled by default. Turn it off to share the device with other programs, for example a gamepad that is also used to play games. Home Assistant then receives the events alongside them."
Emulate key hold:
  description: "When enabled, the integration emulates `key_hold` events in software for devices that do not send them natively. Disabled by default."
Key hold delay:
  description: "The number of seconds to wait before the first emulated key hold event is fired (0.01 to 5.0 seconds). Only applies when **Emulate key hold** is enabled. Default: 0.250 seconds."
Key hold repeat interval:
  description: "The number of seconds to wait between subsequent emulated key hold events (0.001 to 1.0 seconds). Only applies when **Emulate key hold** is enabled. Default: 0.033 seconds."
{% endconfiguration_basic %}

## Key entities

The integration can add an [event entity](/integrations/event/) for each key of a device. A key with an entity works with the [**Button pressed**](/triggers/button.pressed/) trigger, so you can pick the key in the automation editor instead of matching on a key code.

To add key entities:

1. Make sure the device is connected.
2. Go to {% my integrations title="**Settings** > **Devices & services**" %}, find your **Keyboard Remote** entry, and select **Configure**.
3. Under **Keys with an event entity**, select **Add** and choose a key. Repeat this for each key you want to use.
4. Select **Submit**.

The entities appear on the device of your **Keyboard Remote** entry. Each one is named after the Linux name of its key, for example `KEY_PLAYPAUSE`, or after its key code if the key has no name. You can rename them like any other entity.

A key entity reports two event types:

- `press_start` — The key was pressed
- `press_end` — The key was released

The entities report every press and release, whatever you selected under **Key event types**. That option only applies to the [events](#events) described below. The entities are unavailable while the device is disconnected.

{% note %}
The key entities only report when a key is pressed and when it is released. Because of that, the **Button pressed** trigger fires when you release the key, and only for a single press: with **Number of presses** set to a double press or more, it never fires. The **Button held** and **Button hold ended** triggers do not work with these entities. To act on a held key, select `key_hold` under **Key event types** and use the [`keyboard_remote_command_received`](#keyboard-remote-command-received) event instead.
{% endnote %}

## Events

Besides the key entities, the integration fires events on the Home Assistant event bus that you can use as triggers in your automations. These events do not need any keys to be selected.

{% tip %}
To discover the key codes for your device, go to {% my developer_events title="**Settings** > **Tools** > **Events**" %}. In the **Listen to events** section, enter `keyboard_remote_command_received` and select **Start listening**. Then press a key on your device to see its key code and other event data.
{% endtip %}

### Keyboard remote command received

The `keyboard_remote_command_received` event is fired whenever a key event occurs that matches your configured event types.

- `key_code` — The numeric key code (evdev) for the key involved in the event
- `type` — The event type: `key_up`, `key_down`, or `key_hold`
- `device_descriptor` — The configured path of the device
- `device_name` — The human-readable name of the device

For a device set up through the UI with a `/dev/input/by-id/` link, `device_descriptor` is that link. For a device without one, it is the `/dev/input/event*` node the device is connected on, which can change when the device reconnects, so match on `device_name` instead. An entry imported from YAML reports the `device_descriptor` from your YAML configuration, or the node the device is connected on if it was configured by `device_name`. Copy the exact value from **Settings** > **Tools** > **Events** when matching on it in an automation.

### Keyboard remote connected

The `keyboard_remote_connected` event is fired when a configured device is detected or reconnected. This is useful for Bluetooth devices that turn off automatically to save battery.

- `device_descriptor` — The configured path of the device
- `device_name` — The human-readable name of the device

### Keyboard remote disconnected

The `keyboard_remote_disconnected` event is fired when a configured device is disconnected or removed.

- `device_descriptor` — The configured path of the device
- `device_name` — The human-readable name of the device

## Keyboard Remote automation examples

Use the Keyboard Remote events to control your home with a keyboard or remote. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Toggling a light with a key entity

Toggle a light when the play/pause key of a remote is pressed. It uses the [key entity](#key-entities) of that key.

- **Trigger**: Button pressed
  - **Target**: Media remote KEY_PLAYPAUSE (`event.media_remote_key_playpause`)
- **Action**: Toggle light
  - **Target**: Living room lamp (`light.living_room_lamp`)

{% details "YAML example for toggling a light with a key entity" %}

Replace the entity IDs with the ones of your key entity and your light.

{% example %}
automation: |
  alias: "Remote play/pause toggles the lamp"
  triggers:
    - trigger: button.pressed
      target:
        entity_id: event.media_remote_key_playpause
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

### Automation: Turning on all lights with a key

Turn on all lights when a specific key is released on a specific device. The automation editor cannot select all lights as a target, so the YAML example uses `entity_id: all` for that.

- **Trigger**: Manual event received
  - **Event type**: `keyboard_remote_command_received`
  - **Event data**: `device_descriptor: "/dev/input/by-id/usb-Example_Keyboard-event-kbd"`, `key_code: 107`, and `type: key_up`
- **Action**: Turn on light
  - **Target**: All lights (`all`)

{% details "YAML example for turning on all lights with a key" %}

Replace `/dev/input/by-id/usb-Example_Keyboard-event-kbd` with the path of your device and `107` with the key code, both as shown in the event data in **Settings** > **Tools** > **Events**.

{% example %}
automation: |
  alias: "Keyboard all lights on"
  triggers:
    - trigger: event
      event_type: keyboard_remote_command_received
      event_data:
        device_descriptor: "/dev/input/by-id/usb-Example_Keyboard-event-kbd"
        key_code: 107
        type: key_up
  actions:
    - action: light.turn_on
      target:
        entity_id: all
{% endexample %}

{% enddetails %}

You can include `device_descriptor` or `device_name` in the event data to target a specific keyboard. This is especially useful when you have multiple Bluetooth remotes controlling different devices. Omit both to trigger the automation for any connected keyboard.

You can also include `type` to limit the trigger to a specific event type, such as `key_down`, `key_up`, or `key_hold`.

### Automation: Playing a sound when a keyboard connects

The integration automatically handles reconnections without requiring a restart. Play a sound through a media player whenever a keyboard connects, which is useful for Bluetooth devices that power off to save battery.

- **Trigger**: Manual event received
  - **Event type**: `keyboard_remote_connected`
- **Action**: Play specified media
  - **Target**: Speaker (`media_player.speaker`)
  - **Media content ID**: `keyboard_connected.wav`
  - **Media content type**: `music`

{% details "YAML example for playing a sound when a keyboard connects" %}

Replace the entity ID with the one of your media player, and `keyboard_connected.wav` with a sound file it can play.

{% example %}
automation: |
  alias: "Keyboard connected"
  triggers:
    - trigger: event
      event_type: keyboard_remote_connected
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.speaker
      data:
        media_content_id: "keyboard_connected.wav"
        media_content_type: music
{% endexample %}

{% enddetails %}

### Automation: Playing a sound when a Bluetooth keyboard disconnects

Play a sound through a media player when a specific Bluetooth keyboard disconnects.

- **Trigger**: Manual event received
  - **Event type**: `keyboard_remote_disconnected`
  - **Event data**: `device_name: "00:58:56:4C:C0:91"`
- **Action**: Play specified media
  - **Target**: Speaker (`media_player.speaker`)
  - **Media content ID**: `keyboard_disconnected.wav`
  - **Media content type**: `music`

{% details "YAML example for playing a sound when a Bluetooth keyboard disconnects" %}

Replace the entity ID with the one of your media player, and `keyboard_disconnected.wav` with a sound file it can play. Replace `00:58:56:4C:C0:91` with the name of your keyboard.

{% example %}
automation: |
  alias: "Bluetooth keyboard disconnected"
  triggers:
    - trigger: event
      event_type: keyboard_remote_disconnected
      event_data:
        device_name: "00:58:56:4C:C0:91"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.speaker
      data:
        media_content_id: "keyboard_disconnected.wav"
        media_content_type: music
{% endexample %}

{% enddetails %}

## Migrating from YAML configuration

{% important %}
YAML configuration for the **Keyboard Remote** integration is deprecated and will be removed in Home Assistant 2027.4.0. When you upgrade, your existing YAML configuration is automatically imported as one integration entry per device. Please remove the `keyboard_remote` key from your {% term "`configuration.yaml`" %} after confirming the import was successful.
{% endimportant %}

To complete the migration:

1. Restart Home Assistant to trigger the automatic import.
2. Go to {% my integrations title="**Settings** > **Devices & services**" %} and confirm that your Keyboard Remote entries have been created.
3. Open your {% term "`configuration.yaml`" %} file and remove the `keyboard_remote:` block.
4. Restart Home Assistant again.

Your automations do not need to change, because the events fired by the integration remain the same.

If a hold timing in your YAML configuration is outside the range the options accept, it is adjusted to fit, and an empty `type` list uses `key_up`. Home Assistant logs a warning when it does either.

The following reference shows the previous YAML configuration options:

{% configuration %}
device_descriptor:
  description: "Path to the local event input device file that corresponds to the keyboard. Mutually exclusive with `device_name`."
  required: false
  type: string
device_name:
  description: "Name of the keyboard device. Mutually exclusive with `device_descriptor`."
  required: false
  type: string
type:
  description: "Key event types to listen for. Possible values are `key_up`, `key_down`, and `key_hold`. Can be a single value or a list."
  required: false
  type: [string, list]
  default: key_up
emulate_key_hold:
  description: "Emulate key hold events when a key is held down. Some input devices do not send these natively."
  required: false
  type: boolean
  default: false
emulate_key_hold_delay:
  description: "Number of seconds to wait before firing the first emulated key hold event."
  required: false
  type: float
  default: 0.250
emulate_key_hold_repeat:
  description: "Number of seconds to wait between subsequent emulated key hold events."
  required: false
  type: float
  default: 0.033
{% endconfiguration %}

## Troubleshooting

### Device not listed during setup

If the device dropdown during setup is empty or does not include your device, try the following:

1. Make sure the device is physically connected to your system. For Bluetooth devices, make sure they are paired and active.
2. Make sure the device can send key events. Devices that only report movement or switches, such as a mouse or a lid switch, are not listed.
3. Restart the setup flow after connecting the device.

Devices on the system's own bus, such as the power button, the lid switch, or GPIO buttons and IR receivers, are not listed either, because taking them over would stop them from working for the system. A YAML configuration for such a device is still imported.

### Identical USB devices

USB devices without a serial number, such as two keyboards of the same model, share a single `/dev/input/by-id/` link, which points at the one connected last. The other one is listed by its name instead. You can set up both, but which physical device each entry uses can swap when they reconnect. Bluetooth devices are told apart by their address, so this does not affect them.

### Permission denied errors

If the integration fails to access the device, the Home Assistant process may not have read permission on the input device file. You can grant it with:

```bash
sudo setfacl -m u:HASS_USER:r /dev/input/event*
```

Replace `HASS_USER` with the user that runs Home Assistant.

To make this permanent, create a udev rule that applies permissions for all event input devices. Add a file `/etc/udev/rules.d/99-userdev-input.rules` with the following content:

```bash
KERNEL=="event*", SUBSYSTEM=="input", RUN+="/usr/bin/setfacl -m u:HASS_USER:r $env{DEVNAME}"
```

You can verify the current permissions with:

```bash
getfacl /dev/input/event*
```

### Running on Home Assistant Operating System

Home Assistant Operating System needs no additional configuration. The host `/dev` is already available to Home Assistant, including the `/dev/input/by-id/` symlinks this integration uses, and devices that are connected or disconnected while Home Assistant is running are picked up without a restart.

### Running in a container

If you are running Home Assistant Container, you need to pass input devices to the container. You can pass a specific device using the `--device` flag (you can repeat this flag to pass multiple devices). However, restarting the container or unplugging the keyboard will break the connection, as only the device instance that existed when the container started is available inside it.

The following incomplete `docker-compose.yml` example shows how to give Home Assistant persistent access to input devices in a container:

```yaml
version: '3.7'

services:
  homeassistant:
    image: ghcr.io/homeassistant/home-assistant:stable
    volumes:
      - config:/config/
      - /dev/input:/dev/input/ # This is needed to read input events.
    restart: unless-stopped
    device_cgroup_rules:
      # Allow reading /dev/input/*, and creating it with mknod
      - 'c 13:* rm'
    devices:
      # Since input IDs may change, pass them all in
      - "/dev/input/"
    ...

```

## Removing the integration

This integration follows standard integration removal. Each device you configured appears as a separate integration entry, so remove each one individually if you want to stop using all keyboard remotes.

{% include integrations/remove_device_service.md %}
