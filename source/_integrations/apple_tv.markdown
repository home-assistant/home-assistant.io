---
description: Instructions on how to integrate Apple TV devices into Home Assistant.
ha_release: 0.49
ha_domain: apple_tv
---

The **Apple TV** {% term integration %} allows you to control an Apple TV (any generation).

There is currently support for the following entities within the Apple TV device:

- [Media Player](#media-player)
- [Remote](#remote)
- [Keyboard](#keyboard) `binary_sensor` and text input actions

{% include integrations/config_flow.md %}

If Home Assistant asks for a pairing PIN but none appears on your TV, see the [PIN troubleshooting steps](#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen).

## Media player

The Apple TV media player platform will create a Media Player entity for each
Apple TV discovered on your network.
This entity will display the active app and playback controls.

### Launching apps

You can launch apps using the `media_player.select_source` action, or using the
“Apps” folder in the media browser.

Using the `media_player.play_media` action, you can also use `Deep Links` to
launch specific content in applications.

Examples of some `Deep Links` for popular applications:

| App       | URL                                                                   |
| --------- | --------------------------------------------------------------------- |
| YouTube   | youtube://watch/dQw4w9WgXcQ                                          |
| Netflix   | https://www.netflix.com/title/80234304                                |
| Disney+   | https://www.disneyplus.com/series/the-beatles-get-back/7DcWEeWVqrkE   |
| Apple TV+ | https://tv.apple.com/show/severance/umc.cmc.1srk2goyh2q2zdxcx605w8vtx |

The simplest way to find useful `Deep Links` is to use the “Share” feature in iOS
or macOS versions of the App. Share sheets will often have a “Copy” or
“Copy link” feature. For apps that have a web-accessible version, links copied
from the browser usually work too. Such links may not work if a developer
maintains separate iOS and tvOS apps. More methods of discovering links
supported by apps can be found in the
[pyatv documentation](https://pyatv.dev/development/apps/#app-deep-links).

Examples:

```yaml
# Open the Netflix app at a specific title
action: media_player.play_media
data:
  media_content_type: url
  media_content_id: https://www.netflix.com/title/80234304
target:
  entity_id: media_player.living_room_apple_tv
```

```yaml
# Open a specific YouTube video:
action: media_player.play_media
data:
  media_content_type: url
  media_content_id: youtube://watch/dQw4w9WgXcQ
target:
  entity_id: media_player.living_room_apple_tv
```

### Grouping speakers

An Apple TV can play its audio on HomePods at the same time, as an AirPlay group. Use the [`media_player.join`](/actions/media_player.join/) action on the Apple TV and list the HomePods in `group_members`. The HomePods must also be set up with the Apple TV integration.

[`media_player.unjoin`](/actions/media_player.unjoin/) on a HomePod removes it from the group. On the Apple TV, it ends the group.

```yaml
# Also play the living room Apple TV's audio in the bedroom
action: media_player.join
target:
  entity_id: media_player.living_room_apple_tv
data:
  group_members:
    - media_player.bedroom_homepod
```

The `group_members` attribute lists the Apple TV first, then the other devices in its group.

## Remote

The Apple TV remote platform will automatically create a Remote entity for each Apple TV
configured on your Home Assistant instance.
These entities allow you to turn the device on/off and to send control commands.

The following commands are currently available:

- `wakeup`
- `suspend`
- `home`
- `top_menu`
- `menu`
- `control_center`
- `turn_on`
- `turn_off`
- `select`
- `play`
- `pause`
- `up`
- `down`
- `left`
- `right`
- `volume_up`
- `volume_down`
- `previous`
- `next`
- `skip_backward`
- `skip_forward`

**NOTE:** Not all commands are supported by all Apple TV versions.

### Action `send_command`

| Service data<br>attribute | Optional | Description                                                                                                                   |
| ------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `entity_id`               | no       | `entity_id` of the Apple TV                                                                                                   |
| `command`                 | no       | Command, or list of commands to be sent                                                                                       |
| `num_repeats`             | yes      | Number of times to repeat the commands                                                                                        |
| `delay_secs`              | yes      | Interval in seconds between one send and another <br> This is a `float` value e.g. 1, 1.2 etc.                                |
| `hold_secs`               | yes      | Number of seconds to hold the button. <br> This is a `float` value but please use 0 for not hold and 1 for holding the button |

### Examples

Create a script to invoke the Netflix application based on the application icon
being in a fixed place on the home screen:

```yaml
lounge_appletv_netflix:
  alias: "Select Netflix"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.lounge_appletv
      data:
        delay_secs: 1.5
        command:
          - top_menu
          - home
          - right
          - select
```

Script using the quick action menu to send your Apple TV to sleep and turn off
the Media Player:

```yaml
apple_tv_sleep:
  alias: "Make the Apple TV sleep"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.lounge_appletv
      data:
        command:
          - suspend
    - action: media_player.turn_off
      target:
        entity_id: media_player.lounge_appletv
```

Send 3 `left` commands with delay between each:

```yaml
action: remote.send_command
target:
  entity_id: remote.apple_tv
data:
  num_repeats: 3
  delay_secs: 2.5
  command:
    - left
```

## Keyboard

The Apple TV remote platform will automatically create a Binary sensor entity
for each Apple TV configured on your Home Assistant instance to determine if the
on-screen keyboard is active.

Three actions are available for sending text to the focused input field: [Set keyboard text](/actions/apple_tv.set_keyboard_text/), [Append keyboard text](/actions/apple_tv.append_keyboard_text/), and [Clear keyboard text](/actions/apple_tv.clear_keyboard_text/). They require that the keyboard is currently focused on the device.

The `config_entry_id` can be found under {% my integrations title="**Settings** > **Devices & services**" %} > **Apple TV** > your device. It is the last part of the URL when viewing the device page.

For automations that use the keyboard, see the [Apple TV automation examples](#apple-tv-automation-examples).

{% include integrations/actions.md %}

## Apple TV automation examples

Use the keyboard sensor and actions to type for you on your Apple TV. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Clear the search text when the keyboard appears

Clear the search text whenever the on-screen keyboard is activated.

- **Trigger**: State changed
  - **Entity**: My Apple TV Keyboard focused (`binary_sensor.my_apple_tv_keyboard_focused`)
  - **From**: Off
  - **To**: On
- **Action**: Clear keyboard text
  - **Apple TV**: Your Apple TV

{% details "YAML example for clearing the search text" %}

Replace `YOUR_CONFIG_ENTRY_ID` with the ID of your Apple TV (see [Keyboard](#keyboard)).

{% example %}
automation: |
  alias: "Always start with clear Apple TV search text"
  triggers:
    - trigger: state
      entity_id: binary_sensor.my_apple_tv_keyboard_focused
      from: "off"
      to: "on"
  actions:
    - action: apple_tv.clear_keyboard_text
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
{% endexample %}

{% enddetails %}

### Automation: Type a search query when the keyboard appears

Type a search query when the on-screen keyboard appears.

- **Trigger**: State changed
  - **Entity**: My Apple TV Keyboard focused (`binary_sensor.my_apple_tv_keyboard_focused`)
  - **From**: Off
  - **To**: On
- **Action**: Set keyboard text
  - **Apple TV**: Your Apple TV
  - **Text**: `Severance`

{% details "YAML example for typing a search query" %}

Replace `YOUR_CONFIG_ENTRY_ID` with the ID of your Apple TV (see [Keyboard](#keyboard)).

{% example %}
automation: |
  alias: "Search for a show on Apple TV"
  triggers:
    - trigger: state
      entity_id: binary_sensor.my_apple_tv_keyboard_focused
      from: "off"
      to: "on"
  actions:
    - action: apple_tv.set_keyboard_text
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        text: "Severance"
{% endexample %}

{% enddetails %}

## FAQ

### My Apple TV does not turn on/off when I press on/off in the frontend

That is correct; it only toggles the power state in Home Assistant. See the
example above to use the quick action menu. This can be used on Apple TVs
running tvOS 14.0 or later.

### Is it possible to see if a device is on without interacting with it

No

### When adding a new device, a PIN code is requested, but none is shown on the screen

This can happen when pairing the AirPlay protocol if the Apple TV is asleep, AirPlay is turned off, or the AirPlay access settings are too restrictive. Do the following:

1. Wake the Apple TV and make sure your TV is turned on and switched to the Apple TV input so the on-screen PIN prompt can appear.
2. On your Apple TV, go to **Settings** > **AirPlay and HomeKit**, make sure **AirPlay** is turned on, and set **Allow Access** to **Anyone on the Same Network** (or **Everyone on the Same Network** on older tvOS versions), then try again.
3. If that does not resolve the issue, open the **Home** app on your iPhone or iPad, go to **Home Settings** > **Speakers & TV**, and set access to **Everyone**. In some network configurations, restricting access to the same network prevents the Apple TV from displaying the PIN prompt or completing pairing.
4. Make sure Home Assistant and your Apple TV are on the same local network. Check that your router does not isolate guest devices or block <abbr title="multicast Domain Name System">mDNS</abbr> traffic.

### The buttons (play, pause, etc.) do not work

The tvOS apps themselves decide what commands they support and when they support
them. Likely, the app you are using does not support the action you are trying
to perform. Before writing an issue about this, verify if the same action is possible with the
Remote app in iOS. If that is the case, please write a bug in
[pyatv](https://github.com/postlund/pyatv/issues/new?assignees=&labels=bug&template=bug_report.yml)
and include logs (see Debugging below).

### Setting volume doesn't work on my Apple TV

Volume control functionality depends on how the Apple TV is set up.
All volume controls should work if the Apple TV is connected to a
HomePod or HomePod stereo pair. If the Apple TV is connected to
TV speakers and with volume control
over HDMI CEC (Settings -> Remotes and Devices -> Volume Control) only volume
up/down controls will work. If volume control is over IR then volume cannot be
controlled remotely through the Apple TV, but you can integrate your
TV or soundbar directly.

### I'm trying to play a stream via AirPlay, but it doesn't work

The Apple TV is quite picky when it comes to which formats it plays. The best bet is MP4. If it doesn't
work, it's likely because of the media format.

### "No devices found on the network" error during setup even when connecting by IP

Ensure AirPlay is enabled and configured properly. See [this FAQ entry](#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen).

## Debugging

If you have any problems and intend to write an issue, make sure you have the
relevant logs included. For this integration, you can enable them like this:

```yaml
logger:
  logs:
    pyatv: debug
    homeassistant.components.apple_tv: debug
```

By providing logs directly when creating the issue, you will likely get help
much faster.
