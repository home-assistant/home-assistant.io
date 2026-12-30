---
description: Instructions on how to integrate a LibreNMS instance into Home Assistant.
ha_release: 2026.9
ha_domain: librenms
---

This {% term integration %} allows you to add a [LibreNMS](https://www.librenms.org/) instance to Home Assistant.

## Prerequisites

You need a LibreNMS [API token](https://docs.librenms.org/API/#tokens).
A token has the same permissions as the LibreNMS user it belongs to.
Create a dedicated LibreNMS user for Home Assistant with the **Global Read** role, so it can see all devices but can't change anything.
A user with the **Normal User** role only sees the devices that are assigned to it.

To create the token on LibreNMS 26.9.0 or later, run this command on the LibreNMS server as the `librenms` user. Replace `homeassistant` with the name of the user you created:

```shell
lnms api:token-create homeassistant
```

If you use the official LibreNMS Docker image, run this command from the folder that contains your compose file instead:

```shell
docker compose exec librenms lnms api:token-create homeassistant
```

Copy the token right away. LibreNMS shows it only once.

For older versions, follow the [LibreNMS API documentation](https://docs.librenms.org/API/#tokens) to create a token in the LibreNMS web interface.

{% important %}
Keep the token private. Depending on your LibreNMS version, anyone who has it can also read the SNMP credentials of your devices.
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "The URL of your LibreNMS instance. For example `https://librenms.example.com`."
API key:
  description: "The API token you created for Home Assistant in LibreNMS."
Verify SSL certificate:
  description: "Whether to verify the SSL certificate when SSL encryption is used to connect to your LibreNMS instance."
{% endconfiguration_basic %}

## Data updates

The integration polls data every 60 seconds.

## Binary sensors

The following {% term "binary sensor" %} entities are created.

| Entity | Description | Default enabled |
| --- | --- | --- |
| **Status** | Shows the status if the device is connected or not | ✅ |

## Sensors

The following {% term sensor %} entities are created.

| Entity | Description | Default enabled |
| --- | --- | --- |
| **Database version** | Shows the version of the database used by the LibreNMS instance | ❌ |
| **NetSNMP version** | Shows the version of the NetSNMP client used by the LibreNMS instance | ❌ |
| **PHP version** | Shows the version of the PHP used by the LibreNMS instance | ❌ |
| **RRDTool version** | Shows the version of the RRDTool used by the LibreNMS instance | ❌ |
| **Python version** | Shows the version of the Python used by the LibreNMS instance | ❌ |
| **Total device count** | Shows the total count of by the LibreNMS instance monitored devices | ✅ |

## Troubleshooting

When reporting an issue, enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and once the issue recurs, disable debug logging again (the debug log download starts automatically). If possible, also download the [diagnostics](/integrations/diagnostics/) data, and include both the debug log and diagnostics data with your issue report.

## Known limitations

There are no known limitations.

## Remove the integration

{% include integrations/remove_device_service.md %}

If you no longer use the API key, you can remove it from your LibreNMS instance.
