---
description: Support for ESPHome devices using the native ESPHome API.
featured: true
ha_release: 0.85
ha_domain: esphome
---

## Overview

The **ESPHome** {% term integration %} allows [ESPHome](https://esphome.io) devices to connect directly to Home Assistant with the [native ESPHome API](https://esphome.io/components/api/).

ESPHome is a firmware generator and configuration system that enables the transformation of microcontrollers into fully customizable smart home devices. Using a simple YAML configuration file, ESPHome allows users to define hardware components like sensors, actuators, and peripherals. These configurations are then compiled into custom firmware that can be flashed onto the target device.

### Key features

- **YAML Configuration**: Specify hardware components, sensors, actuators, and integrations using a clean and straightforward YAML syntax.
- **Custom Firmware Generation**: ESPHome compiles the provided configuration into a highly optimized, device-specific firmware image that is ready to be flashed onto microcontrollers.
- **Seamless Integration**: After flashing, ESPHome devices can integrate seamlessly with Home Assistant using the ESPHome native API. This documentation page focuses on the [native API](https://esphome.io/components/api/), which allows devices to communicate directly with Home Assistant for real-time automation and monitoring. For other integrations, such as MQTT or HTTP, please refer to the relevant sections of the [ESPHome documentation](https://esphome.io/).

ESPHome supports a variety of microcontrollers beyond just the ESP family. These include:

- **ESP32**: A powerful microcontroller with Wi-Fi and Bluetooth capabilities.
- **ESP8266**: A low-cost microcontroller with Wi-Fi support.
- **BK72xx**: A series of microcontrollers from Beken, commonly used in smart home applications.
- **RP2040**: A microcontroller developed by Raspberry Pi, known for its flexibility and cost-effectiveness.
- **RTL87xx**: A series of microcontrollers from Realtek, supporting various wireless communication protocols.

For a list of officially supported microcontrollers and devices, refer to the [ESPHome device database](https://devices.esphome.io/). Keep in mind that this database represents only a portion of the ecosystem—many other devices and peripherals are supported but may not appear in the database.

For inspiration and examples of complete, ready-to-use configurations, check out the [ESPHome ready-made projects](https://esphome.io/projects/). These include proxies, which extend what Home Assistant can reach. For more details, refer to [ESPHome remote adapters (proxies)](#about-esphome-remote-adapters-proxies).

If you're looking for pre-built solutions, the [Voice PE](/voice-pe/) is an excellent example. It's a pre-built voice assistant device powered by ESPHome, offering an easy way to integrate voice control into your Home Assistant system. Many pre-built solutions, like the Voice PE, are open-source and can be customized, giving you flexibility to adapt them to your needs.

For detailed information on configuring unsupported or custom devices, consult the official [ESPHome documentation](https://esphome.io/), which provides in-depth guides on expanding and customizing your setup beyond the pre-configured devices.

{% include integrations/config_flow.md %}

### Required manual input

When you manually add an ESPHome device, the first form asks for its host and port.
Home Assistant then connects to the device and requests an encryption key in a separate step, if needed.

{% configuration_basic %}

Host:
  description: "IP address or hostname of the ESPHome device. <br> This will be pre-filled if the device was auto-discovered."
Port:
  description: "Port used by the ESPHome native API (default: 6053). <br> This will be pre-filled if the device was auto-discovered."

{% endconfiguration_basic %}

If the device requires encryption and Home Assistant cannot obtain a working key automatically, a separate form asks for the **Encryption key**.
Enter the key from the device's ESPHome configuration under `api` > `encryption` > `key`.

If setup stops with "Unable to connect to the ESPHome device" before asking for an encryption key, follow the [connection troubleshooting steps](#troubleshooting).

For more information, see the [ESPHome Native API Component documentation](https://esphome.io/components/api/).

{% include integrations/option_flow.md %}

These options are disabled by default and not required—only set them if specifically needed.

{% configuration_basic %}
Allow the device to perform Home Assistant actions:
  description: "No/Yes <br> When enabled, ESPHome devices can perform Home Assistant actions, such as calling services or sending events. Only enable this if you trust the device."
Subscribe to logs from the device:
  description: "No/Yes <br> When enabled, the device will send logs to Home Assistant and you can view them in the logs panel."
{% endconfiguration_basic %}

## Supported devices

The ESPHome {% term integration %} works with devices that run ESPHome firmware and expose their functionality through the [native ESPHome API](https://esphome.io/components/api/). This API is designed for tight, efficient integration with Home Assistant, enabling ESPHome devices to push updates directly to Home Assistant in **near real time**.

## About ESPHome remote adapters (proxies)

An ESPHome device can act as a remote adapter, also called a proxy. It picks up a signal or a connection where your device is, and makes it available to Home Assistant over your network. This way, you can use devices that are nowhere near the system that runs Home Assistant.

An ESPHome device can provide capabilities to the following integrations:

- **Bluetooth** integration: extends the range of Home Assistant, so that it can see and connect to Bluetooth devices all over your home. For more details, refer to the [Bluetooth](/connectivity/bluetooth/#remote-adapters-bluetooth-proxies) integration.
- **Infrared** integration: sends commands to infrared-controlled devices, such as TVs and air conditioners, and receives signals from handheld remotes. For more details, refer to the [Infrared](/integrations/infrared/) integration.
- **Radio frequency** integration: sends commands to devices that use sub-GHz radio frequencies, such as remote outlets and string lights, and receives signals from devices such as handheld remotes and sensors. For more details, refer to the [Radio frequency](/integrations/radio_frequency/) integration.
- **Serial** integration: shares one of the serial ports of the ESPHome device over your network, so that integrations can reach a serial-connected device such as an AV receiver or an energy meter. For more details, refer to [serial proxy](/connectivity/serial/#serial-proxy).

Once you add the ESPHome device to Home Assistant, its proxy capabilities become available to the related integrations. You still need to configure the integration that uses the capability, such as selecting the shared serial port.

To set up a proxy, add the matching component to the configuration of your ESPHome device:

- [Bluetooth proxy](https://esphome.io/components/bluetooth_proxy/), which also has [ready-made projects](https://esphome.io/projects/?type=bluetooth) that you can install from your browser
- [Infrared and radio frequency proxy](https://esphome.io/components/ir_rf_proxy/), which also has [ready-made projects](https://esphome.io/projects/?type=irrf)
- [Serial proxy](https://esphome.io/components/serial_proxy/), which also has [ready-made projects](https://esphome.io/projects/?type=serial)

## Updating data

Rather than polling for sensor values or device states, Home Assistant maintains a persistent connection to each ESPHome device using the native API. This allows state changes—such as a temperature sensor update, a button press, or a binary sensor trigger—to be sent immediately as they happen, reducing latency and improving responsiveness in automations.

### Additional technical details

- **Efficient Communication Protocol**: ESPHome uses a lightweight, bi-directional protocol over TCP, optimized for microcontrollers. This protocol is implemented in [aioesphomeapi](https://github.com/esphome/aioesphomeapi), the async Python library used by Home Assistant to handle real-time communication with ESPHome devices. It enables low-latency updates and near instant command execution.
- **Automatic Reconnection**: Home Assistant maintains a persistent connection to each ESPHome device and will automatically attempt to reconnect if the connection is lost. This includes support for "sleepy" or battery-powered devices that periodically wake from deep sleep. When such a device comes online, Home Assistant quickly re-establishes the connection—especially when **mDNS** (Multicast DNS) is available—allowing the device to be discovered and connected without requiring static IPs or manual configuration.

This real-time behavior enables fast, reactive automations and a smooth user experience compared to traditional polling-based integrations.

## Supported functionality

### Entities

The available entities depend on the components defined in the ESPHome YAML configuration for each device. These entities are exposed through the [Native API Component](https://esphome.io/components/api/).

### Firing events on the Home Assistant event bus

When using the native API with Home Assistant, you can trigger events on the Home Assistant event bus directly from ESPHome. For more details, see the [homeassistant.event Action](https://esphome.io/components/api/#homeassistantevent-action).

### Actions

Each device can define Home Assistant Actions based on its ESPHome YAML configuration. For more information, refer to the [Actions](https://esphome.io/components/api/#actions) section in the [Native API Component](https://esphome.io/components/api/) documentation.

### Retrieving data from Home Assistant

ESPHome can retrieve the state of Home Assistant entities using the [Native API](https://esphome.io/components/api/) with [User-Defined Actions](https://esphome.io/components/api/#user-defined-actions).

### Choosing the entities a device asks for

An ESPHome device can ask you to choose Home Assistant {% term entities %}, for example the door sensor of a gate.
The device asks in its [setup wizard](https://esphome.io/components/api/#wizard).
You see each page of the wizard as a row in the setup checklist of the device, unless one page is all there is to set up.
A page with nothing to show gets no row, for example one with only the Bluetooth or Sendspin switch, which is in a row of its own.
Home Assistant stores your choice and sends it to the device every time the device connects, and again when you change it.
The device doesn't keep the choice when it restarts.

Prerequisites:

- You run Home Assistant 2027.1 or later.
- Your ESPHome device runs ESPHome 2026.10 or later and asks for entities.

To choose the entities:

1. Go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select the device.
2. Select **Set up** on the device page to open a dialog titled **Set up your ESPHome device** with a checklist.
   The button is on a banner, or on a card if you selected **Later** or everything is set up.
   If one page of the wizard is all there is to set up, the dialog shows that page without a checklist.
   The banner and the dialog then take the title and description of the page, if it has them.
3. If you see a checklist, make sure the row of the page that asks for entities is open.
   The row has the title of the page, or **Device settings** if the page has none, and **Choose entities** on its second line.
   It shows an entity picker for each input of that page.
   It also shows the device's own entities of that page next to those inputs, such as a switch you can use right there.
   A page with only the device's own entities has no picker and no check mark.
4. For each input, choose an entity.
   - The picker lists the entities that match what the device asks for.
   - If Home Assistant refuses a choice, for example because the entity IDs together are too long for the device, the dialog shows the reason.

You can leave an input empty, but a row only gets a check mark once every input of its page has an entity.

To change a choice, select **Set up** again and choose another entity.
If you clear an input, Home Assistant can't tell the device to forget the choice, so the device keeps using the old entity until it restarts.
If you change the entity ID of a chosen entity or delete it, Home Assistant keeps the old entity ID and doesn't warn you.
To fix it, select **Set up** again and choose an entity where the picker shows **Unknown entity selected**.

### Home Assistant actions

ESPHome devices can call any [Home Assistant Action](https://esphome.io/components/api/#homeassistantaction-action). This feature is not enabled by default for newly added devices but can be enabled through the options flow on a per-device basis.

### Tag scanning support

The [Native API Component](https://esphome.io/components/api/) also supports sending tag scan events to Home Assistant. See the [homeassistant.tag_scanned Action](https://esphome.io/components/api/#homeassistanttag_scanned-action) for more information.

### Bluetooth proxy scanning mode

For ESPHome devices running the [Bluetooth proxy](https://esphome.io/components/bluetooth_proxy/) on a recent firmware, you can choose how the proxy scans for Bluetooth devices. The default is **Auto**, which is recommended for most setups. To change it, open the device in {% my integrations title="**Settings** > **Devices & services**" %}, select **Configure**, and pick a **Bluetooth scanning mode**:

- **Auto**: Listens passively most of the time and only briefly switches to active scanning when a device or integration needs more details. Compared to running continuously active, this saves around 95 to 96 percent of the scan-related battery drain on your Bluetooth devices while still discovering devices and updates quickly.
- **Active**: Continuously asks devices for full information. Updates are the fastest, but it uses more battery on the devices around you.
- **Passive**: Only listens; never asks devices for extra information. Uses the least battery on your devices, but some details may be missing because some integrations need active scanning to work.

The first time Home Assistant connects to a proxy, the device's YAML mode is honored if it was set to passive; otherwise the proxy starts in **Auto**. After that, the choice saved in Home Assistant takes ownership of the running mode and changing `bluetooth_proxy:` `mode:` in the device YAML no longer affects the running mode.

### Voice timers

ESPHome voice satellites that support Assist timers, such as [Home Assistant Voice Preview Edition](/voice-pe/), expose a [Timer list](/integrations/timer_list/) entity for their voice timers. You can view active timers and start, pause, add time to, or cancel them from a [timer list card](/dashboards/timer-list/) or in automations and scripts.

Voice timers are kept in memory only. Reloading the ESPHome integration clears active and paused timers on the satellite, and timers are also lost when Home Assistant restarts.

## Entity naming and IDs

By default, Home Assistant shows each entity of an ESPHome device with the device name, followed by the entity name:

- The device name is the `friendly_name` from the `esphome:` block of the device configuration. If `friendly_name` isn't set, Home Assistant uses `name`.
- The entity name is the `name` of the component, such as a sensor.
- An entity without a name of its own, such as a component with `name: None`, is the main entity of the device. Home Assistant shows it with the device name only.

To keep names short, follow the [recommendations on entity naming](/docs/configuration/customizing-entities/#recommendations-on-entity-naming-and-related-elements).
Give the device a name for what it is, and set its location with the [`area`](https://esphome.io/components/esphome/#area-configuration) option instead of adding the room to the device name.
When Home Assistant first adds the device, it assigns the device to that area, and creates the area if it doesn't exist yet.
After that, you can change the area of the device in Home Assistant.

Home Assistant generates the entity ID of a new entity from the [entity ID format](/docs/configuration/customizing-entities/#changing-the-entity-id-format-for-new-entities).
By default, the entity ID of an entity on the ESPHome device combines the area, the device name, and the entity name.
Unicode characters are transliterated to their closest ASCII equivalents.

Example with `friendly_name` and `area` set:

```yaml
esphome:
  name: "desk"
  friendly_name: "Desk"
  area: "Living room"

sensor:
  name: "Temperature"
```

The device is assigned to the `Living room` area.
The entity is shown as `Desk Temperature`, and with the default entity ID format, its entity ID is `sensor.living_room_desk_temperature`.

Example without `friendly_name` set:

```yaml
esphome:
  name: "desk"
  area: "Living room"

sensor:
  name: "Temperature"
```

The entity is shown as `desk Temperature`, and with the default entity ID format, its entity ID is `sensor.living_room_desk_temperature`.

Example with Unicode characters:

```yaml
esphome:
  name: "klima"
  friendly_name: "Klíma"
  area: "Hálószoba"

sensor:
  name: "Árvíztűrő tükörfúrógép"
```

The entity is shown as `Klíma Árvíztűrő tükörfúrógép`, and with the default entity ID format, its entity ID is `sensor.haloszoba_klima_arvizturo_tukorfurogep`.
The Unicode characters are transliterated rather than replaced with underscores.

### Sub-devices

An ESPHome device can group its entities into [sub-devices](https://esphome.io/components/esphome/#sub-devices) with the `devices` option.
Home Assistant adds each sub-device as a device of its own, depending on its `relation`:

- `child`: The sub-device is a part of the ESPHome device, such as one zone of a controller. Home Assistant adds it as a [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) of the ESPHome device. Its entities are shown with the name of the ESPHome device in front, unless the sub-device has its own area. The same applies to the default entity IDs of these entities.
- `via`: The sub-device is a separate device that Home Assistant reaches through the ESPHome device, such as a sensor connected over radio frequency. Home Assistant adds it as a separate device connected through the ESPHome device.

If you set `area_id` for a sub-device, Home Assistant assigns the sub-device to that area when it first adds it.

## Troubleshooting

{% details "Unable to connect to the ESPHome device during setup" %}

### Symptom

After you enter **Host** and **Port**, setup reports "Unable to connect to the ESPHome device" and does not ask for an encryption key.

#### Description

Home Assistant must reach the device's native API before setup can continue.
This error can occur when the address or port is incorrect, the device is unreachable, or its installed firmware does not enable the native API.

#### Resolution

1. Check that the device is powered on and connected to your network. Confirm its current IP address in your router or the ESPHome device logs, and use that address in **Host**.
2. Check **Port**. The native API uses port `6053` by default. If you changed `api` > `port` in the device configuration, enter that port instead.
3. If you manage the device's firmware, check that its ESPHome configuration includes the [native API component](https://esphome.io/components/api/). After adding or changing the `api` section, install the updated firmware on the device; saving the YAML file alone does not update the running firmware.
4. If Home Assistant and the device are on separate networks, check that your network rules allow Home Assistant to connect to the device's API port over TCP.
5. Retry setup. Once Home Assistant reaches the API, it can request the encryption key if it still needs it.

{% enddetails %}

### Viewing live logs

To troubleshoot your ESPHome devices, you can easily view live logs, whether you're using the [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) or the **ESPHome CLI**. The logs contain detailed information such as Wi-Fi connection status, errors, and debug messages, which can help you identify and resolve issues with your device.

#### Using the [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon)

1. In the [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) app, find the device you're working with.
2. Click the **LOGS** button to open the log view.

#### Using the **ESPHome CLI**

If you're using the **ESPHome CLI**, follow the instructions for the [logs Command](https://esphome.io/guides/cli/#logs-command) to access the logs.

### Obtaining logs from the device

If you want the device to send logs without requiring you to be actively monitoring, follow these steps:

1. To have the device send logs to Home Assistant, in the [options flow](#options), enable `Subscribe to logs from the device`. 
   - They are logged under the `homeassistant.components.esphome` logger at the equivalent level.

2. To adjust the logging level, there are two options:
    - enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics),
    - or use the [Actions tab](/docs/tools/dev-tools/#actions-tab) in **Settings** > **Tools** to call the [`logger.set_level`](/integrations/logger/#action-set-level) action to specify the desired level:

      ```yaml
      action: logger.set_level
      data:
        homeassistant.components.esphome: debug
      ```

## Reconfiguration and Device Replacement

This integration supports reconfiguration, allowing you to make changes—such as updating the IP address—even after a device has already been set up.

### Name conflict resolution

If Home Assistant detects multiple devices with the same [**name**](https://esphome.io/components/esphome/#configuration-variables), it will automatically initiate **Name Conflict Resolution**. This process is designed to help you seamlessly replace a failed or retired device with new hardware, while preserving your existing configuration if desired.

This process gives you two options:

- **Migrate**: Transfers the existing entity configuration to the new device. This preserves all your settings, entity names, and history. Use this when you're replacing the hardware but keeping the same YAML configuration.
- **Overwrite**: Replaces the existing configuration with the new device.
  **Caution:** This will **erase all existing settings** for the old device including entity names, customizations, and history will be lost. Use this only if the new device is completely different and you don’t need anything from the previous setup.

{% tip %}
If you’re using the same YAML file on the new device, choose **Migrate**. If it’s a totally different device (even if it shares the same name), **Overwrite** is the safer option.
{% endtip %}

---

### Requirements for name conflict resolution

To trigger Name Conflict Resolution, all of the following must be true:

- The new device must be running **ESPHome 2025.4.0 or later**.
- The new device must use the same [**name**](https://esphome.io/components/esphome/#configuration-variables) (not just the friendly name).
- The original (old) device must be **offline**.

---

### How to trigger name conflict resolution

You can trigger Name Conflict Resolution in several ways:

- Connecting a new device with the same name and a **static IP address** will automatically launch a repair flow.
- Using the **Reconfigure** option in the UI to point to a different IP that hosts a device with the same name.
- Configuring a **newly discovered device** that uses the same name.
- **Manually adding** a device with the same name via the integration setup.

## Known limitations

Each ESPHome device must have a **unique name**. This name is important for mDNS announcements, ensuring that the device can be properly discovered, quickly reconnected when it comes online or wakes from deep sleep (for devices that support deep sleep), and correctly linked to the [**ESPHome Device Builder**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon) app. It's also crucial for **DHCP discovery** if mDNS is not available.

Using duplicate names can lead to connection issues, failed discovery, and unexpected behavior with both the integration and the app for Home Assistant (formerly known as add-on).

## Removing the integration

This integration follows the standard integration removal process; no extra steps are required.

{% include integrations/remove_device_service.md %}
