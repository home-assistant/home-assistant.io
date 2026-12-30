---
description: Instructions on how to integrate PEGELONLINE measurements into Home Assistant.
ha_release: 2023.8
ha_domain: pegel_online
---

This {% term integration %} uses the data from the German Federal Waterways and Shipping Administration (_Wasserstraßen- und Schifffahrtsverwaltung des Bundes_) [PEGELONLINE](https://www.pegelonline.wsv.de/) to provide different [sensors](#sensors), based on the available data of the selected measurement station.

## Data fetching and limitations

The data are polled every 5 minutes. You can add as many measurement stations as want, there is no authentication needed nor any official usage limitation, but keep the "fair use" in mind.

{% include integrations/config_flow.md %}

### Step 1 - Location selection

Select the area, where you want to search for available water measuring stations

{% configuration_basic %}
Latitude:
  description: "The latitude of the center of the search area (_automatically filled by the location picker_)."
Longitude:
  description: "The longitude of the center of the search area (_automatically filled by the location picker_)."
Radius:
  description: "Search radius (_in km_)"
{% endconfiguration_basic %}

### Step 2 - Station selection

{% configuration_basic %}
Station:
  description: "Select the measurement station you want to add."
{% endconfiguration_basic %}

## Sensors

The following {% term sensors %} are created, based on the capabilities of the selected measurement station:

| Sensor name | Common unit of measurement |
| --- | --- |
| Air temperature | °C |
| Clearance height (_only for bridges_) | cm |
| Oxygen level | mg/l |
| pH | `None` |
| Water flow speed | m/s |
| Water level | cm |
| Water temperature | °C |
| Water volume flow | m³/s |

## PEGELONLINE automation examples

Use the PEGELONLINE sensors to keep an eye on the water level of your local river. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying at a flood alert level

Get notified when your local river reaches a specific flood alert level.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: DRESDEN ELBE Water level (`sensor.dresden_elbe_water_level`)
  - **Above**: `500`
- **Action**: Send a persistent notification
  - **Message**: `Flood alert level 2 reached!`

{% details "YAML example for a flood alert level notification" %}

Replace the entity ID with the one of your measurement station's water level sensor.

{% example %}
automation: |
  alias: "Flood alert level 2"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.dresden_elbe_water_level
      above: 500
  actions:
    - action: notify.persistent_notification
      data:
        message: "Flood alert level 2 reached!"
{% endexample %}

{% enddetails %}

## Troubleshooting

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue reoccurs stop the debug logging again (_download of debug log file will start automatically_). Further _if still possible_, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

## Removing the integration

{% include integrations/remove_device_service.md %}
