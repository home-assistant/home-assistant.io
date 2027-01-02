---
description: Display the current status of London air quality by area and pollution type.
ha_release: 0.52
ha_domain: london_air
---

The **London Air** {% term integration %} queries the [London air quality data feed](https://api.erg.ic.ac.uk/AirQuality/Hourly/MonitoringIndex/GroupName=London/Json) provided by Imperial College London.
A {% term sensor %} is added for each London borough you select.
The state of each sensor is the overall air quality in that borough.
Use it to keep an eye on how the air quality in your borough changes over time.
For each monitoring site that reports pollutants in a borough, the integration also adds sensors for individual pollutants, such as nitrogen dioxide and PM2.5.
These sensors are disabled by default.

## Use cases

With the **London Air** integration, you can:

- Track how the air quality in your borough changes over time.
- Track individual pollutants, like nitrogen dioxide or PM2.5, at specific monitoring sites.
- Get a {% term notification %} when the air quality turns poor.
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

## Supported functionality

The **London Air** integration provides the following {% term entities %}.

### Sensors

- **Air quality**
  - **Description**: The overall air quality band for a London borough: `Low`, `Moderate`, `High`, or `Very high`. One sensor is created for each selected borough.
  - **Remarks**: The sensor state is `unknown` when the borough has no reporting monitoring sites. Per-pollutant details are available in the sensors listed below and the [Sensor attributes](#sensor-attributes) section.
- **Carbon monoxide**, **Nitrogen dioxide**, **Ozone**, **Particulate matter 10**, **Particulate matter 2.5**, **Sulphur dioxide**
  - **Description**: The numeric air quality index for that pollutant at a single monitoring site.
  - **Remarks**: One sensor per pollutant per monitoring site. [Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
- **Carbon monoxide band**, **Nitrogen dioxide band**, **Ozone band**, **Particulate matter 10 band**, **Particulate matter 2.5 band**, **Sulphur dioxide band**
  - **Description**: The air quality band for that pollutant at a single monitoring site: `Low`, `Moderate`, `High`, or `Very high`.
  - **Remarks**: One sensor per pollutant per monitoring site. [Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

## Devices

Home Assistant creates a {% term device %} for each London borough you track.
Each monitoring site in a borough is a [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) under the borough device, named after the site.
The **Air quality** sensor is on the borough device, and the per-pollutant sensors are on their site's device.
For example, the **Merton Road** site appears as a child device under **Merton**, with nitrogen dioxide index and band sensors. By default, Home Assistant includes the parent device name in child entity names, unless the child device has its own {% term area %}.

## London Air automation examples

Use the London Air sensors to keep you informed about the air in your borough. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when the air quality is poor

Send a notification when the air quality in a borough reaches `High` or worse.

- **Trigger**: Template
  - **Value template**: The template from the YAML example
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The air quality in Merton, using the template from the YAML example

{% details "YAML example for notifying when the air quality is poor" %}

Replace the entity IDs with the ones of your borough sensor and notification device.

{% example %}
automation: |
  alias: "Notify when the air quality is poor"
  triggers:
    - trigger: template
      value_template: >
        {{ states('sensor.merton_air_quality') in ['High', 'Very high'] }}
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

Send a notification with the current air quality at a set time each morning.

- **Trigger**: Time
  - **At time**: `07:00`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The air quality in Merton, using the template from the YAML example

{% details "YAML example for a morning air quality summary" %}

Replace the entity IDs with the ones of your borough sensor and notification device.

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

## Data updates

The **London Air** integration {% term polling polls %} the data feed every 30 minutes.
The feed is updated hourly, but the timing can vary.
Site sensors are added and removed automatically as monitoring sites and pollutants appear in and disappear from the data feed.

## Sensor attributes

The per-pollutant sensors cover the index and band for each pollutant at each site.
The attributes provide the full details of the monitored sites, including a `summary` for each pollutant.

A borough can have multiple monitoring sites at different geographical positions, and each site can monitor up to six kinds of pollutant: carbon monoxide (CO), nitrogen dioxide (NO2), ozone (O3), sulphur dioxide (SO2), and PM2.5 and PM10 particulates.
The pollutants are described in the [API documentation](https://api.erg.ic.ac.uk/AirQuality/Information/Species/Json).

The sensor exposes the details of the monitored sites through the `data` attribute.
The `sites` attribute states how many monitoring sites the sensor covers, and the `updated` attribute states when the data was last published.
To explore the data, use the {% my tools_template title="**Settings** > **Tools** > **Template**" %}.

`data` contains a list of monitored sites.
If a sensor has four sites, access the fourth site by indexing the list using `data[3]`.
Each site is a dictionary with entries for the `latitude` and `longitude` of that site, a `pollutants_status`, `site_code`, `site_name`, and `site_type`.
The field `number_of_pollutants` states how many pollutants are monitored (of the possible six), and the field `pollutants` returns a list with data for each pollutant.
To access the first pollutant in the list for site zero, use `state_attr('sensor.merton_air_quality', 'data')[0].pollutants[0]`.
Each entry in `pollutants` is a dictionary with fields for the pollutant `code`, `description`, `index`, `quality`, and a `summary`.

The example uses `sensor.merton_air_quality` as a placeholder. Replace it with the {% term "entity ID" %} of your own borough sensor.

[Template sensors](/integrations/template) can be added to display these attributes, for example:

```yaml
# Example template sensor
template:
  - sensor:
    - name: "Updated"
      state: "{{ state_attr('sensor.merton_air_quality', 'updated') }}"
```

## Known limitations

### Coverage

- The integration only covers London boroughs.
- Not all boroughs have data available, and which ones do may change over time. Sensors for boroughs without data are `unknown`.

### Data freshness

- The data feed is updated hourly and the integration polls every 30 minutes.
- If a poll fails, the integration keeps the previous data until the next successful poll.

### Granularity

- The borough sensor reports one overall air quality band per borough.
- Per-pollutant sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

## Troubleshooting

{% details "Setup fails with 'Failed to connect'" %}

### Symptom: "Failed to connect"

When you set up the integration, the setup dialog shows the message "Failed to connect".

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
When a borough has no usable sites, the `sites` attribute is `0` and the `updated` attribute is unavailable.

#### Resolution

- Check the `sites` attribute: `0` means the borough has no reporting monitoring sites.
- If a borough consistently has no data, you can [reconfigure the integration](#reconfiguring-the-integration) to stop tracking it.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
