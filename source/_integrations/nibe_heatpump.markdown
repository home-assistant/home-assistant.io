---
description: Instructions on how to integrate a Nibe Heat Pump into Home Assistant.
ha_release: '2022.10'
ha_domain: nibe_heatpump
---

The **Nibe Heat Pump** {% term integration %} allows you to control and monitor [Nibe Heat Pumps](https://www.nibe.eu/en-eu/products/heat-pumps) in Home Assistant.

Supported devices:

- F1145/F1245
- F1155/F1255
- S1155/S1255
- F1345
- F1355
- S2125
- S320/S325
- S330/S332
- F370
- F372
- F470
- F730
- S735
- F750
- S1156
- S1255
- S1256
- SMO40
- SMOS40
- VVM225/VVM320/VVM325
- VVM310/VVM500

{% include integrations/config_flow.md %}

## Connection Methods

To communicate with the pump there are a few different connection methods available depending on hardware. At the moment the following methods are supported.

- [Connection Methods](#connection-methods)
  - [UDP Gateway using NibeGw](#udp-gateway-using-nibegw)
    - [ESPHome](#esphome)
    - [Arduino](#arduino)
    - [Raspberry Pi / Linux](#raspberry-pi--linux)
  - [Modbus Connection](#modbus-connection)
    - [TCP/IP](#tcpip)
    - [RCU](#rcu)

### UDP Gateway using NibeGw

The heat pump exposes an RS485 interface for communication with extensions. This can be used to speak to the pump by emulating the Nibe MODBUS40 accessory.

Since the pump will go into an error state if the accessory is not responding, dedicated hardware running a gateway software is the preferable choice.

This can be built using a Raspberry Pi with an RS485 hat, an Arduino with RS485 support or an ESP32 with RS485 converters.

#### ESPHome

An ESPHome base hardware solution also works well, and integrate nicely into Home Assistant.

- [Homepage](https://github.com/elupus/esphome-nibe)

#### Arduino

An Arduino-based solution has been tested by OpenHAB community with Arduino uno + RS485 and Ethernet shields. The ProDiNo NetBoards are also supported. A ProDiNo has an Ethernet and RS-485 port on the board.

- [Documentation from OpenHAB](https://www.openhab.org/addons/bindings/nibeheatpump/#arduino)
- [Source code in OpenHAB Contrib](https://github.com/openhab/openhab-addons/tree/main/bundles/org.openhab.binding.nibeheatpump/contrib/NibeGW/Arduino/NibeGW)

#### Raspberry Pi / Linux

A standard Linux application for running the Nibe Gateway software is also available.

- [Documentation from OpenHAB](https://www.openhab.org/addons/bindings/nibeheatpump/#raspberry-pi-or-other-linux-unix-based-boards)
- [Source code in OpenHAB Contrib](https://github.com/openhab/openhab-addons/tree/main/bundles/org.openhab.binding.nibeheatpump/contrib/NibeGW/RasPi)

#### Creating a LOG.SET file

When you use the NibeGW connection method, the pump sends the registers listed in a `LOG.SET` file without being asked. Home Assistant polls all other registers. To create a `LOG.SET` file for the entities you have enabled:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and then select **Nibe Heat Pump**.
2. Select **Configure** and download `LOG.SET`.
3. Copy the file to a USB stick and load it from the USB menu on the pump.

The pump only sends the first 20 registers in the file. A 32-bit register counts as two. Home Assistant places read-only registers first and polls the remaining registers.

### Modbus Connection

Home Assistant support connecting to Nibe heat pumps over Modbus over either TCP or RCU like connections. When connecting to the pump inside a Home Assistant, the Modbus connection string must be specified.

{% note %}
This integration requires write access over Modbus. Make sure Modbus is configured to allow writes on the heat pump.
{% endnote %}

#### TCP/IP

The newer S-series pump exposes a built-in TCP Modbus server that can be used to communicate with the pump. To enable support for this integration, the pump must be connected to your local network and network (5.2 - Network settings) and Modbus (7.5.9 - Modbus TCP/IP) must be enabled. More details on the Modbus support in the pump can be found in Nibe document [M12676EN](https://www.nibe.eu/download/18.3db69dc1795e0d992c5722/1622634529178/Modbus%20S-series%20EN%20M12676EN-1.pdf).

- `tcp://[IP OR HOSTNAME]`
- `tcp://[IP OR HOSTNAME]:502`

#### RCU

If your system is equipped with a MODBUS40 accessory, this can be used to control your pump. To connect Home Assistant to the MODBUS40 accessory, a RS485 USB dongle is needed, which can be locally connected to your Home Assistant system, or on a separate computer exposed via [ser2net](https://linux.die.net/man/8/ser2net)

- `serial://[DEVICE PATH]` for direct local connection
- `rfc2217://[IP OR HOSTNAME]:[PORT]` for a [ser2net](https://linux.die.net/man/8/ser2net) type proxy

{% note %}
Support for RCU-based communication is currently untested.
{% endnote %}

## Reconfiguring the integration

If your heat pump gets a new IP address or hostname, you can change the Modbus connection without removing and re-adding the integration. Your entities and their history stay the same.

To change the Modbus connection:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Nibe Heat Pump**.
2. Next to the entry, select the three dots menu ({% icon "mdi:dots-vertical" %}), then select **Reconfigure**.
3. Enter the new **Modbus URL** and, if needed, the **Modbus unit identifier**, then select **Submit**.

Home Assistant checks the connection before it saves the change. It doesn't check that the new address reaches the same heat pump, so make sure it does. The model of the heat pump can't be changed this way.

A connection through NibeGW can't be reconfigured. To change it, remove the integration and add it again.

## Supported functionality

Besides the entities for the registers of your pump, the **Nibe Heat Pump** integration provides the following entities.

### Images

- **Heating curve**
  - **Description**: Shows the heating curve of a climate system: the supply temperature the pump aims for at each outdoor temperature, limited by the minimum and maximum supply temperatures. The current outdoor, supply, and return temperatures are marked on the curve.
  - **Available for**: Each climate system, for example **Heating curve S1**.
  - **Remarks**: Disabled by default for climate systems that need an accessory.

## Removing the integration

This integration follows standard integration removal. No extra steps are required within Home Assistant.

{% include integrations/remove_device_service.md %}

After removing the integration, you can turn off what you set up on the pump for it, if nothing else uses it:

- **Modbus connection**: Turn off Modbus TCP/IP on the pump (menu 7.5.9 on S-series pumps).
- **NibeGW**: If you also remove the NibeGW unit, turn off the MODBUS40 accessory in the pump's settings, or the pump raises an alarm about the missing accessory.
