---
description: Instructions on how to integrate Deako Smart Lighting into Home Assistant.
ha_release: '2024.10'
ha_domain: deako
---

The **Deako Smart Lighting** {% term integration %} allows you to control your [Deako](https://deako.com) devices from Home Assistant.

## Prerequisites

For this integration to work, your devices must be listed **online**, viewable in the Deako app. Once devices have been onboarded and are online, the Deako app is no longer needed. Devices will continue to work without the app.

{% include integrations/config_flow.md %}

## Supported devices

- all smart Deako devices

Features not currently supported:

- Deako groups
- Deako scenes

## Troubleshooting

{% details "Failed to send device list request" %}

### Symptom: "Failed to find devices: Failed to send device list request"

The Deako integration shows "Failed setup, will retry: Failed to find devices: Failed to send device list request".
The logs show repeated connection timeouts from `pydeako.deako`.

#### Description

Home Assistant found a Deako device on your network but couldn't open a connection to it.
This can happen when another client is already connected to the same Deako device, such as a second Home Assistant instance with the Deako integration.

#### Resolution

1. In the Deako app, check that your devices are online.
2. Check that no other Home Assistant instance on your network runs the Deako integration, for example an old installation or a test instance. Stop it or remove the integration from it.
3. Make sure Home Assistant and your Deako devices are on the same network.
4. Turn off power to the Deako device for 30 seconds, then turn it back on. This restarts the device and closes any connection that is stuck on it.
5. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Deako**. Select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Reload**.

The problem is solved when the integration shows as loaded and your lights respond.

If it keeps failing, [enable debug logging](/docs/configuration/troubleshooting/#enabling-debug-logging) for the Deako integration and reload it.
The `Connecting to` lines in the log show which IP address Home Assistant tries. Check that it matches the address of the Deako device in your router.
If it does, [open an issue](https://github.com/home-assistant/core/issues) and include the log.

{% enddetails %}
