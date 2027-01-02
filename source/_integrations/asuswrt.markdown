---
description: Instructions on how to integrate ASUSWRT into Home Assistant.
ha_release: 0.83
ha_domain: asuswrt
---

The **ASUSWRT** {% term integration %} can connect Home Assistant to an ASUS router that runs on ASUSWRT firmware.

There is currently support for the following device types within Home Assistant:

- **Presence Detection** - The ASUSWRT platform offers presence detection by looking at connected devices to an ASUSWRT based router.
- **Sensor** - The ASUSWRT sensors platform allows you to get information from your ASUS router within Home Assistant.
- **Switch** - The ASUSWRT switch platform lets you turn the LEDs of your ASUS router on and off.

{% include integrations/config_flow.md %}

{% important %}
You need to enable telnet on your router if you choose to use `protocol: telnet`.
{% endimportant %}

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
- Temperatures of the second 5 GHz radio and each 6 GHz radio

### Device trackers

The **Devices connected** sensor counts devices even if their device trackers are disabled.
New ASUSWRT device trackers are disabled by default, even for devices that Home Assistant already knows about.
To track an individual device, go to {% my entities title="**Settings** > **Devices & services** > **Entities**" %}.
In **Filters**, under **Status**, select **Disabled**, then [enable the device tracker](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

### Switch

If the integration is configured to use the http(s) protocol and the router supports LED control, an **LED** switch is created and associated to the router device. Use it to turn the router LEDs on and off.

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
Dnsmasq:
  description: Only available in router mode. The directory on the router that contains `dnsmasq.leases`. The default is `/var/lib/misc`.
Require IP:
  description: Only available in access point mode. When enabled, devices must have an IP address to be tracked. This option is on by default.
{% endconfiguration_basic %}

## Padavan custom firmware (The rt-n56u project)

The [rt-n56u project](https://bitbucket.org/padavan/rt-n56u) does not store `dnsmasq.leases` in `/var/lib/misc/`, where `asuswrt` stores the file used to track connected devices. However, this integration can still be used with the rt-n56u project by setting the `dnsmasq` option to `/tmp`.
