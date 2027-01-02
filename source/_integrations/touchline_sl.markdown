---
description: Instructions on how to integrate Roth Touchline SL within Home Assistant.
ha_release: 2024.9
ha_domain: touchline_sl
---

The **Roth Touchline SL** {% term integration %} enables you to control [Roth Touchline SL](https://www.roth-uk.com/products/control-systems/roth-touchliner-sl-wireless-system) underfloor heating systems.

## Prerequisites

You must have an account registered with the [Roth Touchline SL dashboard](https://roth-touchlinesl.com/login).

{% include integrations/config_flow.md %}

## Entities

### Climate

The integration will present each Roth Touchline SL zone as a climate entity, which can:

- Display the current temperature
- Display the current humidity
- Display when the zone is being actively heated or cooled.
- Set a target temperature
- Assign to a configured "Global Schedule" using Home Assistant climate entity presets.

### Sensor

For each zone, the integration exposes the following diagnostic sensor:

| Sensor | Description |
|--------|-------------|
| Battery | Battery level of the wireless thermostat. Wired thermostats will report this sensor as unknown. |

### Select

On a supported controller, open the controller device in {% my integrations title="**Settings** > **Devices & services**" %} and use **Operating mode** to change how all its zones operate:

- **Normal**: Each zone follows its own settings, including its selected schedule.
- **Holiday**: Uses the configured holiday temperatures.
- **Economy**: Uses the configured economy temperatures.
- **Comfort**: Uses the configured comfort temperatures.

The preset temperatures are configured on the controller and may vary by installation.
Changing the operating mode does not edit zone schedules or climate presets.
Select **Normal** to resume ordinary zone operation.

## Roth Touchline SL automation examples

### Automation: Set Holiday mode or resume Normal mode

Use the **Select option** action in the automation editor and target the controller's **Operating mode** entity.
Choose **Holiday** when you leave, or **Normal** to resume your regular zone settings when you return.
If you edit the action in YAML, replace the example entity ID with your own.

{% example %}
action: |
  action: select.select_option
  target:
    entity_id: select.roth_touchline_sl_operating_mode
  data:
    option: holiday
{% endexample %}

To resume Normal mode, use:

{% example %}
action: |
  action: select.select_option
  target:
    entity_id: select.roth_touchline_sl_operating_mode
  data:
    option: normal
{% endexample %}
