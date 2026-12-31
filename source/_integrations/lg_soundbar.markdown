---
description: Instructions on how to integrate LG Soundbars into Home Assistant.
ha_release: 0.81
ha_domain: lg_soundbar
---

The **LG Soundbars** {% term integration %} allows you to control [LG Soundbars](https://www.lg.com/us/sound-bars) from Home Assistant.

Supported devices:

- Devices in the SK and SN range with Ethernet and/or Wi-Fi

{% include integrations/config_flow.md %}

## Supported operations

- These devices support mute, volume control, source selection and mode selection.
- If your soundbar reports the night time setting, the integration adds a **Night time** switch that reduces bass for late-night listening.
