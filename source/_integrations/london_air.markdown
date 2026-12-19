---
description: Display the current status of London air quality by area and pollution type.
ha_release: 0.52
ha_domain: london_air
---

The **London Air** {% term integration %} queries the [London air quality data feed](https://api.erg.ic.ac.uk/AirQuality/Hourly/MonitoringIndex/GroupName=London/Json) provided by Imperial College London.
A sensor is added for each London borough you select.
The state of each sensor is the overall air quality in that borough.

## Use cases

With the **London Air** integration, you can:

- Track how the air quality in your borough changes over time.
- Get a notification when the air quality turns poor.
- Show the current air quality for your borough on a dashboard.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Locations:
  description: "The London boroughs to track. All boroughs are selected by default."
{% endconfiguration_basic %}

## Reconfiguring the integration

To change the London boroughs you track later, you can reconfigure the integration without removing and adding it again:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **London Air**.
2. Select **Menu** {% icon "mdi:dots-vertical" %} next to the entry, then select **Reconfigure**.
3. Select the London boroughs to track. Your current selection is preselected.
4. Select **Submit**.

If you remove a borough, Home Assistant removes the sensors for that borough.

## Data updates

The **London Air** integration {% term polling polls %} the data feed every 30 minutes.
The feed is updated hourly, but the timing can vary.

## Supported functionality

The **London Air** integration provides the following entities.

### Sensors

- **Air quality**
  - **Description**: The overall air quality band for a London borough, such as `Low`, `Moderate`, `High`, `Very High`, or `Severe`. One sensor is created for each selected borough.
  - **Remarks**: The sensor state is `unknown` when the borough has no reporting monitoring sites. Per-pollutant details are available in the [Sensor attributes](#sensor-attributes) section.

## London Air automation examples

The air quality sensors can be used in automations to keep you informed about the air in your borough.
Here are a few ideas to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when the air quality is poor

This automation sends a notification when the air quality in a borough reaches `High` or worse.

- **Trigger**: Template
  - **Value template**: The template from the YAML example
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for notifying when the air quality is poor" %}

{% example %}
automation: |
  alias: "Notify when the air quality is poor"
  triggers:
    - trigger: template
      value_template: >-
        {{ states('sensor.merton_air_quality') in ['High', 'Very High', 'Severe'] }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The air quality in Merton is {{ states('sensor.merton_air_quality') }}.
{% endexample %}

{% enddetails %}

### Automation: Morning air quality summary

This automation sends a notification with the current air quality at a set time each morning.

- **Trigger**: Time, 07:00:00
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a morning air quality summary" %}

{% example %}
automation: |
  alias: "Morning air quality summary"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The air quality in Merton is {{ states('sensor.merton_air_quality') }}.
{% endexample %}

{% enddetails %}

## Sensor attributes

A borough can have multiple monitoring sites at different geographical positions, and each site can monitor up to six kinds of pollutant: carbon monoxide (CO), nitrogen dioxide (NO2), ozone (O3), sulfur dioxide (SO2), and PM2.5 and PM10 particulates.
The pollutants are described in the [API documentation](https://api.erg.ic.ac.uk/AirQuality/Information/Species/Json).

The sensor exposes the details of the monitored sites through the `data` attribute.
The `sites` attribute states how many monitoring sites the sensor covers, and the `updated` attribute states when the data was last published.
To explore the data, use the {% my tools_template title="**Settings** > **Tools** > **Template**" %}.

`data` contains a list of monitored sites.
If a sensor has four sites, access the fourth site by indexing the list using `data[3]`.
Each site is a dictionary with entries for the `latitude` and `longitude` of that site, a `pollutants_status`, `site_code`, `site_name`, and `site_type`.
The field `number_of_pollutants` states how many pollutants are monitored (of the possible six), and the field `pollutants` returns a list with data for each pollutant.
To access the first pollutant in the list for site zero, use `attributes.data[0].pollutants[0]`.
Each entry in `pollutants` is a dictionary with fields for the pollutant `code`, `description`, `index`, `quality`, and a `summary`.

[Template sensors](/integrations/template) can then be added to display these attributes, for example:

```yaml
# Example template sensors
template:
  - sensor:
    - name: "Updated"
      state: "{{ state_attr('sensor.merton_air_quality', 'updated') }}"
    - name: "Merton PM10"
      state: >
        {{ state_attr('sensor.merton_air_quality', 'data')[0].pollutants
           | selectattr('code', 'eq', 'PM10')
           | map(attribute='summary')
           | first }}
    - name: "Westminster NO2"
      state: >
        {{ state_attr('sensor.westminster_air_quality', 'data')[0].pollutants
           | selectattr('code', 'eq', 'NO2')
           | map(attribute='summary')
           | first }}
```

## Known limitations

- The integration only covers London boroughs.
- Not all boroughs have data available, and which ones do may change over time. Sensors for boroughs without data are `unknown`.
- The data feed is updated hourly and the integration polls every 30 minutes, so the data can be up to an hour old.
- Each sensor reports one overall air quality band per borough. Per-pollutant details are only available in the sensor attributes.

## Troubleshooting

{% details "Cannot connect during setup" %}

### Symptom: "Cannot connect to the service"

When you set up the integration, the form shows the message "Cannot connect to the service".

#### Description

The configuration flow tests the connection to the data feed before it completes.
This error means Home Assistant could not reach the feed.

#### Resolution

- Check your internet connection.
- Verify that the [data feed](https://api.erg.ic.ac.uk/AirQuality/Hourly/MonitoringIndex/GroupName=London/Json) is reachable in a browser.
- If the feed is temporarily unavailable, try again later.

{% enddetails %}

{% details "A borough sensor has no data" %}

### Symptom: A borough sensor's state is `unknown`

A sensor for a selected borough shows the state `unknown`.

#### Description

This is expected.
Not all boroughs have reporting monitoring sites, and which ones do may change over time.

#### Resolution

- Check the `updated` attribute to see when the data was last published.
- If a borough consistently has no data, you can remove it from the integration using the reconfigure flow.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
