---
title: BOINC
description: Instructions on how to monitor a BOINC client from Home Assistant.
ha_release: 2027.1
ha_domain: boinc
ha_categories:
  - computers_network.monitoring
ha_iot_class: Local Polling
ha_codeowners:
  - '@hectorespert'
ha_config_flow: true
ha_integration_type: service
ha_platforms:
  - sensor
ha_quality_scale: bronze
related:
  - url: https://boinc.berkeley.edu
    title: BOINC
  - docs: /integrations/sensor/
    title: Sensor
---

The **BOINC** {% term integration %} lets you monitor a [BOINC](https://boinc.berkeley.edu) client from Home Assistant. BOINC is the software behind volunteer computing projects such as Einstein@Home, Rosetta@home, and World Community Grid: it downloads scientific tasks from the projects you join and computes them on your computer. Home Assistant talks to the BOINC client directly over your local network, using the <abbr title="graphical user interface remote procedure call">GUI RPC</abbr> protocol that the BOINC Manager also uses.

Use case: See whether your computer is computing tasks for science, for example to check that BOINC resumes after you stopped using the computer, or to get notified when it has had no task running for a long time.

## Prerequisites

1. Make sure a BOINC client is running on a computer that Home Assistant can reach on your network.
2. Allow the BOINC client to accept GUI RPC connections from Home Assistant. By default, BOINC only accepts connections from the computer it runs on. Do one of the following:
   - Add the IP address or hostname of the computer that runs Home Assistant to the `remote_hosts.cfg` file in the BOINC data directory, one per line.
   - Allow connections from any computer by adding `<allow_remote_gui_rpc>1</allow_remote_gui_rpc>` to the `<options>` section of the `cc_config.xml` file in the BOINC data directory.
3. Restart the BOINC client.
4. Find the GUI RPC password of the BOINC client. It is the content of the `gui_rpc_auth.cfg` file in the BOINC data directory. The BOINC data directory is, for example:
   - Windows: `C:\ProgramData\BOINC`
   - macOS: `/Library/Application Support/BOINC Data`
   - Debian and Ubuntu: `/var/lib/boinc-client`
5. If a firewall is between Home Assistant and the BOINC client, allow TCP connections to the GUI RPC port of the BOINC client. The default port is `31416`.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "The hostname or IP address of the computer that runs the BOINC client."
Port:
    description: "The port the BOINC client listens on for GUI RPC connections. The default is `31416`."
Password:
    description: "The GUI RPC password, from the `gui_rpc_auth.cfg` file in the BOINC data directory."
{% endconfiguration_basic %}

## Supported functionality

The **BOINC** integration creates a device for each BOINC client, named after the computer it runs on, with the following entity.

### Sensors

- **Running tasks**
  - **Description**: The number of tasks the BOINC client is computing right now.
  - **Remarks**: Tasks that are waiting to start, paused, or finished are not counted. When BOINC is suspended, for example because you are using the computer or because you set it to never compute, the value is `0`.

## Data updates

The **BOINC** integration {% term polling polls %} the BOINC client every 60 seconds. It keeps the connection open between updates and connects again if the BOINC client restarts.

## Known limitations

- The integration needs a GUI RPC password. If the `gui_rpc_auth.cfg` file of your BOINC client is empty, write a password in it and restart the BOINC client.
- The integration doesn't discover BOINC clients. You need to add each client manually.
- BOINC only accepts connections over IPv4, so you can't use an IPv6 address as the host.
- If you change the GUI RPC password of the BOINC client, you need to remove the integration and add it again.

## Troubleshooting

{% details "Failed to connect during setup" %}

### Symptom: "Failed to connect"

When trying to set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant didn't get an answer from a BOINC client at the host and port you entered.

#### Resolution

1. Make sure the BOINC client is running.
2. Make sure the BOINC client accepts connections from the computer that runs Home Assistant, as described in the [prerequisites](#prerequisites). Restart the BOINC client after changing `remote_hosts.cfg` or `cc_config.xml`.
3. Make sure no firewall blocks the GUI RPC port, `31416` by default, between Home Assistant and the computer that runs the BOINC client.
4. Check the host and port.

{% enddetails %}

{% details "Invalid authentication during setup" %}

### Symptom: "Invalid authentication"

When trying to set up the integration, the form shows the message "Invalid authentication".

#### Description

The BOINC client rejected the password.

#### Resolution

Copy the password again from the `gui_rpc_auth.cfg` file in the BOINC data directory. The file only contains the password.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
