---
description: Instructions on how to integrate a LG webOS TV within Home Assistant.
ha_release: 0.18
ha_domain: webostv
---

The **LG webOS TV** {% term integration %} allows you to control a [LG](https://www.lg.com/) webOS TV.

There is currently support for the following device types within Home Assistant:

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
  description: It is possible to select which sources will be available to the media player. When the TV is powered on press the **CONFIGURE** button in the {% term integration %} card and select the sources to enable. If you don't select any source the media player will offer all of the sources of the TV.
{% endconfiguration_basic %}

## Supported devices

LG webOS TV devices running webOS 2.0 and above.

## Supported functionality

The **LG webOS TV** integration provides the following entities.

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

To turn on your TV from Home Assistant, you need to create an automation using the [TV turn on requested](/triggers/webostv.turn_on/) trigger. Without this automation, the TV appears as unavailable when it is off.

If you want to use an automation to turn on an LG webOS TV, install an {% term integration %} such as [HDMI-CEC](/integrations/hdmi_cec/) or [Wake-on-LAN](/integrations/wake_on_lan/). They provide an action that can power on the TV.

A common setup for webOS 3.0 and higher is to use Wake-on-LAN. For this to work, your TV should be connected to your network through Ethernet instead of wireless, and you should enable **LG Connect Apps** in the TV network settings, or **Mobile App** in the general settings on older models. The exact setting name can vary by model and webOS version.

{% important %}
This usually only works if the TV is connected to the same network. Routing the Wake-on-LAN packet to a different subnet requires special configuration on your router or may not be possible.
{% endimportant %}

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

### [WakeOnLan](/integrations/wake_on_lan/) does not work

On newer models (2025+), WakeOnLan may need to be enabled in the TV settings by going to **Settings** > **Support** > **IP control settings** > **Wake on LAN**.
For other models (2017+) the same settings is under **Settings** > **General** > **Mobile TV On** > **Turn On Via WiFi**, see [these instructions](https://support.quanticapps.com/hc/en-us/articles/115005985729-How-to-turn-on-my-LG-Smart-TV-using-the-App-WebOS-).

### Pairing fails when trying to add the TV

Make sure to enable *LG Connect Apps* feature in *Network* settings of the TV.

## Known limitations

- If Home Assistant and your TV are not on the same network, you need to create a firewall rule, which allows a connection on ports 3000 & 3001 with the TCP protocol from Home Assistant to your TV.
- Most newer TV firmware does not allow passing the `icon` parameter to the `notify` command, the TV will ignore the icon and only display the message.
- On some TV firmware versions, passing the `icon` parameter to the `notify` command can prevent the notification from being shown.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
