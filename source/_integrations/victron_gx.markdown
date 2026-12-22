---
description: Instructions for connecting Victron Energy GX devices to Home Assistant using MQTT
ha_release: '2026.5'
ha_domain: victron_gx
related:
  - url: https://www.victronenergy.com/communication-centres/cerbo-gx
    title: Cerbo GX communication centre
  - url: https://github.com/tomer-w/victron_mqtt
    title: Victron MQTT Python library
  - url: https://tomer-w.github.io/victron_mqtt/
    title: Supported entities documentation
---

The **Victron GX Integration** integration connects to [Victron Energy](https://www.victronenergy.com/) GX devices using MQTT, providing real-time monitoring and control of your Victron system, including inverters, solar chargers, battery systems, grid meters, and <abbr title="electric vehicle">EV</abbr> chargers.

## Supported devices

This integration supports Victron Energy devices that run Venus OS and have MQTT enabled, including:

- Cerbo GX
- Venus GX
- Color Control GX
- MultiPlus inverters
- Quattro inverters
- Solar charge controllers
- Battery monitors
- <abbr title="electric vehicle">EV</abbr> charging stations

## Prerequisites

- A Victron Energy GX device running Venus OS with MQTT enabled.
- Network connectivity between your Home Assistant instance and the Victron device.
- For secured installations without token pairing support: the MQTT password you configured on your Victron device.

{% include integrations/config_flow.md %}

When Home Assistant discovers your Victron GX device, it first tries to connect using TLS on port `8883`. If TLS is unavailable, it tries an unencrypted connection on port `1883`.

If authentication is required and your device supports MQTT token pairing, Home Assistant prompts you to enable pairing mode:

1. Enable pairing mode using one of these methods:
  - On the GX device, go to **Settings** > **Integrations** > **MQTT Devices** > **Pairing mode**.
  - On a GX device without a built-in screen, quickly press the built-in button twice.
2. In Home Assistant, select **Submit** within 120 seconds.

Home Assistant requests and stores the token credentials automatically. If your device does not support token pairing, enter the password configured on the GX device when prompted.

When setting up the integration manually, you need to provide connection details based on your Victron device's security profile.

On the Victron device, go to **Settings** > **General** and check the **Local Network Security Profile** setting. This can be **Unsecured**, **Weak**, or **Secured**. If set to **Weak** or **Secured**, you must have specified a password when configuring this option.

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Victron device. The default is `venus.local`."
Port:
  description: "The MQTT port number. Use `1883` for unsecured connections or `8883` for secured connections."
Username:
  description: "Leave blank for unsecured and weak/secured profiles. Only use `root` if Venus OS is rooted with SSH access enabled."
Password:
  description: "Leave blank for unsecured profile. Enter the password you defined when setting the security profile to **Weak** or **Secured**."
SSL:
  description: "Enable for secured connections (port 8883). Disable for unsecured connections (port 1883)."
{% endconfiguration_basic %}

### Reauthentication

If your MQTT password changes or the security profile on your Victron device is updated, Home Assistant prompts you to re-authenticate:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and find the **Victron GX** integration. It will show a **Re-authenticate** message.
2. Select the **Reconfigure** button or the **Re-authenticate** prompt.
3. Enter your updated **Password**.
4. Select **Submit**.

On success, the integration reloads automatically.

## Data updates

Entities are updated only when new values are received from the device. The integration uses an automatic update cadence chosen by metric type.

## Reduce Recorder storage

The [Recorder integration](/integrations/recorder/) stores state changes in the database, so Victron GX entities can generate a lot of history data.

If you do not need every entity, go to {% my integrations title="**Settings** > **Devices & services** > **Integrations**" %}, select **Victron GX**, select **Entities**, and disable the entities you do not use.

You can also reduce Recorder data growth by excluding specific high-churn Victron GX entities with [Recorder filters](/integrations/recorder/#configure-filter). If you need to keep more data, set Recorder options like [`commit_interval`](/integrations/recorder/#commit_interval) and [`purge_keep_days`](/integrations/recorder/#purge_keep_days) in your {% term "`configuration.yaml`" %} file to fit your setup.

For example, to exclude one Victron GX entity from Recorder:

```yaml
recorder:
  exclude:
    entities:
      - sensor.victron_venus_system_heartbeat
```

## Supported functionality

The integration automatically discovers and creates entities for all supported Victron devices on your system. The exact entities available depend on your specific Victron hardware configuration.

### Entities

The **Victron GX** integration provides the following types of entities:

#### Sensors

Read-only sensors for monitoring system metrics, such as:

- Battery voltage, current, power, temperature, and state of charge
- Solar panel voltage, current, power, and daily yield
- Grid voltage, current, power, and energy consumption
- Inverter input and output power, frequency, and state
- <abbr title="electric vehicle">EV</abbr> charger status, power, and session energy

#### Binary sensors

Status indicators for various system states, such as:

- Alarms and warnings
- Connection status
- Relay states

#### Numbers

Adjustable numeric settings for fine-tuning device parameters, such as:

- Battery charge current limits
- Grid setpoint for <abbr title="Energy Storage System">ESS</abbr>
- Minimum state of charge limits
- <abbr title="electric vehicle">EV</abbr> charger current limits

#### Selects

Configurable options for controlling device behavior, such as:

- Inverter mode (on, off, charger only, inverter only)
- Solar charger mode
- Relay function configuration
- <abbr title="electric vehicle">EV</abbr> charger charge mode (auto, manual, or scheduled charge)
- <abbr title="Energy Storage System">ESS</abbr> mode (optimized with or without phase compensation, or external control)
- <abbr title="Dynamic Energy Storage System">DESS</abbr> mode (auto/VRM, buy, sell, off, or Node-RED)
- <abbr title="Energy Storage System">ESS</abbr> schedule charge slot days

#### Device trackers

GPS-equipped Victron devices (such as those with a built-in or connected GPS module) are exposed as device tracker entities, providing:

- Latitude and longitude
- Altitude, course, and speed (when available)

#### Switches

Toggle controls for enabling or disabling device functions, such as:

- <abbr title="electric vehicle">EV</abbr> charger start/stop
- Generator auto-start and manual start
- Generator quiet hours and conditional start triggers (<abbr title="state of charge">SoC</abbr>, temperature, voltage)
- <abbr title="Energy Storage System">ESS</abbr> disable charge and disable feed-in
- <abbr title="Energy Storage System">ESS</abbr> battery-only critical loads and schedule charge slot enabled
- Relay states on GX devices, Multi RS, and solar chargers
- Digital input inversion and switchable output states
- PV DC overvoltage feed-in
- VE.Bus PowerAssist, ignore AC input, and grid lost alarm settings

#### Times

Configurable time-of-day settings, such as:

- <abbr title="Energy Storage System">ESS</abbr> BatteryLife schedule charge start times

#### Buttons

- **Reboot device**
  - **Description**: Reboots the GX device.

#### Updates

The **Venus OS firmware** update entity shows the installed and available firmware versions for your GX device. When an update is available, you can install it from Home Assistant and monitor the installation progress.

## Victron GX automation examples

Use the Victron GX sensors to keep an eye on your energy system. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the battery is low

Send a notification when the state of charge of your battery drops below 20%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your battery State of charge (`sensor.battery_state_of_charge`)
  - **Below**: `20`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Low battery warning`
  - **Message**: The state of charge, using the template from the YAML example

{% details "YAML example for a notification when the battery is low" %}

Replace the entity IDs with the ones of your battery State of charge sensor and notification device.

{% example %}
automation: |
  alias: "Notify when battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.battery_state_of_charge
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Low battery warning"
        message: >
          Your Victron battery charge is at
          {{ states('sensor.battery_state_of_charge') }}%.
{% endexample %}

{% enddetails %}

## Known limitations

- The integration receives updates through MQTT push, and applies an automatic debounce interval chosen by metric type. This means rapidly changing values may appear with a short delay.

## Troubleshooting

### Cannot connect

#### Symptom: Connection fails during setup

#### Description

The integration cannot establish a connection to your Victron device.

#### Resolution

To resolve this issue, try the following steps:

1. Verify your Victron device is powered on and connected to your network.
2. Check that the hostname or IP address is correct.
3. Ensure that MQTT is enabled on your Victron device.
4. Test connectivity from Home Assistant by opening a terminal and running:

   ```bash
   nc -zv <VICTRON_IP> <MQTT_PORT>
   ```

   Replace `<VICTRON_IP>` with your device's IP address and `<MQTT_PORT>` with the MQTT port (usually `1883` or `8883`). If you get a timeout or error, there is a network connectivity issue.

5. If Venus OS is rooted (SSH access enabled):
   - Use port `8883`
   - Enable SSL
   - Use username `root`
   - Use the password you defined to protect the instance

### Authentication failed

#### Symptom: Authentication error during setup

#### Description

The credentials provided are incorrect.

#### Resolution

1. Double-check the username and password if authentication is enabled.
2. These are device credentials configured on the Victron device, not <abbr title="Victron Remote Monitoring">VRM</abbr> portal credentials.
3. Verify the security profile setting on your Victron device under **Settings** > **General** > **Local Network Security Profile**.

### Token pairing failed

#### Symptom: Pairing fails during setup

#### Description

Home Assistant cannot request token credentials from the Victron GX device.

#### Resolution

1. Enable pairing mode on the GX device.
2. Submit the pairing form in Home Assistant within 120 seconds.
3. If pairing mode expires, enable it again and retry the form.

### No sensors appear

#### Symptom: Integration sets up but no entities are created

#### Description

The integration cannot discover or create entities from MQTT topics.

#### Resolution

1. Verify that MQTT topics are being published by your Victron device.
2. Check the Home Assistant logs under **Settings** > **System** > **Logs** for any error messages.
3. Ensure the MQTT service on the Victron device is running and configured correctly.
4. Try increasing the **Elevated tracing** option in the integration settings for more detailed logging.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
