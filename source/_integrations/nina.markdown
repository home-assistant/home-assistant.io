---
description: Instructions on how to set up NINA warnings in Home Assistant.
ha_release: 2022.2
ha_domain: nina
---

The [NINA](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/warn-app-nina_node.html) {% term integration %} displays warnings from the [Bundesamt für Bevölkerungsschutz und Katastrophenhilfe](https://www.bbk.bund.de/) in Germany.

For each county/city it creates warning slots that change to Unsafe when warnings are present. The details of the warning are provided in separate entities.

Use case: Make your home react to official warnings. For example, you can turn off your ventilation system to help prevent smoke from entering your home when a fire is reported, or close the skylights when a storm is expected.

{% include integrations/config_flow.md %}

{% configuration_basic %}
City/county:
  description: "City/county to receive warnings for. Grouped for better searchability."
Maximum warnings:
  description: "Maximum warnings fetched per city/county"
Affected area filter:
  description: "Whitelist regex to filter warnings based on affected areas. For details see below."
Headline blocklist:
  description: "Blacklist regex to filter warning based on headlines. For details see below."
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
City/county:
  description: "City/county to receive warnings for. Grouped for better searchability."
Maximum warnings:
  description: "Maximum warnings fetched per city/county"
Affected area filter:
  description: "Whitelist regex to filter warnings based on affected areas. For details see below."
Headline blocklist:
  description: "Blacklist regex to filter warning based on headlines. For details see below."
{% endconfiguration_basic %}

## Filter

The integration includes the possibility to filter warnings in two ways via a regex.

{% note %}
All filters are applied to lowercase text only.
{% endnote %}

### Headline blocklist

This blocklist filters warnings based on the headline. In other words, if the regular expression matches the headline of the warning, the warning will be **ignored**.

Default: Match nothing (`/(?!)/`)

#### Example

Ignore warnings that contain the word `corona`

Regex: `.*corona.*` <br>
Headline: `corona-verordnung des landes: warnstufe durch landesgesundheitsamt ausgerufen`

### Affected area filter

This filter **whitelists** warnings based on the affected area. In other words, if the regular expression matches the area, the warning will be **displayed**.

Default: Match all (`.*`)

#### Example

Show only warnings from the city of nagold.

Regex: `.*nagold.*` <br>
Areas: `gemeinde oberreichenbach, gemeinde neuweiler, stadt nagold`

## Supported functionality

This integration provides the following entities for each warning slot.

### Sensors

- **Affected areas**:
  - **Description**: Areas affected by the warning.
  - **Remarks**: Shortened to 250 characters. To get all areas, use the [Get warning details](#action-get-warning-details) action (`nina.get_details`).
- **Expires**:
  - **Description**: Expiration timestamp of the warning.
- **Headline**:
  - **Description**: Headline of the warning.
- **More information URL**:
  - **Description**: URL with further information about the warning.
- **Sender**:
  - **Description**: Sender of the warning.
- **Sent**:
  - **Description**: Transmission timestamp of the warning.
- **Severity**:
  - **Description**: Severity of the warning.
  - **Options**: Extreme, Severe, Moderate, Minor, Unknown
- **Start**:
  - **Description**: Starting timestamp of the warning.

### Binary sensors

- **Warning**:
  - **Description**: Presence of a warning.
  - **Attributes**: Available attributes are listed below.

### Attributes

The following attributes are available for the warnings.

- **Attributes**:
  - `id`: Individual ID for each warning.

## Actions

The integration provides the following actions.

### Action: Get warning details

The `nina.get_details` action is used to fetch all details of a warning.

- **Target**: NINA binary sensor entity
  - **Description**: The NINA warning binary sensor to get the recommended actions for.
  - **Optional**: No

#### Response data

The response data is an object containing all the warning data. Returns `null` when no warning is active.

```json
{
  {
  "binary_sensor.bad_ditzenbach_goppingen_baden_wurttemberg_warning_1": {
    "headline": "Amtliche WARNUNG vor extremer HITZE",
    "description": "Am Freitag wird eine extreme Wärmebelastung bis zu einer Höhe von 400m erwartet.<br/><br/>Am Samstag wird eine extreme Wärmebelastung bis zu einer Höhe von 600m erwartet.<br/><br/>Heute ist der 9. Tag der Warnsituation in Folge.",
    "sender": "Zentrum für Medizin-Meteorologische Forschung",
    "severity": "Severe",
    "recommended_actions": "Hitzebelastung kann für den menschlichen Körper gefährlich werden und zu einer Vielzahl von gesundheitlichen Problemen führen. Vermeiden Sie nach Möglichkeit die Hitze, trinken Sie ausreichend Wasser und halten Sie die Innenräume kühl.",
    "affected_areas": "Gemeinde Oberreichenbach, Gemeinde Neuweiler, Gemeinde Simmersfeld, Gemeinde Simmozheim, Gemeinde Rohrdorf, Gemeinde Ostelsheim, Gemeinde Egenhausen, Gemeinde Dobel, Gemeinde Schopfloch, Stadt Haiterbach, Gemeinde Gechingen, Gemeinde Wörnersberg, Gemeinde Enzklösterle, Gemeinde Seewald, Gemeinde Waldachtal, Stadt Bonndorf im Schwarzwald, Stadt Engen, Gemeinde Eigeltingen, Mitgliedsgemeinde in Verwaltungsgemeinschaft Pfofeld, Stadt Pappenheim und 229 weitere.",
    "web": "https://dwd.de/warnungen",
    "id": "dwd.2.49.0.0.276.0.DWD.PVW.1782460800000.559ba8f2-38a1-484f-b6e7-1424f85d1441.MUL",
    "sent": "2026-06-26T09:59:50+02:00",
    "start": "2026-06-26T10:00:00+02:00",
    "expires": "2026-06-27T19:00:00+02:00"
  }
}
```

## NINA automation examples

Use the NINA warning sensors and the [Get warning details](#action-get-warning-details) action to get notified about warnings for your region. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying on a warning with all affected areas

When a NINA warning becomes active, get the full list of affected areas and send it in a notification.

- **Trigger**: State changed
  - **Entity**: Your region Warning 1 (`binary_sensor.berlin_warning_1`)
  - **To**: On
- **Action**: Get warning details
  - **Target**: Your region Warning 1 (`binary_sensor.berlin_warning_1`)
  - **Response variable**: `warning_data`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `NINA warning active`
  - **Message**: The affected areas, using the template from the YAML example

{% details "YAML example for a notification on a warning with all affected areas" %}

Replace the entity IDs with the ones of your NINA warning binary sensor and notification device.

{% example %}
automation: |
  alias: "Notify on NINA warning with full affected areas"
  triggers:
    - trigger: state
      entity_id: binary_sensor.berlin_warning_1
      to: "on"
  actions:
    - action: nina.get_details
      target:
        entity_id: binary_sensor.berlin_warning_1
      response_variable: warning_data
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "NINA warning active"
        message: >
          Affected areas:
          {{ warning_data[trigger.entity_id]['affected_areas'] }}
{% endexample %}

{% enddetails %}

## Data updates

The integration checks for warnings every 5 minutes.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
