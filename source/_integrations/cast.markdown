---
description: Instructions on how to integrate Google Cast into Home Assistant.
featured: true
ha_release: pre 0.7
ha_domain: cast
---

{% include integrations/config_flow.md %}

Support for mDNS discovery in your local network is mandatory for automatic discovery. Make sure that your router has this feature enabled. If mDNS does not work in your network, the IP addresses of the Cast devices can be manually entered in the configuration as mentioned below.

{% include integrations/option_flow.md %}

{% configuration_basic %}
Known hosts:
  description: "A comma-separated list of hostnames or IP-addresses of cast devices, use if mDNS discovery is not working"
Allowed UUIDs:
  description: A comma-separated list of UUIDs of Cast devices to add to Home Assistant. **Use only if you don't want to add all available devices.** The device won't be added until discovered through either mDNS or if it's included in the list of known hosts. To find the UUID for your device use a mDNS browser. Alternatively, if you're comfortable using Python, you can use the following Python command (adjust friendly names as required) - `python3 -c "import pychromecast; print(pychromecast.get_listed_chromecasts(friendly_names=['Living Room TV', 'Bedroom TV', 'Office Chromecast']))"`.
Ignore CEC:
  description: A comma-separated list of Chromecasts that should ignore CEC data for determining the active input. [See the upstream documentation for more information](https://github.com/home-assistant-libs/pychromecast#ignoring-cec-data).
{% endconfiguration_basic %}

## Home Assistant Cast

Home Assistant has its own Cast application to show the Home Assistant UI on any Chromecast device. You can use it by adding the [Cast entity row](/dashboards/entities/#cast) to your dashboards, or by calling the `cast.show_lovelace_view` action to show a specific dashboard view on a Cast device from an automation or script.

{% important %}
Home Assistant Cast requires your Home Assistant installation to be accessible via `https://`. If you're using Home Assistant Link, you don't need to do anything. Otherwise you must make sure that you have configured the `external_url` in your [configuration](/integrations/homeassistant/#homeassistant-configuration-variables).
{% endimportant %}

## Casting a camera

Home Assistant can show a live camera on a Chromecast or a TV with Chromecast built in or Google TV, for example your front door camera on the living room TV.
Since Home Assistant 2027.1, Home Assistant streams the camera over <abbr title="Web Real-Time Communication">WebRTC</abbr>, so the picture plays about 1 second behind live.
Before that, cameras played over <abbr title="HTTP Live Streaming">HLS</abbr>, which plays more than 10 seconds behind live.
Camera audio plays too, but you can't talk through the camera.
Unlike [Home Assistant Cast](#home-assistant-cast), casting a camera doesn't need an external URL.

Prerequisites:

- A Chromecast, or a TV with Chromecast built in or Google TV. Speakers, like the Google Nest Mini or Google Home, and speaker groups can't show a camera.
- A camera that Home Assistant can stream using WebRTC. This is the case if the integration of the camera supports WebRTC, or if the [`go2rtc`](/integrations/go2rtc/) integration is set up and the camera provides a video stream, like RTSP. On {% term "Home Assistant Operating System" %} and {% term "Home Assistant Container" %}, `go2rtc` is set up by default if your configuration includes [`default_config`](/integrations/default_config/).
- A network that lets the Cast device connect to the WebRTC source of the camera, for example go2rtc. If the Cast device is on a different subnet than that source, make sure your firewall allows this connection.

To cast a camera from the media browser:

1. In the sidebar, go to {% my media_browser title="**Media**" %}.
2. In the bottom-right corner, open the list of players, and select your Cast device. For more details, refer to [Browsing your media](/integrations/media_source/#browsing-your-media).
3. Select **Camera**, and then select the camera you want to cast.
   - Result: The camera appears on the device after a few seconds. If the device is already showing a camera, it appears after about 1 second.

If your camera isn't listed under **Camera**, use the [**Show camera via Google Cast**](/actions/cast.show_camera/) action instead.

### Casting a camera from an automation or script

In an automation or a script, use the [**Play specified media**](/actions/media_player.play_media/) action. Under **Media**, select **Pick media**, and then select **Camera** and the camera you want to cast.

In YAML, refer to a camera with its media source ID, `media-source://camera/<camera entity ID>`:

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room_tv
  data:
    media_content_type: "application/vnd.apple.mpegurl"
    media_content_id: "media-source://camera/camera.front_door"
{% endexample %}

The [**Show camera via Google Cast**](/actions/cast.show_camera/) action also streams a camera over WebRTC, but it never plays the camera over HLS. If WebRTC isn't possible, it fails with an error instead. It also works for cameras that aren't listed in the media browser.

### Camera casting behavior

- While a camera streams, the state of the media player is `playing`. To stop the stream, use the stop button of the media player or the [**Stop media**](/actions/media_player.media_stop/) action. This closes the app on the Cast device. Turning off the media player also ends the stream.
- Casting another camera to the same device replaces the stream.
- If the Cast device or the camera can't use WebRTC, Home Assistant plays the camera over HLS instead, without waiting. This needs a camera that can stream over HLS.
- If the WebRTC stream fails to start, Home Assistant plays the camera over HLS as well.
  If the camera refuses the stream, only that cast plays over HLS, and the next cast tries WebRTC again.
  If the Cast device can't connect to the WebRTC source of the camera, or doesn't respond within 15 seconds, cameras that you cast to that device go straight to HLS for the next 10 minutes.
  This way, a network that blocks the connection delays one cast, not every cast.
  After 10 minutes, after a restart, or after the [**Show camera via Google Cast**](/actions/cast.show_camera/) action succeeds for that device, Home Assistant tries WebRTC again.
  For help, refer to [Troubleshooting camera casting](#troubleshooting-camera-casting).
- If the WebRTC stream drops after it started, Home Assistant doesn't switch to HLS. Cast the camera again.
- The [**Play camera stream**](/actions/camera.play_stream/) action still plays the camera over HLS.

{% include integrations/actions.md %}

## Playing media

{% note %}

Chromecasts generally don't resolve hosts through mDNS and also ignore DNS servers from DHCP, they instead use Google's public DNS servers, 8.8.8.8 and 8.8.4.4.

This means media URLs must either specify the IP address of the server directly, for example, `http://192.168.1.1:8123/movie.mp4`, or be publicly resolvable, for example, `http://homeassistant.internal.mydomain.com:8123/movie.mp4` where `homeassistant.internal.mydomain.com` resolves to `192.168.1.1` using Google's DNS servers. A hostname that can't be publicly resolved, for example, `http://homeassistant.local:8123/movie.mp4`, will fail to play.

This is important when casting TTS or local media sources; the cast integration will cast such media from the local Home Assistant URL, which can be configured by navigating to **{% my network title="Settings > System > Network" %}** or by configuring an [`internal_url`](/integrations/homeassistant/#editing-the-general-settings-in-yaml).

{% endnote %}

### Using the built in media player app (Default Media Receiver)

Chromecasts can play many kinds of modern [media (image/audio/video) formats](https://developers.google.com/cast/docs/media) using the built in app Default Media Receiver. As a rule of thumb, if a Chrome browser can play a media file a Chromecast will be able to handle that too.

The media needs to be accessible via HTTP(S). Chromecast devices do not support other protocols like DLNA or playback from an SMB file share.

You can play MP3 streams like net radios, FLAC files or videos from your local network with the `media_player.play_media` action, as long as the media is accessible via HTTP(S). You need to set the `media_content_id` to the media URL and `media_content_type` to a matching content type.

```yaml
# Play a video file from the local network:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "video"
  media_content_id: "http://192.168.0.100/movies/sample-video.mkv"
```

```yaml
# Show a jpeg image:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "image/jpeg"
  media_content_id: "https://placehold.co/1024x600/0B6B94/FFFFFF/jpeg/?text=Hello,%20Home%20Assistant!"
```

Extra media metadata (for example title, subtitle, artist or album name) can be passed into the action and that will be shown on the Chromecast display.
For the possible metadata types and values, check the [Google Cast documentation > MediaInformation > metadata field](https://developers.google.com/cast/docs/media/messages#MediaInformation).

```yaml
# Play a movie from the internet, with extra metadata provided:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "video/mp4"
  media_content_id: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  extra: 
    metadata: 
      metadataType: 1
      title: "Big Buck Bunny"
      subtitle: "By Blender Foundation, Licensed under the Creative Commons Attribution license"
      images:
        - url: "https://peach.blender.org/wp-content/uploads/watchtrailer.gif"
```

```yaml
# Play a netradio, with extra metadata provided:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "audio/mp3"
  media_content_id: "http://stream.tilos.hu:8000/tilos" 
  extra: 
    metadata: 
      metadataType: 3
      title: "Radio TILOS"
      artist: "LIVE"
      images:
        - url: "https://tilos.hu/images/kockalogo.png"
```

### Casting with other apps

It's possible to play with other apps than the default media receiver.
To do so, `media_content_type` should be set to `cast`, and `media_content_id` should be a JSON dict with parameters for the app, including the app name.

### [BBC iPlayer](https://www.bbc.co.uk/iplayer)

This app doesn't retrieve its own metadata, so if you want the cast interface or media player card to show titles and/or images you will have to provide the data yourself. See the examples below.

Note: Media ID is NOT the 8 digit alphanumeric in the URL, it can be found by right-clicking the playing video. E.g., [this episode](https://www.bbc.co.uk/iplayer/episode/b09w7fd9/bitz-bob-series-1-1-castle-makeover) shows:

|          |                                 |
| -------- | ------------------------------- |
| 2908kbps | dash (mf_cloudfront_dash_https) |
| b09w70r2 | 960x540                         |

With b09w70r2 being the `media_id`

#### Media parameters

Mandatory:

- `app_name`: `bbciplayer`
- `media_id`: Item ID

Optional:

- `is_live`: Item is a live stream

#### Example

Example values to cast [this episode](https://www.bbc.co.uk/iplayer/episode/b09w7fd9/bitz-bob-series-1-1-castle-makeover)

```yaml
  alias: "Cast BBC iPlayer to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bbciplayer",
            "media_id": "b09w70r2"
          }'
        extra: 
          metadata: 
            metadataType: 0
            title: "Bitz & Bob"
            subtitle: "Castle Makeover"
            images:
              - url: "https://ichef.bbci.co.uk/images/ic/1280x720/p07j4m3r.jpg"
```

### [BBC Sounds](https://www.bbc.co.uk/sounds)

This app doesn't retrieve its own metadata, so if you want the cast interface or media player card to show titles and/or images you will have to provide the data yourself. See the examples below.

#### Media parameters

Mandatory:

- `app_name`: `bbcsounds`
- `media_id`: Item ID

Optional:

- `is_live`: Item is a live stream

#### Example

Example values to cast [BBC Radio 1](https://www.bbc.co.uk/sounds/play/live:bbc_radio_one)

```yaml
  alias: "Cast BBC Sounds to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bbcsounds",
            "media_id": "bbc_radio_one",
            "is_live": true
          }'
        extra: 
          metadata: 
            metadataType: 0
            title: "Radio 1"
            images:
              - url: "https://sounds.files.bbci.co.uk/2.3.0/networks/bbc_radio_one/background_1280x720.png"
```

### BubbleUPNP

The BubbleUPNP app has similar functionality to the built in Default Media Receiver app, and can be used as a backup if the default app fails to play the media.

#### Media parameters

Mandatory:

- `app_name`: `bubbleupnp`
- `media_id`: The URL to play

Optional:

- `media_type`: Media type, for example, `video/mp4`, `audio/mp3`, or `image/jpeg`. Defaults to `video/mp4`.

#### Example

```yaml
'cast_bubbleupnp_to_my_chromecast':
  alias: "Cast a video to My Chromecast using BubbleUPNP"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bubbleupnp",
            "media_id": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            "media_type": "video/mp4"
          }'
```

### [NRK Radio](https://radio.nrk.no)

#### Finding Media IDs

You can find the media ID in the URL. For example:
- Live channel: <https://radio.nrk.no/direkte/p1>, media ID is `p1`
- Podcast: <https://radio.nrk.no/podkast/tazte_priv/l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314>, media ID is `l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314`
- On-demand program: <https://radio.nrk.no/serie/radiodokumentaren/sesong/201011/MDUP01004510>, media ID is `MDUP01004510`

#### Media parameters

- `app_name`: `nrkradio`
- `media_id`: NRK Radio media ID

#### Example

Example values to cast the item at <https://radio.nrk.no/podkast/tazte_priv/l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314>

```yaml
'cast_nrkradio_to_chromecast':
  alias: "Cast NRK Radio to Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "nrkradio",
            "media_id": "l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314"
          }'
```

### [NRK TV](https://tv.nrk.no)

#### Finding Media IDs

 - Live programs: the media ID is in the URL. For example, for <https://tv.nrk.no/direkte/nrk1>, the media ID is `nrk1`
 - On-demand programs: find the media ID by selecting the share button. For example, for <https://tv.nrk.no/serie/uti-vaar-hage/sesong/2/episode/2> the share link is `https://tv.nrk.no/se?v=OUHA43000207` and the media ID is `OUHA43000207`

#### Media parameters

- `app_name`: `nrktv`
- `media_id`: NRK TV media ID

#### Example

Example values to cast the item at <https://tv.nrk.no/serie/uti-vaar-hage/sesong/2/episode/2>

```yaml
'cast_nrktv_to_chromecast':
  alias: "Cast NRK TV to Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "nrktv",
            "media_id": "OUHA43000207"
          }'
```

### Plex

To cast media directly from a configured Plex server, set the fields [as documented in the Plex integration](/integrations/plex/#action-play-media) and prepend the `media_content_id` with `plex://`:

```yaml
'cast_plex_to_chromecast':
  alias: "Cast Plex to Chromecast"
  sequence:
  - action: media_player.play_media
    target:
      entity_id: media_player.chromecast
    data:
      media_content_type: movie
      media_content_id: 'plex://{"library_name": "Movies", "title": "Groundhog Day"}'
```

### [Supla](https://www.supla.fi/)

[Supla](https://www.supla.fi/) is a Finnish audio streaming service. The `media_id` is the numeric ID from the Supla URL. For example, the ID for `https://www.supla.fi/audio/3601824` is `3601824`.

#### Media parameters

Mandatory:

- `app_name`: `supla`
- `media_id`: The numeric ID from the Supla audio URL

Optional:

- `is_live`: Set to `true` if the item is a livestream

#### Example

Example values to cast the item at `https://www.supla.fi/audio/3601824`:

```yaml
'cast_supla_to_my_chromecast':
  alias: "Cast supla to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "supla",
            "media_id": "3601824"
          }'
```

### YouTube

#### Media parameters

Mandatory:

- `app_name`: `youtube`
- `media_id`: YouTube video ID

Optional:

- `enqueue`: Enqueue only
- `playlist_id`: Play video with `media_id` from this playlist. Note that only providing `playlist_id` but no `media_id` does not work.

#### Example

```yaml
'cast_youtube_to_my_chromecast':
  alias: "Cast YouTube to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "youtube",
            "media_id": "dQw4w9WgXcQ"
          }'
```

## Troubleshooting automatic discovery

mDNS relies on UDP multicast, which may fail for various reasons. If none of the tips in this section helps, the recommended solution is to ensure all cast devices have static IPs assigned to them and configure a list of known hosts.

### Zeroconf configuration

The Google Cast integration relies on the [Zeroconf integration](/integrations/zeroconf) for mDNS discovery. The Zeroconf integration has some configuration options which impact mDNS routing.

### Cast devices and Home Assistant on different subnets

Cast devices can only be automatically discovered if they are on the same subnet as Home Assistant because mDNS packets are not routed across subnets.
Automatic discovery in setups with cast devices on a different subnet than Home Assistant is not recommended and not supported.
If it is not possible, it's necessary to either enable mDNS forwarding between the subnets or to configure a list of known hosts.

### Home Assistant Container

When running the [Home Assistant Container](/installation/linux#install-home-assistant-container) in Docker, make sure it is running with host network mode. Running without it is not supported by the Home Assistant project, and will cause this integration to be unable to discover to your Cast devices.

## Troubleshooting camera casting

{% details "A camera I cast plays more than 10 seconds behind live" %}

### Symptom: A camera I cast plays more than 10 seconds behind live

When you cast a camera, the picture is more than 10 seconds behind live. The first cast can also take longer than usual to appear.

#### Description

Home Assistant tries to stream the camera over WebRTC first.
If the stream fails to start, Home Assistant plays the camera over HLS instead.
If the Cast device can't connect to the WebRTC source of the camera, Home Assistant also skips WebRTC for the next 10 minutes.
For details, refer to [Camera casting behavior](#camera-casting-behavior).

The same happens if the Cast device or the camera can't use WebRTC. In that case, the camera appears without a wait.

#### Resolution

1. In {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}, run the [**Show camera via Google Cast**](/actions/cast.show_camera/) action for the camera and the Cast device. Unlike casting from the media browser, it shows an error instead of playing the camera over HLS. The error tells you where to look:
   - If it says the camera can't be streamed over WebRTC to this Google Cast device, the Cast device or the camera can't use WebRTC. For the requirements, refer to [Casting a camera](#casting-a-camera).
   - If it says the Google Cast device did not show the camera stream in time, or could not show it, continue with the next steps.
2. Check that the Cast device can connect to the WebRTC source of the camera. If they are on different subnets, add a firewall rule that allows this connection. go2rtc uses TCP and UDP port 8555 for WebRTC. The go2rtc server that Home Assistant manages uses TCP port 18555 and random UDP ports.
3. If you run go2rtc yourself in a Docker container, for example as part of Frigate, go2rtc can announce an address that the Cast device can't reach. Add the address of your server as a WebRTC candidate in go2rtc. For details, refer to [Configuration filters](https://github.com/AlexxIT/go2rtc/blob/master/internal/webrtc/README.md#configuration-filters) in the go2rtc documentation.
4. After you fix the connection, run the action again. When it succeeds, casting from the media browser uses WebRTC again. Otherwise, Home Assistant tries WebRTC again after 10 minutes or after a restart.

When WebRTC works, the camera appears within a few seconds and plays about 1 second behind live.

{% enddetails %}
