---
description: Instructions on how to integrate CoolMasterNet within Home Assistant.
ha_release: 0.88
ha_domain: coolmaster
---

The **CoolMasterNet** {% term integration %} lets you control HVAC through [CoolMasterNet](https://coolautomation.com/products/coolmasternet/).

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your CoolMasterNet device. For example, `192.168.1.50`."
Support cool mode:
  description: "Enable if your units can cool."
Support heat mode:
  description: "Enable if your units can heat."
Support automatic heat/cool mode:
  description: "Enable if your units can switch between heating and cooling automatically."
Support dry mode:
  description: "Enable if your units have a dry (dehumidify) mode."
Support fan only mode:
  description: "Enable if your units can run the fan without heating or cooling."
Can be turned off:
  description: "Allow the units to be turned off from Home Assistant."
Control swing mode:
  description: "Show a swing mode control for your units. This adds one request per unit on every update, so updates take longer."
Send wakeup prompt:
  description: "Found under **More options**. Sends the CoolMasterNet an empty command before each command. Serial models need this."
Response timeout:
  description: "Found under **More options**. How many seconds to wait for the CoolMasterNet to respond to a command, from 1 to 60. Leave it empty to use the default: 1 second, or 5 seconds when **Control swing mode** is enabled."
{% endconfiguration_basic %}

To change these settings later, go to **Settings** > **Devices & services**, select the **CoolMasterNet** integration, and then select **Reconfigure**.

## Data updates

The integration {% term polling polls %} the CoolMasterNet device every 60 seconds.

## Troubleshooting

{% details "Changing the HVAC mode shows an error, but the unit still changes" %}

### Symptom: "Failed to perform the action climate/set_hvac_mode. unknown error"

When you change the mode of a unit, Home Assistant shows the error "Failed to perform the action climate/set_hvac_mode. unknown error". A few seconds later, the unit changes to the mode you selected anyway.

#### Description

Your CoolMasterNet takes longer to respond to the command than Home Assistant waits for. This can happen on larger systems with many indoor units. The command still reaches your units.

#### Resolution

Increase the **Response timeout** under **More options**:

1. Go to **Settings** > **Devices & services** and select the **CoolMasterNet** integration.
2. Select **Reconfigure**.
3. Open **More options** and set **Response timeout** to a higher value, for example `15` seconds.
4. Select **Submit**.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
