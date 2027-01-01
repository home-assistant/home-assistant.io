---
description: Instructions on how to configure the JustNimbus integration within Home Assistant
ha_release: 2022.9
ha_domain: justnimbus
---

The **JustNimbus** {% term integration %} connects Home Assistant to [JustNimbus](https://justnimbus.com/regenwatersysteem/) (Dutch) rainwater harvesting systems.
It allows you to monitor your water reservoir, pump, and water usage in Home Assistant.

You can connect locally to your JustNimbus controller over MQTT for real-time updates without a cloud subscription, or connect via the JustNimbus web dashboard cloud API.

## Prerequisites

You need a JustNimbus rainwater harvesting system.
Depending on how you choose to connect, the following prerequisites apply.

### Local connection (preferred)

- Your JustNimbus controller must be connected to the same local network as Home Assistant.
- You need the IP address or hostname of your JustNimbus controller.
  You can find it in your router or on the controller's local dashboard.
- The controller's local MQTT broker runs on port `1883` by default.

### Cloud connection

- You need an active subscription for the JustNimbus web dashboard.
- You need the client ID and ZIP code from your web dashboard URL, for example, `https://dashboard.justnimbus.com/user/view.php?system=<client_id>&zip=<zip_code>`.
- For more help, refer to the [JustNimbus help page](https://dashboard.justnimbus.com/user/view.php).

{% include integrations/config_flow.md %}

During setup, choose **Local (preferred)** to connect directly to your controller on your local network, or **Cloud** to use the JustNimbus web dashboard API.

{% configuration_basic %}
Host:
  description: "Only when you connect locally. The IP address or hostname of your JustNimbus controller on your local network."
Port:
  description: "Only when you connect locally. The local MQTT broker port on your JustNimbus controller (default: `1883`)."
Client ID:
  description: "Only when you connect via the cloud. The client ID from your JustNimbus web dashboard URL."
ZIP code:
  description: "Only when you connect via the cloud. The ZIP code from your JustNimbus web dashboard URL."
{% endconfiguration_basic %}

To update the host and port for a local connection, or the ZIP code for a cloud connection, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **JustNimbus**, select the {% icon "mdi:dots-vertical" %} menu on your entry, and select **Reconfigure**.

## Supported functionality

The available {% term sensors %} depend on whether you connect locally or via the cloud.

### Sensors

#### Local connection

When connected locally, the integration creates the following sensors:

- **Water flow out**, in `L/min`
- **Water flow in**, in `L/min`
- **Water temperature**, in `°C`
- **Water pressure**, in `bar`
- **Water height**, in `mm`
- **Water volume**, in `L`
- **Water used last hour**, in `L`
- **Water used last 24 hours**, in `L`
- **Total water used**, in `L`
- **Water added last hour**, in `L`
- **Water added last 24 hours**, in `L`
- **Total water added**, in `L`
- **Pump starts last hour** (diagnostic)
- **Pump starts last 24 hours** (diagnostic)
- **Total pump starts** (diagnostic)
- **Total pump runtime**, in `min` (diagnostic)
- **System status** (diagnostic)
- **System mode** (diagnostic)
- **System error** (diagnostic)

#### Cloud connection

When connected via the cloud, the integration creates the following diagnostic sensors for each configured client ID:

- **Pump pressure**, in `bar`
- **Pump type**, text
- **Reservoir temperature**, in `°C`
- **Reservoir content**, in `L`
- **Reservoir capacity**, in `L`
- **Total saved**, total water saved, in `L`
- **Total use**, total water used, in `L`

## Data updates

When connected locally, the integration connects to your controller's local MQTT broker and receives updates as soon as values change.
When connected via the cloud, the integration uses {% term polling %} to fetch data from the JustNimbus API every minute.

## Removing the integration

This integration follows standard integration removal.
No extra steps are required.

{% include integrations/remove_device_service.md %}
