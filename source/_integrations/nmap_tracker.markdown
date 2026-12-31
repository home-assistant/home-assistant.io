---
description: Instructions on how to integrate Nmap into Home Assistant.
ha_release: 0.7
ha_domain: nmap_tracker
---

As an alternative to router-based device tracking, you can scan the network for devices directly with Nmap.
Targets to scan and exclude can be IP addresses (`192.168.1.1`), networks in CIDR notation (`192.168.1.0/24`), or last-octet ranges (`192.168.1.1-255`).

{% note %}
  Please keep in mind that modern smart phones will usually turn off WiFi when they are idle. Simple trackers like this may not be reliable on their own.
{% endnote %}

{% include integrations/config_flow.md %}

An example of how the Nmap scanner can be customized:
![nmap customization example](/images/integrations/nmap/nmap_customization_example.png)

{% configuration_basic %}
Targets to scan:
  description: Targets to scan for devices. In the example above it will scan addresses from `192.168.100.0` to `192.168.103.255`.
Active device scan delay:
  description: Minimum time in minutes between scans of active devices to preserve battery life. Lower values detect changes sooner but can use more battery power. The example above uses 0, so active devices are included in every scan.
Targets to exclude:
  description: Targets to exclude from scanning. The above example will skip `192.168.100.150`.
MAC addresses to exclude:
  description: MAC addresses of devices to exclude from tracking.
Nmap scan options:
  description: Nmap command line parameters which can be used to configure how Nmap scans the network. For more details see [Nmap reference guide](https://nmap.org/book/man.html).
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

The options include the configuration settings, as well as the following:

{% configuration_basic %}
Consider home duration:
  description: "The time in seconds to wait after a device is first detected offline before marking it as away."
Scan interval:
  description: "The time in seconds between scans."
{% endconfiguration_basic %}

See the [device tracker integration page](/integrations/device_tracker/) for instructions how to configure the people to be tracked.
