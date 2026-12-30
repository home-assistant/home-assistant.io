---
description: Connect your SEKO PoolDose water treatment system to Home Assistant.
ha_release: '2025.9'
ha_domain: pooldose
---

The **SEKO PoolDose** {% term integration %} connects a [SEKO](https://www.seko.com/) water treatment system with Home Assistant. SEKO is a manufacturer of various monitoring and control devices for pools and spas.

This integration uses an undocumented local HTTP API. It provides live readings for pool sensors such as temperature, pH, ORP/Redox, alarm status, relay states, as well as configuration parameters.

## Prerequisites

1. Install and set up the PoolDose device according to its user manual.
   1. In particular, connect the device to your Wi-Fi network.
   2. Identify the IP address or hostname of the device.
2. Browse to the IP address or hostname. Use HTTP and port 80.
   1. Log in to the web interface.
   2. Verify that sensor data is displayed, such as water temperature or pH values shown as gauges.
   3. Deactivate the device password, that is, set it to 0000.
3. Optional: Block the device’s internet access to guarantee fully local operation and prevent potentially breaking firmware updates.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The IP address or hostname of your device. Identify this in the web interface of the device or of your router.
{% endconfiguration_basic %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

## Data updates

This integration {% term polling polls %} data from the device every 10 minutes (600 seconds) by default. This polling interval is configured to balance data freshness with device stability:

- The device does not support frequent requests and may become unstable with shorter intervals
- Physical water treatment values typically change slowly and do not require frequent monitoring
- This interval provides adequate monitoring for pool water management while maintaining device reliability

### Update and write behavior

Parallel reads for read-only values are avoided and write operations are serialized (one value at a time). This reduces load on the device's limited hardware and prevents race conditions.

## Supported devices

The following devices are known to be supported by the integration:

- SEKO PoolDose Double
- SEKO PoolDose Double Spa
- SEKO PoolDose pH+ORP CF Group Wi-Fi
- SEKO PoolDose pH
- SEKO PoolDose ORP
- BWT MEDO CONNECT Wi-Fi
- BWT Manager Connect Duo
- VÁGNER POOL VA DOS BASIC
- VÁGNER POOL VA DOS EXACT
- KEMI DOSE AQUAVIVA pH-ORP
- KEMI DOSE AQUAVIVA pH-ORP-CL

## Supported functionality

This integration provides the following entities. Available entities depend on the device model.

### Binary sensors

- **Recirculation pump alarm**: Recirculation pump issue.
- **pH tank level alarm**: Low pH dosing solution level.
- **ORP tank level alarm**: Low ORP dosing solution level.
- **Chlorine tank level alarm**: Low chlorine dosing solution level.
- **Flow rate alarm**: Water flow issues.
- **pH overfeed alarm**: Excessive pH dosing detected.
- **pH overfeed alarm alternative**: Alternative pH overfeed alarm.
- **pH too low**: pH level too low.
- **pH too high**: pH level too high.
- **ORP overfeed alarm**: Excessive ORP dosing detected.
- **ORP overfeed alarm alternative**: Alternative ORP overfeed alarm.
- **Chlorine overfeed alarm**: Excessive chlorine dosing detected.
- **Chlorine overfeed alarm alternative**: Alternative chlorine overfeed alarm.
- **Chlorine too low (ORP)**: Chlorine concentration too low based on ORP readings.
- **Chlorine too high (ORP)**: Chlorine concentration too high based on ORP readings.
- **Chlorine too high**: Chlorine concentration too high.
- **Alarm relay**: Main alarm relay state.
- **Auxiliary relay 1**: Auxiliary relay 1 output state.
- **Auxiliary relay 2**: Auxiliary relay 2 output state.
- **Auxiliary relay 3**: Auxiliary relay 3 output state.
- **Water too cold**: Water temperature too cold.
- **Water too hot**: Water temperature too hot.
- **System standby**: System in standby mode.
- **Circulation pump monitoring**: Whether the controller monitors the pool circulation pump while dosing.
- **Power-on delay**: Whether to apply a safety delay after the device powers on before enabling pumps and dosing control.
- **Flow delay**: Whether to apply a delay after water flow is detected before starting dosing, to let circulation stabilize.

### Sensors

- **Temperature**: Water temperature.
  - **Unit**: °C, °F
- **pH**: pH value.
- **ORP**: Current ORP (Redox) value.
  - **Unit**: mV
- **Chlorine**: Chlorine concentration.
  - **Unit**: ppm
- **Flow rate**: Water flow rate.
  - **Unit**: L/s, m³/h
- **pH type dosing**: Type of pH dosing being used.
  - **Values**: pH+, pH-
- **Peristaltic pH dosing**: pH peristaltic dosing mode.
  - **Values**: Off, Proportional, On/Off, Timed
- **Overfeed alert pH time**: Time threshold for pH overfeed alerts.
  - **Unit**: min
- **ORP type dosing**: Type of ORP dosing being used.
  - **Values**: Low, High
- **Peristaltic ORP dosing**: ORP peristaltic dosing mode.
  - **Values**: Off, Proportional, On/Off, Timed
- **Chlorine type dosing**: Type of chlorine dosing being used.
  - **Values**: Low, High
- **Peristaltic chlorine dosing**: Chlorine peristaltic dosing mode.
  - **Values**: Off, Proportional, On/Off, Timed, Cycle
- **Overfeed alert ORP time**: Time threshold for ORP overfeed alerts.
  - **Unit**: min
- **pH calibration type**: Type of pH calibration being used.
  - **Values**: Off, Reference, 1 point, 2 points
- **pH calibration offset**: pH calibration offset value.
  - **Unit**: mV
- **pH calibration slope**: pH calibration slope value.
  - **Unit**: mV
- **ORP calibration type**: Type of ORP calibration being used.
  - **Values**: Off, Reference, 1 point
- **ORP calibration offset**: ORP calibration offset value.
  - **Unit**: mV
- **ORP calibration slope**: ORP calibration slope value.
  - **Unit**: mV
- **Totalizer**: Total water volume accumulated.
  - **Unit**: L, m³
- **Device configuration**: Overall water treatment configuration that defines which measurements and dosing channels are active.
  - **Values**: pH+ORP (control pH and ORP only), pH+ORP+Chlorine (control pH, ORP, and an additional chlorine dosing channel)
- **Temperature unit**: Temperature measurement unit.
  - **Values**: Celsius, Fahrenheit

### Numbers

- **pH target**: Target pH value for automatic dosing control.
- **ORP target**: Target ORP (Redox) value for automatic dosing control.
  - **Unit**: mV
- **Chlorine target**: Target chlorine concentration for automatic dosing control.
  - **Unit**: ppm
- **pH overfeed alarm lower limit**: Lower threshold for pH overfeed detection.
- **pH overfeed alarm upper limit**: Upper threshold for pH overfeed detection.
- **ORP overfeed alarm lower limit**: Lower threshold for ORP overfeed detection.
  - **Unit**: mV
- **ORP overfeed alarm upper limit**: Upper threshold for ORP overfeed detection.
  - **Unit**: mV
- **Chlorine overfeed alarm lower limit**: Lower threshold for chlorine overfeed detection.
  - **Unit**: ppm
- **Chlorine overfeed alarm upper limit**: Upper threshold for chlorine overfeed detection.
  - **Unit**: ppm
- **pH dosing off-time**: Pause duration between pH dosing cycles.
  - **Unit**: s
- **ORP dosing off-time**: Pause duration between ORP dosing cycles.
  - **Unit**: s
- **Chlorine dosing off-time**: Pause duration between chlorine dosing cycles.
  - **Unit**: s
- **Power-on delay timer**: Delay after power-on before dosing starts.
  - **Unit**: s
- **Flow delay timer**: Delay after flow detection before dosing starts.
  - **Unit**: s

### Switches

- **Pause dosing**: Pauses or resumes the dosing process.
- **Pump monitoring**: Enables or disables pump monitoring.
- **Frequency input**: Enables or disables frequency input for a water meter.

### Selects

- **Water meter unit**: Water meter measurement unit.
  - **Options**: Liters, Cubic meters
- **Flow rate unit**: Flow rate measurement unit.
  - **Options**: Cubic meters per hour, Liters per second
- **pH dosing type**: pH dosing type.
  - **Options**: pH+ / alcalyne, pH- / acid
- **pH dosing method**: pH dosing control method.
  - **Options**: Disabled, Proportional control, On/Off control, Timed dosing
- **ORP dosing type**: ORP/Redox dosing type.
  - **Options**: Low intensity, High intensity
- **ORP dosing method**: ORP/Redox dosing control method.
  - **Options**: Disabled, Proportional control, On/Off control, Timed dosing
- **Chlorine dosing type**: Chlorine dosing type.
  - **Options**: Low intensity, High intensity
- **Chlorine dosing method**: Chlorine dosing control method.
  - **Options**: Disabled, Proportional control, On/Off control, Timed dosing

## SEKO PoolDose automation examples

Use the PoolDose sensors to keep an eye on the water quality of your pool. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the ORP level is out of range

Send a notification when the ORP level of your pool goes outside the recommended range.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose ORP (`sensor.pool_device_orp`)
  - **Below**: `650`
  - **Trigger ID**: `low`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose ORP (`sensor.pool_device_orp`)
  - **Above**: `750`
  - **Trigger ID**: `high`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Pool ORP alert`
  - **Message**: Whether the ORP level is low or high, and the level, using the template from the YAML example

{% details "YAML example for an ORP level notification" %}

Replace the entity IDs with the ones of your PoolDose sensor and notification device.

{% example %}
automation: |
  alias: "Pool ORP out of range"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.pool_device_orp
      below: 650
      id: "low"
    - trigger: numeric_state
      entity_id: sensor.pool_device_orp
      above: 750
      id: "high"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Pool ORP alert"
        message: >
          ORP level is {{ trigger.id }}:
          {{ states('sensor.pool_device_orp') }} mV
{% endexample %}

{% enddetails %}

### Automation: Notifying when the pH level is out of range

Send a notification when the pH level of your pool goes outside the recommended range.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose pH (`sensor.pool_device_ph`)
  - **Below**: `6.8`
  - **Trigger ID**: `low`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose pH (`sensor.pool_device_ph`)
  - **Above**: `7.6`
  - **Trigger ID**: `high`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Pool pH alert`
  - **Message**: Whether the pH level is low or high, and the level, using the template from the YAML example

{% details "YAML example for a pH level notification" %}

Replace the entity IDs with the ones of your PoolDose sensor and notification device.

{% example %}
automation: |
  alias: "Pool pH out of range"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.pool_device_ph
      below: 6.8
      id: "low"
    - trigger: numeric_state
      entity_id: sensor.pool_device_ph
      above: 7.6
      id: "high"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Pool pH alert"
        message: >
          pH level is {{ trigger.id }}:
          {{ states('sensor.pool_device_ph') }}
{% endexample %}

{% enddetails %}

### Automation: Pausing dosing when the pH is extreme

Pause the dosing system when the pH level reaches dangerously high or low values, to prevent excessive chemical dosing, and send a notification.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose pH (`sensor.pool_device_ph`)
  - **Below**: `6.5`
  - **Trigger ID**: `too_low`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PoolDose pH (`sensor.pool_device_ph`)
  - **Above**: `8.0`
  - **Trigger ID**: `too_high`
- **Action**: Turn on switch
  - **Target**: Your PoolDose Pause dosing (`switch.pool_device_pause_dosing`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Pool dosing paused`
  - **Message**: Whether the pH is too low or too high, and the level, using the template from the YAML example

{% details "YAML example for pausing dosing when the pH is extreme" %}

Replace the entity IDs with the ones of your PoolDose entities and notification device.

{% example %}
automation: |
  alias: "Pause dosing on extreme pH"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.pool_device_ph
      below: 6.5
      id: "too_low"
    - trigger: numeric_state
      entity_id: sensor.pool_device_ph
      above: 8.0
      id: "too_high"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.pool_device_pause_dosing
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Pool dosing paused"
        message: >
          Dosing paused - pH is {{ trigger.id }}:
          {{ states('sensor.pool_device_ph') }}
{% endexample %}

{% enddetails %}

## Creating a pool monitoring dashboard

This example combines multiple card types to create a comprehensive pool monitoring view.

```yaml
type: vertical-stack
cards:
  - type: entities
    title: Pool status
    entities:
      - entity: sensor.pool_device_temperature
        name: Temperature
      - entity: sensor.pool_device_ph
        name: pH level
      - entity: sensor.pool_device_orp
        name: ORP level
      - entity: switch.pool_device_pause_dosing
        name: Dosing control
  - type: horizontal-stack
    cards:
      - type: gauge
        entity: sensor.pool_device_ph
        name: pH
        min: 6.5
        max: 8.0
        needle: true
        segments:
          - from: 6.5
            color: var(--error-color)
          - from: 6.8
            color: var(--warning-color)
          - from: 7.2
            color: var(--success-color)
          - from: 7.6
            color: var(--warning-color)
          - from: 7.8
            color: var(--error-color)
      - type: gauge
        entity: sensor.pool_device_orp
        name: ORP
        unit: mV
        min: 600
        max: 800
        needle: true
        segments:
          - from: 600
            color: var(--error-color)
          - from: 650
            color: var(--success-color)
          - from: 750
            color: var(--error-color)
  - type: history-graph
    title: 24 hour trends
    hours_to_show: 24
    entities:
      - entity: sensor.pool_device_ph
      - entity: sensor.pool_device_orp
      - entity: sensor.pool_device_temperature
  - type: entities
    title: Alarms
    state_color: true
    entities:
      - entity: binary_sensor.pool_device_ph_tank_level_alarm
        name: pH tank level
      - entity: binary_sensor.pool_device_orp_tank_level_alarm
        name: ORP tank level
      - entity: binary_sensor.pool_device_ph_overfeed_alarm
        name: pH overfeed
      - entity: binary_sensor.pool_device_orp_overfeed_alarm
        name: ORP overfeed
      - entity: binary_sensor.pool_device_flow_rate_alarm
        name: Flow rate
```

## Data updates

This integration {% term polling polls %} data from the device every 10 minutes (600 seconds) by default. This polling interval is configured to balance data freshness with device stability:

- The device does not support frequent requests and may become unstable with shorter intervals.
- Physical water treatment values typically change slowly and do not require frequent monitoring.
- This interval provides adequate monitoring for pool water management while maintaining device reliability.

### Update and write behavior

Parallel reads for read-only values are avoided and write operations are serialized (one value at a time). This reduces load on the device's limited hardware and prevents race conditions.

## Known limitations

### Hardware and connectivity issues

The PoolDose devices have two characteristics that can affect their network connectivity:

- **Hardware limitations**: The devices use a small-scale controller that is heavily loaded by web server and data processing tasks. This can occasionally cause brief connection interruptions, though devices typically recover quickly.

- **Energy-saving mode**: When the pump monitoring feature is activated in the device settings, the device often enters an energy-saving mode if no pump operation is detected. During this time, the device may be less responsive or temporarily unavailable on the network, for example, at night.

### Cached data behavior

These limitations are normal behavior for the device and not issues with the integration itself. To handle these connectivity issues, the integration caches values for a maximum of 300 seconds (5 minutes) when the device is temporarily unresponsive. After this cache period expires, entities will show as "unavailable" until the device provides new data again.

## Troubleshooting

### Device not found

#### Symptom: "Device could not be found on the network"

When trying to set up the integration, you receive an error that the device cannot be found.

##### Description

The device may not be properly connected to your network, or it may be using a different IP address or hostname than expected.

##### Resolution

To resolve this issue, try the following steps:

1. Check that your device is powered on and connected to your Wi-Fi network.
2. Look for a device called "kommspot" in your router's device list or DHCP client table.
3. Use the IP address shown for "kommspot" in the integration setup.
4. Ensure the device and Home Assistant are on the same network segment.

### Connection refused

#### Symptom: "Connection refused" or authentication errors

The integration cannot connect to the device even though it's found on the network.

##### Description

This typically occurs when the device's web interface password is not set to the default value (0000) or not properly deactivated.

##### Resolution

To resolve this issue:

1. Browse to the device's IP address using a web browser.
2. Log in to the web interface.
3. Set the password to the default value (0000) or deactivate password protection.
4. Try setting up the integration again.

### Unstable connection

#### Symptom: Entities frequently become unavailable

Sensor entities show as "unavailable" intermittently, especially during certain times of day.

##### Description

This is normal behavior for the PoolDose device. When the circulation pump is not running, the device enters a kind of sleep mode and becomes less responsive to network requests.

##### Resolution

This behavior is expected and does not indicate a problem with the integration:

1. The integration uses cached values when the device is temporarily unresponsive.
2. Entities will return to normal once the device becomes responsive again.
3. Consider this behavior when creating automations that depend on these sensors.

### Missing peristaltic pump status

#### Symptom: No peristaltic pump status data is available

Peristaltic pump status sensors don't show any data or appear as unavailable.

##### Description

The PoolDose device only propagates the status of peristaltic dosing pumps when the external relays for these pumps are enabled in the device settings.

##### Resolution

To get peristaltic pump status data:

1. Browse to your PoolDose device's settings.
2. Find the external relay configuration for the pH and ORP pumps.
3. Enable the external relays for the pumps you want to monitor.
4. Save the settings and restart the device if required.

## Diagnostics

This integration provides diagnostics to help with debugging and troubleshooting. The diagnostics output includes:

- The device information reported by the coordinator with sensitive values redacted.
- The most recent data fetched from the device by the coordinator.

To collect diagnostics, go to **Settings** > **Devices & services**, open the PoolDose integration,
click the three-dot menu on the integration entry and choose **Download diagnostics**. Attach the downloaded file when reporting issues to help maintainers investigate.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
