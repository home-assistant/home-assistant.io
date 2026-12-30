---
description: Instructions on how to integrate Airzone within Home Assistant.
ha_release: 2022.4
ha_domain: airzone
---

This {% term integration %} interacts with the Local API of [Airzone HVAC zoning systems](https://www.airzone.es/en/).

A typical Airzone device has a *parent zone* (Master Thermostat) per HVAC system, which is the only zone where the HVAC mode can be changed. The rest are *child zones* which can only enable or disable the HVAC and adjust the desired temperature on that specific zone.

Note that multiple HVAC systems can be connected to the same Airzone WebServer. In this case, there will be a *parent zone* per HVAC system and there may also be *child zones* for each HVAC system.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "Network IP address"
Port:
  description: "Network port"
ID:
  description: "Airzone System ID (only needed if System ID 0 is not supported on your device)"
{% endconfiguration_basic %}

## MQTT updates

Airzone supports optional MQTT updates on compatible Airzone WebServers. To enable them, configure the Airzone WebServer to connect to an MQTT broker and set up the [MQTT integration](/integrations/mqtt/) in Home Assistant to use the same broker.

To configure MQTT updates for an existing Airzone integration, go to **Settings** > **Devices & services**, select **Airzone**, and open the integration's options. Enter the **MQTT topic prefix** configured on the Airzone WebServer.

Leave the MQTT topic prefix empty to disable MQTT updates. The integration continues to poll the Airzone HTTP API even when MQTT is enabled, since the MQTT API only provides updates for a subset of devices and attributes.

## Binary sensors

For each Airzone system (HVAC machine), the following *binary sensors* are created:

| Condition           | Description                        |
| :------------------ | :--------------------------------- |
| problems            | System has errors or warnings.     |

For the Airzone WebServer, the following *binary sensors* are created:

| Condition             | Description                                                 |
| :-------------------- | :---------------------------------------------------------- |
| cloud_connected       | WebServer is connected to Airzone Cloud. Diagnostic sensor. |
| dhw_api_feature       | WebServer exposes DHW API feature. Diagnostic sensor.       |
| iaq_api_feature       | WebServer exposes IAQ API feature. Diagnostic sensor.       |
| systems_api_feature   | WebServer exposes Systems API feature. Diagnostic sensor.   |
| webserver_api_feature | WebServer exposes WebServer API feature. Diagnostic sensor. |
| mqtt_online           | WebServer is connected to MQTT. Diagnostic sensor.          |

For each Airzone zone (thermostat), the following *binary sensors* are created:

| Condition           | Description                        |
| :------------------ | :--------------------------------- |
| air_demand          | HVAC is running.                   |
| battery_low         | Thermostat battery warning.        |
| cold_demand         | Cooling is running.                |
| floor_demand        | Radiating floor is running.        |
| heat_demand         | Heating is running.                |
| problems            | Zone has errors or warnings.       |

## Climate

For each Airzone zone (thermostat) a *climate entity* is created.

**HVAC mode can only be changed on a *parent zone*.**

*Child zones* can only enable/disable the current HVAC mode selected on the corresponding *parent zone*. Attempting to change the HVAC mode on a *child zone* will result on a Home Assistant error.

Zones that support more than one heating stage have the *preset modes* `air`, `radiant`, and `combined`, which select the stage used for heating. The same setting is available in the **Heat Stage** select.

## Select

For each Airzone system (HVAC machine), the following *selects* are created:

| Condition           | Description                        |
| :------------------ | :--------------------------------- |
| Q-Adapt             | Airflow control algorithm.         |

For each Airzone zone (thermostat), the following *selects* are created:

| Condition           | Description                        |
| :------------------ | :--------------------------------- |
| Cold Angle          | Grille angle for cooling.          |
| Heat Angle          | Grille angle for heating.          |
| Heat Stage          | Heating stage used by the zone: air, radiant, or combined. Only created for zones that support more than one stage. |
| Sleep               | Minutes for auto sleep.            |

## Sensors

For the Airzone DHW, the following *sensors* are created:

| Condition           | Description                        |
| :------------------ | :--------------------------------- |
| temperature         | Current DHW temperature.           |

For the Airzone WebServer, the following *sensors* are created:

| Condition           | Description                                                     |
| :------------------ | :-------------------------------------------------------------- |
| interface           | Network interface in use: Ethernet or Wi-Fi. Diagnostic sensor. |
| local_api_version   | Local API version. Diagnostic sensor.                           |
| rssi                | WiFi RSSI.                                                      |

For each Airzone zone (thermostat), the following *sensors* are created:

| Condition           | Description                              |
| :------------------ | :--------------------------------------- |
| battery             | Current zone thermostat battery.         |
| eco_adapt           | Eco-Adapt mode: off, manual, A, A+, or A++. Diagnostic sensor. |
| humidity            | Current zone relative humidity.          |
| outdoor_temperature | Current outdoor temperature.             |
| return_temperature  | Current return temperature. Diagnostic sensor. |
| temperature         | Current zone temperature.                |
| signal_strength     | Current zone thermostat signal strength. |

## Switch

For each Airzone zone (thermostat), the following *switch entities* are created:

| Condition           | Description                                                  |
| :------------------ | :----------------------------------------------------------- |
| power               | Turns the zone on or off.                                    |
| anti_freeze         | Anti-freeze protection. Only created for zones that support it. |

## Water heater

For each Airzone device a *water heater entity* is created if supported.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
