---
description: Integration to control NAD receivers, amplifiers, tuners, CD players, and cassette decks using an infrared emitter, and to follow their own remote using an infrared receiver.
ha_release: 2026.12
ha_domain: nad_infrared
---

The **NAD Infrared** {% term integration %} lets you control NAD audio equipment using an infrared emitter that is already set up in Home Assistant. It supports NAD receivers, amplifiers, tuners, CD players, and cassette decks.

Because the integration communicates over infrared, it operates in a one-way, fire-and-forget fashion: commands are sent to the device but there is no feedback channel to confirm the current state. The integration therefore uses assumed states.

You can optionally select an infrared receiver during setup. When the receiver captures a command from the device's own remote, the integration updates the media player to match. For example, turning the receiver on with its remote updates the media player to **On** in Home Assistant.

## Use cases

- Turn on your receiver and switch to the right input when your TV or media player turns on.
- Switch the receiver to the tuner and your favorite listening mode with a single tap or a morning routine.
- Turn off the receiver when everyone leaves the house or when you go to bed.
- Control a NAD CD player or cassette deck from the same dashboard as the rest of your system.
- Jump to a radio preset or switch the tuner to FM with a button on your dashboard.
- Keep using the remote of your NAD device. With an infrared receiver, the media player follows the changes you make with it.

## Prerequisites

{% include integrations/infrared_controlled.md %}

For example, you can use an ESPHome device with an IR LED pointed at your NAD equipment.

To follow the remote of your NAD device, you can optionally set up an infrared receiver positioned so that it can capture commands from the remote. A receiver keeps the media player in sync when the remote is used, but it is not required to control the device from Home Assistant.

NAD receivers and amplifiers can be set to one of several IR channels, so that two NAD devices in the same room can be controlled separately. This integration only works with **IR channel 0**, which is the factory default. If your receiver does not respond, check its IR channel setting. On many NAD receivers, you can toggle the IR channel by pressing the **Source <** and **Power** buttons on the front panel at the same time.

{% include integrations/config_flow.md %}

When adding the integration, first select the type of NAD device you want to control, then select the infrared emitter and, optionally, the infrared receiver.

{% configuration_basic %}
Device type:
  description: "The type of NAD device to control: **Receiver (amplifier with tuner)**, **Amplifier**, **Tuner**, **CD player**, or **Cassette deck**."
Infrared emitter:
  description: The infrared emitter entity to use for sending commands. This entity comes from another integration that is already set up with an infrared emitter, such as ESPHome.
Infrared receiver:
  description: The optional infrared receiver entity to use for capturing commands from the device's own remote. This entity comes from another integration that is already set up with an infrared receiver, such as ESPHome. Tuners have no media player to keep in sync, so they do not offer this option.
{% endconfiguration_basic %}

You can add the integration multiple times, once for each NAD device you want to control. Devices of different types can share the same infrared emitter and infrared receiver. Each combination of device type and emitter, or device type and receiver, can only be added once.

## Reconfiguring the integration

If you replace your infrared emitter, or want to add, change, or remove the infrared receiver, you can do so without removing and re-adding the integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the **NAD Infrared** integration and select it.
3. Next to the NAD device, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
4. Select the infrared emitter you want to use and, optionally, the infrared receiver, then select **Submit**.

You can only change the infrared emitter and receiver, not the device type. You can't select an emitter or receiver that another NAD device of the same type already uses.

## Supported devices

