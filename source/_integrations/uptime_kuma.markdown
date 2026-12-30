---
description: Instructions on how to integrate Uptime Kuma with Home Assistant.
ha_release: 2025.8
ha_domain: uptime_kuma
---

The **Uptime Kuma** {% term integration %} connects Home Assistant with your Uptime Kuma monitoring tool.

## About Uptime Kuma

Uptime Kuma is an open-source, free, and easy-to-use self-hosted monitoring tool used to track the uptime and performance of websites, applications, and other services.

## How you can use this integration

This integration allows you to track the status of your **Uptime Kuma** monitors directly in Home Assistant. You can use these entities in dashboards, automations, and scripts to react to service outages or monitor uptime trends within your smart home setup.

## Prerequisites

To set up the **Uptime Kuma** integration, you need an **API key** and the **URL** of your Uptime Kuma instance (for example: `https://uptime.example.org`).

Your Uptime Kuma instance must be running version 2.0.0 or later.

You can create an API key by logging in to your Uptime Kuma instance, navigating to **Settings** > **API Keys**, and selecting **Add API Key**.

{% include integrations/config_flow.md %}

{% configuration_basic %}
"URL":
  description: "Address of your Uptime Kuma instance. Example: `https://uptime.example.com`."
"Verify SSL certificate":
  description: "Enable SSL certificate verification for secure connections."
"API key":
  description: "An API key to authenticate with your Uptime Kuma instance."
{% endconfiguration_basic %}

## Sensors

- **Status**: The current status of the monitor. Possible states: *up*, *down*, *pending*, or *maintenance*.
- **Response time**: Time in milliseconds taken for the last status check.
- **Certificate expiry**: Number of days remaining before the SSL certificate expires.
- **Monitor type**: The type of check being performed (e.g., HTTP(s), TCP, ping).
- **Monitored hostname**: The hostname or IP address being monitored (if applicable).
- **Monitored port**: The port number used by the monitored service (if applicable).
- **Monitored URL**: The full URL of the monitored service (if applicable).
- **Uptime (1/30/365 days)**: Uptime ratio in percent, calculated over a sliding window of 1, 30, or 365 days.
- **Response time Ø (1/30/365 days)**: Average response time calculated over a sliding window of 1, 30, or 365 days.
- **Tags**: Number of tags assigned to the monitor. The full list of tags is available as state attributes.

## Update

- **Uptime Kuma version**: The update entity indicates if Uptime Kuma is up-to-date or if there is a newer Uptime Kuma version available. For more information on how to update your Uptime Kuma instance, please refer to the [documentation](https://github.com/louislam/uptime-kuma/wiki/%F0%9F%86%99-How-to-Update). If you are using the Uptime Kuma community app for Home Assistant (formerly known as Uptime Kuma add-on), you will receive an update notification in Home Assistant as soon as the Uptime Kuma community app is updated.

## Creating a global status binary sensor

If you'd like a single binary sensor that reflects the global status of your Uptime Kuma monitors, you can create a template binary sensor. This sensor will report a problem whenever one or more selected monitors are in a problem state (for example, down, pending, or maintenance).

1. Open your Home Assistant Dashboard.
2. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}.
3. Select **Create helper**.
4. Go to **Templates** > **Binary sensor**.
5. Fill in the name, for example **Uptime Kuma global status**.
6. Select the device class **problem**.
7. Paste the following state template:

{% raw %}

```jinja
{% set problems = ['down', 'pending', 'maintenance'] %}
{% set has_label = 'my-label' %}
{% set entities = integration_entities('uptime_kuma') | select('match', 'sensor.*_status*') %}
{% set alerts = expand(entities) | selectattr('state', 'in', problems ) | selectattr('entity_id', 'in', label_entities(has_label))  | list %}
{{ alerts | count }}
```

{% endraw %}

{% important %}

- Replace `my-label` with your actual label name.
- Adjust `sensor.*_status*` if your Home Assistant language or entity naming differs.
- Add the chosen label to all the Uptime Kuma status sensors you want included in this global check.

{% endimportant %}

## Uptime Kuma automation examples

Use the Uptime Kuma sensors to show the status of your services in your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Changing the color of a warning light with the monitor status

Change the color of a warning light to match the status of an Uptime Kuma monitor.

- **Trigger**: State changed
  - **Entity**: My service Status (`sensor.my_service_status`)
- **Action**: Choose
  - **Option 1**: State, which checks if My service Status is Down, then Turn on light, with the target Warning light (`light.warning_light`) and **Color name** `red`
  - **Option 2**: State, which checks if My service Status is Pending, then Turn on light, with the target Warning light (`light.warning_light`) and **Color name** `yellow`
  - **Option 3**: State, which checks if My service Status is Maintenance, then Turn on light, with the target Warning light (`light.warning_light`) and **Color name** `blue`
  - **Option 4**: State, which checks if My service Status is Up, then Turn on light, with the target Warning light (`light.warning_light`) and **Color name** `green`

{% details "YAML example for changing the color of a warning light with the monitor status" %}

Replace the entity IDs with the ones of your Uptime Kuma Status sensor and warning light.

{% example %}
automation: |
  alias: "Uptime Kuma warning light"
  triggers:
    - trigger: state
      entity_id: sensor.my_service_status
  actions:
    - choose:
        - conditions:
            - condition: state
              entity_id: sensor.my_service_status
              state: "down"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.warning_light
              data:
                color_name: "red"
        - conditions:
            - condition: state
              entity_id: sensor.my_service_status
              state: "pending"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.warning_light
              data:
                color_name: "yellow"
        - conditions:
            - condition: state
              entity_id: sensor.my_service_status
              state: "maintenance"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.warning_light
              data:
                color_name: "blue"
        - conditions:
            - condition: state
              entity_id: sensor.my_service_status
              state: "up"
          sequence:
            - action: light.turn_on
              target:
                entity_id: light.warning_light
              data:
                color_name: "green"
{% endexample %}

{% enddetails %}

## Data updates

This integration retrieves data from your Uptime Kuma instance every 30 seconds.

## Known limitations

- Paused monitors are not exposed by the API, so Home Assistant cannot distinguish between a deleted monitor and a paused one. As a result, if you delete an Uptime Kuma monitor, the corresponding device entry in Home Assistant must be removed manually.

{% note %}

To remove a monitor from Home Assistant, go to {% my integration domain="uptime_kuma" title="**Settings** > **Devices & services** > **Uptime Kuma**" %} select the three dots {% icon "mdi:dots-vertical" %} menu next to the device entry you want to remove. Then select **Remove device**.

{% endnote %}

## Troubleshooting

The **Uptime Kuma** integration relies on an active internet connection to communicate with your Uptime Kuma instance, unless it's running locally. If you encounter issues, verify that your network connection is stable and your Uptime Kuma instance is accessible.

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue reoccurs, stop the debug logging again (*download of debug log file will start automatically*). Further, if still possible, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}

4. You can now remove the API key used for Home Assistant from Uptime Kuma, unless it is also used by other integrations or applications.
