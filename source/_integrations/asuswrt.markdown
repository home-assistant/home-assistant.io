---
description: Instructions on how to integrate ASUSWRT into Home Assistant.
ha_release: 0.83
ha_domain: asuswrt
---

The **ASUSWRT** {% term integration %} connects Home Assistant to [ASUS](https://www.asus.com/) routers running [ASUSWRT](https://www.asus.com/content/asuswrt/) or [ASUSWRT-Merlin](https://www.asuswrt-merlin.net/), a third-party firmware based on it.

There is currently support for the following device types within Home Assistant:

- **Presence Detection** - The ASUSWRT platform offers presence detection by looking at connected devices to an ASUSWRT based router.
- **Sensor** - The ASUSWRT sensors platform allows you to get information from your ASUS router within Home Assistant.

## Prerequisites

You need the username and password of your router's web panel. With SSH, you can use an SSH key instead of the password.

At least one of the following protocols must be enabled on the router:

- **HTTP**: Enabled by default, no changes are needed.
- **HTTPS**: Encrypted, and [recommended by ASUS](https://www.asus.com/support/faq/1039292/) for the web panel. To enable it, go to **Administration** > **System** > **Local Access Config** and set **Authentication Method** to **HTTPS**, or to **BOTH** to keep HTTP enabled as well.
- **SSH**: Encrypted, but disabled by default. To enable it, go to **Administration** > **System** > **Service** and set **Enable SSH** to **LAN only**. To use an SSH key instead of a password, add your public key to **Authorized Keys** and store the private key file on your Home Assistant system.
- **Telnet**: Not recommended. It is not encrypted, disabled by default, and [ASUS suggests using SSH instead](https://www.asus.com/support/faq/1048201/). ASUSWRT-Merlin [removed Telnet in version 384.4](https://www.asuswrt-merlin.net/changelog), released in March 2018. If you still need it, go to **Administration** > **System** > **Service** and set **Enable Telnet** to **Yes**.

Use HTTP or HTTPS if you can. They provide more sensors, and ASUS advises [keeping SSH and Telnet disabled](https://www.asus.com/support/faq/1039292/) when you do not need them.

{% include integrations/config_flow.md %}

### Sensors configuration

The **Devices connected** sensor is enabled by default with all connection protocols.
It shows how many devices are connected to your router.
If you use HTTP or HTTPS, **Last boot** is also enabled by default and shows when your router last restarted.

All other supported sensors are disabled by default.
You can [enable individual sensors](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) on your router's device page in Home Assistant.

All connection protocols support the following measurements, depending on your router:

- Download and upload totals (GB)
- Download and upload speeds (Mbit/s)
- Average load over 1, 5, and 15 minutes
- CPU temperature and temperatures of the 2.4 GHz and 5 GHz radios

With HTTP or HTTPS, you can also enable these sensors if your router supports them:

- CPU usage, both overall and per core (%)
- Memory usage (%) and free and used memory (MB)
- Uptime
- Temperatures of the second 5 GHz radio and the 6 GHz radio

### Device trackers

The **Devices connected** sensor counts devices even if their device trackers are disabled.
New ASUSWRT device trackers are disabled by default, even for devices that Home Assistant already knows about.
To track an individual device, go to {% my entities title="**Settings** > **Devices & services** > **Entities**" %}.
In **Filters**, under **Status**, select **Disabled**, then [enable the device tracker](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

{% include integrations/option_flow.md %}

The following options are available with all connection protocols:

{% configuration_basic %}
Consider home:
  description: How many seconds Home Assistant waits after the router last sees a device before marking it as away. The default is 180 seconds.
Track unknown:
  description: Create trackers for unnamed devices. Home Assistant uses the MAC address to name the tracker. This option is off by default.
{% endconfiguration_basic %}

The following options are available only with SSH or Telnet:

{% configuration_basic %}
Interface:
  description: The network interface to use for traffic statistics. The default is `eth0`.
Dnsmasq:
  description: The directory on the router that contains `dnsmasq.leases`. The default is `/var/lib/misc`.
Require IP:
  description: Only available in access point mode. When enabled, devices must have an IP address to be tracked. This option is on by default.
{% endconfiguration_basic %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

If you enabled SSH or Telnet on your router only for this integration, disable it again in the router's web panel.

## Padavan custom firmware (The rt-n56u project)

The [rt-n56u project](https://bitbucket.org/padavan/rt-n56u) does not store `dnsmasq.leases` in `/var/lib/misc/`, where `asuswrt` stores the file used to track connected devices. However, this integration can still be used with the rt-n56u project by setting the `dnsmasq` option to `/tmp`.

To collect statistics for the `WAN` port, set the `interface` option to `eth3`, which is the interface used by the rt-n56u project.
