---
description: Instructions on how to integrate OpenUV within Home Assistant.
ha_release: 0.76
ha_domain: openuv
---

The **OpenUV** {% term integration %} displays UV and Ozone data from [openuv.io](https://www.openuv.io/).

{% warning %}
The guidelines within this documentation constitute estimates which are intended to help
informed decision making. They should not replace analysis, advice, or diagnosis from a
trained medical professional.
{% endwarning %}

## Generating an API Key

To generate an API key, log in at [the OpenUV website](https://www.openuv.io/).

{% include integrations/config_flow.md %}

## Sensors

| Name                           | Type          | Value                                                                                                                       |
| ------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Current Ozone Level            | Sensor        | ozone level in du (Dobson Units)                                                                                            |
| Current UV Index               | Sensor        | UV Index (numerical value)                                                                                                  |
| Current UV Level               | Sensor        | UV Level (as literal)                                                                                                       |
| Max UV Index                   | Sensor        | max UV Index for the day (at solar noon)                                                                                    |
| Protection window              | Binary sensor | whether sunblock protection should be used                                                                                  |
| Skin Type 1 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 1](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |
| Skin Type 2 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 2](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |
| Skin Type 3 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 3](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |
| Skin Type 4 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 4](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |
| Skin Type 5 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 5](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |
| Skin Type 6 Safe Exposure Time | Sensor        | the amount of time [Fitzpatrick skin type 6](https://en.wikipedia.org/wiki/Fitzpatrick_scale) can be in the sun unprotected |

## Updating data

{% important %}
OpenUV does _not_ automatically update data for its entities! Users must manually
update data via the `homeassistant.update_entity` action.
{% endimportant %}

Beginning February 1, 2019, the "Limited" plan (which is what new users are given by
default) is limited to 50 API requests per day. Because different API plans and
locations will have different requirements, the OpenUV integration does not automatically
query the API for new data after it initially loads. To request new data, the
`homeassistant.update_entity` action should be used.

Note that in the case of UV and ozone data, selecting any one of:

- Current Ozone Level
- Current UV Index
- Current UV Level
- Max UV Index
- Skin Type 1 Safe Exposure Time
- Skin Type 2 Safe Exposure Time
- Skin Type 3 Safe Exposure Time
- Skin Type 4 Safe Exposure Time
- Skin Type 5 Safe Exposure Time
- Skin Type 6 Safe Exposure Time

...as the target for the `homeassistant.update_entity` action will update the data for
_all_ of these entities.

To protect against possible API call waste, all calls to `homeassistant.update_entity`
that reference an OpenUV entity are throttled to a minimum of 15 minutes between calls.

### Protection window

The Protection Window binary sensor will be `on` when sunblock protection should be used.

By default, this occurs anytime the UV index is above 3.5. This behavior can be
configured via the config entry options within the UI. Two parameters are given:

- `Starting UV index for the protection window`: the UV index that, when passed, indicates
  protection should be utilized
- `Ending UV index for the protection window`: the UV index that, when passed, indicates
  protection is no longer required

## OpenUV automation examples

OpenUV does not update its data automatically, so use these examples to request new data with the **Update entity** action. You can import the last example as a blueprint, or create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Updating the UV index during the day

Update the UV index data every 20 minutes while the sun is at least 10 degrees above the horizon.

- **Trigger**: Time pattern
  - **Minutes**: `/20`
- **Condition**: Numeric state
  - **Entity**: Sun (`sun.sun`)
  - **Attribute**: Elevation
  - **Above**: `10`
- **Action**: Update entity
  - **Entities to update**: OpenUV Current UV index (`sensor.openuv_current_uv_index`)

{% details "YAML example for updating the UV index during the day" %}

Replace the entity ID with the one of your OpenUV current UV index sensor.

{% example %}
automation: |
  alias: "Update OpenUV"
  triggers:
    - trigger: time_pattern
      minutes: "/20"
  conditions:
    - condition: numeric_state
      entity_id: sun.sun
      attribute: elevation
      above: 10
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.openuv_current_uv_index
{% endexample %}

{% enddetails %}

### Automation: Updating the protection window once a day

Update the protection window once a day at 12:00.

- **Trigger**: Time
  - **At time**: `12:00`
- **Action**: Update entity
  - **Entities to update**: OpenUV Protection window (`binary_sensor.openuv_protection_window`)

{% details "YAML example for updating the protection window once a day" %}

Replace the entity ID with the one of your OpenUV protection window binary sensor.

{% example %}
automation: |
  alias: "Update OpenUV protection window"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: binary_sensor.openuv_protection_window
{% endexample %}

{% enddetails %}

### Automation: Updating the data during daylight hours

For a reusable schedule that limits updates to daylight hours, use the following blueprint. It supports refresh intervals of 15, 30, 45, or 60 minutes and allows one final refresh shortly after sunset.

{% blueprint_example blueprint="openuv/daylight_refresh.yaml" %}

## Expired API Keys and Re-authentication

In OpenUV, an `HTTP 403` response indicates one of two conditions:

1. An invalid API key
2. An API key whose daily/monthly limit is reached

Unfortunately, the integration is unable to determine which is which from the API data
provided by OpenUV. So, this strategy is followed:

1. Any `HTTP 403` response will create a persistent notification asking you to
   re-authenticate the OpenUV integration.
2. In the case of an overrun API call limit, once the `homeassistant.update_entity`
   action is again successful, existing re-authentication notifications will
   automatically be removed.

If you receive a re-authentication notification and are certain that your key has merely
reached its daily call limit, you can safely ignore it.
