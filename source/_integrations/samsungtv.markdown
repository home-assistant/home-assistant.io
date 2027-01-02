---
description: Instructions on how to integrate a Samsung Smart TV into Home Assistant.
ha_release: 0.13
ha_domain: samsungtv
---

The **Samsung Smart TV** {% term integration %} allows you to control a [Samsung Smart TV](https://www.samsung.com/uk/tvs/all-tvs/).

Use cases: turn the TV off when everyone leaves home, pause playback when the doorbell rings, switch to a streaming app or HDMI input from a dashboard, or send remote key sequences from an automation.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of the TV.
PIN:
  description: "The PIN displayed on your TV. Only asked for TVs that use the encrypted protocol (some H and J series models). On other models, accept the authorization popup on the TV instead."
{% endconfiguration_basic %}

## Supported devices

The following Samsung TV models are known to be supported by the integration:

- Samsung Smart TVs with Tizen operating system (2016 and later)
- Samsung TVs with WebSocket API support
- Samsung TV models with both REST API and WebSocket capabilities

For specific model compatibility, check your TV's specifications to ensure it has a smart platform and network connectivity.

## Supported functionality

The Samsung Smart TV integration provides the following entities and functionality:

### Media player

- **Power control**: Turn the TV on and off
- **Volume control**: Adjust volume and mute/unmute
- **Channel selection**: Change channels directly by number
- **Source selection**: Switch between TV, HDMI inputs, and applications
- **Playback control**: Play and pause media
- **Next and previous track**: Sent to the TV as channel up and channel down

### Remote

- **Key commands**: Send remote control commands to your TV using standard key codes
- **Command sequences**: Execute multiple commands in sequence
- **Extended key support**: Navigation, menu control, and specialized functions

### Diagnostics

- **Device diagnostics**: Troubleshooting information for device connectivity and status

{% include integrations/triggers.md %}

## Samsung Smart TV automation examples

Use the **Device is requested to turn on** trigger to decide how your TV turns on. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the TV with Wake on LAN

Turn on the TV with a magic packet when you turn on the TV from Home Assistant. This example uses the [Wake on LAN](/integrations/wake_on_lan/) integration, so set that up first.

- **Trigger**: Device
  - **Device**: Your Samsung TV
  - **Trigger**: Device is requested to turn on
- **Action**: Send magic packet
  - **MAC address**: `aa:bb:cc:dd:ee:ff`

{% details "YAML example for turning on the TV with Wake on LAN" %}

Replace `YOUR_TV_DEVICE_ID` with the device ID of your TV, and `aa:bb:cc:dd:ee:ff` with the MAC address of your TV. To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your TV: the device ID is the last part of the page address.

<!-- textlint-disable terminology -->
{% example %}
automation: |
  alias: "Turn on living room TV with Wake on LAN"
  triggers:
    - trigger: device
      device_id: YOUR_TV_DEVICE_ID
      domain: samsungtv
      type: samsungtv.turn_on
  actions:
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "aa:bb:cc:dd:ee:ff"
{% endexample %}
<!-- textlint-enable terminology -->

{% enddetails %}

## Data updates

The integration polls every TV every 10 seconds to check if it is on. Depending on the model, it uses the local REST API, the WebSocket connection, or the legacy remote connection.
If the TV supports UPnP, volume level and mute state are pushed to Home Assistant through UPnP events.

### Turn on action

If the integration knows the MAC address of the TV from discovery, it will attempt to wake it using wake on LAN when calling turn on. Wake on LAN must be enabled on the TV for this to work. If the TV is connected to a smart strip or requires a more complex turn-on process, a `turn_on` action can be provided that will take precedence over the built-in wake on LAN functionality.

You can create an automation from the user interface, from the device create a new automation and select the  **Device is requested to turn on** automation.
For an example that uses Wake on LAN, see the [automation that turns on the TV with Wake on LAN](#automation-turning-on-the-tv-with-wake-on-lan).

Any other [actions](/docs/automation/action/) to power on the device can be configured.

### Usage

#### Changing channels

Changing channels can be done by calling the `media_player.play_media` action
with the following payload:

```yaml
entity_id: media_player.samsung_tv
media_content_id: 590
media_content_type: channel
```

#### Selecting a source

It's possible to switch between the 2 sources `TV` and `HDMI`.
Some older models also expose the installed applications through the WebSocket, in which case the source list is adjusted accordingly.

### Remote

The integration supports the `remote` platform. The remote allows you to send key commands to your TV with the `remote.send_command` action. The supported keys vary between TV models.

{% details "Full keycodes list" %}

#### Power Keys

Key|Description
---|-----------
KEY_POWEROFF|PowerOFF
KEY_POWERON|PowerOn
KEY_POWER|PowerToggle

____________

#### Input Keys

Key|Description
---|-----------
KEY_SOURCE|Source
KEY_COMPONENT1|Component1
KEY_COMPONENT2|Component2
KEY_AV1|AV1
KEY_AV2|AV2
KEY_AV3|AV3
KEY_SVIDEO1|SVideo1
KEY_SVIDEO2|SVideo2
KEY_SVIDEO3|SVideo3
KEY_HDMI|HDMI
KEY_FM_RADIO|FMRadio
KEY_DVI|DVI
KEY_DVR|DVR
KEY_TV|TV
KEY_ANTENA|AnalogTV
KEY_DTV|DigitalTV
KEY_AMBIENT|AmbientMode

____________

#### Number Keys

Key|Description
---|-----------
KEY_1|Key1
KEY_2|Key2
KEY_3|Key3
KEY_4|Key4
KEY_5|Key5
KEY_6|Key6
KEY_7|Key7
KEY_8|Key8
KEY_9|Key9
KEY_0|Key0

____________

#### Misc Keys

Key|Description
---|-----------
KEY_PANNEL_CHDOWN|3D
KEY_ANYNET|AnyNet+
KEY_ESAVING|EnergySaving
KEY_SLEEP|SleepTimer
KEY_DTV_SIGNAL|DTVSignal

____________

#### Channel Keys

Key|Description
---|-----------
KEY_CHUP|ChannelUp
KEY_CHDOWN|ChannelDown
KEY_PRECH|PreviousChannel
KEY_FAVCH|FavoriteChannels
KEY_CH_LIST|ChannelList
KEY_AUTO_PROGRAM|AutoProgram
KEY_MAGIC_CHANNEL|MagicChannel

____________

#### Volume Keys

Key|Description
---|-----------
KEY_VOLUP|VolumeUp
KEY_VOLDOWN|VolumeDown
KEY_MUTE|Mute

____________

#### Direction Keys

Key|Description
---|-----------
KEY_UP|NavigationUp
KEY_DOWN|NavigationDown
KEY_LEFT|NavigationLeft
KEY_RIGHT|NavigationRight
KEY_RETURN|NavigationReturn/Back
KEY_ENTER|NavigationEnter
KEY_EXIT|NavigationExit

____________

#### Media Keys

Key|Description
---|-----------
KEY_REWIND|Rewind
KEY_STOP|Stop
KEY_PLAY|Play
KEY_FF|FastForward
KEY_REC|Record
KEY_PAUSE|Pause
KEY_LIVE|Live
KEY_QUICK_REPLAY|fnKEY_QUICK_REPLAY
KEY_STILL_PICTURE|fnKEY_STILL_PICTURE
KEY_INSTANT_REPLAY|fnKEY_INSTANT_REPLAY

____________

#### Picture in Picture

Key|Description
---|-----------
KEY_PIP_ONOFF|PIPOn/Off
KEY_PIP_SWAP|PIPSwap
KEY_PIP_SIZE|PIPSize
KEY_PIP_CHUP|PIPChannelUp
KEY_PIP_CHDOWN|PIPChannelDown
KEY_AUTO_ARC_PIP_SMALL|PIPSmall
KEY_AUTO_ARC_PIP_WIDE|PIPWide
KEY_AUTO_ARC_PIP_RIGHT_BOTTOM|PIPBottomRight
KEY_AUTO_ARC_PIP_SOURCE_CHANGE|PIPSourceChange
KEY_PIP_SCAN|PIPScan

____________

#### Modes

Key|Description
---|-----------
KEY_VCR_MODE|VCRMode
KEY_CATV_MODE|CATVMode
KEY_DSS_MODE|DSSMode
KEY_TV_MODE|TVMode
KEY_DVD_MODE|DVDMode
KEY_STB_MODE|STBMode
KEY_PCMODE|PCMode

____________

#### Color Keys

Key|Description
---|-----------
KEY_GREEN|Green
KEY_YELLOW|Yellow
KEY_CYAN|Cyan
KEY_RED|Red

____________

#### Teletext

Key|Description
---|-----------
KEY_TTX_MIX|TeletextMix
KEY_TTX_SUBFACE|TeletextSubface

____________

#### AspectRatio

Key|Description
---|-----------
KEY_ASPECT|AspectRatio
KEY_PICTURE_SIZE|PictureSize
KEY_4_3|AspectRatio4:3
KEY_16_9|AspectRatio16:9
KEY_EXT14|AspectRatio3:4(Alt)
KEY_EXT15|AspectRatio16:9(Alt)

____________

#### Picture Mode

Key|Description
---|-----------
KEY_PMODE|PictureMode
KEY_PANORAMA|PictureModePanorama
KEY_DYNAMIC|PictureModeDynamic
KEY_STANDARD|PictureModeStandard
KEY_MOVIE1|PictureModeMovie
KEY_GAME|PictureModeGame
KEY_CUSTOM|PictureModeCustom
KEY_EXT9|PictureModeMovie(Alt)
KEY_EXT10|PictureModeStandard(Alt)

____________

#### Menus

Key|Description
---|-----------
KEY_MENU|Menu
KEY_TOPMENU|TopMenu
KEY_TOOLS|Tools
KEY_HOME|Home
KEY_CONTENTS|Contents
KEY_GUIDE|Guide
KEY_DISC_MENU|DiscMenu
KEY_DVR_MENU|DVRMenu
KEY_HELP|Help

____________

#### OSD

Key|Description
---|-----------
KEY_INFO|Info
KEY_CAPTION|Caption
KEY_CLOCK_DISPLAY|ClockDisplay
KEY_SETUP_CLOCK_TIMER|SetupClock
KEY_SUB_TITLE|Subtitle

____________

#### Zoom

Key|Description
---|-----------
KEY_ZOOM_MOVE|ZoomMove
KEY_ZOOM_IN|ZoomIn
KEY_ZOOM_OUT|ZoomOut
KEY_ZOOM1|Zoom1
KEY_ZOOM2|Zoom2

____________

#### Other Keys

Key|Description
---|-----------
KEY_WHEEL_LEFT|WheelLeft
KEY_WHEEL_RIGHT|WheelRight
KEY_ADDDEL|Add/Del
KEY_PLUS100|Plus100
KEY_AD|AD
KEY_LINK|Link
KEY_TURBO|Turbo
KEY_CONVERGENCE|Convergence
KEY_DEVICE_CONNECT|DeviceConnect
KEY_11|Key11
KEY_12|Key12
KEY_FACTORY|KeyFactory
KEY_3SPEED|Key3SPEED
KEY_RSURF|KeyRSURF
KEY_FF_|FF_
KEY_REWIND_|REWIND_
KEY_ANGLE|Angle
KEY_RESERVED1|Reserved1
KEY_PROGRAM|Program
KEY_BOOKMARK|Bookmark
KEY_PRINT|Print
KEY_CLEAR|Clear
KEY_VCHIP|VChip
KEY_REPEAT|Repeat
KEY_DOOR|Door
KEY_OPEN|Open
KEY_DMA|DMA
KEY_MTS|MTS
KEY_DNIe|DNIe
KEY_SRS|SRS
KEY_CONVERT_AUDIO_MAINSUB|ConvertAudioMain/Sub
KEY_MDC|MDC
KEY_SEFFECT|SoundEffect
KEY_PERPECT_FOCUS|PERPECTFocus
KEY_CALLER_ID|CallerID
KEY_SCALE|Scale
KEY_MAGIC_BRIGHT|MagicBright
KEY_W_LINK|WLink
KEY_DTV_LINK|DTVLink
KEY_APP_LIST|ApplicationList
KEY_BACK_MHP|BackMHP
KEY_ALT_MHP|AlternateMHP
KEY_DNSe|DNSe
KEY_RSS|RSS
KEY_ENTERTAINMENT|Entertainment
KEY_ID_INPUT|IDInput
KEY_ID_SETUP|IDSetup
KEY_ANYVIEW|AnyView
KEY_MS|MS
KEY_MORE|
KEY_MIC|
KEY_NINE_SEPERATE|
KEY_AUTO_FORMAT|AutoFormat
KEY_DNET|DNET
KEY_MINUS|Minus

____________

#### Auto Arc Keys

Key|Description
---|-----------
KEY_AUTO_ARC_C_FORCE_AGING|
KEY_AUTO_ARC_CAPTION_ENG|
KEY_AUTO_ARC_USBJACK_INSPECT|
KEY_AUTO_ARC_RESET|
KEY_AUTO_ARC_LNA_ON|
KEY_AUTO_ARC_LNA_OFF|
KEY_AUTO_ARC_ANYNET_MODE_OK|
KEY_AUTO_ARC_ANYNET_AUTO_START|
KEY_AUTO_ARC_CAPTION_ON|
KEY_AUTO_ARC_CAPTION_OFF|
KEY_AUTO_ARC_PIP_DOUBLE|
KEY_AUTO_ARC_PIP_LARGE|
KEY_AUTO_ARC_PIP_LEFT_TOP|
KEY_AUTO_ARC_PIP_RIGHT_TOP|
KEY_AUTO_ARC_PIP_LEFT_BOTTOM|
KEY_AUTO_ARC_PIP_CH_CHANGE|
KEY_AUTO_ARC_AUTOCOLOR_SUCCESS|
KEY_AUTO_ARC_AUTOCOLOR_FAIL|
KEY_AUTO_ARC_JACK_IDENT|
KEY_AUTO_ARC_CAPTION_KOR|
KEY_AUTO_ARC_ANTENNA_AIR|
KEY_AUTO_ARC_ANTENNA_CABLE|
KEY_AUTO_ARC_ANTENNA_SATELLITE|

____________

#### Panel Keys

Key|Description
---|-----------
KEY_PANNEL_POWER|
KEY_PANNEL_CHUP|
KEY_PANNEL_VOLUP|
KEY_PANNEL_VOLDOW|
KEY_PANNEL_ENTER|
KEY_PANNEL_MENU|
KEY_PANNEL_SOURCE|
KEY_PANNEL_ENTER|

____________

#### Extended Keys

Key|Description
---|-----------
KEY_EXT1|
KEY_EXT2|
KEY_EXT3|
KEY_EXT4|
KEY_EXT5|
KEY_EXT6|
KEY_EXT7|
KEY_EXT8|
KEY_EXT11|
KEY_EXT12|
KEY_EXT13|
KEY_EXT16|
KEY_EXT17|
KEY_EXT18|
KEY_EXT19|
KEY_EXT20|
KEY_EXT21|
KEY_EXT22|
KEY_EXT23|
KEY_EXT24|
KEY_EXT25|
KEY_EXT26|
KEY_EXT27|
KEY_EXT28|
KEY_EXT29|
KEY_EXT30|
KEY_EXT31|
KEY_EXT32|
KEY_EXT33|
KEY_EXT34|
KEY_EXT35|
KEY_EXT36|
KEY_EXT37|
KEY_EXT38|
KEY_EXT39|
KEY_EXT40|
KEY_EXT41|

Some codes are different on the 2016+ TVs. For example, `KEY_POWEROFF` is `KEY_POWER` on the newer TVs.

The code list has been extracted from: <https://github.com/kdschlosser/samsungctl> and <https://github.com/jaruba/ha-samsungtv-tizen/blob/master/Key_codes.md>
{% enddetails %}

**Example to send sequence of commands:**

```yaml
action: remote.send_command
target:
  device_id: 72953f9b4c9863e28ddd52c87dcebe05
data:
  command:
    - KEY_MENU
    - KEY_RIGHT
    - KEY_UP
    - KEY_UP
    - KEY_ENTER

```

## Known limitations

### Subnet/VLAN restrictions

Samsung Smart TVs do not allow WebSocket connections across different subnets or VLANs. If your TV is not on the same subnet as Home Assistant, the integration will fail to establish a connection. It may be possible to bypass this issue by using IP masquerading or a proxy.

With IP masquerading (source NAT) on your router, connections from Home Assistant to the TV appear to come from the router's address on the TV's subnet, which the TV accepts. Masquerade these TCP ports from Home Assistant to the TV:

- `8001` and `8002`: the WebSocket remote and REST API, used for pairing, control, and the power state.
- `9197`: the UPnP media renderer, used for the volume level and mute state.

#### Volume level and mute state

Home Assistant finds the TV's UPnP media renderer with SSDP, which uses multicast and does not cross subnets. If SSDP finds nothing, the integration tries the renderer's standard address on Tizen TVs, `http://<TV address>:9197/dmr`.

The TV then reports volume and mute changes through UPnP events. These need a connection in the opposite direction, from the TV to Home Assistant:

1. Home Assistant starts a small HTTP server to receive the events, on a random free port (on Linux, usually between `32768` and `60999`).
2. It sends a `SUBSCRIBE` request to the TV with a `CALLBACK` header pointing to that server: `http://<Home Assistant address>:<port>/notify`.
3. The TV answers with a subscription ID and a timeout. From then on, it sends a `NOTIFY` request to the callback address whenever the volume or mute state changes. Home Assistant renews the subscription before it expires.

Masquerading does not change the callback address, so the TV connects to Home Assistant directly. If your firewall blocks connections from the TV's subnet to Home Assistant, changes made with the remote are not shown in Home Assistant, but setting the volume from Home Assistant still works. To receive the events, allow TCP connections from the TV to Home Assistant on that port range. The port changes every time Home Assistant starts, so it cannot be limited to a single port.

#### Turning on the TV

Wake on LAN broadcasts are not forwarded between subnets by default. If your router supports it, you can configure magic packet forwarding to the TV's subnet and use the [**Send magic packet**](/actions/wake_on_lan.send_magic_packet/#good-to-know) action. Otherwise, use the [**Device is requested to turn on**](/triggers/samsungtv.turn_on/) trigger with an action that can power on the TV without Wake on LAN, such as turning on a device connected to the TV over HDMI-CEC.

### H and J models

Some televisions from the H and J series use an encrypted protocol and require manual pairing with the TV. This is automatically detected when attempting to send commands using the WebSocket connection, and will trigger the corresponding authentication flow.

## Troubleshooting

### Samsung TV keeps asking for permission

The default setting on newer televisions is to ask for permission on every connection attempt.

#### Resolution

1. On your TV, navigate to **Device connection manager** > **Access notification**.
2. Change the setting to **First time only**.
3. In **Device connection manager** > **Device list**, clean up any previous connection attempts from Home Assistant.

After making these changes, the TV should no longer ask for permission on each connection.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
