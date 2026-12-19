---
description: How to use Iperf3 within Home Assistant to measure your network bandwidth.
ha_release: 0.71
ha_domain: iperf3
---

The **Iperf3** {% term integration %} allows you to measure network performance, including upload and download speeds, against a private or public iperf3 server.

## About iperf3

iperf3 is an open-source tool for measuring network performance. It generates TCP or UDP traffic between a client and server to measure available network bandwidth and throughput.

## Prerequisites

This integration requires a running **iperf3 server** to perform speed tests against.

1. **Use a public server:** You can find lists of publicly available servers at [iperf3serverlist.net](https://iperf3serverlist.net) and [iperf.fr](https://iperf.fr/iperf-servers.php).
2. **Set up your own server:** To run a private iperf3 server, refer to the [iperf3 documentation](https://software.es.net/iperf/invoking.html).

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "Hostname or IP address of the iperf3 server to test against."
Port:
    description: "Port number of the iperf3 server (default: 5201)."
Duration:
    description: "Test duration in seconds (default: 10, range: 5-10)."
Parallel streams:
    description: "Number of parallel streams to use during the test (default: 1, range: 1-20)."
Protocol:
    description: "Network protocol to use for the test: TCP or UDP (default: TCP)."
{% endconfiguration_basic %}

<br>

{% important %}

Increasing the number of **parallel streams** can improve throughput in some situations but also increases CPU usage.

{% endimportant %}

## Supported functionality

The **Iperf3** integration provides the following entities.

### Sensors

- **Download**
  - **Description**: Download bandwidth measured during the speed test.

- **Upload**
  - **Description**: Upload bandwidth measured during the speed test.

{% include integrations/actions.md %}

## Data updates

The **Iperf3** integration performs a speedtest every 60 minutes by default.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
