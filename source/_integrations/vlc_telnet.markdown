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

In an automation or script, select **Add action**. Under **By target**, select your VLC media player, then choose an action.

The integration supports the following [media player actions](/integrations/media_player/#list-of-actions). Follow each link for the action's settings and YAML syntax.

- [Play media](/actions/media_player.media_play/)
- [Pause media](/actions/media_player.media_pause/)
- [Play/Pause media](/actions/media_player.media_play_pause/)
- [Stop media](/actions/media_player.media_stop/)
- [Seek media](/actions/media_player.media_seek/)
- [Next track](/actions/media_player.media_next_track/)
- [Previous track](/actions/media_player.media_previous_track/)
- [Set media player shuffle](/actions/media_player.shuffle_set/)
- [Clear media player playlist](/actions/media_player.clear_playlist/)
- [Set media player volume](/actions/media_player.volume_set/)
- [Turn up media player volume](/actions/media_player.volume_up/)
- [Turn down media player volume](/actions/media_player.volume_down/)
- [Mute/unmute media player](/actions/media_player.volume_mute/)
- [Browse media](/actions/media_player.browse_media/)
- [Play specified media](/actions/media_player.play_media/)

### Playing specific media

To start a new stream or file, select **Play specified media** and choose the item under **Media**. To resume paused playback, select **Play media** instead.

In YAML, `media_player.play_media` requires both `media_content_id` and `media_content_type`. Set `media_content_id` to a URL or media source ID and `media_content_type` to the type of media, such as `music` or `video`. The integration doesn't restrict playback to music. Playback depends on whether VLC can access the URL and play the media format.

This example plays an audio stream. Replace the entity ID and stream URL with your own.

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: "https://example.com/radio.mp3"
    media_content_type: "music"
{% endexample %}

The [Play specified media](/actions/media_player.play_media/) action supports the `play`, `add`, and `replace` enqueue options.
With `play`, or if you don't set `enqueue`, the media is added to the end of the VLC playlist and played right away.
With `add`, the media is added to the end of the playlist without starting playback, and with `replace`, the playlist is cleared before the media is played.
The `next` option is not supported.

## VLC app for Home Assistant

You can run a VLC Media Player on your Home Assistant installation using the official [VLC app](https://github.com/home-assistant/addons/blob/master/vlc/DOCS.md).
Using it you can play files on the local network, Internet or files and playlist locally saved to the `/share` and `/media` folder of your Home Assistant installation.
