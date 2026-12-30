---
description: The SMLIGHT SLZB integration allows users to monitor and manage their SMLIGHT SLZB devices from directly within Home Assistant.
ha_release: 2024.9
ha_domain: smlight
---

The **SMLIGHT SLZB** {% term integration %} allows you to monitor and manage your [SLZB](https://smlight.tech/) devices directly from Home Assistant. This integration provides direct access to many features available in the SLZB device's web UI, such as managing firmware updates, monitoring device health through diagnostic sensors, and controlling settings like LED modes or restarting the device.

## Use cases

Here are some examples of how you can use the SMLIGHT integration in your smart home:

- Automated off-peak upgrades: Set up an automation to automatically install SMLIGHT core or Zigbee firmware updates during off-peak hours (for example, at 3:00 AM on a Tuesday) to ensure your coordinators are always up to date with zero manual intervention or network disruption.
- Status LED sleep scheduling: Use an automation to turn off status LEDs overnight when the room is occupied or when your house enters "Sleep" mode by toggling the **Disable LEDs** switch.
- Hardware health alerts: Create an automation to send an alert if the **Core temperature** or **Zigbee temperature** exceeds a threshold (for example, 65°C), which is particularly useful if the device is installed in a hot attic, server cabinet, or electrical closet.
- Infrared (IR) control: Connect the IR Emitter entity of an SLZB-Ultima device to a media player or climate platform via an infrared integration to automate legacy televisions or air conditioners when room occupancy is detected.

## Prerequisites

You need a supported SLZB adapter.

This integration has been tested with the following devices. Newer "U" variants of these models are also supported.

- [SLZB-06](https://smlight.tech/product/slzb-06)
- [SLZB-06M](https://smlight.tech/product/slzb-06m)
- [SLZB-06Mg24](https://smlight.tech/product/slzb-06mg24)
- [SLZB-06p7](https://smlight.tech/product/slzb-06p7)
- [SLZB-06p10](https://smlight.tech/product/slzb-06p10/)
- [SLZB-06Mg26](https://smlight.tech/global/slzb06mg26)

Multi radio devices - Additional entities will be created for the second Zigbee radio, including Zigbee firmware updates, temperature sensor, router reconnect button, and firmware type. (Note: the Zigbee restart and flash mode buttons are shared between both radios.) Requires core firmware `v2.8.x` or later.

- [SLZB-MR1](https://smlight.tech/product/slzb-mr1/)
- [SLZB-MR2](https://smlight.tech/product/slzb-mr2/)
- [SLZB-MR3](https://smlight.tech/product/slzb-mr3/)
- [SLZB-MR4](https://smlight.tech/product/slzb-mr4/)
- [SLZB-MR5](https://smlight.tech/product/slzb-mr5/)
- [SLZB-Ultima3](https://smlight.tech/global/slzb-ultima)

Core firmware on your SLZB device must be `v2.3.6` or newer. If you have an older `v2.x.x` version, you can update from within Home Assistant. If you have `v0.9.9`, update using the [SMLIGHT web flasher](https://smlight.tech/flasher/#SLZB-06) before installing this integration.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "Hostname or IP address of your SLZB device"
Username:
  description: "Username for web login to your SLZB device"
Password:
  description: "Password for web login to your SLZB device"
{% endconfiguration_basic %}

## Data Updates

The **SMLIGHT** {% term integration %} will poll for sensor updates every 5 minutes, except for the internet connectivity sensor which is checked every 15 minutes. Firmware updates for both core and Zigbee are checked once per day.

## Supported functionality

### Sensors

The following sensors will be created:

- **Core temperature** - Temperature of core ESP32
- **Zigbee temperature** - Temperature of Zigbee CC2652 or EFR32 chip
- **Core uptime** - Uptime of Core device
- **Zigbee uptime** - Uptime of Zigbee connection to ZHA/Z2M
- **RAM usage** - Monitor RAM usage
- **PSRAM usage** - Monitor PSRAM usage (U-devices only)
- **FS usage** - Monitor filesystem usage
- **Connection mode** -  Connection mode - Ethernet, Wi-Fi, or USB
- **Ethernet** - Ethernet connection status
- **Internet** - Internet connection status
- **VPN** - WireGuard VPN client connection status
- **Wi-Fi** - Wi-Fi connection status
- **Firmware channel** - Channel for updates, stable, or development firmware or currently installed firmware.
- **Zigbee type** - Current mode of Zigbee chip. Coordinator, router, or Thread. Only works with official firmware installed via OTA in SMLIGHT web UI.

### Buttons

The following buttons will be created:

- **Core restart** - Restart core ESP32
- **Zigbee restart** - Restart Zigbee CC2652 or EFR32 chip
- **Zigbee flash mode** - Trigger the Zigbee chip into bootloader flash mode so it can be flashed. It is possible to flash Zigbee firmware over a network socket once this is activated.
- **Reconnect Zigbee router** - Place the router into pairing mode to join a new Zigbee network. This is only created if the SLZB device is in Zigbee router mode.

### Switches

The following switches will be created:

- **Auto Zigbee update** - This allows the core firmware on SLZB to manage Zigbee firmware updates and it will automatically install updates when they are released.
- **Disable LEDs** - Disable all LEDs on the SLZB device.
- **LED night mode** - Enables night mode, which turns off the LEDs overnight, based on the times set in SLZB web UI.
- **Enable VPN** - Enable WireGuard VPN client (requires configuration via the SMLIGHT web UI).

Switches update in real-time if the settings are changed from the SLZB device web interface.

### Updates

The following update entities will be created:

- **Core firmware** - Core firmware updates of SLZB firmware
- **Zigbee firmware** - Firmware updates of Zigbee chip
- **Z-Wave firmware** - Firmware updates of the Z-Wave chip, on devices with a Z-Wave radio

The updates offered in Home Assistant will match your currently installed firmware. This is based on the firmware channel (dev, release) and for Zigbee also on the firmware type (coordinator, router, Thread). If you wish to switch channels, install the different firmware type in the SMLIGHT web UI. You will get notifications when new firmware updates are available to install.

#### Installing a specific firmware version

By default, the update entities install the latest firmware. You can also install a specific version, for example to go back to a previous version after an update.

1. Go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}.
2. Search for and select **Update: Install update**.
3. As the target, select the **Core firmware**, **Zigbee firmware**, or **Z-Wave firmware** update entity of your SLZB device.
4. Enable **Version** and enter the version you want to install.
5. Select **Perform action**.

You can also use the **Install update** action with a version in an automation or a script.

For core firmware, the version looks like `v3.4.3.dev1`. For Zigbee firmware, it's the firmware release date, for example, `20250212`. You can only install a version that SMLIGHT offers on your device's current firmware channel and, for Zigbee, its current firmware type. Home Assistant shows an error if the version isn't available or is already installed. Installing core firmware restarts the SLZB device.

{% details "YAML example for installing a specific core firmware version" %}

{% example %}
action: |
  action: update.install
  target:
    entity_id: update.slzb_ultima3_core_firmware
  data:
    version: "v3.4.3.dev1"
{% endexample %}

{% enddetails %}

For more details, see the [**Install update**](/actions/update.install/) action.

### Peripherals

SLZB-Ultima devices support additional peripherals not found on other SLZB adapters, including an Ambilight LED strip, an infrared remote controller, and a buzzer. Support for these peripherals is being added progressively. The following entities are currently available.

#### Lights

- **Ambilight** - Controls the LED strip on the front of the Ultima device, including selecting built-in effects. The `color2`, `speed`, and `direction` properties used by some effects are not yet supported.

#### Infrared

- **Infrared emitter** - Allows other integrations to send infrared commands.
- **Infrared receiver** - Allows other integrations to receive infrared signals.

For more details, see the [Infrared integration](/integrations/infrared/).

## Bluetooth remote adapter (proxy)

SMLIGHT SLZB U-series devices running SLZB-OS can act as a Bluetooth remote adapter (proxy). They scan for and forward Bluetooth advertisement data to Home Assistant.

To use the Bluetooth remote adapter, you need:

- An SLZB U-series device running SLZB-OS `v3.3.3.dev7` or later.
- Home Assistant `2026.8` or later.
- The SMLIGHT SLZB integration set up in Home Assistant.
- The Bluetooth integration. The SMLIGHT integration loads it as a dependency.

You must also select a [scanning mode](/connectivity/bluetooth/#scanning-modes) in the SMLIGHT integration options:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **SMLIGHT SLZB** integration card, select the options (gear) icon.
3. Select a **Bluetooth scanning mode**.

The scanning mode is **Disabled** by default. Select a mode other than **Disabled** to enable Bluetooth scanning and the remote adapter.

For more information, refer to the [SMLIGHT Bluetooth Low Energy documentation](https://smlight.tech/support/manuals/books/slzb-os/page/bluetooth-low-energy).

{% important %}
Changing the mode from **Disabled** to another mode, or back to **Disabled**, restarts the SLZB device to apply the change. During the restart, its Zigbee or Thread radios are unavailable. Applications connected to them, such as ZHA, Zigbee2MQTT, or an OpenThread Border Router, lose their connection and might not reconnect automatically. Make this change at a convenient time, and check those applications afterward. Changing between the other modes does not restart the device.
{% endimportant %}

{% tip %}
SMLIGHT devices do _not_ support proxying active (GATT) connections.
{% endtip %}

For more details, see [Remote adapters (Bluetooth proxies)](/connectivity/bluetooth/#remote-adapters-bluetooth-proxies) in the [Bluetooth integration](/integrations/bluetooth).

## Actions

{% include integrations/actions.md %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

## Known Limitations

Certain advanced features are not supported directly within this integration and must be configured through the SLZB device's web UI:

- Switching the firmware update channel (for example, stable or development).
- Changing firmware modes (for example, Zigbee coordinator, Zigbee router, or OpenThread).
- Configuring security settings.
- Adjusting network settings.
- Setting up the WireGuard VPN client.

## Troubleshooting

- In the unlikely event you encounter issues after a firmware update, you can go back to a previous firmware version from Home Assistant, as described in [Installing a specific firmware version](#installing-a-specific-firmware-version), or from the device's web UI.

- If you require access to the SLZB device over IPv6, this can be enabled on the device's web UI.

For any problems with the integration, [open an issue on GitHub][1] and include the device diagnostics from the SMLIGHT integration page. Including diagnostics will help identify and address the issue more efficiently.

[1]: https://github.com/home-assistant/core/issues/new?template=bug_report.yml
