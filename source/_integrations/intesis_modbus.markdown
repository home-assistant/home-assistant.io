---
description: Instructions on how to integrate air conditioners connected to an Intesis Modbus gateway into Home Assistant.
ha_release: 2026.12
ha_domain: intesis_modbus
related:
  - url: https://www.intesis.com
    title: Intesis
  - docs: /integrations/serial/#setting-up-a-serial-connection-in-home-assistant
    title: Setting up a serial connection in Home Assistant
  - docs: /integrations/binary_sensor/
    title: Binary sensor
  - docs: /integrations/button/
    title: Button
  - docs: /integrations/climate/
    title: Climate
  - docs: /integrations/number/
    title: Number
  - docs: /integrations/sensor/
    title: Sensor
  - docs: /integrations/switch/
    title: Switch
---

The **Intesis Modbus** {% term integration %} lets you control an air conditioner that is connected to an [Intesis](https://www.intesis.com) Modbus gateway. The gateway is wired to the air conditioner's own control bus and makes the unit available over Modbus RTU. Home Assistant talks to the gateway locally, over a serial connection or through a Modbus TCP bridge, without a cloud service.

Use case: Turn the air conditioner on and off, and change its mode, target temperature, and fan speed from Home Assistant, for example to lower the temperature at night or when nobody is home.

## Supported devices

The integration supports the Intesis Modbus RTU gateways for a single indoor unit of the following air conditioner brands:

- Mitsubishi Heavy Industries: INMBSMHI001R000
- Daikin: INMBSDAI001R000
- Hisense: INMBSHIS001R000
- Hitachi: INMBSHIT001R000
- LG: INMBSLGE001R000
- Mitsubishi Electric: INMBSMIT001I000
- Panasonic: INMBSPAN001R000
- Samsung: INMBSSAM001R000
- Toshiba: INMBSTOS001R000

{% caution %}
Only the gateway for Mitsubishi Heavy Industries has been tested with a real air conditioner. Support for the other brands is based on the manuals of their gateways and has not been tested on real hardware so far. If something doesn't work as expected with one of these gateways, [report an issue](https://github.com/home-assistant/core/issues).
{% endcaution %}

## Unsupported devices

The following devices are not supported by the integration:

- Intesis Modbus gateways for air conditioner brands that are not in the list of supported devices, such as Fujitsu. The integration recognizes them during setup and stops with a message naming the brand.
- Intesis Modbus gateways for multiple indoor units, such as INMBSMHI048O000 and INMBSMHI128O000
- Intesis gateways that use the IntesisHome cloud. Use the [IntesisHome](/integrations/intesishome/) integration for those.

## Prerequisites

Home Assistant reaches the gateway in one of two ways:

- **Serial connection**: The gateway's EIA-485 port is wired to an RS-485 adapter. You can connect the adapter to a serial port on the system that runs Home Assistant, or reach it over your network with an [ESPHome](/integrations/esphome/) serial proxy. For more details, refer to [setting up a serial connection](/connectivity/serial/#setting-up-a-serial-connection-in-home-assistant).
- **Modbus TCP**: The gateway's EIA-485 port is wired to a bridge that converts Modbus TCP to Modbus RTU. The bridge is on your network, and its RS-485 side is set to the baud rate of the gateway, 8 data bits, no parity, and 2 stop bits. You don't need a serial connection on the Home Assistant side.

You also need to know how the DIP switches on the gateway are set. The gateway only reads them when it powers up, so power it off and on again after changing one.

- **Modbus slave address** (SW3): a number from 1 to 63. The factory default is 1.
- **Baud rate** (SW3 and SW4): the factory default is 9600. The gateway always uses 8 data bits, no parity, and 2 stop bits.
- **Temperature format** (SW4): degrees Celsius, tenths of a degree Celsius, or degrees Fahrenheit. The integration detects this setting.
- **Termination resistor** (SW4): turn it on when the gateway is at the end of the RS-485 line.

{% include integrations/config_flow.md %}

When you add the integration, you first choose how Home Assistant reaches the gateway:

- **Serial port (Modbus RTU)**: The gateway is wired to an RS-485 adapter. This also covers a serial port that a serial proxy shares over the network.
- **Modbus TCP**: The gateway is wired to a bridge that speaks Modbus TCP on your network.

{% configuration_basic %}
Serial port:
    description: "Serial connections only. The serial port of the RS-485 adapter that the gateway is wired to."
Baud rate:
    description: "Serial connections only. The speed set on the DIP switches of the gateway. The factory default is `9600`."
Host:
    description: "Modbus TCP connections only. The hostname or IP address of the bridge the gateway is wired to."
Port:
    description: "Modbus TCP connections only. The port the bridge listens on. The default is `502`."
Modbus unit ID:
    description: "The Modbus slave address set on the DIP switches of the gateway. The factory default is `1`."
Unit has a swing vane:
    description: "Whether the indoor unit has a motorized vane. The gateway can't report this, so the option is prefilled based on the vane position the gateway last reported. Turn it off for a unit without a vane, and the climate entity won't offer swing modes."
{% endconfiguration_basic %}

To change these settings later, for example to switch from a serial adapter to a Modbus TCP bridge, go to the integration entry and select **Reconfigure**.

## Supported functionality

The **Intesis Modbus** integration provides the following entities. Which ones you get depends on the brand your gateway is made for: Home Assistant only creates the entities the gateway supports. An entity that is not available for every brand lists the brands it is available for.

### Binary sensors

- **Alarm**
  - **Description**: Whether the air conditioner reports an alarm condition.
- **Window**
  - **Description**: Whether the gateway considers a window open. The gateway uses this for its open window function, which turns the air conditioner off when a window stays open for longer than a timeout set on the gateway.
  - **Availability**: Hisense, Hitachi, LG, Mitsubishi Heavy Industries, and Panasonic.

### Buttons

- **Clear external temperature reference**
  - **Description**: Removes the external temperature reference that you sent to the air conditioner, so it regulates using its own sensor again.
- **Reset error**
  - **Description**: Clears the error that the air conditioner reports. The **Error** and **Error code** sensors update after the next poll.
  - **Availability**: Hisense, Hitachi, and Mitsubishi Heavy Industries.
- **Restart**
  - **Description**: Restarts the gateway. The gateway needs about two minutes to start up again. Until then, you can't control the air conditioner from Home Assistant.
  - **Remarks**: This button is disabled by default.
  - **Availability**: Hisense, Hitachi, LG, Mitsubishi Heavy Industries, Panasonic, and Samsung.

### Climate

- **Air conditioner**
  - **Description**: Controls the indoor unit connected to the gateway. You can turn it on and off and set the mode, the target temperature, the fan speed, and the swing mode. It also shows the current temperature measured by the unit.
  - **Modes**: Heat/cool, heat, dry, fan only, and cool. Heat/cool is the automatic mode of the unit, which heats or cools as needed to reach the target temperature.
  - **Fan speeds**: Depend on the brand. Most gateways offer auto, low, medium, and high, and some add powerful. Mitsubishi Electric gateways offer two medium speeds, and LG gateways offer speeds 1 to 7.
  - **Swing modes**: Depend on the brand. Most gateways offer swing and a number of fixed positions, and some add auto. LG gateways also offer no swing and swirl. Only available if you selected **Unit has a swing vane** during setup.
  - **Remarks**: The target temperature is limited to the range of the unit, typically 16&nbsp;°C to 30&nbsp;°C, depending on the brand. Home Assistant always works in degrees Celsius with the gateway, whatever temperature format the gateway uses, and shows temperatures in the unit of your Home Assistant settings.

### Numbers

- **External temperature reference**
  - **Description**: A room temperature that you send to the air conditioner, for example from a sensor in the middle of the room. The air conditioner then regulates on this value in place of its own sensor.
  - **Remarks**: The value can be set from 10&nbsp;°C to 38&nbsp;°C. It has no value until you set one.
- **Open window timeout**
  - **Description**: The number of minutes, from 0 to 30, a window can stay open before the gateway turns the air conditioner off.
  - **Remarks**: This number is disabled by default.

### Sensors

- **Outdoor intake temperature**
  - **Description**: The temperature of the air the outdoor unit takes in.
  - **Availability**: Mitsubishi Heavy Industries.
- **Return path temperature**
  - **Description**: The temperature of the air that returns to the indoor unit.
  - **Availability**: Hisense, Hitachi, Mitsubishi Heavy Industries, Panasonic, and Samsung.
- **Error**
  - **Description**: Whether the gateway reports a problem. The value is *No error*, *Initialising* while the gateway starts up, *Communication error with the unit* when the gateway can't reach the air conditioner, or *Unit error* when the air conditioner reports an error.
- **Error code**
  - **Description**: The code the air conditioner reports, as shown on its remote controller, for example `E5`. It has no value while there is no error.
  - **Remarks**: Look up the code in the manual of your air conditioner.
- **Operation time**
  - **Description**: The number of hours the air conditioner has been running.
- **Undervoltage time**
  - **Description**: The number of hours the gateway counted with a supply voltage that was too low.
  - **Remarks**: This sensor is disabled by default.
  - **Availability**: Daikin and Mitsubishi Heavy Industries.
- **Applied setpoint**
  - **Description**: The target temperature the air conditioner applies. It can differ from the target temperature of the climate entity when an external temperature reference is in use.
- **Input reference temperature**
  - **Description**: The temperature the air conditioner regulates on when it gets one from an external sensor. It has no value while the air conditioner uses its own sensor.
  - **Remarks**: This sensor is disabled by default.
  - **Availability**: LG, Mitsubishi Heavy Industries, and Panasonic.
- **Control lock**
  - **Description**: What the remote controller of the air conditioner is allowed to do. The value is *Remote unlocked*, *On/off locked*, *All locked*, or *Remote only*.
  - **Remarks**: This sensor is disabled by default.
  - **Availability**: Mitsubishi Heavy Industries.

### Switches

- **Remote controller lock**
  - **Description**: Disables the remote controller of the air conditioner, so the unit can only be controlled from Home Assistant.
- **Window contact**
  - **Description**: Tells the gateway that a window is open. Turn it on from an automation that follows a window sensor. After the time set in **Open window timeout**, the gateway turns the air conditioner off.
- **Gateway disabled**
  - **Description**: Disables the gateway, so it stops passing commands to the air conditioner.
  - **Remarks**: This switch is disabled by default.
- **Bus master**
  - **Description**: Makes the gateway the master on the control bus of the air conditioner. Exactly one device on that bus has to be the master.
  - **Remarks**: This switch is disabled by default. Only change it if you know how the remote controller of the air conditioner is set.
  - **Availability**: Hisense, Hitachi, LG, Mitsubishi Heavy Industries, and Samsung.

## Intesis Modbus automation examples

Because the air conditioner is a regular climate entity, you can use it in any automation that works with thermostats.
Here is an idea to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Lowering the temperature at night

Heating a room less at night saves energy. This automation lowers the target temperature of the air conditioner every evening.

- **Trigger**: Time
  - **At time**: 22:00
- **Action**: Set thermostat target temperature
  - **Target**: Living room air conditioner (`climate.living_room_air_conditioner`)
  - **Target temperature**: 18

{% details "YAML example for lowering the temperature at night" %}

{% example %}
automation: |
  alias: "Lower the living room temperature at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room_air_conditioner
      data:
        temperature: 18
{% endexample %}

{% enddetails %}

## Data updates

The **Intesis Modbus** integration {% term polling polls %} the gateway every 15 seconds. After you change a setting from Home Assistant, the integration reads the gateway again right away.

Changes made with the remote controller of the air conditioner show up in Home Assistant after the next poll.

## Known limitations

- The gateway doesn't report whether the unit is currently heating or cooling. The climate entity shows the selected mode, but not the current activity.
- The integration doesn't discover gateways. You need to add each gateway manually.
- The integration never changes the Modbus slave address or the baud rate of the gateway. Change them with the DIP switches.

## Troubleshooting

{% details "Can't set up the gateway" %}

### Symptom: "Failed to connect"

When trying to set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant didn't receive an answer from the gateway on the selected serial port or through the bridge.

#### Resolution

1. Make sure the gateway is powered on.
2. Check the RS-485 wiring. If the A and B wires are swapped, the gateway doesn't answer.
3. Make sure the **Modbus unit ID** matches the DIP switches of the gateway. For a serial connection, make sure the **Baud rate** matches them too.
4. Make sure the termination resistor is on if the gateway is at the end of the RS-485 line.
5. If you use a Modbus TCP bridge, make sure Home Assistant can reach its host and port, and that its RS-485 side uses the baud rate of the gateway with 8 data bits, no parity, and 2 stop bits.

### Symptom: "This connection is already in use with other link settings"

When trying to set up the integration, the form shows this message.

#### Description

Another integration already uses the same serial port or Modbus TCP bridge with different connection settings. All devices on one line must use the same Modbus framing and link settings.

#### Resolution

For a serial port, match the **Baud rate** to the other devices on the line and set the gateway's DIP switches accordingly. Configure the other integration to use Modbus RTU with 8 data bits, no parity, and 2 stop bits. If the devices can't share these settings, use a separate RS-485 adapter for the gateway.

For a Modbus TCP bridge, make sure every integration that uses the same bridge connects to it with Modbus TCP.

### Symptom: "The gateway is still starting up"

When trying to set up the integration, the form shows a message that the gateway is still starting up.

#### Description

After it powers up, the gateway needs about two minutes before it reports any values. Until then, the integration can't detect the temperature format the gateway uses.

#### Resolution

Wait a few minutes, then submit the form again.

### Symptom: "This is a ... gateway"

Setup stops with a message that names another air conditioner brand.

#### Description

The gateway identified itself as a model for a brand that the integration doesn't support yet, such as Fujitsu.

#### Resolution

There is no workaround. Refer to the list of [supported devices](#supported-devices).

### Symptom: "The device at this unit ID did not identify itself as a supported Intesis gateway"

When trying to set up the integration, the form shows this message.

#### Description

A device answered at this unit ID, but it isn't a supported gateway. This happens with gateways for multiple indoor units, or when the **Modbus unit ID** belongs to another device on the same line.

#### Resolution

1. Make sure the **Modbus unit ID** is the address of the gateway, then submit the form again.
2. Check that your gateway is in the list of [supported devices](#supported-devices).

{% enddetails %}

{% details "Can't reconfigure the gateway" %}

### Symptom: "The gateway found is not the model this entry was set up as"

When reconfiguring a gateway, the form shows this message.

#### Description

The gateway that answers with the new settings is another model than the one the entry was set up for, for example a gateway made for another air conditioner brand. The devices and entities of an entry belong to its gateway model, so an entry can't switch to another model.

#### Resolution

1. To keep the same gateway, make sure the connection and the **Modbus unit ID** are those of that gateway, then submit the form again.
2. To use the other gateway, remove the integration entry and add the gateway again.

{% enddetails %}

{% details "A repair asks to reconfigure the gateway" %}

### Symptom: "... found another device at its address"

A gateway that worked before fails to set up, and Home Assistant shows a repair with this title.

#### Description

The device that answers at the connection and **Modbus unit ID** of the entry isn't the gateway model the entry was set up for. This happens when the unit ID now belongs to another device on the line, or when the serial port or bridge now reaches another line.

#### Resolution

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and select the repair.
2. Select **Submit**. The form to reconfigure the gateway opens.
3. Enter the connection and the **Modbus unit ID** of the gateway, then submit the form. The repair disappears once the gateway is set up again.

### Symptom: "... uses a connection with other link settings"

A gateway that worked before fails to set up, and Home Assistant shows a repair with this title.

#### Description

Another integration now uses the same serial port or Modbus TCP bridge with different connection settings. All devices on one line must use the same Modbus framing and link settings. The repair shows the settings the connection already uses.

#### Resolution

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and select the repair.
2. Compare the settings the repair shows. The gateway always uses 8 data bits, no parity, and 2 stop bits.
3. If only the baud rate differs, select **Submit**, enter the baud rate the connection already uses in the form that opens, and set the gateway's DIP switches accordingly. Then power-cycle the gateway so it reads the new setting.
4. Otherwise, configure the other integration to use the same settings as the gateway. If the devices can't share these settings, use a separate RS-485 adapter for the gateway: select **Submit** and enter the new connection.

{% enddetails %}

{% details "The air conditioner shows as unavailable" %}

### Symptom: The air conditioner is unavailable after the gateway powers up

After a power cut or after power cycling the gateway, the entities of the air conditioner are unavailable.

#### Description

The gateway needs about two minutes to start up. During that time, it doesn't report the air conditioner yet. The **Error** sensor stays available and shows *Initialising*.

#### Resolution

Wait a few minutes. The entities become available on their own.

### Symptom: The climate entity is unavailable

The climate entity is unavailable, either all the time or from time to time.

#### Description

The gateway stopped answering, or it answers but can't reach the air conditioner. In the second case, the **Error** sensor stays available and shows *Communication error with the unit*. Home Assistant keeps trying, and the entity becomes available again as soon as the gateway reports the air conditioner again.

#### Resolution

1. Make sure the gateway is powered on.
2. Check the RS-485 wiring and the termination resistor.
3. For a serial connection, make sure the RS-485 adapter is still connected to the system that runs Home Assistant. For a Modbus TCP connection, make sure the bridge is powered on and that Home Assistant can still reach it on your network.
4. Check the wiring between the gateway and the indoor unit, and make sure the indoor unit is powered on.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
