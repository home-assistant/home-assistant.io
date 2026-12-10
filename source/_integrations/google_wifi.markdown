---
title: Google Wifi
description: Monitor the network status and firmware of a Google Wifi or OnHub router.
ha_release: '0.50'
ha_categories:
  - computers_network.routers_network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - "@EReaso"
ha_domain: google_wifi
ha_integration_type: device
ha_platforms:
  - binary_sensor
  - sensor
ha_quality_scale: legacy
---

It creates a binary sensor for the router's connection status and sensors for its IP address, firmware versions, and restart information.
## Supported devices

- Google Wifi routers.
- Google OnHub routers.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Google Wifi or OnHub router.
    Defaults to `192.168.86.1`."
{% endconfiguration_basic %}

### Moving from YAML

If you set up Google Wifi in your {% term "`configuration.yaml`" %} file, Home Assistant imports it automatically when it starts. After the import, remove the `google_wifi` sensor platform from your {% term "`configuration.yaml`" %} file. YAML support ends in Home Assistant 2027.6. If the import fails, a repair explains why.

The import doesn't keep `monitored_conditions`, so all entities are created. To hide the entities you don't need, disable them.

## Supported functionality

### Sensors

- **Current Version**: The firmware version installed on the router.
- **New Version**: The latest firmware version available. Reports **Latest** when the router is up to date.
- **Last Restart**: The date and time when the router last restarted.
- **Local IP**: The IP address of the router's WAN connection.

### Binary sensors

- **Status**: Indicates whether the router is connected to the internet. The binary sensor is `on` when the router is online and `off` when it is offline.

## Data updates

The integration polls the router every 30 seconds.

## Known limitations

The integration only provides monitoring. It does not provide controls for changing router settings.
