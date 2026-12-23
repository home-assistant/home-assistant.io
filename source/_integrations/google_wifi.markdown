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
  - sensor
ha_quality_scale: legacy
---

The **Google Wifi** {% term integration %} lets you monitor the status of a [Google Wifi or OnHub router](https://support.google.com/googlenest/). It creates sensors for the router's connection status, IP address, firmware versions, and restart information.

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

The import doesn't keep `monitored_conditions`, so all sensors are created. To hide the sensors you don't need, disable them.

## Supported functionality

### Sensors


- **Current Version**: The firmware version installed on the router.
- **New Version**: The latest firmware version available. Reports **Latest** when the router is up to date.
- **Last Restart**: The date and time when the router last restarted.
- **Local IP**: The IP address of the router's WAN connection.
- **Status**: Whether the router is **Online** or **Offline**.

## Data updates

The integration polls the router every 30 seconds.

## Known limitations

The integration provides status sensors only. It does not provide controls for changing router settings.

## Removing the integration

This integration follows standard integration removal. There is nothing to remove on the router.

If the `google_wifi` sensor platform is still in your {% term "`configuration.yaml`" %} file, remove it before you remove the integration. Otherwise, Home Assistant imports that entry when it starts and adds the integration again. See [Moving from YAML](#moving-from-yaml).

{% include integrations/remove_device_service.md %}
