---
description: Instructions on how to integrate Sony projectors into Home Assistant.
ha_release: 0.89
ha_domain: sony_projector
---

The **Sony Projector** {% term integration %} allows you to turn SDCP-compatible, network-connected projectors from [Sony](https://www.sony.com/) on and off from Home Assistant.

## Prerequisites

Before you set up the integration, make sure your projector accepts control over the network:

1. Open the web interface of your projector.
2. Go to **Advanced Menu**.
3. Make sure the **PJ Talk** service is enabled and started.
4. If the **Host Address** field is shown, add the IP address of your Home Assistant server.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The hostname or IP address of the projector.
{% endconfiguration_basic %}

## Supported functionality

The integration adds a device for your projector with the following entity.

### Switches

- **Power switch**
  - **Description**: Turns the projector on or off and shows whether it is on. The switch has the same name as the projector, for example **Sony Projector**.

## Data updates

The integration {% term polling polls %} the power state of the projector every 30 seconds.

After you turn the projector on or off, the integration reads the power state again right away. A projector that is warming up shows as on, and a projector that is cooling down shows as off.

## Known limitations

The integration only controls the power of the projector. It does not control settings such as the input or the picture mode.

## Troubleshooting

{% details "Can't set up the projector" %}

### Symptom: "Failed to connect"

When you try to set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant could not get a response from the projector.

#### Resolution

1. Make sure the projector is connected to your network and that you entered the correct hostname or IP address.
2. Make sure you have completed the [prerequisites](#prerequisites).

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

If you previously configured the projector in YAML, also remove its `sony_projector` entry from the `switch` section of your {% term "`configuration.yaml`" %} file. Otherwise, Home Assistant adds the integration again the next time it restarts.

{% include integrations/remove_device_service.md %}
