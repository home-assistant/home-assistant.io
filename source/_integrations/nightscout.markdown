---
description: Instructions on how to integrate your Nightscout CGM data into Home Assistant.
ha_release: 0.115
ha_domain: nightscout
---

The **Nightscout** {% term integration %} allows you to view your CGM data from [Nightscout](https://nightscout.github.io/) in Home Assistant.

{% include integrations/config_flow.md %}

If your Nightscout instance requires authentication for API access, you are also required to input the API Key in the configuration form.

### Sensor

If you have a sensor session running, and you have enabled the Nightscout integration, you should see a `sensor.blood_sugar` entity.

The icon changes to indicate the direction or trend, of the glucose readings.
The state is the last reading from Nightscout, and you can see other information about the reading in the sensor's attributes.

### Glucose reading sensors

In addition to the blood glucose sensor, the integration creates the following sensors from the latest reading:

- **Glucose trend**: The direction of the glucose readings, for example, *Rising slightly*, *Steady*, or *Falling quickly*.
- **Glucose change**: The difference to the previous reading.
- **Glucose reading time**: The time of the latest reading. You can use it to detect when no new readings arrive, for example, because your CGM lost its connection.

The trend, change, and time of the reading are also still available as attributes of the blood glucose sensor.

### Glucose threshold sensors

If your Nightscout server reports its configured glucose thresholds, the integration also creates the following diagnostic sensors:

- **Urgent high threshold**: The `BG_HIGH` setting of your Nightscout site.
- **Target range top**: The `BG_TARGET_TOP` setting of your Nightscout site.
- **Target range bottom**: The `BG_TARGET_BOTTOM` setting of your Nightscout site.
- **Urgent low threshold**: The `BG_LOW` setting of your Nightscout site.

Nightscout always reports these thresholds in mg/dL, even if your site displays mmol/L. You can change the unit of measurement in the entity settings.

## Nightscout automation examples

Use the Nightscout sensor to act on your glucose readings. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on the kitchen lights on a low reading at night

Turn on the lights in the kitchen if your blood sugar drops low overnight.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Blood Sugar (`sensor.blood_sugar`)
  - **Below**: `65`
- **Condition**: Time
  - **After**: `22:00`
  - **Before**: `06:00`
- **Action**: Turn on light
  - **Target**: Kitchen (`light.kitchen`)

{% details "YAML example for turning on the kitchen lights on a low reading at night" %}

Replace the entity IDs with the ones of your Nightscout sensor and light.

{% example %}
automation: |
  alias: "Overnight low kitchen lights"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.blood_sugar
      below: 65
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.kitchen
{% endexample %}

{% enddetails %}

## Data updates

The integration fetches the latest glucose reading from Nightscout every minute. The server status, including the glucose thresholds, is refreshed every hour.
