---
description: Instructions on how to integrate Honeywell thermostats within Home Assistant.
ha_release: pre 0.7
ha_domain: honeywell
---

The **Honeywell Total Connect Comfort** {% term integration %} integrates Home Assistant with _US-based_ [Honeywell Total Connect Comfort (TCC)](https://mytotalconnectcomfort.com/portal/) climate systems.

This integration communicates with Honeywell's cloud service and requires an internet connection. It does not provide local control of the thermostat.

If your system is compatible with this integration, then you will be able access it via [https://mytotalconnectcomfort.com/portal/](https://mytotalconnectcomfort.com/portal/) (note the `/portal/`).

- [Supported hardware](#supported-hardware)
- [Climate](#climate)
- [Sensor](#sensor)
- [Switch](#switch)
- [Humidifier](#humidifier)
- [List of actions](#list-of-actions)

{% include integrations/config_flow.md %}

## Supported hardware

Home Assistant is integrated with the following devices through [https://mytotalconnectcomfort.com/portal/](https://mytotalconnectcomfort.com/portal/):

- Thermostats
  - Every thermostat is exposed as a climate entity
  - Known working devices: [TH6320R1004](https://customer.resideo.com/en-US/Pages/Product.aspx?cat=HonECC%2520Catalog&pid=TH6320R1004/U), [RTH9585WF1004](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-color-touchscreen-thermostat-rth9585wf1004-u/), [RTH6580WF](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-7-day-programmable-thermostat-rth6580wf1001-u1/)
- Sensors
  - A Temperature sensor entity
  - A Humidity sensor entity
  - Known working devices: [C7089R1013](https://customer.resideo.com/en-US/Pages/Product.aspx?cat=HonECC%20Catalog&pid=C7089R1013/U), [RTH6580WF](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-7-day-programmable-thermostat-rth6580wf1001-u1/)

Other devices like Security systems are not currently supported by this integration.

## Climate

The climate platform integrates Honeywell US-based thermostats into Home Assistant, allowing control of the thermostat through the user interface. The current inside temperature, operating mode, and fan state are also displayed on the thermostat card.

Depending on your thermostat's capabilities, you can use [climate actions](/integrations/climate/) to:

- Set the target temperature, including separate heating and cooling targets in heat/cool mode
- Change the operating mode, such as heat, cool, heat/cool, or off
- Change the fan mode
- Select the `hold` preset to maintain the current temperature settings, the `away` preset to use the configured away temperatures, or `none` to cancel the hold

The integration does not support editing the thermostat's stored schedule or managing your Honeywell account. Manage those settings outside Home Assistant. You can use Home Assistant automations to change the thermostat settings at specific times.

Due to the instability of the Honeywell total connect system, actions within automations should repeat until they succeed. For an example, see the [automation that lowers the temperature when everyone leaves](#automation-lowering-the-temperature-when-everyone-leaves).

## Sensor

The sensor platform integrates inside and outside temperature and humidity into Home Assistant as sensors for each device. Not every supported thermostat will support all sensors.

This integration will add Home Assistant sensors for the following:
|Sensor|Value|
--- | ---
|Outdoor temperature | Average temperature of all Honeywell Wireless Outdoor Sensors|
|Outdoor humidity | Average humidity of all Honeywell Wireless Outdoor Sensors|
|Indoor temperature | Current temperature as measured at the specific thermostat|
|Indoor humidity | Current humidity as measured at the specific thermostat|

## Switch

The switch entity integrates the emergency heat option for each device. If the thermostat supports emergency heat, the switch entity will be created.

This integration will add a switch for the following:
|Switch|Value|
--- | ---
|Emergency Heat | Activates second stage heat source as primary heat|

## Humidifier

If the discovered device supports humidity control, the integration will add a humidifier and/or dehumidifier for each device.

### Available Actions

| Action | Description |
|--------|-------------|
| `humidifier.set_humidity` | Set target humidity level |
| `humidifier.turn_on` | Enable humidity control |
| `humidifier.turn_off` | Disable humidity control |
| `humidifier.toggle` | Toggle humidity control |

For more details, see the [humidifier](/integrations/humidifier) integration documentation.

{% include integrations/actions.md %}

## Honeywell Total Connect Comfort (US) automation examples

Use your Honeywell thermostat and humidifier entities to adjust your home's climate automatically. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Lowering the temperature when everyone leaves

Set the thermostat to 64 °F when nobody has been home for 10 minutes. Because the Honeywell service is not always reliable, the action repeats every minute until the thermostat reports the new temperature.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Home (`zone.home`)
  - **Below**: `1`
  - **For at least**: 10 minutes
- **Action**: Repeat
  - **Type**: Until
  - **Action**: Set thermostat target temperature
    - **Target**: Your thermostat (`climate.stat`)
    - **Target temperature**: `64`
  - **Action**: Wait for time to pass (delay)
    - **Duration**: 1 minute
  - **Until**: State
    - **Entity**: Your thermostat (`climate.stat`)
    - **Attribute**: Target temperature
    - **State**: `64`

{% details "YAML example for lowering the temperature when everyone leaves" %}

Replace the entity ID with the one of your thermostat.

{% example %}
automation: |
  alias: "Lower the temperature when everyone leaves"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
      for:
        minutes: 10
  actions:
    - repeat:
        sequence:
          - action: climate.set_temperature
            target:
              entity_id: climate.stat
            data:
              temperature: 64
          - delay:
              minutes: 1
        until:
          - condition: state
            entity_id: climate.stat
            attribute: temperature
            state: 64
{% endexample %}

{% enddetails %}

### Automation: Keeping the humidity comfortable

Turn on the humidifier and set it to 35% when the indoor humidity drops below 30%. A humidity of 35% is a comfortable level for most homes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Indoor humidity (`sensor.indoor_humidity`)
  - **Below**: `30`
- **Action**: Turn on humidifier
  - **Target**: Living room (`humidifier.living_room`)
- **Action**: Set humidifier target humidity
  - **Target**: Living room (`humidifier.living_room`)
  - **Humidity**: `35`

{% details "YAML example for keeping the humidity comfortable" %}

Replace the entity IDs with the ones of your humidity sensor and humidifier.

{% example %}
automation: |
  alias: "Keep the humidity comfortable"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.indoor_humidity
      below: 30
  actions:
    - action: humidifier.turn_on
      target:
        entity_id: humidifier.living_room
    - action: humidifier.set_humidity
      target:
        entity_id: humidifier.living_room
      data:
        humidity: 35
{% endexample %}

{% enddetails %}
