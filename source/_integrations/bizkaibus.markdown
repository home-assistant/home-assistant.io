---
description: Instructions on how to integrate timetable data for traveling on Bizkaibus within Home Assistant.
ha_release: 0.93
ha_domain: bizkaibus
---

The **Bizkaibus** {% term integration %} shows how many minutes are left until the next bus arrives at a [Bizkaibus](https://www.bizkaia.eus/bizkaibus) stop in Biscay, Spain.
You choose a stop and the bus lines you want to follow, and the integration creates a sensor for each line.

Use case: Get a notification on your phone when your bus is a few minutes away, so you can leave home just in time.

## Prerequisites

To set up the integration, you need the 4-digit ID of your bus stop.

To find the ID of your stop, open the [list of Bizkaibus stops](https://apli.bizkaia.net/APPS/DANOK/TQ/DATOS_PARADAS/DATOS_Paradas.xml), search for the name of your stop (`DPARA`), and note the value of `PR_CODRED`.
For example, for the stop **Tubos Reunidos** in Amurrio, the stop ID is `4035`.

{% include integrations/config_flow.md %}

The setup has two steps.
First, you enter the stop ID.
Then, you select the bus lines you want to follow from the lines that stop there.

{% configuration_basic %}
Stop identifier:
  description: "The 4-digit ID of the bus stop, for example, `4035`. Each stop can be added only once."
Bus lines:
  description: "The bus lines you want to follow at this stop. The list shows all lines that stop there, with their route. The integration creates one sensor for each line you select."
{% endconfiguration_basic %}

If you set up Bizkaibus sensors in your {% term "`configuration.yaml`" %} file before, Home Assistant imports them automatically when it starts.
Sensors for the same stop are combined into one stop entry.
After the import, remove the Bizkaibus entries from your {% term "`configuration.yaml`" %} file.

## Supported functionality

Each stop you add creates a service device in Home Assistant, named after the stop ID and the stop name.

### Sensors

The integration provides one sensor for each bus line you selected.

- **Line ID and route name**, for example **A3641** followed by the route name
  - **Description**: The number of minutes until the next bus of this line arrives at the stop.
  - **Attributes**: `next_arrival`: the number of minutes until the bus after that arrives, if the service provides it.
  - **Remarks**: The sensor state is unknown when no bus of this line is expected at the stop, for example, at night.

## Bizkaibus automation examples

You can use the Bizkaibus sensors to plan your trip and avoid waiting at the stop.
Here is an idea to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Get a notification when your bus is close

Get a notification on your phone on weekday mornings when your bus is 5 minutes away from your stop.

- **Trigger**: Numeric state
  - **Entity**: Your Bizkaibus line sensor
  - **Below**: 6
- **Condition**: Time
  - **After**: 07:00
  - **Before**: 09:00
  - **Weekdays**: Monday to Friday
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a notification when your bus is close" %}

{% example %}
automation: |
  alias: "Notify when the bus is close"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_stop_a3641
      below: 6
  conditions:
    - condition: time
      after: "07:00:00"
      before: "09:00:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Your bus arrives in
          {{ states('sensor.my_stop_a3641') }} minutes.
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} the [Bizkaibus service](https://apli.bizkaia.net/APPS/DANOK/TQWS/TQ.ASMX) every 30 seconds.
It gets the arrival times of all lines at a stop in a single request.

## Known limitations

- You can't change the selected bus lines after setup. To follow other lines, remove the stop and add it again.
- Route names are shown in Spanish.

## Troubleshooting

{% details "The stop was not found." %}

### Symptom: "The stop was not found."

When you set up the integration, the form shows the message "The stop was not found."

#### Description

The Bizkaibus service doesn't know a stop with the ID you entered.

#### Resolution

Check the stop ID in the [list of Bizkaibus stops](https://apli.bizkaia.net/APPS/DANOK/TQ/DATOS_PARADAS/DATOS_Paradas.xml).
Make sure you use the value of `PR_CODRED`, which has 4 digits.

{% enddetails %}

{% details "Failed to connect to Bizkaibus." %}

### Symptom: "Failed to connect to Bizkaibus."

When you set up the integration, the form shows the message "Failed to connect to Bizkaibus."

#### Description

Home Assistant can't reach the Bizkaibus service, or the service didn't return any bus lines for the stop.

#### Resolution

1. Make sure Home Assistant is connected to the internet.
2. Wait a few minutes and try again. The Bizkaibus service might be temporarily unavailable.

{% enddetails %}

{% details "Bizkaibus YAML import failed" %}

### Symptom: A repair shows "Bizkaibus YAML import failed"

After a restart, **Settings** > **Repairs** shows the issue "Bizkaibus YAML import failed", and no Bizkaibus sensors are created from your {% term "`configuration.yaml`" %} file.

#### Description

Home Assistant couldn't import your Bizkaibus configuration.
This happens when the stop ID is not valid, the bus line doesn't stop at that stop, or the Bizkaibus service can't be reached.

#### Resolution

1. Remove the Bizkaibus entries from your {% term "`configuration.yaml`" %} file.
2. Restart Home Assistant.
3. Add the stop from the UI, as described in [Configuration](#configuration).

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