The integration uses the IR codes that NAD publishes for its equipment, combined with codes from the open [IRDB](https://github.com/probonopd/irdb) and codes captured from a NAD AVR 4 remote. All NAD components share the same IR address, so most NAD equipment from the same era is expected to work.

The following receivers have been confirmed to use these codes:

- NAD T 175, T 187, T 765, T 775, T 777, T 785 and T 787

Not every model supports every command. For example, not every receiver has all inputs or all listening modes.

If you own NAD equipment that uses codes not covered by this integration, you can help by [opening an issue](https://github.com/home-assistant/core/issues) with IR signals captured from your remote.

## Supported functionality

### Media player

Receivers, amplifiers, CD players, and cassette decks get one media player entity. Its features depend on the device type you selected. Tuners only get [buttons](#buttons).

- **Receiver and amplifier**
  - **Supported features**: Turn on, turn off, volume up, volume down, mute, source select, and sound mode select.
  - **Sources**: Input 1 to Input 7, Front, MP, and Tuner.
  - **Sound modes**: Dolby Pro Logic IIx Movie, Dolby Pro Logic IIx Music, Dolby Surround EX, DTS Neo:6 Cinema, DTS Neo:6 Music, Matrix 7.1, EARS, Enhanced stereo, Stereo downmix, Direct, and Bypass.
  - The last selected source, sound mode, and power state are remembered across restarts of Home Assistant.
- **CD player**
  - **Supported features**: Play, pause, stop, next track, and previous track.
- **Cassette deck**
  - **Supported features**: Play, pause, and stop.
  - The commands are sent to deck B. Single-cassette decks also respond to the deck B commands.

### Buttons

Buttons send the other keys of the NAD remote. Power, volume, mute, the inputs, the listening modes, and play, pause, and stop are controlled by the media player, so there are no buttons for them.
The buttons depend on the device type you selected.

- **Receiver**: The amplifier and tuner buttons below.
- **Amplifier**: Cursor up, Cursor down, Cursor left, Cursor right, Enter, Menu, A/V preset 1 to A/V preset 5, Audyssey, Late night, Tone defeat, Speaker A, Speaker B, Center volume up, Center volume down, Surround volume up, Surround volume down, Subwoofer volume up, Subwoofer volume down, Display, Dimmer, Sleep, and Test tone. Test tone is listed under the device's configuration.
- **Tuner**: AM, FM, DAB, Tuner mode, Tune up, Tune down, Search up, Search down, Preset up, Preset down, Preset/tune, Memory, Delete preset, Bank, FM blend, and Tuner enter. On North American models, the DAB button selects XM satellite radio.
- **CD player**: Repeat, Random, Time, Scan back, Scan forward, and Open/close.
- **Cassette deck**: Deck B reverse play, Deck B fast forward, Deck B rewind, and Deck B record.

The following buttons are disabled by default, because not every device has these keys. To use one that your device supports, open the device page, select the button, and enable it in its settings.

- **Tuner**: Number 0 to Number 10, and +10.
- **CD player**: Next disc and Disc 1 to Disc 5. These are for CD changers.

Pressing a button only sends the key; the integration does not track what it changes on the device.

## Data updates

The integration does not {% term polling poll %} the NAD device. After sending a command, it updates the media player to reflect the expected result.

If you configure an infrared receiver, the integration also updates the assumed state when the receiver captures a command from the device's own remote:

- **Receiver and amplifier**
  - **On**, **Off**, and the power toggle: Set the media player to on or off. When the state is unknown, the power toggle leaves it unknown.
  - **Input keys**, such as **Input 1** or **Tuner**: Set the source.
  - **Listening mode keys**, such as **Dolby Pro Logic IIx Movie**: Set the sound mode.
  - **Source up** and **Source down**, and the surround mode key: These keys step through the inputs or listening modes, so the integration cannot know which one is selected. They clear the source or sound mode.
- **CD player**: **Play**, **Pause**, and **Stop** set the media player to playing, paused, or idle.
- **Cassette deck**: **Play**, **Reverse play**, **Pause**, and **Stop** on deck B set the media player to playing, paused, or idle. Keys for deck A do not change the state.

Other keys, and commands from other remotes, do not change the state. All NAD components share the same IR address, so one infrared receiver can follow the remotes of several NAD devices at the same time.

## NAD Infrared automation examples

Use the NAD Infrared media player to turn on your receiver together with your other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the receiver and selecting an input

Turn on the receiver and switch to Input 1 when the TV turns on. The delay gives the receiver time to start up.

- **Trigger**: State changed
  - **Entity**: Living room TV (`media_player.living_room_tv`)
  - **To**: On
- **Action**: Turn on media player
  - **Target**: NAD receiver (`media_player.nad_receiver`)
- **Action**: Wait for time to pass (delay)
  - **Duration**: 2 seconds
- **Action**: Select media player source
  - **Target**: NAD receiver (`media_player.nad_receiver`)
  - **Source**: Input 1

{% details "YAML example for turning on the receiver and selecting an input" %}

Replace the entity IDs with the ones of your TV and NAD receiver.

{% example %}
automation: |
  alias: "Turn on NAD receiver with the TV"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_tv
      to: "on"
  actions:
    - action: media_player.turn_on
      target:
        entity_id: media_player.nad_receiver
    - delay:
        seconds: 2
    - action: media_player.select_source
      target:
        entity_id: media_player.nad_receiver
      data:
        source: input_1
{% endexample %}

{% enddetails %}

## Known limitations

- The integration uses assumed state, meaning Home Assistant cannot read the actual state of the device (for example, whether it is on or off, what the current volume is, or which source is active). Without an infrared receiver, changes made with the remote or the front panel are not reflected in Home Assistant. With a receiver, only the remote is followed, and a command the receiver misses still makes the state drift.
- Volume control is step-based only; there is no way to set an absolute volume level.
- NAD receivers and amplifiers only have a mute toggle, not separate mute on and mute off commands. Muting and unmuting both send the toggle, and the mute state is not tracked.
- Selecting **Tuner** as the source while the tuner is already selected steps to the next band (AM → FM → DAB), the same as pressing the key on the remote twice.
- No power commands are known for NAD tuners, CD players, and cassette decks, so Home Assistant cannot turn them on or off.
- Fast forward, rewind, reverse play, and recording on cassette decks are only available as buttons. The media player does not show them as its state.
- Deck A of a double cassette deck cannot be controlled.
- Only IR channel 0 is supported. On IR channels 1 to 4, NAD uses a different frame format.

## Troubleshooting

{% details "The device does not respond" %}

### Symptom: The device does not respond

Turning on the device, changing the volume, or pressing a button has no effect.

#### Resolution

1. Make sure the infrared emitter has a clear line of sight to the IR receiver on the front of the NAD device.
2. Check that the NAD device is set to IR channel 0.
3. Check that the infrared emitter itself works, for example by controlling another device with it.

{% enddetails %}

{% details "Commands from the remote do not update the media player" %}

### Symptom: Pressing the remote does not update the media player

The NAD device responds to its remote, but the media player in Home Assistant does not change.

#### Description

The integration can only follow the remote when an infrared receiver is set up and picks up the remote's signals. Only the keys listed under [Data updates](#data-updates) change the state.

#### Resolution

1. Make sure you selected an infrared receiver during setup, or add one by [reconfiguring the integration](#reconfiguring-the-integration).
2. Check that the infrared receiver entity updates when you press a button on the remote. If it does not, refer to [An infrared receiver does not pick up signals](/connectivity/infrared/#an-infrared-receiver-does-not-pick-up-signals).

{% enddetails %}

{% details "A source or sound mode does nothing" %}

### Symptom: A source or sound mode does nothing

Selecting a source or sound mode has no effect, while other commands work.

#### Description

Not every NAD model has every input or every listening mode. Selecting a source or sound mode that your model does not have has no effect.

#### Resolution

1. Check whether your model has the input or listening mode, for example on its front panel or in its manual.
2. If it does not, select an input or listening mode that your model supports.

{% enddetails %}

{% details "A button does nothing" %}

### Symptom: A button does nothing

Pressing a button has no effect, while other commands work.

#### Description

Not every NAD model has every key. Buttons for keys that your model does not have are sent, but the device ignores them.

#### Resolution

Check whether the remote of your device has the key. If it does not, your model most likely does not support it, and you can disable the button.

{% enddetails %}

{% details "The infrared emitter or receiver used by this NAD device no longer exists" %}

### Symptom: "The infrared emitter or receiver used by this NAD device no longer exists"

The NAD device isn't set up, and the integration shows the error "The infrared emitter used by this NAD device no longer exists" or "The infrared receiver used by this NAD device no longer exists."

#### Description

The infrared emitter or receiver entity used by the NAD device has been removed, so the integration can't find it.

#### Resolution

[Reconfigure the NAD device](#reconfiguring-the-integration) and select a different infrared emitter or receiver. To stop following the remote, clear the infrared receiver.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
