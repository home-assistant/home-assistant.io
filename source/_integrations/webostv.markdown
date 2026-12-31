---
description: Instructions on how to integrate a LG webOS TV within Home Assistant.
ha_release: 0.18
ha_domain: webostv
---

The **LG webOS TV** {% term integration %} allows you to control a [LG](https://www.lg.com/) webOS TV.

There is currently support for the following device types within Home Assistant:

- [Binary sensor](/integrations/binary_sensor/)
- [Media player](/integrations/media_player/)
- [Notifications](/integrations/notify/)
- [Switch](/integrations/switch/)

To begin with enable *LG Connect Apps* feature in *Network* settings of the TV.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "The Hostname or IP address of your TV. You can find it in your router."
{% endconfiguration_basic %}

## Configuration options

The integration provides the following configuration options:

{% configuration_basic %}
Sources:
  description: It is possible to select which sources will be available to the media player. The TV must be on to load its list of sources. If you don't select any source the media player will offer all of the sources of the TV.
{% endconfiguration_basic %}

To change these options, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **LG webOS TV**, and select the cogwheel {% icon "mdi:cog-outline" %} next to your TV.

### Advanced Wake-on-LAN options

Expand **Advanced Wake-on-LAN options** to change how the integration sends wake-up packets.
Both fields are optional.
Leave them empty to use the default broadcast address and the MAC addresses reported by your TV.

{% configuration_basic %}
Broadcast address:
  description: "The IPv4 address to send the magic packet to. Defaults to `255.255.255.255` and is normally not changed. If your TV is on another subnet, enter that subnet's broadcast address, for example `192.168.20.255`. Your network must allow the packet to reach the TV."
MAC address:
  description: "The MAC address of the TV to wake up. Overrides the MAC addresses reported by the TV. Accepts common formats, such as `AA:BB:CC:DD:EE:FF`, `AA-BB-CC-DD-EE-FF`, or `AABBCCDDEEFF`."
{% endconfiguration_basic %}

## Supported devices

LG webOS TV devices running webOS 2.0 and above.

## Supported functionality

The **LG webOS TV** integration provides the following entities.

### Binary sensors

When your TV first connects, Home Assistant creates binary sensors for each HDMI port the TV reports.
The sensor names include the port name, such as **HDMI1**.
The sensors are unavailable while the TV is off.

- **HDMI1 signal**
  - **Description** — Shows **Connected** when the TV receives a video signal on HDMI1 and **Disconnected** otherwise.
  - **Remarks** — The sensor can show **Disconnected** even when the HDMI cable is plugged in.
- **HDMI1 5v** (disabled by default)
  - **Description** — Shows **On** when the TV detects 5 V on HDMI1 and **Off** otherwise.
  - **Remarks** — You can [enable this diagnostic sensor](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) to check whether a device still supplies 5 V when it stops sending video.

### Media players

- **TV media player**
  - **Description**: Controls your TV. Use it to turn the TV off, change the volume, switch the source or channel, and control playback.
  - **Remarks**: This entity takes the name of your TV.

### Switches

- **Screen** (disabled by default)
  - **Description**: Turns off the TV screen while the TV keeps running, so you can keep listening to the sound. Turn the switch back on to show the picture again. You have to [enable this entity](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) before you can use it.
  - **Remarks**: This entity is unavailable when the TV is off, even if the TV media player remains available (for example, because you use the [**TV turn on requested**](/triggers/webostv.turn_on/) trigger). Not all TVs support turning the screen on or off. If your TV doesn't support it, you'll see an error the first time you use the switch, and the entity becomes unavailable from then on.

{% include integrations/triggers.md %}

### Turning on the TV from Home Assistant

To turn on your TV from Home Assistant, the integration uses Wake-on-LAN.
This works on webOS 3.0 and newer when Wake-on-LAN is enabled on the TV (see [Troubleshooting](#turning-on-the-tv-does-not-work)) and a <abbr title="Media Access Control">MAC</abbr> address is available.
The integration uses the MAC addresses reported by your TV unless you enter an override in [Advanced Wake-on-LAN options](#advanced-wake-on-lan-options).

If you have an automation that uses the [TV turn on requested](/triggers/webostv.turn_on/) trigger, it is used instead of the integration's Wake-on-LAN.
Use an automation when Wake-on-LAN doesn't work for your setup, or you want to turn it on using [HDMI-CEC](/integrations/hdmi_cec/) or [infrared](/integrations/lg_infrared/).

If a MAC address is known, the TV appears as **off** when it is off.
If Wake-on-LAN is disabled on the TV or the wake-up packet cannot reach it, the TV may stay off without Home Assistant reporting an error.
Enable Wake-on-LAN on the TV or create a turn-on automation to use another method.

If no MAC address is known and no turn-on automation exists, the TV appears as **unavailable** when it is off.

{% include integrations/actions.md %}

## Notifications

The `notify` platform allows you to send notifications to an LG webOS TV. Each TV gets its own action, named after the TV, such as `notify.livingroom_tv`. The action name selects which TV receives the notification, so you don't target an entity. You can override the icon for individual notifications by providing a path to an alternative icon image.

This notification action takes the following options:

- `message`: The message to display on the TV.
- `icon`: An optional icon to show with the notification. In YAML, pass it inside the nested `data:` block, as in the [automation that shows a notification on the TV](#automation-showing-a-notification-on-the-tv-when-there-is-motion).

{% important %}
The icon has to be a local file accessible by Home Assistant, not a web URL. The icon does not need to be accessible by the TV. The integration sends the icon to the TV encoded inside the notification message.
{% endimportant %}

## LG webOS TV automation examples

Use your LG webOS TV together with the rest of your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Showing a notification on the TV when there is motion

Show a notification with an icon on the TV when there is motion at the front door. For the options of the notification, see [Notifications](#notifications).

- **Trigger**: State changed
  - **Entity**: Front door motion (`binary_sensor.front_door_motion`)
  - **To**: Detected
- **Action**: Send a notification with livingroom_tv
  - **Message**: `Movement detected: Front Door`
  - **Data**: `icon` with the path to the icon image

{% details "YAML example for showing a notification on the TV when there is motion" %}

Replace the entity ID with the one of your motion sensor, `livingroom_tv` with the name of your TV, and the icon path with the path to your own image.

{% example %}
automation: |
  alias: "Front door motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: notify.livingroom_tv
      data:
        message: "Movement detected: Front Door"
        data:
          icon: "/home/homeassistant/images/doorbell.png"
{% endexample %}

{% enddetails %}

### Automation: Switching to YouTube when the TV turns on

Switch the TV to YouTube right after it turns on, whether you turn it on with the TV remote or with Wake-on-LAN. To find the names of the sources your TV offers, see [Finding the available sources](#finding-the-available-sources).

- **Trigger**: State changed
  - **Entity**: Your LG webOS TV (`media_player.lg_webos_tv`)
  - **To**: On
- **Action**: Select media player source
  - **Target**: Your LG webOS TV (`media_player.lg_webos_tv`)
  - **Source**: `YouTube`

{% details "YAML example for switching to YouTube when the TV turns on" %}

Replace the entity ID with the one of your TV, and `YouTube` with the source you want.

{% example %}
automation: |
  alias: "Switch TV source to YouTube by default"
  triggers:
    - trigger: state
      entity_id: media_player.lg_webos_tv
      to: "on"
  actions:
    - action: media_player.select_source
      target:
        entity_id: media_player.lg_webos_tv
      data:
        source: "YouTube"
{% endexample %}

{% enddetails %}

## Data updates

LG webOS TV devices are automatically pushing data to Home Assistant.

## Finding the available sources

The `select_source` action of the [Media player](/integrations/media_player/) integration can launch a specific app installed on your LG TV.

To find the available sources for your TV:

1. Go to {% my tools_states title="**Settings** > **Tools** > **States**" %}.
2. Find your TV's media_player entity.
3. Look for the `source_list` attribute which contains all available sources.

{% tip %}
Source list example: `source_list: ARD Mediathek, Apps, HDMI 1, Home Dashboard, JBL Bar 1300, Media Player, Netflix, Prime Video, Public Value, Spotify - Music and Podcasts, Timer, Web Browser, YouTube, ZDFmediathek`
{% endtip %}

For an automation that switches to a source when the TV turns on, see the [automation that switches to YouTube when the TV turns on](#automation-switching-to-youtube-when-the-tv-turns-on).

## Change channel through play_media action

The `play_media` action can be used in a script to switch to the specified TV channel. It selects the best matching channel according to the `media_content_id` parameter:

 1. Channel number *(for example, '1' or '6')*
 2. Exact channel name *(for example, 'France 2' or 'CNN')*
 3. Substring in channel name *(for example, 'BFM' in 'BFM TV')*

```yaml
# Example action entry in script to switch to channel number 1
action: media_player.play_media
target:
  entity_id: media_player.lg_webos_tv
data:
  media_content_id: 1
  media_content_type: "channel"
```

```yaml
# Example action entry in script to switch to channel including 'TF1' in its name
action: media_player.play_media
target:
  entity_id: media_player.lg_webos_tv
data:
  media_content_id: "TF1"
  media_content_type: "channel"
```

## Next/Previous buttons

The behavior of the next and previous buttons is different depending on the active source:

- if the source is 'LiveTV' (television): next/previous buttons act as channel up/down
- otherwise: next/previous buttons act as next/previous track

## Troubleshooting

### Device is not automatically detected

This integration uses the [SSDP](/integrations/ssdp) integration, which must be enabled for device discovery to work.

### Turning on the TV does not work

On newer models (2025+), Wake-on-LAN may need to be enabled in the TV settings by going to **Settings** > **Support** > **IP control settings** > **Wake on LAN**.
For other models (2017+) the same settings is under **Settings** > **General** > **Mobile TV On** > **Turn On Via WiFi**, see [these instructions](https://support.quanticapps.com/hc/en-us/articles/115005985729-How-to-turn-on-my-LG-Smart-TV-using-the-App-WebOS-).

If your TV doesn't report a MAC address, enter its MAC address in [Advanced Wake-on-LAN options](#advanced-wake-on-lan-options).
If Home Assistant and the TV are on different subnets, set **Broadcast address** to the TV's subnet broadcast address.
Your router and firewall must allow the wake-up packets from Home Assistant to reach the TV.

If the TV still does not turn on, use an automation with the [TV turn on requested](/triggers/webostv.turn_on/) trigger to use another turn-on method.
This automation takes priority over the integration's Wake-on-LAN.

### Pairing fails when trying to add the TV

Make sure to enable *LG Connect Apps* feature in *Network* settings of the TV.

## Known limitations

{% important %}
Wake-on-LAN broadcasts normally stay on the same subnet.
Setting a **Broadcast address** does not configure routing or firewall rules on your network.
Waking a TV on a different subnet may require router configuration and is not supported by every network.
If wake-up packets cannot reach your TV, use a turn-on automation with another method.
{% endimportant %}

- If Home Assistant and your TV are not on the same network, you need to create a firewall rule, which allows a connection on ports 3000 & 3001 with the TCP protocol from Home Assistant to your TV.
- Most newer TV firmware does not allow passing the `icon` parameter to the `notify` command, the TV will ignore the icon and only display the message.
- On some TV firmware versions, passing the `icon` parameter to the `notify` command can prevent the notification from being shown.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
