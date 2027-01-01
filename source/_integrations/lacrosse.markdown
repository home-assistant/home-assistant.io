---
description: Instructions on how to integrate LaCrosse sensor data received from Jeelink into Home Assistant.
ha_release: 0.58
ha_domain: lacrosse
---

The **LaCrosse** {% term integration %} uses the [Jeelink](https://www.digitalsmarties.net/products/jeelink) USB dongle to receive sensor data. Alternatively, you can use an [Arduino sketch](https://svn.fhem.de/trac/browser/trunk/fhem/contrib/arduino/36_LaCrosse-LaCrosseITPlusReader.zip) to create your own receiver.

For each LaCrosse sensor, the integration creates the configured entity types: temperature, humidity, and battery status.

## Supported devices

- Technoline TX 29 IT (temperature only)
- Technoline TX 29 DTH-IT (including humidity)
- TFA Dostmann LaCrosse sensors (type 30.3147.IT)

## Prerequisites

You need a Jeelink USB receiver or an Arduino-based receiver to use this integration.

## Setup

Since the sensors choose a new ID after each power cycle or battery change you can check what sensor IDs are available by using the command-line tool `pylacrosse` from the pylacrosse package.

```bash
sudo pylacrosse -d /dev/ttyUSB0 scan
```

Or, when using Docker containers:

```bash
docker exec -it <containername> pylacrosse -d /dev/ttyUSB0 scan
```

If you are using the Home Assistant OS, these methods are not available for you. The use of an additional computer to figure
out the ID is advised.

For TX 29 DTH-IT sensors, you can also read the ID from the display and calculate it as follows: `hex2dec(ID_on_display) / 4`.

{% include integrations/config_flow.md %}
If you previously configured this integration in {% term "`configuration.yaml`" %}, Home Assistant imports the configuration automatically when it starts and creates a repair issue. YAML configuration is deprecated and will be removed in Home Assistant 2027.7.0. After the import, remove the LaCrosse sensor configuration from {% term "`configuration.yaml`" %} and restart Home Assistant.

### Configuring the receiver

You can configure the LaCrosse receiver before adding sensors.
If your receiver is connected via USB, select it from **Serial device**. If autodetection does not find it, manually enter the correct path. The default **Baud rate** of 57600 works for most sensors, but you can change it.

{% configuration_basic %}
Serial device:
  description: Select the LaCrosse receiver connected via USB.
Baud rate:
   description: The serial baud rate.
{% endconfiguration_basic %}

### Optional input

By default, the receiver uses an 868.95 MHz frequency with a 17.241 kbps data rate. Optionally, you can change the frequency in 5 kHz steps using **Frequency**.
If you have LaCrosse sensors using a different data rate, you can configure the receiver to toggle between them every **Toggle interval** seconds by setting **Toggle mask** and **Toggle interval**.
The LED of the receiver is off by default. If you want to enable it, select **Jeelink LED**.

{% configuration_basic %}
Jeelink LED:
  description: Activate or deactivate the Jeelink LED.
Frequency (MHz):
  description: Initial frequency of 868.95 MHz. It can be changed in 5 kHz steps.
Data rate:
  description: "Set the data rate in kbps. Special values for well-known settings are: `1`: 17.241 kbps, `2`: 9.579 kbps, `4`: 8.842 kbps."
Toggle mask:
  description: "The following values can be combined bitwise: `1` = 17.241 kbps, `2` = 9.579 kbps, `4` = 8.842 kbps"
Toggle interval:
  description: Enable the toggle mode and set the interval in seconds.
{% endconfiguration_basic %}

### Adding a sensor

After adding the receiver, open the receiver options and select **Add sensor**.
Enter the sensor ID under **Sensor ID**.
You can also enter a name under **Name**.
Home Assistant creates the temperature, humidity, and battery entities for every sensor. You can disable entities not supported by your sensor.
Battery status is shown as **ok** or **low**, not as a percentage.

{% configuration_basic %}
 Sensor ID:
   description: "The ID of the sensor being added. If the sensor has a display, calculate the ID with: `hex2dec(ID_on_display) / 4`."
 Name:
   description: The name of the sensor.
{% endconfiguration_basic %}

## Reconfiguration and device replacement

To add a sensor or update its ID after a power cycle or battery change, open the receiver options:

- Select **Add sensor** to add another physical sensor.
- Select **Update sensor ID** to choose a sensor and enter its new ID.

To remove a sensor, remove its device from the integration.

## Supported functionality

The **LaCrosse** integration provides the following entities:

- **Temperature sensor**: Displays the temperature reading from the LaCrosse sensor.
- **Humidity sensor**: Displays the humidity reading (available on compatible models like TX 29 DTH-IT).
- **Battery sensor**: Displays the battery status as either **ok** or **low**.

## Known limitations

The LaCrosse sensors randomly choose their ID when powered on or after a battery change. In some cases, a sensor may randomly select an ID that conflicts with another sensor. When this happens, you may receive readings from both sensors.

{% tip %}
To resolve ID conflicts, restart one of the sensors to force it to select a new ID.
{% endtip %}

## Troubleshooting

{% details "Sensors are not receiving data" %}

### Symptom: "LaCrosse sensors are not receiving data"

The configured LaCrosse sensor readings show **unknown**.

#### Description

The configured LaCrosse sensor does not receive any updates and permanently stays in state **unknown**

#### Resolution

- Ensure the LaCrosse receiver is properly connected to your Home Assistant system.
- Confirm the correct receiver device path is configured (usually `/dev/ttyUSB0` on Linux).
- Check that your sensors are powered on and within range of the receiver.
- Verify the baud rate setting matches your LaCrosse receiver's requirements (default is 57600).
- Try scanning for available sensor IDs using the `pylacrosse` command-line tool before configuring the integration.

{% enddetails %}

{% details "ID conflicts between sensors" %}

### Symptom: "ID conflicts between sensors"

Sensor readings jump between values

#### Description

A sensor can choose an ID of an already sending LaCrosse sensor, thus the integration will receive readings from both sensor and updates the same entity with both reading. 

#### Resolution

- If you have multiple sensors with the same ID, restart one of them to force it to select a new ID. See [known limitations](#known-limitations) for more information.

{% enddetails %}

## Removing the integration

This integration follows the standard integration removal process; no extra steps are required.

{% include integrations/remove_device_service.md %}
