---
description: Connect Home Assistant to TwinCAT devices via the ADS interface.
ha_release: '0.60'
ha_domain: ads
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **ADS** (automation device specification) {% term integration %} describes a device-independent and fieldbus-independent interface for communication between [Beckhoff](https://www.beckhoff.com/) automation devices running [TwinCAT](https://www.beckhoff.com/en-en/products/automation/twincat/) and other devices implementing this interface.

There is currently support for the following device types within Home Assistant:

- [Binary sensor](#binary-sensor)
- [Light](#light)
- [Sensor](#sensor)
- [Switch](#switch)
- [Cover](#cover)
- [Select](#select)
- [Valve](#valve)

{% include integrations/config_flow.md %}

{% configuration_basic %}
AMS NetID:
  description: The AMS NetID that identifies the ADS device, for example, `192.168.1.10.1.1`.
Port:
  description: The AMS port of the PLC runtime, for example, `851` for the first TwinCAT 3 runtime.
IP address:
  description: The IP address of the ADS device. If left empty, it is derived from the AMS NetID.
{% endconfiguration_basic %}

Make sure a route to Home Assistant is configured on the ADS device before setting up the connection, otherwise it cannot be validated.

{% note %}
Configuring the ADS connection in {% term "`configuration.yaml`" %} is deprecated. An existing `ads:` configuration is imported automatically, and a repair issue guides you to remove the `ads:` key from your {% term "`configuration.yaml`" %} file. Entities configured with `platform: ads` are not affected by this change and keep working as described below.
{% endnote %}

## Reconfiguration

You can change the connection settings at any time without removing and re-adding the {% term integration %}:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **ADS** {% term integration %}, select the three dots {% icon "mdi:dots-vertical" %} menu and select **Reconfigure**.
3. Update the AMS NetID, port, or IP address, then follow the steps on screen.

{% include integrations/actions.md %}

## Binary sensor

The `ads` binary sensor platform can be used to monitor a boolean value on your ADS device.

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: ads
    adsvar: .boolean1
```

{% configuration %}
adsvar:
  description: The name of the variable that you want to access on the ADS device.
  required: true
  type: string
name:
  description: An identifier for the binary sensor in the frontend.
  required: false
  type: string
device_class:
  description: Sets the [class of the device](/integrations/binary_sensor/#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
{% endconfiguration %}

## Light

The `ads` light platform allows you to control your connected ADS lights.

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
light:
  - platform: ads
    adsvar: GVL.enable_light
    adsvar_brightness: GVL.brightness
    adsvar_color_temp_kelvin: GVL.color_temp_kelvin
    min_color_temp_kelvin: 2700
    max_color_temp_kelvin: 6500
```

{% configuration %}
adsvar:
  required: true
  description: The name of the boolean variable that switches the light on.
  type: string
adsvar_brightness:
  required: false
  description: The name of the variable that controls the brightness. Use an unsigned integer on the PLC side.
  type: string
adsvar_color_temp_kelvin:
  required: false
  description: The name of the variable that controls the color temperature in Kelvin. Use an unsigned integer on the PLC side.
  type: string
min_color_temp_kelvin:
  required: false
  description: The minimum color temperature in Kelvin.
  type: integer
  default: 2000
max_color_temp_kelvin:
  required: false
  description: The maximum color temperature in Kelvin.
  type: integer
  default: 6500
name:
  required: false
  description: An identifier for the light in the frontend.
  type: string
{% endconfiguration %}

## Sensor

The `ads` sensor platform allows reading the value of a numeric variable on your ADS device. The variable can be of type *BOOL*, *BYTE*, *INT*, *UINT*, *SINT*, *USINT*, *DINT*, *UDINT*, *WORD*, *DWORD*, *REAL*, or *LREAL*.

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ads
    adsvar: GVL.temperature
    unit_of_measurement: "°C"
    adstype: int
```

{% configuration %}
adsvar:
  required: true
  description: The name of the variable that you want to access.
  type: string
adstype:
  required: false
  description: "The data type of the ADS variable. Possible values: `bool`, `byte`, `int`, `uint`, `sint`, `usint`, `dint`, `udint`, `word`, `dword`, `real`, and `lreal`."
  default: int
  type: string
name:
  required: false
  description: An identifier for the sensor.
  type: string
factor:
  required: false
  description: A factor that divides the stored value before displaying it in Home Assistant.
  default: 1
  type: integer
{% endconfiguration %}

The *factor* can be used to implement fixed decimals. For example, set *factor* to 100 if you want to display a fixed decimal value with two decimals. A variable value of `123` will be displayed as `1.23`.

## Switch

The `ads` switch platform accesses a boolean variable on the connected ADS device. The variable is identified by its name.

### Adding a switch in the UI

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **ADS** {% term integration %}.
2. Select **Add device**.
3. Enter the settings described below and select **Submit**.

{% configuration_basic %}
Name:
  description: "Name of the new device. Its switch gets the same name."
State and command:
  description: "The full name of the `BOOL` variable Home Assistant reads and writes, for example, `GVL.bPump`. `TRUE` is on and `FALSE` is off."
{% endconfiguration_basic %}

Home Assistant checks the variable on the PLC. A variable of another type, such as `INT`, is refused. Each device added this way appears under the device of the PLC runtime. To change the name or the variable later, select the **Reconfigure device** button in the row of the device on the integration page.

If the variable cannot be checked, for example, because the PLC is not reachable or does not have the variable yet, you can save the device anyway. Its switch stays unavailable until the PLC has the variable and the ADS {% term integration %} is reloaded or Home Assistant is restarted.

Each device added in the UI is listed on the integration page. For many variables, use the YAML configuration below instead.

### Configuring a switch in YAML

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
switch:
  - platform: ads
    adsvar: .global_bool
```

{% configuration %}
adsvar:
  required: true
  description: The name of the variable that you want to access on the ADS device.
  type: string
name:
  required: false
  description: An identifier for the switch in the frontend.
  type: string
{% endconfiguration %}

## Cover

The `ads` cover platform allows you to control your connected ADS covers.

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
cover:
  - platform: ads
    name: Curtain master bed room
    adsvar: covers.master_bed_room_is_closed
    adsvar_open: covers.master_bed_room_open
    adsvar_close: covers.master_bed_room_close
    adsvar_stop: covers.master_bed_room_stop
    device_class: curtain
```

{% configuration %}
adsvar:
  required: true
  description: "The name of the boolean variable that returns the current status of the cover (`true` means closed)."
  type: string
adsvar_position:
  required: false
  description: The name of the variable that returns the current cover position. Use a byte variable on the PLC side.
  type: string
adsvar_set_position:
  required: false
  description: The name of the variable that sets the new cover position. Use a byte variable on the PLC side.
  type: string
adsvar_open:
  required: false
  description: The name of the boolean variable that triggers the cover to open.
  type: string
adsvar_close:
  required: false
  description: The name of the boolean variable that triggers the cover to close.
  type: string
adsvar_stop:
  required: false
  description: The name of the boolean variable that triggers the cover to stop.
  type: string
name:
  required: false
  description: An identifier for the cover in the frontend.
  type: string
device_class:
  required: false
  description: Sets the [class of the device](/integrations/cover/#device-class), changing the device state and icon that is displayed on the frontend.
  type: device_class
{% endconfiguration %}

## Select

The `ads` select entity accesses an ENUM (int) variable on the connected ADS device. The variable is identified by its name. You have to set up a corresponding ENUM in the TwinCAT PLC. It is recommended to use explicit values starting from `0`.

```text
TYPE E_SampleA :
(
    e1 := 0,
    e2 := 1,
    e3 := 2,
);
END_TYPE
```

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
select:
  - platform: ads
    adsvar: MAIN.eMyEnum
    options:
      - "Off"
      - "Setup"
      - "Automatic"
      - "Manual"
      - "Guest"
      - "Error"
```

{% configuration %}
adsvar:
  required: true
  description: The name of the variable that you want to access on the ADS device.
  type: string
options:
  required: true
  description: The available options to select from.
  type: string
name:
  required: false
  description: An identifier for the select in the frontend.
  type: string
{% endconfiguration %}

## Valve

The `ads` valve entity accesses a boolean variable on the connected ADS device. The variable is identified by its name.

To use your ADS device, you first have to set up your [ADS hub](#configuration) and then add the following to your {% term "`configuration.yaml`" %}
file:

```yaml
# Example configuration.yaml entry
valve:
  - platform: ads
    adsvar: MAIN.bValveControl
```

{% configuration %}
adsvar:
  required: true
  description: The name of the variable that you want to access on the ADS device.
  type: string
name:
  required: false
  description: An identifier for the valve in the frontend.
  type: string
{% endconfiguration %}
