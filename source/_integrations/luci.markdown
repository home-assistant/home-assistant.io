---
description: Instructions on how to integrate OpenWrt routers into Home Assistant.
ha_release: pre 0.7
ha_domain: luci
---

The **OpenWrt (luci)** {% term integration %} tracks the devices connected to a router that runs [OpenWrt](https://openwrt.org/) with the [LuCI](https://openwrt.org/docs/techref/luci) web interface. Home Assistant polls the router locally, so you can use the presence of a phone or another device to tell who is home and trigger automations based on that.

## Supported devices

This integration works with routers running OpenWrt that have the LuCI web interface and its RPC package installed. It has been used with a wide range of OpenWrt-supported hardware.

The RPC package, `luci-mod-rpc`, is available for OpenWrt 25.12 and older.
OpenWrt 26 no longer includes it, so this integration doesn't work with OpenWrt 26.
The [OpenWrt (ubus)](/integrations/ubus/) integration is an alternative. To track all devices on your network with it, select **All devices on the network** when you add your router.

## Prerequisites

Before you add the integration, prepare your router:

- Install the LuCI RPC package on your OpenWrt router. Connect to the router over SSH and run:

  ```bash
  apk update
  apk add luci-mod-rpc
  ```

  On OpenWrt versions that use the older package manager, use `opkg update` and `opkg install luci-mod-rpc` instead.

- Have the password for your router's `root` account ready. The LuCI RPC package only works with the `root` account.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "The hostname or IP address of your router, for example `192.168.1.1`."
Username:
    description: "The username to log in to the router. Use `root`, the only account that works with the LuCI RPC package."
Password:
    description: "The password for that account."
SSL:
    description: "Connect to the router over HTTPS. Enabled by default. Turn this off if your router only serves the LuCI interface over HTTP."
Verify SSL certificate:
    description: "Verify the router's SSL certificate. Disabled by default, because most routers use a self-signed certificate. Only enable this if your router presents a certificate that Home Assistant can validate."
{% endconfiguration_basic %}

If the credentials for your router change later, Home Assistant asks you to enter the new username and password so it can reconnect. You don't need to remove and add the integration again.

## Supported functionality

For each device it finds on the router, the integration creates a {% term "device tracker" %} entity that shows whether the device is home or away. Each entity also exposes the device's IP address, hostname, and MAC address.

When the router stops reporting a device, the entity changes to away at the next poll. It keeps its last known IP address and hostname.

To prevent a brief disconnection from starting an automation, use a [**State changed**](/triggers/state/) trigger with **To** set to **Away** and a **For at least** duration. The automation runs only if the device stays away for that duration. This delays only the automation, not the device tracker's state change.

To choose which devices to track and how they are shown, see the [device tracker integration page](/integrations/device_tracker/).

## Data updates

The integration {% term polling polls %} the router every 30 seconds.

## Troubleshooting

### Some device trackers are missing or no longer updating

#### Symptom: "Remove leftover known devices for OpenWrt (luci)"

Home Assistant shows a repair issue titled **Remove leftover known devices for OpenWrt (luci)**, and some of the device trackers created by this integration are missing or stopped updating.

#### Description

Earlier versions of this integration stored the devices it tracked in the `known_devices.yaml` file. The integration now creates its own entities instead, but leftover entries in that file use the same entity IDs. Because of that, the new entities are dropped when Home Assistant starts.

#### Resolution

1. Open the `known_devices.yaml` file in your Home Assistant configuration directory (the same place as your {% term "`configuration.yaml`" %} file).
2. Remove the entries listed in the repair issue.
3. Restart Home Assistant.

{% details "The router does not provide the LuCI RPC API" %}

### Symptom: "The router does not provide the LuCI RPC API from the `luci-mod-rpc` package"

You see this message when you add the integration, when you enter new credentials, or on an integration that worked before.
If you still use a YAML configuration, Home Assistant shows a repair issue titled **YAML configuration import failed: LuCI RPC API missing** instead.

#### Description

The integration needs the `luci-mod-rpc` package on your router.
OpenWrt doesn't install it by default, and a firmware upgrade can remove it.
OpenWrt 26 no longer includes the package.

#### Resolution

- **OpenWrt 25.12 and older**: Install `luci-mod-rpc` as described in the [prerequisites](#prerequisites). Then, depending on where you saw the message:
  - **While adding the integration or entering new credentials**: Submit the form again.
  - **On an integration that was already set up**: Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **OpenWrt (luci)**. Next to the entry, select **Menu** {% icon "mdi:dots-vertical" %} > **Reload**.
  - **In a YAML configuration**: Restart Home Assistant.
- **OpenWrt 26**: Use the [OpenWrt (ubus)](/integrations/ubus/) integration instead. To track all devices on your network, select **All devices on the network** when you add your router. Check that it finds the devices you need before you [remove this integration](#removing-the-integration).

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
