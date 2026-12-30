---
description: Instructions on how to integrate VLC media player into Home Assistant using the telnet interface.
ha_release: 0.95
ha_domain: vlc_telnet
---

The **VLC media player via Telnet** {% term integration %} allows you to control a [VLC media player](https://www.videolan.org/vlc/index.html) using the built in telnet interface.

This action will control any instance of VLC player on the network with the telnet interface activated.
To activate the telnet interface on your VLC Player please read the [official VLC documentation](https://wiki.videolan.org/Documentation:Modules/telnet/). Also remember to add a firewall rule allowing inbound connections for the port used in the device running VLC.

In case the VLC is running on a host with a locale other than English, you may get some errors during the volume change.
This is related to the different use of the decimal separator in other countries.
Consider to set the locale to `en_US` before starting VLC.

{% include integrations/config_flow.md %}

## Playing media

When using the `media_player.play_media` action, only the "music" media type is supported for now.

The [Play specified media](/actions/media_player.play_media/) action supports the `play`, `add`, and `replace` enqueue options.
With `play`, or if you don't set `enqueue`, the media is added to the end of the VLC playlist and played right away.
With `add`, the media is added to the end of the playlist without starting playback, and with `replace`, the playlist is cleared before the media is played.
The `next` option is not supported.

## VLC app for Home Assistant

You can run a VLC Media Player on your Home Assistant installation using the official [VLC app](https://github.com/home-assistant/addons/blob/master/vlc/DOCS.md).
Using it you can play files on the local network, Internet or files and playlist locally saved to the `/share` and `/media` folder of your Home Assistant installation.
