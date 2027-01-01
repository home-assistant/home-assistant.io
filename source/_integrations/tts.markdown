---
description: Instructions on how to set up text-to-speech (TTS) with Home Assistant.
ha_release: 0.35
ha_domain: tts
related:
  - url: https://www.home-assistant.io/integrations/#text-to-speech
    title: List of integrations using the TTS integration
  - url: https://www.nabucasa.com/config/tts/
    title: TTS with Home Assistant Link
  - url: https://www.home-assistant.io/integrations/google_translate/
    title: Google Translate TTS
  - url: https://www.home-assistant.io/integrations/microsoft/
    title: Microsoft TTS
  - url: https://www.home-assistant.io/voice_control/
    title: Home Assistant Assist
---

Text-to-speech (TTS) enables Home Assistant to speak to you.

{% include integrations/building_block_integration.md %}

See all [TTS integrations](/integrations/#text-to-speech) using this building block for ways to use it in your automations. If you are using the Home Assistant voice assistant [Assist](/voice_control/), it uses TTS when replying to you. Another way to use TTS is by using [TTS with Home Assistant Link](https://www.nabucasa.com/config/tts/).

## Text-to-speech states

The {% term state %} of a text-to-speech {% term entity %} is a timestamp showing the date and time when text-to-speech was last used. Home Assistant stores the timestamp in UTC, for example, `2026-01-01T12:00:00.123456+00:00`. The Home Assistant interface shows it in your local date and time format.

In addition, the entity can have the following states. Each item shows the interface label, followed by the stored state:

- **Unavailable** (`unavailable`): The entity is currently unavailable.
- **Unknown** (`unknown`): The state is not yet known.

{% include integrations/actions.md %}

## Cache

The integration cache can be controlled with the `cache` option in the action to `speak` or `say`, setting it to `True` to enable it (default), or `False` to disable it. A long time cache will be located on the file system. The in-memory cache for fast responses to media players will be auto-cleaned after a short period.

## Pregeneration

If the `pregenerate` option is set, the entire audio will be generated before sending it to the media player. This avoids playback stopping early on long messages but delays the start of playback.

## Preferred audio settings

Each TTS platform produces audio samples in different formats, not always compatible with every media player. TTS integration building block supports a way to configure preferred target audio format through `options` option of `speak` or `say` actions.

TTS integration building block uses [FFmpeg integration](/integrations/ffmpeg) to perform audio transcoding when target entity platform does not support one or all the specified preferred audio format settings (refer to specific platform documentation for any supported setting with related supported values).

Available preferred audio settings, all optional, are:

- `preferred_format`: Set the audio format. When not supported by the target entity platform, the value is a file extension like `wav`, `mp3`, or `ogg`, among ones supported by FFmpeg tool for output files.
- `preferred_sample_rate`: Set the sample rate. When not supported by the target entity platform, the value is in Hz as a number, among ones supported by the `-ar` parameter of FFmpeg tool.
- `preferred_sample_channels`: Set the number of audio channels. When not supported by the target entity platform, the value is a number among ones supported by the `-ac` parameter of FFmpeg tool.
- `preferred_sample_bytes`: Set the audio bit sampling. When not supported by the target entity platform, can only be set to `2` to use 16-bit audio sampling (any other value is ignored).
- `preferred_bitrate`: Set the audio bitrate in kbps as a number, for example `48`. This setting applies to MP3 output only. By default, Home Assistant encodes MP3 audio at a variable bitrate. If you set this option, Home Assistant encodes the audio at a constant bitrate, which some hardware decoders require.
- `preferred_gain`: Set the gain in dB as a number to make the speech louder or quieter, for example `3` or `-3`. A limiter keeps louder audio from clipping. By default, Assist satellites play spoken replies and spoken [announcements](/actions/assist_satellite.announce/) 6 dB louder. ESPHome media players do the same for speech from the [`speak` action](/actions/tts.speak/), while other media keeps its level. To play the speech from the `speak` action at its original level, set this option to `0`.

Example to produce an MP3 audio at 22050Hz:

```yaml
action: tts.speak
target:
  entity_id: tts.example
data:
  media_player_entity_id: media_player.kitchen
  message: "May the force be with you."
  options:
    preferred_format: mp3
    preferred_sample_rate: 22050
```

## REST API

### POST `/api/tts_get_url`

Returns a URL to the generated TTS file. The `engine_id` (which is the entity id) or `platform` parameter together with `message` are required. Additional parameters `cache`, `language` and `options` are supported, as JSON attributes, as described for `speak` action.

```json
{
  "engine_id": "tts.amazon_polly",
  "message": "I am speaking now"
}
```

The return code is 200 if the file is generated. The message body will contain a JSON object with the URL.

```json
{
  "path": "/api/tts_proxy/265944c108cbb00b2a621be5930513e03a0bb2cd_en_-_tts.demo.mp3",
  "url": "http://127.0.0.1:8123/api/tts_proxy/265944c108cbb00b2a621be5930513e03a0bb2cd_en_-_tts.demo.mp3"
}
```

Sample `curl` command:

```bash
$ curl -X POST -H "Authorization: Bearer <ACCESS TOKEN>" \
       -H "Content-Type: application/json" \
       -d '{"message": "I am speaking now", "engine_id": "amazon_polly"}' \
       http://localhost:8123/api/tts_get_url
```

## Troubleshooting

{% important %}
Playing TTS media will prioritize the local Home Assistant URL, which can be configured by navigating to **{% my network title="Settings > System > Network" %}**.
It is highly recommended to set the local Home Assistant URL to automatic, in which case the generated URL will be `http://<local_ip>:<local_port>`.
{% endimportant %}

The following sections describe some of the problems encountered with media devices.

### Self-signed certificates

This problem occurs when your Home Assistant instance is configured to be accessed through SSL, and you are using a self-signed certificate on your internal URL.

The `tts` action will send an `https://` URL to the media device, which will check the certificate, and reject it. So it won't play your file. If you could make the device accept your certificate, it would play the file. However, many media devices do not allow changing settings to accept self-signed certificates. Ultimately, your option may be to serve files to local devices as `http://` rather than `https://`.

### Google cast devices

Google cast devices (such as Google Home or Chromecast) require the host in media URLs to be resolvable using Google's public DNS servers, and if the URL is specifying the `https` protocol, the certificate must be valid and not self-signed.

These requirements present the following problems, all of which create problems if the local Home Assistant URL is not `http://<local_ip>:<local_port>`:

- They [reject self-signed certificates](#self-signed-certificates).

- They use Google's public DNS servers to resolve names, not DNS servers provided via DHCP. Additionally, they do not resolve local names through mDNS. This means they do not work with URLs that contain hostnames established by local naming means. Let's say your Home Assistant instance is running on a machine made known locally as `ha` (via local DNS) and `homeassistant.local` (via mDNS). All machines on your local network can access it as `ha` or `homeassistant.local`. However, try as you may, your cast device won't download the media files from your `ha` machine. That's because your cast device ignores your local naming setup. In this example, the `say` action creates a URL like `http://ha/path/to/media.mp3` (or `https://...` if you are using SSL). If you are _not_ using SSL, then setting an internal URL that contains the IP address of your server works around this issue. By using an IP address, the cast device does not have to resolve the hostname.

- If you are using SSL (e.g., `https://yourhost.example.org/...`) then you _must_ use the hostname in the certificate (e.g., `external_url: https://yourhost.example.org`). You cannot use an IP address since the certificate won't be valid for the IP address, and the cast device will refuse the connection.

The recommended way to overcome these obstacles is to not manually configure a local Home Assistant URL.

### Partial, corrupted or no audio

Some media players could reproduce only partial, corrupted or no audio at all when the audio format is not fully supported. In such cases it is required to experiment with different combinations of audio formats, channels, sample rates and bits using [preferred audio settings](#preferred-audio-settings) options.

For example, some Google Cast devices skip initial audio part when the audio is sampled at 22050Hz, and to fix the problem it is required to set the `preferred_sample_rate` setting in the `options` option to `44100`.

Some devices also reject variable bitrate MP3 audio and play nothing at all. To fix the problem, set the `preferred_bitrate` setting in the `options` option, for example to `48`. Home Assistant then encodes the audio at a constant bitrate, which these decoders accept.
