---
description: How to integrate Fast.com within Home Assistant.
ha_release: 0.88
ha_domain: fastdotcom
---

The **Fast.com** {% term integration %} uses the [Fast.com](https://fast.com/) web service to measure network bandwidth performance.

By default, a speed test will be run every hour. The user can manually run a speed test via the `homeassistant.update_entity` action.

{% include integrations/config_flow.md %}

## Supported functionality

### Sensors

The integration provides the following sensors:

- **Download**: The download speed in Mbit/s.
- **Upload**: The upload speed in Mbit/s.
- **Unloaded ping**: The latency in milliseconds while the connection is idle.
- **Loaded ping**: The latency in milliseconds while the download test is running.

## Notes

- When running on Raspberry Pi 3 or older, the maximum speed is limited by its 100 Mbit/s LAN adapter.
- The download and upload sensors return the maximum speed measured during tests of up to 15 seconds each.
- Speed tests consume data depending on your internet speed. Make sure to consider this if your internet connection has limited bandwidth.
