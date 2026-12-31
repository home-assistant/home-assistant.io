---
description: Instructions on how to integrate Samsung TVs via their ExLink (RS-232) serial port into Home Assistant.
ha_release: 2026.9
ha_domain: samsung_exlink
---

The **Samsung TV via ExLink** {% term integration %} lets you control Samsung consumer TVs by connecting to their RS-232 serial port, which Samsung markets as **ExLink** (also written EX-Link or EXT Link). Because Home Assistant talks straight to the TV, control is local and fast, and it also works on TVs that lack smart features or a network connection.

Controlling a TV over ExLink is more reliable and responsive than using the TV's network or IR interfaces. It also allows you to control TVs that do not have smart features or network connectivity.

This integration speaks the serial control protocol only; it does not use the TV's network or Wi-Fi APIs. For network control, use the [Samsung Smart TV]({% link _integrations/samsungtv.markdown %}) integration instead.

## Supported devices

The following devices have been tested with the integration:

- Samsung The Frame (LS03B, 2022), using a 3.5&nbsp;mm cable
- Samsung QN55S84FAFXZC, using a 3.5&nbsp;mm cable

In general, Samsung consumer TVs (The Frame, Q-series, 8000-series, and similar) that expose an ExLink control port are supported.

Samsung TVs expose ExLink in one of two ways:

- A native 3.5&nbsp;mm ExLink jack, found on higher-end sets (Q70 and above).
- A USB port together with the proprietary Samsung USB-to-ExLink dongle, used on the 8000 and Q60 series.

## Unsupported devices

- Samsung TVs that do not have an ExLink jack and do not support the Samsung USB-to-ExLink dongle.
- Samsung commercial displays that use the MDC protocol rather than ExLink.

## Prerequisites

{% include integrations/serial_connected.md %}

- On Samsung TVs, connect a serial cable into the ExLink jack, or use the Samsung USB-to-ExLink dongle. Serial settings are 9600&nbsp;baud, 8 data bits, no parity, and 1 stop bit (8N1).
- On TVs that use the USB-to-ExLink dongle, **EXT Link Support** and **USB Serial** must be enabled in the TV's hidden service menu. To open it, with the TV off, press **Mute → 1 → 8 → 2 → Power** on the IR remote. The exact location of these settings varies by model, so consult your TV's documentation.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Port:
    description: "The serial port the TV is connected to. Select it from the list of ports that Home Assistant found, which includes the ports shared by your serial proxies. For a port on another system, select **Enter manually** and enter its URL, such as `socket://192.168.1.10:4001`."
TV generation:
    description: "Optional. Select your TV's generation so Home Assistant can translate the active input back into a named source (for example, `HDMI 1`). Samsung encodes this read-back value differently per generation. Leave it empty if your model is not listed; you can still switch sources, but the currently active input is then tracked only from the commands Home Assistant sends."
{% endconfiguration_basic %}

## Supported functionality

The integration adds a single media player {% term entity %} for the TV.

### Media player

For supported TVs, you can use Home Assistant to:

- Turn the TV on and off.
- Change the volume and step it up or down.
- Mute and unmute the TV.
- Select the input source.

### Remote

The integration also creates a remote entity for the TV. You can use it to turn the TV on or off, or to send one or more remote key commands with the [**Send remote command**](/actions/remote.send_command/) action. Use Samsung ExLink key names, such as `KEY_HOME` or `KEY_VOLUP`. For the full list, see the [key names in the samsung-exlink library](https://github.com/home-assistant-libs/samsung-exlink/blob/main/src/samsung_exlink/const.py). Whether a key has an effect depends on your TV model.

The remote entity state follows the TV's reported power state. It becomes unavailable when the serial connection is lost.

 To send a key command from the UI:
 
 1. Go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}.
 2. Select **Send remote command** (`remote.send_command`).
 3. Select **Add target** and choose your TV's remote entity.
 4. In **Command**, enter `KEY_HOME`.
 5. Select **Perform action**.
 
 If you prefer YAML, use the following action with your TV's remote entity ID:

