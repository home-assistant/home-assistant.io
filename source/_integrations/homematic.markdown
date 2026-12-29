---
description: Instructions for integrating Homematic into Home Assistant.
ha_release: 0.23
ha_domain: homematic
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The [Homematic](https://www.eq-3.com/products/homematic.html) {% term integration %} provides bi-directional communication with your CCU/Homegear. It uses an XML-RPC connection to set values on devices and subscribes to receive events the devices and the CCU emit.
If you are using Homegear with paired [Intertechno](https://intertechno.at/) devices, uni-directional communication is possible as well.

There is currently support for the following device types within Home Assistant:

- Binary sensor
- Climate
- Cover
- Light
- Lock
- Notifications
- Sensor
- Switch

Device support is available for most of the wired and wireless devices, as well as a lot of IP devices. If you have a setup with mixed protocols, you have to configure additional [interfaces](/integrations/homematic#interfaces) with the appropriate ports. The default is using port 2001, which are wireless devices. Wired devices usually are available through port 2000 and IP devices through port 2010. The virtual thermostatgroups the CCU provides use port 9292 **and** require you to set the `path` setting to `/groups`. When using SSL on a CCU3, by default the same ports as usual with a prepended 4 are available. So 2001 becomes 42001, 2010 becomes 42010, and so on.

{% important %}
Since CCU Version 3, the internal firewalls are enabled by default. You have to grant full access for the `XML-RPC API` or specify the IP-address of the Home Assistant instance and allowlist it, inside the CCU's security settings.
{% endimportant %}

If you want to see if a specific device you have is supported, head over to the [pyhomematic](https://github.com/danielperna84/pyhomematic/tree/master/pyhomematic/devicetypes) repository and browse through the source code. A dictionary with the device identifiers (e.g., HM-Sec-SC-2) can be found within the relevant modules near the bottom. If your device is not supported, feel free to contribute.

We automatically detect all devices we currently support and try to generate useful names. If you enable name-resolving, we try to fetch names from Metadata (Homegear), via JSON-RPC or the XML-API you may have installed on your CCU. Since this may fail this is disabled by default.
You can manually rename the created entities by using Home Assistant's [Customizing](/docs/configuration/customizing-entities/) feature. The Homematic integration is also supported by the [Entity Registry](https://contributors.home-assistant.io/core/entities/registry/), which allows you to change the friendly name and the entity ID directly in the Home Assistant UI.

## Configuration

To set up the integration, add the following information to your {% term "`configuration.yaml`" %} file.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
homematic:
  interfaces:
    wireless:
      host: 127.0.0.1
```

Configuration variables (global):

{% configuration %}
interfaces:
  description: Configuration for each XML-RPC interface to integrate into Home Assistant.
  required: true
  type: list
hosts:
  description: Configuration for each Hub (CCU/Homegear) to integrate into Home Assistant.
  required: false
  type: list
local_ip:
  description: IP of device running Home Assistant. Override auto-detected value for exotic network setups.
  required: false
  type: string
  default: 0.0.0.0
local_port:
  description: Port for connection with Home Assistant. By default it is randomly assigned.
  required: false
  type: integer
{% endconfiguration %}

Configuration variables (interface):

{% configuration %}
host:
  description: IP address or hostname of CCU/Homegear device or app for Home Assistant.
  required: true
  type: string
port:
  description: "Port of CCU/Homegear XML-RPC Server. Wireless: 2001, wired: 2000, IP: 2010, thermostatgroups: 9292. With enabled SSL on the CCU3 usually a 4 is prepended to the Port. e.g., 2001 becomes 42001 with enabled SSL."
  required: false
  type: integer
ssl:
  default: false
  description: Set to `true` if SSL support is enabled on the CCU3.
  required: false
  type: boolean
verify_ssl:
  default: false
  description: Set to `true` if a valid certificate is being used. The default is `false` as usually a self-signed certificate is configured.
  required: false
  type: boolean
callback_ip:
  description: Set this, if Home Assistant is reachable under a different IP from the CCU (such as NAT or Docker).
  required: false
  type: string
callback_port:
  description: Set this, if Home Assistant is reachable under a different port from the CCU (such as NAT or Docker).
  required: false
  type: integer
resolvenames:
  description: Try to fetch device names. Defaults to `false` if not specified.
  required: false
  type: string
  default: false
jsonport:
  description: Port of CCU JSON-RPC Server. The default is 80, but it may be different when running CCU virtually via Docker or with enabled SSL.
  required: false
  type: integer
username:
  description: When fetching names via JSON-RPC, you need to specify a user with guest-access to the CCU. Admin-access is required if you work with variables on the CCU.
  required: false
  type: string
password:
  description: When fetching names via JSON-RPC, you need to specify the password of the user you have configured above.
  required: false
  type: string
path:
  description: Set to `/groups` when using port 9292.
  required: false
  type: string
{% endconfiguration %}

Configuration variables (host):

{% configuration %}
host:
  description: IP address of CCU/Homegear device.
  required: true
  type: string
port:
  description: "Port of CCU/Homegear XML-RPC Server. Wireless: 2001, wired: 2000, IP: 2010"
  required: false
  type: integer
username:
  description: When fetching names via JSON-RPC, you need to specify a user with guest-access to the CCU.
  required: false
  type: string
password:
  description: When fetching names via JSON-RPC, you need to specify the password of the user you have configured above.
  required: false
  type: string
{% endconfiguration %}

### Example configuration with multiple protocols and some other options set

```yaml
homematic:
  interfaces:
    rf:
      host: 127.0.0.1
      resolvenames: "json"
      username: "Admin"
      password: "secret"
    wired:
      host: 127.0.0.1
      port: 2000
      resolvenames: "json"
      username: "Admin"
      password: "secret"
    ip:
      host: 127.0.0.1
      port: 2010
    groups:
      host: 127.0.0.1
      port: 9292
      resolvenames: "json"
      username: "Admin"
      password: "secret"
      path: /groups
  hosts:
    ccu2:
      host: 127.0.0.1
      port: 2001
      username: "Admin"
      password: "secret"

```

### The `resolvenames` option

We use three approaches to fetch the names of devices. Each assumes you have properly named your devices in your existing Homematic setup. As a general advice: Use ASCII for your devices names. Home Assistant won't include non-ASCII characters in entity-names.

1. `json`: The CCU allows you to fetch details of the paired devices via JSON-RPC. For this to work, you need to add valid credentials to your integration configuration. Guest-access is sufficient to query for device names.
2. `xml`: If you use a CCU, there is a Home Assistant app called the "XML-API". With it installed, you can fetch all kinds of information from you CCU using XML-RPC. We can leverage this and fetch the names of devices set within the CCU. We don't support authentication with this method. The `json` method should be preferred over `xml`. Support for the XML-API is only available for downwards compatibility and may be disabled in a future release.
3. `metadata`: Homegear provides device-names through the metadata devices internally have. When using an HM-CFG-LAN interface, you typically use a configuration software ("HomeMatic-Komponenten konfigurieren" is the name of the shortcut on your desktop by default) to pair and configure your devices. If you have paired devices, you'll see them listed in a table. The leftmost column (Name) is prefilled with default names. You can click such a name and enter whatever you like.

Resolving names can take some time. So when you start Home Assistant you won't see you devices at first. For a setup with 20+ devices it can take up to a minute until all devices show up in the UI.

### Multiple hosts

To allow communication with multiple hosts or different protocols in parallel (wireless, wired and IP), multiple connections will be established, each to the configured destination. The name you choose for the host has to be unique and limited to ASCII letters.
Using multiple hosts has the drawback, that the actions (explained below) may not work as expected. Only one connection can be used for actions, which limits the devices/variables an action can use to the scope/protocol of the host.
This does *not* affect the entities in Home Assistant. They all use their own connection and work as expected.

### Reading attributes of entities

Most devices have, besides their state, additional attributes like their battery state or valve position. These can be accessed using templates in automations, or even as their own entities using the [template sensor](/integrations/template) integration. Here's an example of a template sensor that exposes the valve position of a thermostat.

```yaml
template:
  - sensor:
    - name: "Bedroom valve"
      state: "{{ state_attr('climate.leq123456', 'level') }}"
```

### Service messages sensor

The integration adds a service messages sensor for each host, for example, `sensor.ccu2_service_messages`. Its state is the number of service messages of the CCU/Homegear. The number is polled from the CCU/Homegear in an interval of 5 minutes. The attributes of the sensor are the system variables, see [Variables](#variables).

### Variables

It is possible to read and set values of system variables you have set up on the CCU/Homegear. The supported types for setting values are float- and bool-variables. With the CCU a user with Admin-access is required.
The states of the variables are available through the attributes of the service messages sensor of your host (for example, `sensor.ccu2_service_messages`). Use templates (as mentioned above) to make your variables available to automations or as entities.
The values of variables are polled from the CCU/Homegear in an interval of 30 seconds. Setting the value of a variable happens instantly and is directly pushed.

### Events

When Homematic devices change their state or some other internal value, the CCU/Homegear sends event messages to Home Assistant. These events are automatically parsed and the entities in Home Assistant are updated. However, you can also manually use these events to trigger automations. Two event-types are available:

- `homematic.keypress`: For devices with buttons, see information below
- `homematic.impulse`: For impulse sensors

#### Devices with buttons

Devices with buttons (e.g., HM-Sen-MDIR-WM55, remote controls) may not be fully visible in the UI. This is intended, as buttons don't serve any value here and all they do is trigger events.
As an example:
The HM-Sen-MDIR-WM55 motion detector will be displayed as 2 entities. A motion sensor and a brightness sensor. On top of that we have 2 sets (one set per button) of 4 events: PRESS_SHORT, PRESS_LONG, PRESS_CONT, PRESS_LONG_RELEASE. Be aware, that there are devices which don't provide all of these events. But in general: if you can press it, it usually at least has PRESS_SHORT.

For an example of how to use these events, see the [automation that turns on a switch with a button press](#automation-turning-on-a-switch-with-a-button-press).

The channel parameter is equal to the channel of the button you are configuring the automation for. You can view the available channels in the UI you use to pair your devices.
The name depends on if you chose to resolve names or not. If not, it will be the device ID (e.g., LEQ1234657). If you chose to resolve names (and that is successful), it will be the name you have set in your CCU or in the metadata (e.g., "Kitchen Switch").

You can test whether your button works within Home Assistant if you look at the terminal output. When pressing a button, lines similar to those should appear:

```bash
2018-01-27 11:51:32 INFO (Thread-12) [pyhomematic.devicetypes.generic] HMGeneric.event: address=MEQ1234567:6, interface_id=homeassistant-CCU2, key=PRESS_SHORT, value=True
2018-01-27 11:51:32 INFO (MainThread) [homeassistant.core] Bus:Handling <Event homematic.keypress[L]: param=PRESS_SHORT, name=your_nice_name, channel=6>
2018-01-27 11:51:32 INFO (Thread-12) [pyhomematic.devicetypes.generic] HMGeneric.event: address=MEQ1234567:6, interface_id=homeassistant-CCU2, key=INSTALL_TEST, value=True
```

It may happen that "your_nice_name" is not resolved correctly; the according message (#2 in the above example) will be missing. This might be due to secure communication between your HM interface and the HM device. You can change the communication from "secure" to "standard" within your HM-interface to solve that issue (in "Einstellungen" - "Geräte" find your device and change "Übertragungsmodus" from secure to standard) - not recommended for devices that should have secure communication.

#### `homematic.keypress` events for Homematic IP devices

To get the `homematic.keypress` event for some Homematic IP devices like WRC2 / WRC6 (wall switch) or SPDR (passage sensor) or the KRC4 (key ring remote control) you have to temporary create an empty program for each channel in the CCU:

1. In the menu of your CCU's admin panel go to `Programs and connections` > `Programs & CCU connection`
2. Go to `New` in the footer menu
3. Click the plus icon below `Condition: If...` and press the button `Device selection`
4. Select one of the device's channels you need (1-2 / 1-6 for WRC2 / WRC6 and 2-3 for SPDR)
5. Select short or long key press
6. Save the program with the `OK` button
7. Trigger the program by pressing the button as configured in step 5. Your device might indicate success via a green LED or similar. When you select the device in `Status and control` > `Devices` on the CCU, the `Last Modified` field should no longer be empty
8. When your channel is working now, you can edit it to select the other channels one by one
9. At the end, you can delete this program from the CCU

{% include integrations/actions.md %}

## Homematic automation examples

Use Homematic button events to control other devices, and the **Reconnect** action to restore the connection to your CCU or Homegear. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on a switch with a button press

Turn on a switch when you briefly press the first button of a Homematic device. For the values of `name`, `channel`, and `param`, see [Devices with buttons](#devices-with-buttons).

- **Trigger**: Manual event received
  - **Event type**: `homematic.keypress`
  - **Event data**: `name: "Kitchen Switch"`, `channel: 1`, and `param: PRESS_SHORT`
- **Action**: Turn on switch
  - **Target**: Kitchen ambience (`switch.kitchen_ambience`)

{% details "YAML example for turning on a switch with a button press" %}

Replace `Kitchen Switch` and the channel with the name and channel of your button, and the entity ID with the one of your switch.

{% example %}
automation: |
  alias: "Turn on the kitchen ambience with a button press"
  triggers:
    - trigger: event
      event_type: homematic.keypress
      event_data:
        name: "Kitchen Switch"
        channel: 1
        param: PRESS_SHORT
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.kitchen_ambience
{% endexample %}

{% enddetails %}

### Automation: Reconnecting when a sensor stops updating

Reconnect to the CCU or Homegear when a frequently updated Homematic sensor has not sent an update for over 10 minutes. This uses the helper binary sensor from [Detecting lost connections](#detecting-lost-connections).

- **Trigger**: State changed
  - **Entity**: Homematic is sending updates (`binary_sensor.homematic_is_sending_updates`)
  - **To**: Off
- **Action**: Reconnect

{% details "YAML example for reconnecting when a sensor stops updating" %}

Replace the entity ID with the one of your helper binary sensor.

{% example %}
automation: |
  alias: "Reconnect Homematic when updates stop"
  triggers:
    - trigger: state
      entity_id: binary_sensor.homematic_is_sending_updates
      to: "off"
  actions:
    - action: homematic.reconnect
{% endexample %}

{% enddetails %}

### Automation: Reconnecting after a CCU reboot

Reconnect to the CCU whenever its last reboot time changes. This uses the template sensor from [Detecting lost connections](#detecting-lost-connections).

- **Trigger**: State changed
  - **Entity**: v last reboot (`sensor.v_last_reboot`)
- **Action**: Reconnect

{% details "YAML example for reconnecting after a CCU reboot" %}

Replace the entity ID with the one of your template sensor.

{% example %}
automation: |
  alias: "Reconnect Homematic after a CCU reboot"
  triggers:
    - trigger: state
      entity_id: sensor.v_last_reboot
  actions:
    - action: homematic.reconnect
{% endexample %}

{% enddetails %}

## Integrating HMIP-DLD

There is no available default integration for HMIP Doorlock (HMIP-DLD) in the current `pyhomematic` implementation.
A workaround is to define a template lock in your configuration:

```yaml
# Example configuration.yaml entry
template:
  - lock:
      - name: "Basedoor"
        unique_id: basedoor
        state: "{{ is_state('sensor.lock_status', 'locked') }}"
        lock:
          - action: homematic.set_device_value
            data:
              address: "002A1BE9A792D2"
              channel: 1
              param: LOCK_TARGET_LEVEL
              value: 0
        unlock:
          - action: homematic.set_device_value
            data:
              address: "002A1BE9A792D2"
              channel: 1
              param: LOCK_TARGET_LEVEL
              value: 1
```

## Detecting lost connections

When the connection to your Homematic CCU or Homegear is lost, Home Assistant will stop getting updates from devices. This may happen after rebooting the CCU for example. Due to the nature of the communication protocol this cannot be handled automatically, so you must call *homematic.reconnect* in this case. That's why it is usually a good idea to check if your Homematic integrations are still updated properly, to detect connection losses. This can be done in several ways through an automation:

- If you have a sensor which you know will be updated frequently (e.g., an outdoor temperature sensor, voltage sensor or light sensor) you could set up a helper binary sensor like this:

```yaml
template:
  - binary_sensor:
      - name: "Homematic is sending updates"
        state: >-
          {{ (now() - states.sensor.office_voltage.last_changed).seconds < 600 }}
```

  The important part is the `sensor.time` entity (from time_date integration). This will update the binary sensor on every change of the sensor and every minute. If the Homematic sensor does not send any updates anymore, the `sensor.time` will set the binary sensor to `off` 10 minutes after the last sensor update. This will trigger the [automation that reconnects when a sensor stops updating](#automation-reconnecting-when-a-sensor-stops-updating).

- If you have a CCU you can also create a system variable on the CCU, which stores its last reboot time. Since Home Assistant can still refresh system variables from the CCU (even after a reboot) this is another option to call *homematic.reconnect*. Even though this option might look preferable to many since it does not rely on a sensor, **it is less fail-safe** than checking for updates of a sensor. Since the variable on the CCU is only changed on boot, any problem that causes the connection between Home Assistant and the CCU to break but will not result in a reboot will not be detected (eg. in case of networking issues). This is how this can be done:

  1. Create a string variable **V_Last_Reboot** on the CCU

  2. Create a new program on the CCU **without any conditions**, which executes the following *HM-Script* with a delay of 30 seconds. The script needs to be implemented within the section `Activity: Then`.

     ```javascript
     var obj = dom.GetObject("V_Last_Reboot");
     string now = system.Date("%d.%m.%Y %H:%M:%S");
     obj.State(now);
     ```

     The Homematic CCU will execute all active programs which meet their conditions (none in this case) on every reboot.

  3. Set up a template sensor in Home Assistant, which contains the value of the system variable:

     ```yaml
     template:
       - sensor:
         - name: "v last reboot"
           state: "{{ state_attr('sensor.ccu2_service_messages', 'V_Last_Reboot') or '01.01.1970 00:00:00' }}"
           icon: "mdi:clock"
     ```


  4. Set up the [automation that reconnects after a CCU reboot](#automation-reconnecting-after-a-ccu-reboot).

## Notifications

The `homematic` notification platform enables invoking Homematic devices.

To use this notification platform in your installation, add the following to your {% term "`configuration.yaml`" %} file:

### Configuration

```yaml
# Example configuration.yaml entry
notify:
  - name: my_hm
    platform: homematic
    address: "NEQXXXXXXX"
    channel: 2
    param: "SUBMIT"
    value: "1,1,108000,8"
```

{% configuration %}
address:
  description: The address of your Homematic device. The address is the serial number of the device shown in the CCU in the `devices` section in the column `serial number`.
  required: true
  type: string
channel:
  description: The channel of your Homematic device.
  required: true
  type: integer
param:
  description: An additional parameter for the Homematic device.
  required: true
  type: string
interface:
  description: Set the name of the interface from the configuration.
  required: false
  type: string
value:
  description: This is the value that is set on the device. It's device specific.
  required: true
  type: string
{% endconfiguration %}

### Usage

`homematic` is a notify platform and can be controlled by calling the notify action [as described here](/integrations/notify/).

Only the `data` part of the event payload is processed. This part can specify or override the value given as configuration variable:

```json
{
  "data": {
    "address": "NEQXXXXXXX",
    "channel": 2,
    "param": "SUBMIT",
    "value": "1,1,108000,8"
  }
}
```

It is possible to provide a template to compute the value:

{% raw %}

```json
{
  "data": {
    "value": "1,1,108000{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},1{% endif %}{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},2{% endif %}"
  }
}
```

{% endraw %}

You can also specify the event payload using a group notification (instead of specifying the value for the notify itself):

```yaml
notify:
  - name: my_hm
    platform: homematic
    address: NEQXXXXXXX
  - name: group_hm
    platform: group
    services:
      - action: my_hm
        data:
          data:
            value: "1,1,108000{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},1{% endif %}{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},2{% endif %}"

alert:
  temperature:
    name: Temperature too high
    done_message: Temperature OK
    entity_id: binary_sensor.temperature_too_high
    can_acknowledge: true
    notifiers:
      - group_hm
```

The first `data` element belongs to the `my_hm` action, while the second one belongs to the event payload.
