---
title: "Get warnings"
action: meteoalarm.get_warnings
domain: meteoalarm
response: required
description: "Gets every current weather warning for a MeteoAlarm location or region."
---

Use this action to get every current weather warning for one of your MeteoAlarm locations or regions. The binary sensor only shows the most severe warning. This action also returns the others, for example to list them all on a dashboard or in a notification.

{% include actions/ui_header.md %}

To get the warnings from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **MeteoAlarm: Get warnings**.
6. Select the **Location or region** you want the warnings for.
7. In the **Response variable** field, enter a name to store the data in, such as `result`.
8. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label. You select the location or region instead.

### Options in the UI

{% options_ui %}
Location or region:
  description: The MeteoAlarm location or region to get the warnings for.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `meteoalarm.get_warnings`. Because it returns data, store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: meteoalarm.get_warnings
  data:
    config_entry_id: YOUR_METEOALARM_CONFIG_ENTRY_ID
  response_variable: result
{% endexample %}

This stores the current warnings in `result`.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The ID of the MeteoAlarm config entry to get the warnings for.
  required: true
  type: string
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response has a `warnings` list with one entry per current warning, most severe first. The list is empty when there are no current warnings. Each entry has the same fields as the [attributes of the binary sensor](/integrations/meteoalarm/#binary-sensor), which depend on the country.

A shortened example response looks like this:

```yaml
warnings:
  - awareness_level: 3; orange; Severe
    awareness_type: 1; Wind
    event: Severe wind warning
    onset: "2026-01-01T10:00:00+00:00"
    expires: "2026-01-01T18:00:00+00:00"
  - awareness_level: 2; yellow; Moderate
    awareness_type: 10; Rain
    event: Moderate rain warning
    onset: "2026-01-01T12:00:00+00:00"
    expires: "2026-01-01T20:00:00+00:00"
```

To keep the warnings available at all times, for example for a dashboard, use a trigger-based template sensor that calls the action every 5 minutes. Its state is the number of warnings, and its `warnings` attribute lists them:

```yaml
template:
  - triggers:
      - trigger: time_pattern
        minutes: /5
    actions:
      - action: meteoalarm.get_warnings
        data:
          config_entry_id: YOUR_METEOALARM_CONFIG_ENTRY_ID
        response_variable: result
    sensor:
      - name: "Weather warnings"
        unique_id: meteoalarm_weather_warnings
        state: "{% raw %}{{ result.warnings | count }}{% endraw %}"
        attributes:
          warnings: "{% raw %}{{ result.warnings }}{% endraw %}"
```

## Good to know

- The action returns the warnings from the integration's last update, so you can call it as often as you like. It only sends a new request to MeteoAlarm when that update is more than 5 minutes old, for example because you disabled the binary sensor.
- If MeteoAlarm can't be reached, the action returns the warnings from the last successful update that haven't expired yet, even though the binary sensor is unavailable. If there are none left, the action fails with an error instead of returning an empty list, because it can't know whether there are new warnings.
- Warnings that haven't started yet are included. Use `onset` to see when the weather is expected to start.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Get notified with every current warning

When your location or region goes from no warnings to at least one, send one notification that lists them all.

- **Trigger**: State changed, Home (`binary_sensor.meteoalarm_home`) from Off to On
- **Action**: Get warnings
  - **Location or region**: Your MeteoAlarm location or region
  - **Response variable**: `result`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a notification with every current warning" %}

{% example %}
automation: |
  alias: "Notify me about every weather warning"
  triggers:
    - trigger: state
      entity_id: binary_sensor.meteoalarm_home
      from: "off"
      to: "on"
  actions:
    - action: meteoalarm.get_warnings
      data:
        config_entry_id: YOUR_METEOALARM_CONFIG_ENTRY_ID
      response_variable: result
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Weather warnings: {{ result.warnings | count }}"
        message: "{{ result.warnings | map(attribute='event') | join(', ') }}"
{% endexample %}

{% enddetails %}

### Automation: Get a morning summary of the warnings

Every morning, send a notification with the current warnings and when each one starts. Nothing is sent when there are no warnings.

- **Trigger**: Time, 08:00:00
- **Action**: Get warnings
  - **Location or region**: Your MeteoAlarm location or region
  - **Response variable**: `result`
- **Condition**: Template, there is at least one warning
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a morning summary of the warnings" %}

{% example %}
automation: |
  alias: "Morning summary of weather warnings"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: meteoalarm.get_warnings
      data:
        config_entry_id: YOUR_METEOALARM_CONFIG_ENTRY_ID
      response_variable: result
    - condition: template
      value_template: "{{ result.warnings | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Weather warnings today"
        message: >
          {% for warning in result.warnings %}
          {{ warning.event }}, from {{ (as_datetime(warning.onset) | as_local).strftime('%A %H:%M') }}.
          {% endfor %}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}
