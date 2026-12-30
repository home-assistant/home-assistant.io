---
description: Access and control your Velbus devices.
ha_release: '0.50'
ha_domain: velbus
---

The **Velbus** {% term integration %} is used to control [Velbus](https://www.velbus.eu/?lang=en) modules. It connects through a Velbus USB interface, a Velbus TCP/IP gateway, or [Velbus Manager](https://github.com/velbus/velbus-manager).

To use the Velbus integration, you need Velbus modules on the bus and one of these interfaces. Velbus Manager connects to the bus itself, over USB or TCP/IP, and Home Assistant connects to Velbus Manager. On Home Assistant OS, you can run it with the [Velbus Manager app](https://github.com/cereal2nd/hassio-velbus-manager).

{% include integrations/config_flow.md %}

## Configuration parameters

During setup you choose how Home Assistant connects to the bus:

- USB
- Via network connection (Velbus TCP/IP gateway)
- Via Velbus Manager

A connection test runs for USB and network setups. Velbus Manager is added after a successful API connection. If setup succeeds, the integration is added to Home Assistant.

### USB

The USB connection is a way to connect to the Velbus bus. You will need a Velbus USB interface to connect to the bus. The USB interface is connected to the USB port of your Home Assistant device.
The interface USB devices are automatically detected and shown in a list.
Select the correct USB interface from the list and select **Submit**.

There will be a connection test to make sure the connection is working, and if it's working the integration will be added to Home Assistant.

### TCP/IP

Use this when Home Assistant connects directly to a Velbus TCP/IP gateway on your network (for example VelServ, velbus-tcp, or a Signum with the Velbus TCP service).

{% configuration_basic %}
tls:
    description: Enable TLS when the Velbus TCP/IP gateway requires a secure connection (typical for a Signum).
host:
    description: IP address or hostname of the Velbus TCP/IP gateway.
port:
    description: TCP port of the Velbus gateway (often 27015 or 6000, depending on the product).
password:
    description: Gateway password, if the device uses Velbus TCP authentication.
{% endconfiguration_basic %}

#### Example: signum

- tls: yes
- host: your signum IP address
- port: 27015
- password: your signum password (if configured)

#### Example: velser

- tls: no
- host: your velser IP address
- port: 6000
- password: leave empty

#### Example: TCP gateway on another host

- tls: depending on your gateway
- host: IP address of the machine running the TCP gateway
- port: 27015 if you kept the default
- password: leave empty unless configured on the gateway

### Velbus Manager

Velbus Manager exposes the installation over HTTP (REST API v2 and WebSocket). Home Assistant uses this path instead of the Velbus TCP wire protocol. Configure bus gateways (USB or TCP) in the Manager UI first, then add the Velbus integration.

{% configuration_basic %}
host:
    description: Hostname or IP address where Velbus Manager is reachable. On Home Assistant OS, the default suggested host is `manager`, which resolves on the Supervisor internal network. For a native Home Assistant Core install on the same machine as Manager, use `127.0.0.1` or the host LAN address. For Home Assistant Container or Docker, use the host gateway IP, the Manager container hostname, or another address reachable from the Home Assistant container; `127.0.0.1` points at the container itself, not the host. For a remote Manager instance, use its hostname or IP.
port:
    description: Velbus Manager HTTP port (default `4201`).
access_token:
    description: Bearer token when Velbus Manager authentication is enabled. Leave empty only if authentication is disabled and the API is not reachable by untrusted clients; otherwise configure authentication in Manager and provide the token here.
{% endconfiguration_basic %}

#### Example: Velbus Manager app on Home Assistant OS

1. Install and start the Velbus Manager app and configure **Bus connections** in the Manager UI.
2. Add the Velbus integration and choose **Via Velbus Manager**.
3. Enter these values:
   - host: `manager`
   - port: `4201`
   - access_token: the token from Velbus Manager, if authentication is enabled

You can open the Manager web UI from the app sidebar (ingress) under `/velbus-ui/`.

#### Example: Velbus Manager on the same machine (Home Assistant Core)

- host: `127.0.0.1` or the host LAN address
- port: `4201`
- access_token: leave empty only if authentication is disabled and Manager is not reachable from untrusted clients

#### Example: Velbus Manager with Home Assistant Container

- host: host gateway IP, Manager container name, or LAN address (not `127.0.0.1`)
- port: `4201`
- access_token: use a token if Manager authentication is enabled or the API may be reached from other networks

If the access token is rejected, Home Assistant prompts you to **Reauthenticate** and enter a new token.

{% note %}
Velbus Manager already stores module configuration (including VLP data). The optional VLP upload step is not used for Manager connections.
{% endnote %}


## Supported functionality

The Velbus integration supports the following functionality:

### Switch

Every relay module will be represented as a switch entity in Home Assistant. You can turn the switch on and off to control the relay.

### Light

Every dimmer module will be represented as a light entity in Home Assistant. You can turn the light on and off and set the brightness level.
For each input module, a light entity will be created to control the LED of the push buttons. You can turn the LED on and off and set the flash mode.

{% note %}
The pushbutton LEDs of input modules are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). These can be enabled from the **Devices** panel in the **Configuration** page of the web interface.
{% endnote %}

### Binary sensor

Every input module will be represented as a binary sensor entity in Home Assistant. The binary sensor will be on when the input is active and off when the input is inactive.

### Event

Each physical Velbus button also has an event entity, with the same name as the button's binary sensor. The event entity records how the button was pressed, so you can react to a short or long press in an automation:

- `short_press`: The button was pressed and released without a long press. This is recorded when you release the button.
- `long_press`: The Velbus module reported a long press. This is recorded right away, while you're still holding the button. Releasing the button afterward doesn't record another press.

The Velbus module decides whether a press counts as long. You can't change this in Home Assistant.
### Select

Every module that supports programs will have a select entity in Home Assistant. You can select the program that you want to activate.

### Climate

Every module that supports thermostat functionality will be represented as a climate entity in Home Assistant. You can set the target temperature, the mode (heat/cool) and the preset mode (away/comfort/eco/home).

If you connect over USB or directly over TCP/IP, Home Assistant reads the target temperature limits from supported thermostats. The limits follow the current heating or cooling mode. Home Assistant uses its default range of 7–35 °C for Velbus Manager connections or when the thermostat’s limits are unavailable.

### Cover

Every blind module will be represented as a cover entity in Home Assistant. You can open and close the blind and if the module supports it, you can set the position of the blind.

### Button

Every input module will have a button entity in Home Assistant to trigger a button press event. This can be used to trigger Velbus actions from Home Assistant.

### Sensor

Some modules expose sensors that can be used in Home Assistant.
Known and implemented sensors are:

- energy consumption sensor: kWh
- temperature sensor: °C
- light level sensor: Lux
- PSU voltage sensor: Voltage
- PSU current sensor: Amps
- PSU load sensor: Percentage

The Analog input module (VMB4AN) will have 4 sensor entities to read the analog values.
The VMBMETEO module will have multiple sensor entities to read temperature, humidity, wind speed, wind direction, and rain level.

### VLP file import

{% note %}
This step is optional.
{% endnote %}

After USB or TCP/IP setup, you can import a Velbus VLP configuration file exported from VelbusLink. That can reduce scan time and improve module detection. This step is skipped when you connect **Via Velbus Manager**.

{% configuration_basic %}
vlp:
    description: "Path to the VLP file to import. If not provided, no VLP file will be imported and a bus scan will be performed."
{% endconfiguration_basic %}

If you don't have a VLP file or don't want to import it, you can skip this step, and the integration will perform a scan of the bus to discover the connected modules, but this is known to be less reliable than using a VLP file.

## Re-configuring the integration

You can re-configure the Velbus integration by following these steps:

{% include integrations/option_flow.md %}

{% configuration_basic %}
vlp:
    description: "Path to the VLP file to import during re-configuration. If not provided, no VLP file will be imported and a bus scan will be performed."
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## Using a VMB7IN counter in the Energy dashboard

The VMB7IN sensor can be integrated with Home Assistant's Energy dashboard to track your utility consumption.

In some cases, the VMB7IN sensor does not report what the counter is counting. If the counter is related to an energy device, everything will work out of the box.
But if the VMB7IN sensor is a water or gas counter, you will need to specify this in your {% term "`configuration.yaml`" %} file.

```yaml
homeassistant:
  customize:
    sensor.eau_counter:
      device_class: water
```

The `device_class` attribute can have 2 values:

- gas: if the counter represents a gas meter
- water: if the counter represents a water meter

## Velbus automation examples

Link a Velbus button, such as a button of a [VMBGPOD](https://www.velbus.eu/products/view/?id=416302&lang=en) module, to a controllable {% term entity %} of Home Assistant.
This takes two automations: one to control the entity with the push button, and one to update the LED of the push button as soon as the state of the entity changes.
Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Controlling a light with a Velbus push button

Toggle the living room light when you press push button 10.

- **Trigger**: State changed
  - **Entity**: Push button 10 (`binary_sensor.push_button_10`)
  - **To**: On
- **Action**: Toggle light
  - **Target**: Living (`light.living`)

{% details "YAML example for controlling a light with a Velbus push button" %}

Replace the entity IDs with the ones of your Velbus push button and light.

{% example %}
automation: |
  alias: "Control light living using Velbus push_button_10"
  triggers:
    - trigger: state
      entity_id: binary_sensor.push_button_10
      to: "on"
  actions:
    - action: light.toggle
      target:
        entity_id: light.living
{% endexample %}

{% enddetails %}

### Automation: Keeping the LED of a push button in sync with a light

Turn the LED of push button 10 on or off when the living room light turns on or off. The conditions make sure the LED only toggles when its state is different from the state of the light.

- **Trigger**: State changed
  - **Entity**: Living (`light.living`)
  - **To**: On
- **Trigger**: State changed
  - **Entity**: Living (`light.living`)
  - **To**: Off
- **Condition**: Or
  - **Condition 1**: And, with two State conditions: LED push button 10 (`light.led_push_button_10`) is On, and Living (`light.living`) is Off
  - **Condition 2**: And, with two State conditions: LED push button 10 (`light.led_push_button_10`) is Off, and Living (`light.living`) is On
- **Action**: Toggle light
  - **Target**: LED push button 10 (`light.led_push_button_10`)

{% details "YAML example for keeping the LED of a push button in sync with a light" %}

Replace the entity IDs with the ones of your light and the LED of your Velbus push button.

{% example %}
automation: |
  alias: "Update LED state of push_button_10"
  triggers:
    - trigger: state
      entity_id: light.living
      to: "on"
    - trigger: state
      entity_id: light.living
      to: "off"
  conditions:
    - condition: or
      conditions:
        - condition: and
          conditions:
            - condition: state
              entity_id: light.led_push_button_10
              state: "on"
            - condition: state
              entity_id: light.living
              state: "off"
        - condition: and
          conditions:
            - condition: state
              entity_id: light.led_push_button_10
              state: "off"
            - condition: state
              entity_id: light.living
              state: "on"
  actions:
    - action: light.toggle
      target:
        entity_id: light.led_push_button_10
{% endexample %}

{% enddetails %}

## Data updates

The integration is event driven, meaning that updates are pushed from the Velbus modules to Home Assistant as soon as a change occurs. This ensures that the state of the entities in Home Assistant is always up to date.

For sensor entities, Velbus modules send periodic updates. The interval of these updates is configurable via VelbusLink software.

## Known limitations

- The integration will never reprogram Velbus modules. All changes that are not implemented in the [Velbus module protocol](https://github.com/velbus/moduleprotocol) need to be done via VelbusLink software.
- The integration does not support upgrading Velbus modules firmware. This needs to be done via VelbusLink software.
- For relay modules, the integration does not support the forced on/off state. This needs to be done via VelbusLink software.

## Troubleshooting

If you encounter issues with the Velbus integration, you can enable debug logging to get more information about the problem.

### Common issues

- If you have changed the configuration of your Velbus modules using VelbusLink software, you may need to clear the Velbus cache using the `velbus.clear_cache` action to ensure that Home Assistant has the latest configuration.
- If you use the VLP file configuration for the integration, ensure that the VLP file is up to date and matches the configuration of your Velbus modules.

### Enabling debug logging

To enable debug logging for the Velbus integration, you can check [Home Assistant Troubleshooting documentation](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics) for more information.

### Can't connect to Velbus interface

#### Symptom: “Unable to setup Velbus”

This error indicates that Home Assistant is unable to connect to the Velbus interface.

#### Resolution

Try the following steps:
- For USB connections:
  - Make sure the Velbus USB interface is properly connected to the Home Assistant device.
  - Make sure no other application (like VelbusLink) is using the Velbus USB interface at the same time.
- For TCP/IP connections:
  - Make sure the Velbus TCP/IP interface is powered on and connected to the network.
  - Make sure the IP address and the port number are correct.
  - Make sure the firewall or network security settings are not blocking the connection to the Velbus TCP/IP interface

### Module not detected

#### Symptom: "Certain modules are not detected by the integration"

This issue indicates that some Velbus modules are not detected by the Velbus integration.

#### Description

This is likely caused by one of the following issues:
- The Velbus modules are not properly connected to the Velbus bus.
- The Velbus modules are not powered on.
- The Velbus bus scan has not been performed after adding new modules.
- The Velbus modules are not detected by the VelbusLink software.
- There are error messages in the Velbus integration debug logs related to module detection.

#### Resolution

- Check if Velbuslink software detects all modules correctly.
- If the Velbuslink software detects all modules, but they do not show in Home Assistant, file a bug report including debug logs, diagnostics, and your VLP file.

## Supported devices

The Velbus integration supports a wide range of Velbus modules. A non-exhaustive list of supported modules is given below:

- VMB1RYNOS
- VMBPIRM
- VMBPIRC
- VMBPIRO
- VMBGP4PIR
- VMB1BLS
- VMBDMI-R
- VMBMETEO
- VMB4AN
- VMBEL1
- VMBEL2
- VMBEL4
- VMBELO
- VMBELPIR
- VMBGP1-2
- VMBGP2-2
- VMBGP4-2
- VMBGPOD-2
- VMBGP4PIR-2
- VMB1RYS
- VMBIN
- VMB4PB
- VMBDALI
- VMB4RYLD-10
- VMB4RYNO-10
- VMB2BLE-10
- VMB8DC-20
- VMB6PB-20
- VMBPIR-20
- VMB8IN-20
- VMBEL1-20
- VMBEL2-20
- VMBEL4-20
- VMBELO-20
- VMBGP1-20
- VMBGP2-20
- VMBGP4-20
- VMBGPO-20
- VMBPIRO-20
- VMBDALI-20
- VMBEL4PIR-20
- VMBGP4PIR-20
- VMB2BLE-20

## Unsupported devices

The following Velbus modules are currently not supported by the integration:

- VMBRF8S
- VMBVP01
- VMBCM3
- VMBUSBIP
- VMBKP
- VMBSIG
- VMBSIG-20
- VMBSIG-21

## Use cases

1. Keep long term statistics of the Velbus sensor data using Home Assistant's built-in recorder and history features.
2. Create automations to control your Velbus devices based on time, state changes, or other sensor data.
3. Integrate Velbus devices with other smart home devices and services supported by Home Assistant.
4. Use voice assistants like Google Home or Amazon Alexa to control your Velbus devices via Home Assistant.
5. Create custom dashboards in Home Assistant to monitor and control your Velbus devices.
6. Use Home Assistant's energy management features to monitor and optimize energy consumption using Velbus energy sensors.
7. Link Velbus buttons to other Home Assistant entities for seamless control.
8. Automate climate control using Velbus thermostat modules integrated with Home Assistant.
9. Monitor environmental conditions using Velbus weather modules and create automations based on sensor readings.
10. Set up notifications for specific events, such as when a Velbus sensor detects motion or when a door is opened.

## Removing the integration

The Velbus integration and its entities can be removed by following these steps:

{% include integrations/remove_device_service.md %}

Note: Removing the integration will delete all Velbus devices and their history from Home Assistant.
