---
description: Instructions on how to integrate qBittorrent sensors within Home Assistant.
ha_release: 0.84
ha_domain: qbittorrent
---

The **qBittorrent** {% term integration %} allows you to monitor your downloads with [qBittorrent](https://www.qbittorrent.org/) from within Home Assistant and setup automations based on the information.
You can control the alternative speed via the `Alternative speed` switch.

## Prerequisites

1. Enable the qBittorrent Web UI.
   The [official reference](https://github.com/qbittorrent/qBittorrent/wiki#webui-related) describes how to set it up.
2. Choose how Home Assistant logs in to qBittorrent.
   During setup, you select one of these options:
   - **Log in with a username and password**: Uses the same login as the qBittorrent Web UI.
   - **Log in with an API key**: Requires qBittorrent 5.2.0 or later.
3. If you want to use an API key, get it from qBittorrent:
   1. In the qBittorrent Web UI, go to **Tools** > **Options** > **WebUI**.
   2. Under **Authentication** > **API Key**, copy the key.
      If there is no key yet, select **Generate API key** first.

{% note %}
qBittorrent has only one API key at a time.
If you generate a new key, the old key stops working in Home Assistant and in any other app that uses it.
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "The URL of the qBittorrent Web UI, for example `http://192.168.1.10:8080`."
Username:
  description: "The username for the qBittorrent Web UI. Only shown when you log in with a username and password."
Password:
  description: "The password for the qBittorrent Web UI. Only shown when you log in with a username and password."
API key:
  description: "The API key from the qBittorrent Web UI. Only shown when you log in with an API key."
Verify SSL certificate:
  description: "Verify the SSL certificate of the qBittorrent Web UI. Turn this off if you use a self-signed certificate."
{% endconfiguration_basic %}

## Sensors

The qBittorrent integration will add the following sensors:

- `sensor.qbittorrent_status`: The status of qBittorrent - `up_down`, `seeding`, `downloading`, or `idle`.
- `sensor.qbittorrent_connection_status`: The connection status of qBittorrent - `connected`, `firewalled`, or `disconnected`.
- `sensor.qbittorrent_upload_speed`: The current total upload speed in kB/s.
- `sensor.qbittorrent_download_speed`: The current total download speed in kB/s.
- `sensor.qbittorrent_upload_speed_limit`: The active qBittorrent upload speed limit ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)).
- `sensor.qbittorrent_download_speed_limit`: The active qBittorrent download speed limit (disabled by default).
- `sensor.qbittorrent_alltime_upload`: The total amount of uploaded data.
- `sensor.qbittorrent_alltime_download`: The total amount of downloaded data.
- `sensor.qbittorrent_global_ratio`: The global share ratio (disabled by default).
- `sensor.qbittorrent_all_torrents`: The current total torrents in qBittorrent.
- `sensor.qbittorrent_completed_torrents`: The number of torrents that have finished downloading, including torrents that are seeding, stopped, queued for upload, or being checked.
- `sensor.qbittorrent_active_torrents`: The current active torrents in qBittorrent.
- `sensor.qbittorrent_inactive_torrents`: The current inactive torrents in qBittorrent.
- `sensor.qbittorrent_paused_torrents`: The current paused torrents in qBittorrent.
- `sensor.qbittorrent_errored_torrents`: The current errored torrents in qBittorrent.

## Switch

The qBittorrent integration adds the following switch:

- `Alternative speed`: Allows you to enable or disable qBittorrent's alternative speed.

{% include integrations/actions.md %}
