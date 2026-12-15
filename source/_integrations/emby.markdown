---
description: Instructions on how to integrate Emby into Home Assistant.
ha_release: 0.32
ha_domain: emby
---

The **Emby** {% term integration %} allows you to control an [Emby](https://emby.media/) media server from Home Assistant. It creates a media player for each client that is connected to the server, such as a TV app, a web browser, or a phone.

## Prerequisites

You need an API key for your Emby server. To create one, open the Emby dashboard and go to **Advanced** > **API Keys**.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Emby server."
Port:
  description: "The port of your Emby server. Emby uses `8096` for HTTP and `8920` for HTTPS."
Uses an SSL certificate:
  description: "Connect to the Emby server over HTTPS. The server's certificate is not verified."
API key:
  description: "The API key you created in the Emby dashboard."
{% endconfiguration_basic %}

### Moving from YAML

If you set up Emby in your {% term "`configuration.yaml`" %} file, Home Assistant imports it automatically when it starts. After the import, remove the `emby` media player platform from your {% term "`configuration.yaml`" %} file. YAML support ends in Home Assistant 2027.7. If the import fails, a repair explains why. If the server can't be reached during the import, Home Assistant tries again on the next restart.

## Supported functionality

### Media players

The integration creates a media player for each client session on the Emby server. The media player shows what is playing, including the title, the series, season and episode, or the album and artist, the artwork, and the playback position.

For clients that support remote control, you can play, pause, stop, skip to the next or previous item, and seek.

## Data updates

The Emby server pushes changes to Home Assistant as they happen. If the connection to the server is lost, Home Assistant reconnects automatically.

## Known limitations

- A media player is unavailable while its client is not connected to the Emby server, and while Home Assistant is not connected to the server.
- The integration does not support volume control or browsing your media library.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
