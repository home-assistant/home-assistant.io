---
description: Instructions on how to integrate ASUSWRT into Home Assistant.
ha_release: 0.83
ha_domain: asuswrt
---

The **ASUSWRT** {% term integration %} can connect Home Assistant to a ASUS router that runs on ASUSWRT firmware.

There is currently support for the following device types within Home Assistant:

- **Button** - The ASUSWRT button platform lets you restart your ASUS router from Home Assistant.
- **Presence Detection** - The ASUSWRT platform offers presence detection by looking at connected devices to a ASUSWRT based router.
- **Sensor** - The ASUSWRT sensors platform allows you to get information from your ASUS router within Home Assistant.

{% include integrations/config_flow.md %}

{% important %}
You need to enable telnet on your router if you choose to use `protocol: telnet`.
{% endimportant %}

### Button

If the integration is configured to use the http(s) protocol, a **Restart** button is created and associated to the router device. Press it to reboot the router. The router is not available while it restarts.

### Sensors configuration

These sensors are automatically created and associated to the router device:

- Connected devices sensor
- Download sensor (unit_of_measurement: Gigabyte - *Daily accumulation*)
- Download Speed sensor (unit_of_measurement: Mbit/s)
- Upload sensor (unit_of_measurement: Gigabyte - *Daily accumulation*)
- Upload Speed sensor (unit_of_measurement: Mbit/s)
- Load average sensors (1min, 5min, 15min)
- Temperature sensors (2 GHz, 5 GHz, 6 GHz, CPU). Only temperature sensors available on your router will be created.

If the integration is configured to use the http(s) protocol, also the following sensors will be available:

- CPU usage sensors (percentage for total and single core)
- Memory usage sensor (percentage)
- Free memory sensor (Megabyte)
- Memory used sensor (Megabyte)
- Last boot sensor (Timestamp)
- Uptime sensor (HH:MM:SS)

By default, the integration will create **enabled** Device Tracker entities for devices that HA already knows about via some other integration. The ASUSWRT integration will create **disabled** device_tracker entities for other devices on the network, and the user can enable them manually in the Home Assistant GUI: go to Settings > Devices & services > Entities. Filter on Integrations = ASUSWRT. Filter on Status = Disabled. Now you should see the disabled device_tracker entities and you can enable them one at a time as desired.

{% include integrations/option_flow.md %}
{% configuration_basic %}
Consider home:
  description: Number of seconds that must elapse before considering a disconnected device `not at home`.
Track unknown:
  description: Enable this option to track also devices that do not have a name. Name will be replaced by mac address.
Interface:
  description: The interface that you want statistics from (e.g. eth0,eth1 etc).
Dnsmasq:
  description: The location in the router of the `dnsmasq.leases` file.
Require IP:
  description: If devices must have IP (this option is available only for access point mode).
{% endconfiguration_basic %}

{% note %}
If you don't want to automatically track new detected device, disable the integration system option `Enable new added entities`
{% endnote %}

## Padavan custom firmware (The rt-n56u project)

The [rt-n56u project](https://bitbucket.org/padavan/rt-n56u) does not store `dnsmasq.leases` in `/var/lib/misc/`, where `asuswrt` stores the file used to track connected devices. However, this integration can still be used with the rt-n56u project by setting the `dnsmasq` option to `/tmp`.

To collect statistics for the `WAN` port, set the `interface` option to `eth3`, which is the interface used by the rt-n56u project.
