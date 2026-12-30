---
description: Integration for Fantini Cosmi IntelliClima Ecocomfort 2.0 and Ecocomfort 3 ventilation devices.
ha_release: 2026.3
ha_domain: intelliclima
related:
  - url: https://www.fantinicosmi.it/en/
    title: Fantini Cosmi
---

The **IntelliClima** {% term integration %} connects your [Fantini Cosmi](https://www.fantinicosmi.it/en/) Ecocomfort 2.0 and Ecocomfort 3 ventilation devices to Home Assistant. You can control the fan speed and airflow direction, monitor temperature, humidity, and air quality, and automate ventilation using sensor readings and schedules.

## Supported devices

The following devices are known to be supported by the integration:

- Ecocomfort 2.0 with firmware 0.6.8
- Ecocomfort 3 with firmware 0.8.5 and 0.9.6

These are the firmware versions that have been tested, not minimum firmware requirements.

## Prerequisites

Before setting up this integration, you must complete the following steps in the IntelliClima+ mobile app:

1. Install the IntelliClima+ app on your smartphone (iOS or Android).
2. Create an account or sign in to your existing account.
3. Add your Ecocomfort device to the app via Bluetooth.
4. Complete the device setup and configuration in the app (such as network connection or device name).
5. Verify that the device appears as Online in the IntelliClima+ app.

Once your device is set up and responding in the IntelliClima+ app, you can add the integration to Home Assistant.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "The username associated with your IntelliClima+ account."
Password:
    description: "The password for your IntelliClima+ account."
{% endconfiguration_basic %}

## Supported functionality

The **IntelliClima** integration provides the following entities for each discovered Ecocomfort 2.0 or Ecocomfort 3 device.

### Binary sensor

- **Filter Cleaning Required**
  - **Description**: Indicates whether the device's filter needs cleaning.
  - **Device class**: Problem
  - **Entity category**: Diagnostic
  - **Remarks**: For Ecocomfort 2.0, this entity is unavailable if filter tracking is turned off in the IntelliClima+ app. Ecocomfort 3 reports its filter warning directly through its device status.
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

The following diagnostic binary sensors show why the **Fan** entity can run at a different speed than the one you set.

- **Boost**
  - **Description**: Indicates whether the device is boosting, which runs the fan above its highest selectable speed. The **Fan** entity shows speed **4** while boosting.
  - **Entity category**: Diagnostic
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

- **Night mode**
  - **Description**: Indicates whether night mode is active, which limits the fan to sleep speed. The **Fan** entity shows speed **1** while night mode is active.
  - **Entity category**: Diagnostic
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

- **Advanced control**
  - **Description**: Indicates whether an advanced control threshold set in the IntelliClima+ app is engaged, which runs the fan one speed step faster.
  - **Entity category**: Diagnostic
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

- **Automatic speed control**
  - **Description**: Indicates whether the device chooses the fan speed itself, either from its sensors in the **auto** preset or from a weekly program set in the IntelliClima+ app. It turns off when you set a speed yourself.
  - **Entity category**: Diagnostic
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

### Fan

- **Fan** (Main control entity)
  - **Description**: Control the ventilation system's operation mode and speed. The entity shows the current speed step reported by the device, which can differ from the speed you set, for example, while boosting or in night mode.
  - **Supported preset mode**:
    - **auto**: Full automatic mode that follows in-app programs and sensor thresholds for speeds and direction modes. Setting a speed yourself leaves the **auto** preset, while the **Fan Direction Mode** stays at **sensor**.
  - **Speed control**: Off and 4 speeds. In automations, the `fan.set_percentage` action maps each speed to 25%, 50%, 75%, and 100%.
    - **Off**
    - **1**: Sleep
    - **2**: Low (Vel1 in-app)
    - **3**: Medium (Vel2 in-app)
    - **4**: High (Vel3 in-app), also shown while boosting
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

### Select

- **Fan Direction Mode**
  - **Description**: Select the ventilation system's direction operation mode. When you change the direction mode, the integration keeps the current fan speed whenever the device is already running at a fixed speed. If you change the direction mode while the device is off, or while the **Fan** entity is in the **auto** preset (which does not have a fixed speed), the fan is started at speed **1** (sleep).
  - **Supported options**:
    - **forward**: Intake mode (supply air into the room)
    - **reverse**: Extract mode (exhaust air out of the room)
    - **alternate**: Alternating mode (cycles between intake and extract)
    - **sensor**: Sensor-based mode that uses sensor thresholds configured in the app, with a fixed speed when the thresholds are exceeded. Corresponds to the Manual sensor mode in the app. This option is also shown while the **Fan** entity is in the **auto** preset.
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

### Sensors

A sensor shows as unknown while the device has no reading for it.

- **Temperature**
  - **Description**: Current indoor ambient temperature detected by the device.
  - **Unit**: °C
  - **Measurement type**: Temperature
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

- **Humidity**
  - **Description**: Current indoor relative humidity detected by the device.
  - **Unit**: %
  - **Measurement type**: Humidity
  - **Available for devices**: Ecocomfort 2.0 and Ecocomfort 3

- **VOC (Volatile Organic Compounds)**
  - **Description**: Air quality indicator based on detected volatile organic compounds.
  - **Unit**: ppm (parts per million)
  - **Measurement type**: Air quality/VOC level
  - **Remarks**: Higher values indicate lower air quality and may trigger automatic ventilation adjustments.
  - **Available for devices**: Ecocomfort 2.0

- **Estimated carbon dioxide**
  - **Description**: An estimated carbon dioxide (eCO₂) level derived from volatile organic compounds.
  - **Unit**: ppm (parts per million)
  - **Measurement type**: Estimated carbon dioxide
  - **Remarks**: This is an estimate, not a direct carbon dioxide measurement. Solvents and cooking can also affect the reading.
  - **Available for devices**: Ecocomfort 3

## IntelliClima automation examples

Use the sensors and fan of your Ecocomfort device to ventilate based on air quality or on a schedule. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Increasing ventilation when VOC levels are high

Set the fan to 75% when the VOC level has been above 300 ppm for 2 minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your Ecocomfort VOC sensor (`sensor.ecocomfort_2_voc`)
  - **Above**: `300`
  - **For at least**: 2 minutes
- **Action**: Set fan speed
  - **Target**: Ecocomfort 2 (`fan.ecocomfort_2`)
  - **Percentage**: `75`

{% details "YAML example for increasing ventilation when VOC levels are high" %}

Replace the entity IDs with the ones of your device.

{% example %}
automation: |
  alias: "Adjust ventilation by air quality"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.ecocomfort_2_voc
      above: 300
      for:
        minutes: 2
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.ecocomfort_2
      data:
        percentage: 75
{% endexample %}

{% enddetails %}

### Automation: Reducing ventilation when air quality improves

Lower the fan to 25% when the VOC level drops below 150 ppm.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your Ecocomfort VOC sensor (`sensor.ecocomfort_2_voc`)
  - **Below**: `150`
- **Action**: Set fan speed
  - **Target**: Ecocomfort 2 (`fan.ecocomfort_2`)
  - **Percentage**: `25`

{% details "YAML example for reducing ventilation when air quality improves" %}

Replace the entity IDs with the ones of your device.

{% example %}
automation: |
  alias: "Reduce ventilation when air quality improves"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.ecocomfort_2_voc
      below: 150
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.ecocomfort_2
      data:
        percentage: 25
{% endexample %}

{% enddetails %}

### Automation: Running high-speed ventilation at night

Run the ventilation at full speed from 22:00 for air exchange at night. Together with the next automation, this creates a day and night ventilation schedule.

- **Trigger**: Time
  - **At time**: `22:00`
- **Action**: Set fan speed
  - **Target**: Ecocomfort 2 (`fan.ecocomfort_2`)
  - **Percentage**: `100`

{% details "YAML example for running high-speed ventilation at night" %}

Replace the entity IDs with the ones of your device.

{% example %}
automation: |
  alias: "Nighttime high-speed ventilation"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.ecocomfort_2
      data:
        percentage: 100
{% endexample %}

{% enddetails %}

### Automation: Running low-speed ventilation during the day

Reduce the ventilation to 25% at 07:00, when people are home during the day.

- **Trigger**: Time
  - **At time**: `07:00`
- **Action**: Set fan speed
  - **Target**: Ecocomfort 2 (`fan.ecocomfort_2`)
  - **Percentage**: `25`

{% details "YAML example for running low-speed ventilation during the day" %}

Replace the entity IDs with the ones of your device.

{% example %}
automation: |
  alias: "Daytime low-speed ventilation"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.ecocomfort_2
      data:
        percentage: 25
{% endexample %}

{% enddetails %}

## Data updates

The **IntelliClima** integration uses **cloud polling** to fetch device status. The integration {% term polling polls %} the IntelliClima cloud API every 1 minute by default to retrieve current device state, sensor readings, and configuration.

This means:
- An active internet connection is required on the Home Assistant device.
- Your Ecocomfort device must be connected to the internet and registered with the IntelliClima+ service.
- Data updates are limited by cloud API availability and latency.

## Known limitations

This integration is based on reverse-engineered communication with the IntelliClima+ cloud API. The IntelliClima+ service does not provide an official public API documentation. This means:

- API stability: If Fantini Cosmi changes their cloud API communication protocol or endpoints, this integration may stop working. Updates would be required to restore functionality.
- Feature support: Only the features and commands that were reverse-engineered are implemented. Future features added by Fantini Cosmi may not be immediately available through this integration.
- Cloud dependency: The integration requires a working internet connection and access to Fantini Cosmi's cloud servers. It cannot operate with local-only communication.
- Device support: Ecocomfort 2.0 with firmware 0.6.8 and Ecocomfort 3 with firmware 0.8.5 and 0.9.6 have been tested. Other Ecocomfort models have not been verified.
- Ecocomfort 3 settings: Season, free cooling, sensor thresholds, and calibration offsets must be configured in the IntelliClima+ app. The integration does not provide entities for these settings.

## Troubleshooting

### Enabling debugging

To turn on debug logging, please check the [documentation on enabling debug logs and diagnostics](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics). For fully debugging, you might also want to enable debugging for the external `pyintelliclima` library by modifying your {% term "`configuration.yaml`" %} file in the `/config` directory and adding the following:

```yaml
logger:
  logs:
   homeassistant.components.intelliclima: debug
   pyintelliclima: debug
```

### Device appears offline or not responding

#### Symptom: Device is offline and device shows as unavailable in IntelliClima+ app

The integration cannot communicate with your Ecocomfort device through the IntelliClima+ cloud service.

#### Resolution

Try the following steps:

1. Verify device status in IntelliClima+ app: Open the IntelliClima+ mobile app and check that your Ecocomfort device shows as "Online" and responsive.

2. Check your internet connection: Ensure both your Home Assistant device and your Ecocomfort device have stable internet connectivity.

3. Power cycle the device: 
   - Turn off the Ecocomfort device at the power supply for 30 seconds.
   - Turn it back on and wait 2-3 minutes for it to reconnect.

4. Restart via IntelliClima+ app:
   - Open the IntelliClima+ app on your smartphone.
   - Find your Ecocomfort device.
   - Use the app's restart function if available. For Ecocomfort 2.0, go to Settings > ECOCOMFORT 2.0 MANAGEMENT > RESTART
   ECOCOMFORT.
   - Wait for the device to come back online.

5. Check Home Assistant logs: Look for error messages in the Home Assistant logs for more details about the connection failure:
   - Go to {% my logs title="**Settings** > **System** > **Logs**" %}.
   - Search for "intelliclima" messages.

### Integration fails to authenticate

#### Symptom: "Invalid authentication" error during setup

Your IntelliClima+ account credentials are incorrect or authentication with Fantini Cosmi's service failed.

#### Resolution

1. Verify credentials: Double-check that your email/username and password are correct.
2. Check account status: Ensure your IntelliClima+ account is active and not locked.
3. Try in the mobile app: Open the IntelliClima+ app and sign in to confirm your credentials work.

### No devices found after authentication

#### Symptom: "No devices found" or setup fails when validating account

The integration authenticated successfully, but no Ecocomfort devices were found in your account.

#### Resolution

1. Verify device is set up: Open the IntelliClima+ mobile app and confirm your Ecocomfort device is listed and shows as "Online".
2. Check device status: Ensure the device is powered on and connected to the internet (may take a few minutes after powering on).
3. Re-add the device: If the device doesn't appear, try removing and re-adding it in the IntelliClima+ app.
4. Wait for sync: After making changes in the IntelliClima+ app, wait a few minutes before retrying the Home Assistant integration setup.

### Slow response times or delayed updates

#### Symptom: Fan commands take a long time to execute, or sensor data is stale

Cloud polling introduces latency in command execution and data updates.

#### Resolution

1. Check internet connection: Ensure stable, fast internet connectivity for both your Home Assistant device and Ecocomfort device.
2. Check cloud service status: Fantini Cosmi's cloud service may occasionally experience slowdowns. Try again in a few minutes.
3. Monitor polling interval: By default, the integration polls every 1 minute. If real-time responsiveness is critical, you can set up local automations that don't depend on frequent updates.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After deleting the integration from Home Assistant, you can continue using your device normally with the IntelliClima+ app.

## Support and contributions

If you encounter issues not covered in the troubleshooting section, or if you have suggestions for improvements, please make an issue and tag the author.

For users with other Ecocomfort device models who wish to add support, contributions are welcome. Support for additional models can be added to the underlying [`pyintelliclima`](https://github.com/dvdinth/pyintelliclima) library through reverse-engineering or official API documentation.