```yaml
action: remote.send_command
target:
  entity_id: remote.samsung_tv
data:
  command: KEY_HOME
```

## Samsung TV via ExLink automation examples

Use the Samsung TV media player to tie your TV into the rest of your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning off the TV when everyone leaves home

Turn off the TV when nobody is home anymore.

- **Trigger**: State changed
  - **Entity**: Home (`zone.home`)
  - **To**: `0`
- **Action**: Turn off media player
  - **Target**: Your Samsung TV (`media_player.samsung_tv`)

{% details "YAML example for turning off the TV when everyone leaves home" %}

Replace the entity ID with the one of your Samsung TV.

{% example %}
automation: |
  alias: "Turn off the living room TV when away"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: media_player.turn_off
      target:
        entity_id: media_player.samsung_tv
{% endexample %}

{% enddetails %}

### Automation: Switching to the HDMI input when starting movie night

Turn on the TV and switch it to HDMI 1 when you turn on movie night. **Movie night** is a toggle {% term helper %} that you create separately under {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}.

- **Trigger**: State changed
  - **Entity**: Movie night (`input_boolean.movie_night`)
  - **To**: On
- **Action**: Turn on media player
  - **Target**: Your Samsung TV (`media_player.samsung_tv`)
- **Action**: Select media player source
  - **Target**: Your Samsung TV (`media_player.samsung_tv`)
  - **Source**: HDMI 1

{% details "YAML example for switching to the HDMI input when starting movie night" %}

Replace the entity IDs with the ones of your toggle helper and Samsung TV.

{% example %}
automation: |
  alias: "Movie night switches the TV to HDMI 1"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_night
      to: "on"
  actions:
    - action: media_player.turn_on
      target:
        entity_id: media_player.samsung_tv
    - action: media_player.select_source
      target:
        entity_id: media_player.samsung_tv
      data:
        source: "HDMI 1"
{% endexample %}

{% enddetails %}

## Data updates

Samsung TVs do not report changes on their own over ExLink, so Home Assistant {% term polling polls %} the TV every 5 seconds for its power state, volume, mute state, and input source.

While the TV is in standby it does not answer status queries. This is treated as the TV being off (not unavailable), and the volume, mute, and input source controls are only offered once the TV is on.

The active input source is only read back from the TV when a TV generation is selected during setup. Without it, the source shown reflects the last input Home Assistant selected, and changes made with the TV's own remote are not detected.

## Known limitations

- While the TV is in standby, it only accepts the power-on command. The volume, mute, and input source controls are hidden until the TV is on.
- Reading back the active input source requires selecting a known TV generation during setup. Without it, the input shown reflects only what Home Assistant last selected.
- Different Samsung generations encode the source read-back value differently. If your model is not in the list of known generations, the active input cannot be named automatically.
- Some TVs and firmware do not answer status queries at all. On those sets, the power state and other attributes are tracked only from the commands Home Assistant sends.

## Troubleshooting

### Can't set up the device

#### Symptom: "Failed to connect"

When trying to set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant could not communicate with the TV over the serial port.

#### Resolution

To resolve this issue, try the following steps:

1. On TVs that use the USB-to-ExLink dongle, make sure **EXT Link Support** and **USB Serial** are enabled in the TV's service menu (to open it, with the TV off, press **Mute → 1 → 8 → 2 → Power**).
2. If you use the 3.5&nbsp;mm ExLink jack, try turning off **USB Serial** in the TV settings. On some models, enabling this setting disables the 3.5&nbsp;mm connection.
3. Verify the cable is connected to the TV's 3.5&nbsp;mm ExLink jack (or the Samsung USB-to-ExLink dongle) and is fully seated.
4. Confirm the correct serial port was selected, and that no other software is using it.

### The TV becomes unavailable

If the serial connection is lost, the entity becomes unavailable and Home Assistant automatically reconnects. Check the cable and, for network serial proxies, the network connection between Home Assistant and the proxy.

Note that a TV in standby is shown as off, not unavailable. The entity only becomes unavailable when the serial connection itself drops.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
