---
description: Connect EnOcean devices to Home Assistant
ha_release: 0.21
ha_domain: enocean
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The [EnOcean](https://en.wikipedia.org/wiki/EnOcean) standard is supported by many different vendors. There are switches and sensors of many different kinds, and typically they employ energy harvesting to get power such that no batteries are necessary.

The EnOcean integration adds support for some of these devices. You will need an EnOcean USB dongle in order for it to work. Dongles that speak the EnOcean Serial Protocol 3 (ESP3), like the [USB300](https://www.enocean.com/product/usb-300/), and dongles that speak the older EnOcean Serial Protocol 2 (ESP2), like the Eltako FAM-USB, are both supported. Home Assistant detects which protocol your dongle speaks when you set up the integration.

There is currently support for the following device types within Home Assistant:

- [Binary sensor](#binary-sensor) - Wall switches
- [Sensor](#sensor) - Power meters, temperature sensors, humidity sensors and window handles
- [Light](#light) - Dimmers
- [Switch](#switch)

However, due to the wide range of message types, not all devices will work without code changes.
The following devices have been confirmed to work out of the box:

- Eltako FUD61 dimmer
- Eltako FT55 battery-less wall switch
- Jung ENOA590WW battery-less wall switch
- Omnio WS-CH-102-L-rw battery-less wall switch
- Permundo PSC234 (switch and power monitor)
- EnOcean STM-330 temperature sensor
- Hoppe SecuSignal window handle from Somfy

If you own a device not listed here, please check whether your device can talk in one of the listed [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/) (EEP). If it does, it will most likely work. The available profiles are usually listed somewhere in the device manual.

Support for tech-in messages is not implemented.

{% include integrations/config_flow.md %}

Binary sensors are [added in the UI](#adding-a-binary-sensor). Despite the UI-based configuration of the hub, lights, sensors and switches are still configured using YAML (see next chapters).

## Binary sensor

This can typically be one of those batteryless wall switches.
Tested with:

- Eltako FT55 which uses the EnOcean PTM 215 module
- [TRIO2SYS Wall switches](https://www.trio2sys.fr/index.php/produits-enocean-sans-fil-sans-pile-interoperable/emetteur-sans-fils-sans-pile-interoperable-enocean) which uses the EnOcean PTM210 DB module
- Omnio WS-CH-102

The following [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/) are supported:

- F6-02-01 (Light and Blind Control - Application Style 1)
- F6-02-02 (Light and Blind Control - Application Style 2)

### Adding a binary sensor

To add a wall switch, you need its EnOcean ID. This is the 4 bytes long number written on the device, for example `FE:DC:BA:98`.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the EnOcean integration.
2. Select **Add device**.
3. Enter the **Device ID**.
4. Optionally, select a **Device class**. It sets the [class of the device](/integrations/binary_sensor/). The binary sensor itself has no on/off state: what the switch does is reported by the `button_pressed` event described below.
5. Select **Submit**.

The binary sensor is named after its ID, for example **Rocker switch FE:DC:BA:98**. You can rename it afterwards. The device class cannot be changed later; to change it, remove the device and add it again.

To remove a binary sensor, select the three dots {% icon "mdi:dots-vertical" %} menu next to the device on the integration page, and select **Delete**.

### Binary sensors configured in YAML

Configuring EnOcean binary sensors in {% term "`configuration.yaml`" %} is deprecated and will be removed in Home Assistant 2027.7.

If you have binary sensors configured in YAML, they are imported into the EnOcean integration automatically when Home Assistant starts. Each one is then listed as a device under your EnOcean hub and keeps its entity ID. A repair issue is created to remind you to remove the YAML configuration:

1. Remove the entries with `platform: enocean` under `binary_sensor:` from your {% term "`configuration.yaml`" %} file. Keep the EnOcean entries under `light:`, `sensor:` and `switch:`; they are not imported yet.
2. Restart Home Assistant.

A binary sensor is not imported in the following cases. The repair issue then says which one applies:

- Its `id` is not four bytes long.
- The EnOcean hub is not set up.
- Another binary sensor with the same `id` but a different `device_class` has already been imported. A device can only be set up once, so Home Assistant no longer creates an entity for this binary sensor.

The YAML configuration that is imported looks like this:

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: The ID of the device. This is the 4 bytes long number written on the dimmer.
  required: true
  type: list
name:
  description: An identifier for the switch in the frontend.
  required: false
  type: string
  default: EnOcean binary sensor
device_class:
  description: Sets the [class of the device](/integrations/binary_sensor/#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: device_class
{% endconfiguration %}

EnOcean binary sensors have no state, they only generate 'button_pressed' events. The event data has following fields:

- **id**: The ID of the device (see configuration).
- **pushed**: `1` for a button press, `0` for a button release.
- **which**: Always `0` when using the single rocket.  `0` or `1` when using the dual rocket switch.
- **onoff**: `0` or `1` for either side of the rocket.

You can find the `event_data` `id` by going to {% my tools_events title="**Settings** > **Tools** > **Events**" %} and listening to "button_pressed" events. Then hit a button on the device and you should see an event. For an automation that uses these events, see the [EnOcean automation examples](#enocean-automation-examples).

## Light

An EnOcean light can take many forms. Currently only one type has been tested: Eltako FUD61 dimmer.

To use your EnOcean device, you first have to set up your EnOcean hub and then add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
light:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    sender_id: [0xFF,0xC6,0xEA,0x04]
```

{% configuration %}
id:
  description: The ID of the device. This is the 4 bytes long number written on the dimmer.
  required: true
  type: list
sender_id:
  description: The Sender ID of the device. This is a 4 bytes long number.
  required: true
  type: list
name:
  description: An identifier for the light in the frontend.
  required: false
  default: EnOcean Light
  type: string
{% endconfiguration %}

## Sensor

The EnOcean sensor platform currently supports the following device types:

- [power sensor](#power-sensor)
- [humidity sensor](#humidity-sensor)
- [temperature sensor](#temperature-sensor)
- [window handle](#window-handle)
 
To use your EnOcean device, you first have to set up your EnOcean hub and then add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
sensor:
  - name: Television
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: The ID of the device. This is the 4 bytes long identifier of your device.
  required: true
  type: list
name:
  description: An identifier for the sensor in the frontend.
  required: false
  type: string
  default: EnOcean sensor
device_class:
  description: Sets the [class of the device](/integrations/binary_sensor/), changing the device state and icon that is displayed on the frontend.
  required: false
  type: device_class
  default: powersensor
{% endconfiguration %}

### Power sensor

This has been tested with a Permundo PSC234 switch, but any device sending EEP **A5-12-01** messages will work.

Add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
sensor:
  - name: Television
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: powersensor
```

### Humidity sensor

The following [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/) are supported:

- Any profile that contains the humidity value at position **DB2.7** to **DB2.0**
- **A5-04-01** - Temp. and Humidity Sensor, Range 0°C to +40°C and 0% to 100%
- **A5-04-02** - Temp. and Humidity Sensor, Range -20°C to +60°C and 0% to 100%
- **A5-10-10** to **A5-10-14** - Room Operating Panels

Add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
sensor:
  - name: Bathroom
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: humidity
```

### Temperature sensor

This sensor has been tested with a generic STM-330 sensor, which is used in most indoor temperature sensor devices. 

The following [EnOcean Equipment Profiles](https://www.enocean-alliance.org/specifications/) are supported:

- Any profile that contains an 8-bit temperature at position DB1.7 to DB1.0. 10-bit is not supported.
- **A5-02-01** to **A5-02-1B** - Temperature Sensor with various temperature ranges
- **A5-10-01** to **A5-10-14** - Room Operating Panels
- **A5-04-01** - Temp. and Humidity Sensor, Range 0°C to +40°C and 0% to 100%
- **A5-04-02** - Temp. and Humidity Sensor, Range -20°C to +60°C and 0% to 100%
- **A5-10-03** - Temp. Sensor, Set point control
- **A5-10-10** - Temp. and Humidity Sensor and Set Point
- **A5-10-12** - Temp. and Humidity Sensor, Set Point and Occupancy Control

Check the manual of your temperature sensor to figure out what EEP it uses. 
If you do not know, make an educated guess and check the reported values. It's easiest to validate the temperature at the boundaries of the range, so maybe put the sensor into the fridge for a while. 

Add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
sensor:
  - name: Living Room
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: temperature
```

The temperature sensor supports these additional configuration properties.

{% configuration %}
min_temp:
  description: The minimal temperature in °C your sensor supports.
  required: false
  type: integer
  default: 0
max_temp:
  description: The maximum temperature in °C your sensor supports.
  required: false
  type: integer
  default: 40
range_from:
  description: The range value your sensor reports for `min_temp`
  required: false
  type: integer
  default: 255
range_to:
  description: The range value your sensor reports for `max_temp`
  required: false
  type: integer
  default: 0
{% endconfiguration %}

Note that the default configuration values of _range_from_ and _range_to_ are not typos, the range is backwards for most sensors.
However, some EEPs have a different, inverted range, which goes from 0 to 250. This includes the following EEPs:

- **A5-04-01**
- **A5-04-02**
- **A5-10-10** to **A5-10-14**
- **A5-20-01** - Battery powered actuator (bi-dir)

Adapt the {% term "`configuration.yaml`" %} for those sensors:

```yaml
# Example configuration.yaml entry for EEP A5-10-10
sensor:
  - name: Living Room
    platform: enocean
    id: [0x01,0x90,0x84,0x3C]
    device_class: temperature
    range_from: 0
    range_to: 250
```

### Window handle

As of now, the Hoppe SecuSignal window handle from Somfy has been successfully tested. However, any mechanical window handle that follows the EnOcean RPS telegram spec F6 10 00 (Hoppe AG) is supported.

To configure a window handle, add the following code to your {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry for window handle EEP F6-10-00
sensor:
  - name: Living Room Window Handle
    platform: enocean
    id: [0xDE,0xAD,0xBE,0xEF]
    device_class: windowhandle
```

The configuration does not have any optional parameters.

The window handle sensor can have the following states:

- **closed**: The window handle is in closed position (typically down, or 6 o'clock)
- **open**: The window handle is in open position (typically left or right, or 3 o'clock or 9 o'clock)
- **tilt**: The window handle is in tilt position (typically up or 12 o'clock)

## Switch

An EnOcean switch can take many forms. Currently, only a few types have been tested: Permundo PSC234 and Nod On SIN-2-1-01.

Switches cannot be controlled through a dongle that speaks ESP2, like the Eltako FAM-USB: the telegrams these switches need cannot be sent with that protocol.

To use your EnOcean device, you first have to set up your EnOcean hub and then add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
switch:
  - platform: enocean
    id: [0x01,0x90,0x84,0x3C]
```

{% configuration %}
id:
  description: The ID of the device. This is a 4 bytes long number.
  required: true
  type: list
name:
  description: An identifier for the switch.
  required: false
  default: EnOcean Switch
  type: string
channel:
  description: The number of the channel (typically 0 or 1) for the output channel to switch.
  required: false
  default: 0
  type: integer
{% endconfiguration %}

```yaml
# Example entries for a switch with 2 outputs (channels), e.g., the Nod On SIN-2-1-01
switch nodon01_0:
  - platform: enocean
    id: [0x05,0x04,0x03,0x02]
    name: enocean_nodon01_0
    channel: 0

switch nodon01_1:
  - platform: enocean
    id: [0x05,0x04,0x03,0x02]
    name: enocean_nodon01_1
    channel: 1
```

## EnOcean automation examples

Use the `button_pressed` events of your EnOcean switches to control your lights. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Switch lights on and off with a rocker switch

Switch two lights on and off when you release a button on a dual rocker switch. The `which` value of the event selects the light, and the `onoff` value turns it on or off. Because templates choose the action and the light, the automation editor cannot show these as separate steps. Paste the YAML example to create this automation.

{% details "YAML example for switching lights with a rocker switch" %}

Replace `0xYY` with the ID of your switch (see [Binary sensor](#binary-sensor)), and the entity IDs with the ones of your lights.

{% example %}
automation: |
  alias: "Hall light switches"
  triggers:
    - trigger: event
      event_type: button_pressed
      event_data:
        id: [0xYY, 0xYY, 0xYY, 0xYY]
        pushed: 0
  actions:
    - action: >
        {% if trigger.event.data.onoff %} light.turn_on
        {% else %} light.turn_off {% endif %}
      target:
        entity_id: >
          {% if trigger.event.data.which == 1 %} light.hall_left
          {% else %} light.hall_right {% endif %}
{% endexample %}

{% enddetails %}

## Removing the integration

First, remove the EnOcean entries from your {% term "`configuration.yaml`" %} file:

- The entries with `platform: enocean` under `binary_sensor:`, `light:`, `sensor:`, and `switch:`.
- The `enocean:` entry, if you still have one from before the integration was set up from the UI. If you keep it, Home Assistant sets up the integration again the next time it starts.

Then, remove the integration by following these steps:

{% include integrations/remove_device_service.md %}

Finally, restart Home Assistant to apply the changes to your {% term "`configuration.yaml`" %} file, unless you already restarted it in the previous step.
