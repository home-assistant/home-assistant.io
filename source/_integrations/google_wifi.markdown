---
description: Monitor the network status and firmware of a Google Wifi or OnHub router.
ha_release: '0.50'
ha_domain: google_wifi
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **Google Wifi** {% term integration %} lets you monitor the status of a [Google Wifi or OnHub router](https://support.google.com/googlenest/). It creates sensors for the router's connection status, IP address, firmware versions, and restart information.

## Supported devices

- Google Wifi routers.
- Google OnHub routers.

## Configuration

To enable this {% term integration %}, add the following lines to your {% term "configuration.yaml" %} file:

```yaml
# Example configuration.yaml entry
sensor:
  - platform: google_wifi
```

{% include integrations/restart_ha_after_config_inclusion.md %}

{% configuration %}
host:
  description: The IP address of the Google Wifi or OnHub router.
  required: false
  default: 192.168.86.1
  type: string
name:
  description: Prefix used for the names of the Google Wifi sensors.
  required: false
  default: google_wifi
  type: string
monitored_conditions:
  description: Sensors to create. By default, all available sensors are created.
  required: false
  type: list
  keys:
    current_version:
      description: The firmware version currently installed on the router.
    new_version:
      description: The latest available firmware version. Reports `Latest` when the router is up to date.
    last_restart:
      description: The date and time when the router last restarted.
    local_ip:
      description: The IP address reported for the router's WAN connection.
    status:
      description: Whether the router is online or offline.
{% endconfiguration %}

## Supported functionality

### Sensors

The sensor names start with the value of `name` (default `google_wifi`), followed by the condition:

- **google_wifi_current_version**: The firmware version installed on the router.
- **google_wifi_new_version**: The latest firmware version available. Reports **Latest** when the router is up to date.
- **google_wifi_last_restart**: The date and time when the router last restarted.
- **google_wifi_local_ip**: The IP address of the router's WAN connection.
- **google_wifi_status**: Whether the router is **Online** or **Offline**.

## Google Wifi automation examples

You can use the Google Wifi sensors to find out when your router reports a firmware update. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %}.

{% include docs/paste_yaml_tip.md %}

### Automation: Get a notification when new firmware is available

When the new version sensor changes from **Latest** to a version number, Home Assistant shows a notification. Excluding **Unknown** and **Unavailable** prevents a lost connection from triggering the notification.

- **Trigger**: State changed
  - **Entity**: Google Wifi new version (`sensor.google_wifi_new_version`)
  - **From**: `Latest`
  - **To**: **Is not** > **Unknown** and **Unavailable**
- **Action**: Create persistent notification
  - **Message**: New firmware is available for your Google Wifi router.

{% details "YAML example for a Google Wifi firmware notification" %}

Replace the entity ID with the one for your new version sensor.

{% example %}
automation: |
  alias: "Notify when Google Wifi firmware is available"
  triggers:
    - trigger: state
      entity_id: sensor.google_wifi_new_version
      from: "Latest"
      not_to:
        - "unknown"
        - "unavailable"
  actions:
    - action: persistent_notification.create
      data:
        message: "New firmware is available for your Google Wifi router."
{% endexample %}

{% enddetails %}

## Data updates

The integration polls the router every 30 seconds.

## Known limitations

The integration provides status sensors only. It does not provide controls for changing router settings.
