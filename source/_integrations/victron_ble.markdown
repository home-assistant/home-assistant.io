---
description: Instructions on how to integrate Victron BLE devices into Home Assistant.
ha_release: '2025.12'
ha_domain: victron_ble
---

The **Victron BLE** {% term integration %} integrates [Victron Energy](https://www.victronenergy.com/) devices that support **Instant Readout via Bluetooth** (Bluetooth Low Energy, or BLE) into Home Assistant.

## Supported devices

The integration supports the following Victron device types:

- **AC Charger** (Blue Smart IP22, Blue Smart IP65)
- **Battery Monitor** (SmartShunt, BMV series)
- **Battery Sense**
- **DC-DC Converter** (Orion TR Smart)
- **DC Energy Meter**
- **Inverter/Charger** (MultiPlus, Quattro, Inverter RS via VE.Bus)
- **Lithium Superpack NG**
- **Lynx Smart BMS**
- **Orion XS**
- **Smart Battery Protect**
- **Smart Lithium**
- **Solar Charger** (SmartSolar, BlueSolar MPPT)

## Unsupported devices

The following device types are not yet supported:

- **Inverter RS** (standalone, non-VE.Bus mode)
- **Multi RS**

If your device advertises via BLE with Victron manufacturer data but is not in the supported list above, it may appear in Home Assistant with only a **Signal strength** sensor. This is because the integration can detect any Victron BLE device, but can only read sensor data from supported device types. Full sensor data will become available when support for that device type is added.

{% include integrations/config_flow.md %}

The Victron BLE integration will automatically discover devices once the [Bluetooth](/integrations/bluetooth) integration is enabled and functional.

## Adding a device

To configure a discovered device, you will need to supply the per-device encryption key.

To get the encryption key, use the VictronConnect app ([Android](https://play.google.com/store/apps/details?id=com.victronenergy.victronconnect), [iOS](https://apps.apple.com/app/id943840744), [Linux](https://www.victronenergy.com/support-and-downloads/software#victronconnect-app), [macOS](https://apps.apple.com/app/id1084677271), [Windows](https://www.victronenergy.com/support-and-downloads/software#victronconnect-app)):

1. Install the **VictronConnect** app, ideally on the device you are using to set up this integration so you can simply cut and paste the key.
2. Open the app and pair with your device.
3. From the list, select the device that you want to monitor.
4. To open the **Settings** for that device, select the gear icon.
5. Open the menu and select **Product Info**.
6. Scroll down to **Instant Readout via Bluetooth** and enable the feature (if it is not already enabled).
7. To display the encryption key, next to **Instant Readout Details**, select **Show**.

## Allowing control

The encryption key is enough for the sensors. For SmartSolar and Blue Smart IP22 chargers, you can also allow Home Assistant to change the charge current limit. This is off by default, because it needs a paired Bluetooth connection.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Victron BLE**.
2. Next to the charger, select **Configure**.
3. Turn on **Allow control** and enter the Bluetooth PIN that you use in the VictronConnect app.

The PIN is used once to pair and is not saved. Pairing uses the Bluetooth adapter of the computer Home Assistant runs on, so the charger must be in range of it.

This adds the **Charge current limit** number entity, in amperes. The charger saves the limit and keeps it after a restart.

## Troubleshooting

### Device only shows signal strength

If your device appears in Home Assistant but only shows a signal strength sensor, this can mean:

- **Unsupported device type**: The device type is not yet supported by the integration. See the [supported devices](#supported-devices) list above.
- **Incorrect encryption key**: The key validation only performs a basic check. If the key is wrong but passes the initial check, the integration will be unable to decrypt the sensor data. Try removing the device and re-adding it with the correct encryption key from the VictronConnect app.

### Device is not discovered

1. Make sure **Instant Readout via Bluetooth** is enabled in the VictronConnect app for the device (see [Adding a device](#adding-a-device) above).
2. Make sure no other device (such as a phone running VictronConnect) is actively connected to the device via Bluetooth, as this can prevent BLE advertisements from being sent.
3. Make sure the [Bluetooth](/integrations/bluetooth) integration is set up and working.

{% details "Control cannot be turned on" %}

- **The charger is not paired yet**: Enter the Bluetooth PIN from the VictronConnect app.
- **Could not connect to the charger**: Close the VictronConnect app on your phone, as the charger accepts one connection at a time. If that does not help, the signal may be too weak.

{% enddetails %}

## Data updates

This integration subscribes to passive Bluetooth updates and will update the sensors
as often as the updates are received.

If control is allowed, Home Assistant also connects to the charger every 5 minutes to read the charge current limit.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
