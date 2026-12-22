---
description: Instructions on how to integrate Open Hardware Monitor within Home Assistant.
ha_release: 0.48
ha_domain: openhardwaremonitor
---

The **Open Hardware Monitor** {% term integration %} uses your [Open Hardware Monitor](https://openhardwaremonitor.org/) installation as a source for sensors that will display system information.

## Setup

Open Hardware Monitor must be running on the host, with "Remote web server" active. You also need to open inbound port (TCP 8085) on the host.

To open port (on Windows):

1. Navigate to Control Panel, System and Security and Windows Firewall.
2. Select **Advanced settings** and highlight **Inbound Rules** in the left pane.
3. Right click Inbound Rules and select New Rule.
4. Add the port you need to open and click Next.
5. Add the protocol (TCP) and the port number (8085) into the next window and click Next.
6. Select Allow the connection in the next window and hit Next.
7. Select the network type as you see fit and click Next.
8. Name the rule and click Finish.

To open port with `firewalld` (Linux):

```bash
sudo firewall-cmd --permanent --add-port=8085/tcp
sudo firewall-cmd --reload
```

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of your Open Hardware Monitor instance.
Port:
  description: The port Open Hardware Monitor is listening on. Defaults to `8085`.
{% endconfiguration_basic %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
