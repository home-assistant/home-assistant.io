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

The sensor names start with the value of `name` (default `google_wifi`), followed by the condition:

- **google_wifi_current_version**: The firmware version installed on the router.
- **google_wifi_new_version**: The latest firmware version available. Reports **Latest** when the router is up to date.
- **google_wifi_last_restart**: The date and time when the router last restarted.
- **google_wifi_local_ip**: The IP address of the router's WAN connection.
The sensor names start with the name of the integration entry, **Google Wifi** by default, followed by the sensor:

- **Current Version**: The firmware version installed on the router.
- **New Version**: The latest firmware version available. Reports **Latest** when the router is up to date.
- **Last Restart**: The date and time when the router last restarted.
- **Local Ip**: The IP address of the router's WAN connection.
- **Status**: Whether the router is **Online** or **Offline**.
- **Uptime**: The time since the last restart, in days. This sensor is deprecated and will be removed in Home Assistant 2027.4. Use **Last Restart** instead.

## Data updates

The integration polls the router every 30 seconds.

## Known limitations

The integration provides status sensors only. It does not provide controls for changing router settings.
