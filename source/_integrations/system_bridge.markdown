---
description: How to integrate the System Bridge integration into Home Assistant.
ha_release: 2021.6
ha_domain: system_bridge
---

[System Bridge](https://system-bridge.timmo.dev) is an application that runs on your local machine to share system information via its API/WebSocket. You can also send commands to the device such as opening a URL or sending keyboard keypresses.

## Use cases

- **Keep an eye on your computers**: See CPU, memory, disk, GPU, network, and battery usage on a dashboard, and get notified when a disk fills up or a battery runs low.
- **Automate around your computer**: Turn the lights down when your computer locks, or react to the camera being in use.
- **Control your computer from Home Assistant**: Lock, sleep, or shut down the computer, turn its displays off, control its media, or open a URL on it.
- **Send notifications to your desktop**: Show a notification with buttons and a sound on the computer, such as when someone rings the doorbell.

## Supported devices

The integration works with any computer running [System Bridge](https://system-bridge.timmo.dev) 5.28.6 or later. System Bridge has packages for Linux and Windows. macOS isn't officially supported, but you can build System Bridge from source to run it there. Some features depend on the operating system; see [Known limitations](#known-limitations).

## Prerequisites

### Version

This integration requires System Bridge 5.28.6 or later. Older versions aren't supported.

### Key or pairing code

Home Assistant signs in to System Bridge with a key of its own. To set it up, you need a key or a pairing code from the computer. Open the System Bridge [web client](https://system-bridge.timmo.dev/using/web-client/) on the computer and go to **Settings** > **Devices**, or run `system-bridge client key create "Home Assistant"` there. A pairing code works once, for 5 minutes, and Home Assistant trades it for its key.

If you set up the integration with the System Bridge token before keys, Home Assistant trades the token for a key of its own the next time it connects. There's nothing you need to do.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of the computer running System Bridge.
Port:
  description: The port System Bridge listens on. The default is `9170`, and you can change it on the computer with the `SYSTEM_BRIDGE_PORT` environment variable.
Key or pairing code:
  description: A key or a pairing code from **Settings** > **Devices** in the System Bridge web client. You can also paste the link a pairing code comes with. Pairing again replaces Home Assistant's key, rather than adding another.
{% endconfiguration_basic %}

Home Assistant discovers computers running System Bridge on your network. A discovered computer shows up under {% my integrations title="**Settings** > **Devices & services**" %}, and you only need to enter a key or a pairing code.

## Binary sensors

This integration provides the following binary sensors:

| Name                  | Description                                      |
| --------------------- | ------------------------------------------------ |
| AC Power              | Whether the device is on AC power                |
| Battery Is Charging   | Whether the battery is charging                  |
| Busy                  | Whether a service, timer, or check is busy       |
| Camera In Use         | Whether the camera/webcam is in use              |
| Session lock          | Whether the user's session is Locked or Unlocked |
| Pending Reboot        | Whether a reboot is pending                      |
| New Version Available | Whether a new version is available               |

The **Busy** binary sensor needs System Bridge 5.31.0 or later, with at least one [services provider](https://system-bridge.timmo.dev/features/services/) set up on the computer.
Home Assistant adds it once the computer has a provider, and removes it when the computer has none.
The sensor is unavailable while Home Assistant can't tell whether the computer is busy:

- while any provider fails
- while a provider reports something System Bridge can't use, unless something else is busy
- after Home Assistant starts or reconnects, until System Bridge next reports

System Bridge reads the providers once a minute, so the sensor can take up to a minute to change.

## Sensors

This integration provides the following sensors:

| Name                      | Description                                                       |
| ------------------------- | ----------------------------------------------------------------- |
| Battery                   | Battery level of the device                                       |
| Battery State             | Charging state of the battery                                     |
| Battery Time Remaining    | When the battery is expected to run out                           |
| Boot Time                 | Time the device was turned on                                     |
| CPU Package Power         | Power draw of the whole CPU package in watts                      |
| CPU Speed                 | The current CPU speed                                             |
| Disk Read Rate            | Total read rate across all disks                                  |
| Disk Write Rate           | Total write rate across all disks                                 |
| Displays Connected        | Number of displays connected                                      |
| Display Resolution X      | Display resolution (across)                                       |
| Display Resolution Y      | Display resolution (down)                                         |
| Display Refresh Rate      | Display refresh rate                                              |
| Filesystem(s)             | Space used for each drive letter / filesystem mount               |
| GPU Memory Free           | GPU memory free in GB                                             |
| GPU Usage %               | GPU usage percentage                                              |
| Idle Time                 | Time since the user's last keyboard or mouse input                |
| Kernel                    | Version information of the Kernel                                 |
| Latest Version            | System Bridge Latest Version                                      |
| Load                      | System load percentage                                            |
| Load Average (1 min)      | Load average over 1 minute                                        |
| Power Usage               | Power usage in watts (if available)                               |
| Memory Free               | Memory (RAM) free in GB                                           |
| Memory Used               | Memory (RAM) used in GB                                           |
| Memory Usage              | Memory (RAM) % used                                               |
| Network Download Rate     | Total download rate System Bridge reports for the device          |
| Network Upload Rate       | Total upload rate System Bridge reports for the device            |
| Interface SSID            | The Wi-Fi network a wireless interface is connected to            |
| Interface Signal Strength | Wi-Fi signal strength of a wireless interface in dBm              |
| Operating System          | Version information of the Operating System                       |
| Processes                 | Shows count of processes on the system                            |
| Swap Usage                | Swap % used                                                       |
| Version                   | System Bridge Version                                             |

These sensors are also available, but are not enabled by default:

| Name                     | Description                                     |
| ------------------------ | ----------------------------------------------- |
| Battery Power            | Battery power draw in watts                     |
| Battery Voltage          | Battery voltage in volts                        |
| CPU Core Power           | Power draw of each CPU core in watts            |
| CPU Temperature          | The current temperature of the CPU              |
| CPU Voltage              | The current voltage of the CPU                  |
| Per-disk Read Rate       | Read rate of each disk                          |
| Per-disk Write Rate      | Write rate of each disk                         |
| GPU Core Clock Speed     | GPU core clock speed in MHz                     |
| GPU Decoder Usage        | GPU video decoder usage percentage              |
| GPU Encoder Usage        | GPU video encoder usage percentage              |
| GPU Memory Clock Speed   | GPU memory clock speed in MHz                   |
| GPU Fan Speed            | GPU fan speed in RPM                            |
| GPU Fan Speed Percentage | GPU fan speed percentage                        |
| GPU Memory Total         | Total GPU memory                                |
| GPU Memory Used          | GPU memory used in GB                           |
| GPU Memory Usage         | GPU memory used percentage                      |
| GPU Performance State    | GPU performance state, such as `P0`             |
| GPU Power Limit          | GPU power limit in watts                        |
| GPU Power Usage          | GPU power usage                                 |
| GPU Temperature          | The current temperature of the GPU              |
| Interface Download Rate  | Download rate of each network interface         |
| Interface Upload Rate    | Upload rate of each network interface           |
| Interface Link Rate      | Wi-Fi link rate of a wireless interface in Mbps |
| Load CPU                 | Load percentage of each CPU core                |
| Load Average (5 min)     | Load average over 5 minutes                     |
| Load Average (15 min)    | Load average over 15 minutes                    |
| Swap Used                | Swap used in GB                                 |

Load average sensors are only added on devices that report a load average.

Per-core CPU sensors are named after the core, such as `Load CPU 0` and `CPU core 0 power`. The CPU power sensors show as unknown on devices that don't report CPU power.

Not every GPU reports every value. GPU sensors System Bridge can't read for a GPU, such as encoder and decoder usage on some integrated GPUs, show as unknown.

Network interface sensors are named after the interface, such as `eth0 download rate`. The download and upload rate sensors show Mbit/s by default, and you can change the unit in the entity settings. Loopback interfaces are left out, and sensors for an interface that appears later, such as a USB network adapter, are added when it first shows up. The Wi-Fi sensors are unknown while the interface isn't connected, and aren't available on macOS.

Per-disk sensors are named after the disk, such as `/dev/sda1 read rate`. They're only added for disks that report read and write activity, and a disk that appears later, such as a USB drive, gets its sensors when it first shows up.

Each battery System Bridge finds, including ones in connected devices such as a wireless mouse or headset, also gets a level and a state sensor named after its model, such as `PRO X SUPERLIGHT 2c battery`. They're enabled for connected devices, and disabled by default for the device's own batteries, which the battery sensors above already cover. Sensors for a battery that appears later, such as a headset being switched on, are added when it first shows up. The AC Power binary sensor is only added on devices that report it, so desktops don't get one.

Each service, timer, or check System Bridge reports gets a health sensor named after it, shown under **Diagnostic** on the device page.
Like the **Busy** binary sensor, these sensors need System Bridge 5.31.0 or later and a [services provider](https://system-bridge.timmo.dev/features/services/).
Home Assistant adds a sensor when a service first appears, and removes it when the service is gone.

The states, from worst to best, are **Failed**, **Missing**, **Inactive**, **Stale**, **Degraded**, **Warning**, **Running**, **Paused**, and **OK**.
**Stale** usually means the provider has started failing, so the last health it reported may be out of date.
A service that was already **Failed**, **Missing**, or **Inactive** keeps that state instead.
If a newer version of System Bridge reports a health that Home Assistant doesn't recognize yet, the sensor shows **Unknown**.

A health sensor is unavailable while Home Assistant has no health for the service:

- while its provider fails and hasn't reported since System Bridge started
- while the service is left out of a report because of an error
- after Home Assistant starts or reconnects, until System Bridge next reports

## Display controls

Each display that reports its brightness gets a `Display YOUR_DISPLAY_ID brightness` number entity to set its brightness from 0 to 100%. Each display that reports its power state gets a `Display YOUR_DISPLAY_ID power` switch entity to turn it on or off. The switch shows off when the display is in standby, suspended, or off. A display connected later gets its entities when it first reports these values. A display that reports neither value doesn't get these entities.

Brightness is set through the backlight on built-in screens and over Display Data Channel Command Interface (DDC/CI) on external monitors. Power is set over DDC/CI. On Linux with Hyprland, screens that don't support DDC/CI are turned on and off through Hyprland.

## Power buttons

The integration provides a button for each power command: **Sleep**, **Hibernate**, **Restart**, **Shut down**, **Lock**, and **Log out**. Pressing one sends the command to the device straight away, with no confirmation, so add a confirmation to any dashboard button that uses them. If System Bridge reports an error for a command, pressing the button shows it.

The buttons do the same as the [`system_bridge.power_command`](/actions/system_bridge.power_command/) action, and are easier to add to a dashboard or an automation.

## Command buttons

Each command in the device's [command allowlist](https://system-bridge.timmo.dev/features/commands/) gets a button named after it. Adding, renaming, or removing a command in System Bridge adds, renames, or removes its button straight away.

Pressing a button runs the command on the device and waits for it to finish. Pressing it shows an error if the command can't run, exits with a code other than `0`, or doesn't finish within a few seconds. A command that takes longer keeps running on the device.

Anyone who can press the button in Home Assistant can run the command, so only add commands to the allowlist that you're happy to run from Home Assistant.

## Power controls

On Linux with power-profiles-daemon, the **Power profile** select entity shows the active power profile, such as **Balanced**, **Performance**, or **Power saver**, and switches to another. Only the profiles the device supports are listed.

On Linux, the **Keep awake** switch entity keeps the device from idling, so it doesn't lock, blank the screen, or sleep for being idle. Turn it off to let the device idle again. On Omarchy, this is the same as the bar's stay awake switch.

Each entity is added once the device first reports it, so devices without power profiles or keep awake support don't get them. These need System Bridge 5.20.0 or later.

## Media player

The integration provides a media player for the media currently playing on your device. It shows the title, artist, album, position and other details System Bridge reports, and you can play, pause, stop and skip tracks. If System Bridge reports cover art for the media, such as an album cover, the media player shows it too. This works for a web address of the image, and for an image in GIF, JPEG, PNG, or WebP format.

What else you can control depends on the operating system:

- **Linux**: With System Bridge 5.20.0 or later, you can also seek, set the volume, and turn shuffle and repeat on or off, when the player supports it.
- **Windows**: Shuffle and repeat are shown, but can't be changed.
- **macOS**: Only play, pause and stop are available.

When more than one app is playing, the media player follows the one that's playing, or else the first one that's paused. With System Bridge 5.23.0 or later, its source list holds every player it can see: pick one to show and control that player, or pick `Automatic` to go back to following the playing one. The pick resets when Home Assistant restarts.

### Audio devices

The `Audio` media player sets the volume of whichever output is the system default and mutes it, so it's the system volume. It follows the default when you switch outputs, which makes it the one to use in automations. Its source list holds your outputs: pick one to make it the default. The volume on the main media player is the playing app's own volume, not the system volume.

Each audio output, such as speakers or headphones, also gets a media player named after it, such as `Speakers output`, to set its volume and mute it.

Each audio input, such as a microphone, gets a `Microphone input volume` number entity to set its volume from 0 to 100%, and a `Microphone input mute` switch entity to mute it. An input only gets these entities once System Bridge reports its volume or mute state. The `Audio input` select entity picks the default input.

An audio device connected later, such as a USB headset, gets its entities when it first shows up, and they become unavailable while it's disconnected.

Audio devices need System Bridge 5.16.0 or later, on Linux or Windows. On Linux, they also require `pactl` with JSON support (PulseAudio 16 or later), using PulseAudio or PipeWire with `pipewire-pulse`.

## Media source

This integration is available as a media source to use with the media browser integration. You can browse and view media from your system to media players such as your web browser and other supported media players.

## Update

The integration provides an update component, which will notify you when a new version of the app is available.

## Notifiers

The **System Bridge** {% term integration %} adds a notify {% term entity %} for each computer. To send a plain notification, use the `notify.send_message` {% term action %}. For more notification options, see [Send message](/actions/system_bridge.send_message/). To close a notification, see [Dismiss message](/actions/system_bridge.dismiss_message/). For further instructions on using notifiers in automations, refer to the [getting started with automation page](/getting-started/automation/).

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_computer
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
{% endexample %}

### Notification events

With System Bridge 5.20.0 or later, each computer has a notification {% term event %} {% term entity %}, such as `event.my_computer_notification`. It fires when a notification sent by Home Assistant is clicked or closed on the computer, and, with System Bridge 5.27.0 or later, when System Bridge sends a notification from anywhere.

| Event type | Attributes | When |
| ---------- | ---------- | ---- |
| `sent` | `notification_id`, `title`, `message`, `buttons` | System Bridge sent a notification, from Home Assistant or another app. `buttons` lists each button's `id` and `label`. |
| `clicked` | `notification_id`, `action` | The notification or one of its buttons was clicked. `action` is the button's `id`, or `default` for the notification itself. |
| `closed` | `notification_id`, `reason` | The notification closed without a click. `reason` is `expired`, `dismissed` or `closed`. |

`notification_id` is the same for every event about one notification, and matches the `id` that `system_bridge.send_message` returned, so you can follow a notification from `sent` to its click or close. Linux reports clicks and closes, Windows only clicks, and macOS neither.

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: event.my_computer_notification
      not_from: unavailable
  conditions:
    - condition: state
      entity_id: event.my_computer_notification
      attribute: event_type
      state: clicked
    - condition: template
      value_template: "{{ trigger.to_state.attributes.action == 'unlock' }}"
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
{% endexample %}

### Power events

Each computer has a power {% term event %} {% term entity %}, such as `event.my_computer_power`. It fires when the computer goes to sleep, shuts down, or wakes.

| Event | Event type | When |
| ----- | ---------- | ---- |
| **Sleeping** | `sleeping` | The computer is about to sleep. |
| **Shutting down** | `shutting_down` | The computer is about to shut down or restart. Only Linux computers report this. |
| **Resumed** | `resumed` | The computer woke from sleep. If Home Assistant had disconnected, it reports this when it reconnects, which can be a little later than when the computer woke. |

**Resumed** doesn't fire if the computer booted after losing power or restarting, or if Home Assistant restarted while the computer was asleep.

For an example, see [turning off the desk light when the computer sleeps or shuts down](#automation-turn-off-the-desk-light-when-the-computer-sleeps-or-shuts-down).

{% include integrations/actions.md %}

## Data updates

System Bridge sends data to Home Assistant as it changes, over a WebSocket connection. If no data arrives for 30 seconds, Home Assistant checks the connection is still open and reconnects if it isn't.

With System Bridge 5.24.0 and later, the computer tells Home Assistant just before it goes to sleep or shuts down, so its entities become unavailable straight away. Home Assistant logs once that the computer is unavailable, and once when it's back.

While the computer can't be reached, Home Assistant tries to reconnect after 30 seconds, then waits twice as long after each failed attempt, up to 2 minutes. Once it reconnects, the entities update again.

## Known limitations

- Display brightness and power controls aren't available on macOS.
- A display can report its brightness or power state without supporting changes to it. In that case, the action fails and shows the error message from System Bridge.
- Some monitors stop responding to DDC/CI when they're off, so they can't be turned back on from Home Assistant.

## System Bridge automation examples

{% include docs/paste_yaml_tip.md %}

### Automation: Lock your computer when you leave home

This automation locks the computer when everyone has left home. Replace `button.my_computer_lock` with your computer's **Lock** button.

- **Trigger**: Zone occupancy cleared
  - **Zone**: Home (`zone.home`)
- **Action**: Press button
  - **Target**: Computer lock (`button.my_computer_lock`)

{% details "YAML example for locking the computer when you leave home" %}

{% example %}
automation: |
  alias: "Lock the computer when leaving home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: button.press
      target:
        entity_id: button.my_computer_lock
{% endexample %}

{% enddetails %}

### Automation: Notify when a disk is nearly full

This automation sends a notification to your phone when a disk on the computer is more than 90% full. Replace `sensor.my_computer_c_space_used` with the space used sensor of the disk.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: C: drive space used (`sensor.my_computer_c_space_used`)
  - **Above**: `90`
- **Action**: Send a notification message
  - **Target**: My phone (`notify.my_phone`)
  - **Title**: `Disk nearly full`
  - **Message**: The C: drive on your computer is more than 90% full.

{% details "YAML example for a notification when a disk is nearly full" %}

{% example %}
automation: |
  alias: "Computer disk nearly full"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_computer_c_space_used
      above: 90
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Disk nearly full"
        message: "The C: drive on your computer is more than 90% full."
{% endexample %}

{% enddetails %}

### Automation: Show a notification on the computer when the doorbell rings

This automation shows a notification on the computer when someone rings the doorbell. Replace `event.front_door_doorbell` with your doorbell's event entity, and `notify.my_computer` with your computer's notify entity.

- **Trigger**: Doorbell rang
  - **Target**: Front door doorbell (`event.front_door_doorbell`)
- **Action**: Send a notification message
  - **Target**: My computer (`notify.my_computer`)
  - **Title**: `Doorbell`
  - **Message**: Someone is at the door.

{% details "YAML example for a notification on the computer when the doorbell rings" %}

{% example %}
automation: |
  alias: "Doorbell notification on the computer"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_computer
      data:
        title: "Doorbell"
        message: "Someone is at the door."
{% endexample %}

{% enddetails %}

### Automation: Turn off the desk light when the computer sleeps or shuts down

This automation turns off the light on your desk when the computer goes to sleep or shuts down. Replace `event.my_computer_power` with your computer's **Power** event entity, and `light.desk` with your light.

- **Trigger**: Event received
  - **Target**: My computer power (`event.my_computer_power`)
  - **Event type**: Sleeping and Shutting down
- **Action**: Turn off light
  - **Target**: Desk light (`light.desk`)

{% details "YAML example for turning off the desk light when the computer sleeps or shuts down" %}

{% example %}
automation: |
  alias: "Turn off the desk light with the computer"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.my_computer_power
      options:
        event_type:
          - sleeping
          - shutting_down
  actions:
    - action: light.turn_off
      target:
        entity_id: light.desk
{% endexample %}

{% enddetails %}

## Troubleshooting

{% details "Can't connect to System Bridge" %}

### Symptom: Setup fails to connect, or the computer's entities stay unavailable

#### Description

Home Assistant can't reach System Bridge on the host and port you entered. The computer's entities are also unavailable while it sleeps or is turned off. This is expected, and they update again once it's back.

#### Resolution

1. Check that System Bridge is running on the computer, for example by opening its [web client](https://system-bridge.timmo.dev/using/web-client/).
2. Check the host and port. From another device on your network, open `http://YOUR_COMPUTER:9170` in a browser, using your port if you changed it. If the System Bridge web client loads, that device can reach the computer.
3. Check that the computer's firewall, and any routing between Home Assistant and the computer, allows incoming connections on the System Bridge port.
4. If the computer gets its IP address from DHCP, give it a fixed address, or use its hostname. To change the host or port of a computer you already added, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **System Bridge**, then select **Reconfigure** on the computer's entry. A computer that Home Assistant discovered gets its address updated automatically.

{% enddetails %}

{% details "Authentication failed" %}

### Symptom: Home Assistant asks you to reauthenticate

#### Description

System Bridge no longer accepts Home Assistant's key, for example after it was removed under **Settings** > **Devices** in the web client, or after reinstalling System Bridge.

#### Resolution

Under {% my integrations title="**Settings** > **Devices & services**" %}, select **Reconfigure** on the notification and enter a new key or pairing code.

{% enddetails %}

{% details "System Bridge upgrade required" %}

### Symptom: A repair issue says "System Bridge upgrade required"

#### Description

The computer runs a System Bridge version older than 5.28.6. Home Assistant doesn't set up the integration until System Bridge is updated.

#### Resolution

Update System Bridge on the computer. Home Assistant keeps retrying, and sets up the integration once the update is done.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. Removing it doesn't change System Bridge on your computer. To stop System Bridge as well, uninstall it there.

{% include integrations/remove_device_service.md %}
