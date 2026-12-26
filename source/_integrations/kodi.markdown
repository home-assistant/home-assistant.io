---
description: Instructions on how to integrate Kodi into Home Assistant.
ha_release: pre 0.7
ha_domain: kodi
---

The **Kodi** {% term integration %} allows you to control a [Kodi](https://kodi.tv/) multimedia system from Home Assistant.

The preferred way to set up the Kodi platform is through discovery, which requires an enabled [web interface](https://kodi.wiki/view/Web_interface) on your Kodi installation.

There is currently support for the following device types within Home Assistant:

- [Media player](#configuration)
- [Notifications](#notifications)

## Prerequisites

1. In Kodi, go to **Settings** > **Services** > **Control**.
2. Turn on **Allow remote control via HTTP**.
   Home Assistant sends its requests to the web server of Kodi.
   Note the **Port**, and if **Require authentication** is on, also the **Username** and **Password**.
3. Turn on **Allow remote control from applications on this system**, and if Home Assistant runs on another device, also **Allow remote control from applications on other systems**.
   With these, Kodi tells Home Assistant right away when something changes, over a WebSocket connection.
   Without them, Home Assistant checks Kodi for changes every 10 seconds.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the device running Kodi. For example, `192.168.1.100` or `kodi.local`."
Port:
  description: "The port of the Kodi web server, as shown under **Settings** > **Services** > **Control** in Kodi. The default is `8080`."
Uses an SSL certificate:
  description: "Turn on if you reach Kodi over HTTPS."
Username:
  description: "The username of the Kodi web server. Home Assistant asks for it only if Kodi requires authentication. The default username in Kodi is `kodi`."
Password:
  description: "The password of the Kodi web server. Home Assistant asks for it only if Kodi requires authentication."
WebSocket port:
  description: "Home Assistant asks for it only if it can't connect to Kodi on port `9090`, the Kodi default. Enter the port if you changed it in the `advancedsettings.xml` file of Kodi. Leave it empty if you don't use the WebSocket connection. Home Assistant then checks Kodi for changes every 10 seconds."
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## Kodi automation examples

Use the Kodi device triggers and keypress events to control Kodi and other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Running a script when Kodi is turned on

Customize what turning on Kodi does: when you turn on Kodi from Home Assistant, the Kodi device trigger starts this automation, which runs your turn-on script. This example uses the [Wake on LAN script](#turning-on-kodi-with-wake-on-lan).

- **Trigger**: Device
  - **Device**: Your Kodi
  - **Trigger**: Kodi turned on
- **Action**: Your turn-on script (`script.turn_on_kodi_with_wol`)

{% details "YAML example for running a script when Kodi is turned on" %}

Replace `YOUR_KODI_DEVICE_ID` with the device ID of your Kodi, and the entity IDs with the ones of your Kodi media player and turn-on script. To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your Kodi: the device ID is the last part of the page address.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Kodi: turn on"
  triggers:
    - trigger: device
      device_id: YOUR_KODI_DEVICE_ID
      domain: kodi
      entity_id: media_player.kodi
      type: turn_on
  actions:
    - action: script.turn_on_kodi_with_wol
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Running a script when Kodi is turned off

Customize what turning off Kodi does: when you turn off Kodi from Home Assistant, the Kodi device trigger starts this automation, which runs your turn-off script. This example uses the **Quit** script from [Turn off Kodi with API calls](#turn-off-kodi-with-api-calls); the other methods there work the same way.

- **Trigger**: Device
  - **Device**: Your Kodi
  - **Trigger**: Kodi turned off
- **Action**: Your turn-off script (`script.kodi_quit`)

{% details "YAML example for running a script when Kodi is turned off" %}

Replace `YOUR_KODI_DEVICE_ID` with the device ID of your Kodi, and the entity IDs with the ones of your Kodi media player and turn-off script. To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your Kodi: the device ID is the last part of the page address.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Kodi: turn off"
  triggers:
    - trigger: device
      device_id: YOUR_KODI_DEVICE_ID
      domain: kodi
      entity_id: media_player.kodi
      type: turn_off
  actions:
    - action: script.kodi_quit
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

### Automation: Changing the receiver volume with Kodi keypresses

Turn the volume of a receiver up or down when you press the volume keys on the keyboard or remote of your Kodi. This needs a Kodi keymap that sends the keypresses to Home Assistant, as described in [Keypress events](#keypress-events).

- **Trigger**: Manual event received
  - **Event type**: `kodi_keypress`
  - **Event data**: `entity_id: media_player.kodi_livingroom`
- **Action**: Choose
  - **Option 1**: Template, which checks if the key is `volume_up`, then Turn up media player volume, with the target Receiver (`media_player.receiver`)
  - **Option 2**: Template, which checks if the key is `volume_down`, then Turn down media player volume, with the target Receiver (`media_player.receiver`)
- **Mode**: Parallel

{% details "YAML example for changing the receiver volume with Kodi keypresses" %}

Replace the entity IDs with the ones of your Kodi media player and receiver.

{% example %}
automation: |
  alias: "Kodi keypress"
  mode: parallel
  triggers:
    - trigger: event
      event_type: kodi_keypress
      event_data:
        entity_id: media_player.kodi_livingroom
  actions:
    - choose:
        - conditions:
            - "{{ trigger.event.data.data.key == 'volume_up' }}"
          sequence:
            - action: media_player.volume_up
              target:
                entity_id: media_player.receiver
        - conditions:
            - "{{ trigger.event.data.data.key == 'volume_down' }}"
          sequence:
            - action: media_player.volume_down
              target:
                entity_id: media_player.receiver
{% endexample %}

{% enddetails %}

## Controlling Kodi with scripts

### Turning Kodi on/off examples

The following scripts can be used in automations for turning on/off your Kodi instance; see the [Kodi automation examples](#kodi-automation-examples).  You can also use these sequences directly in the automations without creating scripts.

#### Turning on Kodi with Wake on LAN

With this configuration, when calling `media_player/turn_on` on the Kodi device, a _magic packet_ will be sent to the specified MAC address. To use this action, first you need to configure the [`wake_on_lan`](/integrations/wake_on_lan) integration in Home Assistant, which is achieved simply by adding `wake_on_lan:` to your {% term "`configuration.yaml`" %}.

```yaml
script:
  turn_on_kodi_with_wol:
    sequence:
      - action: wake_on_lan.send_magic_packet
        data:
          mac: aa:bb:cc:dd:ee:ff
          broadcast_address: 192.168.255.255
```

#### Turn off Kodi with API calls

Here are the equivalent ways to configure each of the old options to turn off Kodi (`quit`, `hibernate`, `suspend`, `reboot`, or `shutdown`):

- **Quit** method

```yaml
script:
  kodi_quit:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: Application.Quit
```

- **Hibernate** method

```yaml
script:
  kodi_hibernate:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Hibernate
```

- **Suspend** method

```yaml
script:
  kodi_suspend:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Suspend
```

- **Reboot** method

```yaml
script:
  kodi_reboot:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Reboot
```

- **Shutdown** method

```yaml
script:
  kodi_shutdown:
    sequence:
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: System.Shutdown
```

#### Turn on and off the TV with the Kodi JSON-CEC app

For Kodi devices running 24/7 attached to a CEC capable TV (OSMC / OpenElec and systems alike running in Rasperry Pi's, for example), this configuration enables the optimal way to turn on/off the attached TV from Home Assistant while Kodi is always active and ready:

```yaml
script:
  turn_on_kodi_with_cec:
  sequence:
    - action: kodi.call_method
      target:
        entity_id: media_player.kodi
      data:
        method: Addons.ExecuteAddon
        addonid: script.json-cec
        params:
          command: activate

  turn_off_kodi_with_cec:
    sequence:
      - action: media_player.media_stop
        target:
          entity_id: media_player.kodi
      - action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: Addons.ExecuteAddon
          addonid: script.json-cec
          params:
            command: standby
```

{% important %}
This example and the following requires to have the [script.json-cec](https://github.com/joshjowen/script.json-cec) plugin installed on your Kodi player. It'll also expose the endpoints standby, toggle and activate without authentication on your Kodi player. Use this with caution.
{% endimportant %}

### Kodi action samples (media player actions)

#### Simple script to turn on the PVR in some channel as a time function

```yaml
script:
  play_kodi_pvr:
    alias: "Turn on the silly box"
    sequence:
      - alias: "TV on"
        action: media_player.turn_on
        target:
          entity_id: media_player.kodi
      - alias: "Play TV channel"
        action: media_player.play_media
        target:
          entity_id: media_player.kodi
        data:
          media_content_type: "CHANNEL"
          media_content_id: >
            {% if (now().hour < 14) or ((now().hour == 14) and (now().minute < 50)) %}
              10
            {% elif (now().hour < 16) %}
              15
            {% elif (now().hour < 20) %}
              2
            {% elif (now().hour == 20) and (now().minute < 50) %}
              10
            {% elif (now().hour == 20) or ((now().hour == 21) and (now().minute < 15)) %}
              15
            {% else %}
              10
            {% endif %}
```

#### Simple script to play a smart playlist

```yaml
script:
  play_kodi_smp:
    alias: "Turn on the silly box with random Firefighter Sam episode"
    sequence:
      - alias: "TV on"
        action: media_player.turn_on
        target:
          entity_id: media_player.kodi
      - action: media_player.play_media
        target:
          entity_id: media_player.kodi
        data:
          media_content_type: DIRECTORY
          media_content_id: special://profile/playlists/video/feuerwehrmann_sam.xsp
```

### Triggering a Kodi video library update (Kodi action)

```yaml
script:
  update_library:
    alias: "Update Kodi Library"
    sequence:
      - alias: "Call Kodi update"
        action: kodi.call_method
        target:
          entity_id: media_player.kodi
        data:
          method: VideoLibrary.Scan
```

## Notifications

The `kodi` notifications platform allows you to send messages to your [Kodi](https://kodi.tv/) multimedia system from Home Assistant.

To add Kodi to your installation, add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
notify:
  - platform: kodi
    name: NOTIFIER_NAME
    host: IP_ADDRESS
```

{% configuration %}
name:
  description: Name displayed in the frontend. The notifier will bind to the `notify.NOTIFIER_NAME` action.
  required: false
  type: string
host:
  description: The host name or address of the device that is running Kodi.
  required: true
  type: string
port:
  description: The HTTP port number.
  required: false
  default: 8080
  type: integer
proxy_ssl:
  description: Connect to Kodi with HTTPS. Useful if Kodi is behind an SSL proxy.
  required: false
  default: "`false`"
  type: boolean
username:
  description: The XBMC/Kodi HTTP username.
  required: false
  type: string
password:
  description: The XBMC/Kodi HTTP password.
  required: false
  type: string
{% endconfiguration %}

### Script example

```yaml
kodi_notification:
  sequence:
  - action: notify.NOTIFIER_NAME
    data:
      title: "Home Assistant"
      message: "Message to KODI from Home Assistant!"
      data:
        displaytime: 20000
        icon: "warning"
```

#### Message variables

{% configuration %}
title:
  description: Title that is displayed on the message.
  required: false
  type: string
message:
  description: Message to be displayed.
  required: true
  type: string
data:
  description: Configure message properties
  required: false
  type: map
  keys:
    icon:
      description: "Kodi comes with 3 default icons: `info`, `warning` and `error`, a URL to an image is also valid."
      required: false
      default: "`info`"
      type: string
    displaytime:
      description: Length in milliseconds the message stays on screen.
      required: false
      default: "`10000` ms"
      type: integer
{% endconfiguration %}

To use notifications, please see the [getting started with automation page](/getting-started/automation/).

## Keypress events

key presses of keyboards/remotes can be overwritten in Kodi and configured to send an event to Home Assistant, which can then be used in automations to, for instance, turn up/down the volume of a TV/receiver.

A keypress can be overwritten in Kodi by using the [Kodi keymap XML](https://kodi.wiki/view/Keymap) or from within the Kodi GUI using the [Keymap Editor add-on](https://kodi.wiki/view/Add-on:Keymap_Editor).

An example of the Kodi keymap configuration using XML, which will overwrite the volume_up/volume_down buttons and instead send an event to Home Assistant:

```xml
<keymap>
  <global>
    <keyboard>
      <volume_up>NotifyAll("KodiLivingroom", "OnKeyPress", {"key":"volume_up"})</volume_up>
      <volume_down>NotifyAll("KodiLivingroom", "OnKeyPress", {"key":"volume_down"})</volume_down>
    </keyboard>
  </global>
</keymap>
```

The `"KodiLivingroom"` can be set to any value and will be present in the event data as the `"sender"`
The `"OnKeyPress"` is needed to identify the event in Home Assistant, do not change this.
The `{"key":"volume_up"}` can contain any JSON which will be present in the event data under the `"data"` key, normally this is used to identify which key was pressed.

For possible keyboard key names, see: https://kodi.wiki/view/List_of_keynames
For other actions, see: https://kodi.wiki/view/Keymap#Keynames

For the example above, when the volume up key is pressed, an event in Home Assistant will be fired that looks like this:
```yaml
event_type: kodi_keypress
data:
  type: keypress
  device_id: 72e5g0ay5621f5d719qd8cydj943421a
  entity_id: media_player.kodi_livingroom
  sender: KodiLivingroom
  data:
    key: volume_up
```

To turn the volume of a receiver up or down with these events, see the [automation that changes the receiver volume with Kodi keypresses](#automation-changing-the-receiver-volume-with-kodi-keypresses).

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
