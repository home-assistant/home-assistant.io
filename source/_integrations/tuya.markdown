---
description: Instructions on how to set up the Tuya hub within Home Assistant.
ha_release: 0.74
ha_domain: tuya
---

The **Tuya** {% term integration %} integrates all Powered by Tuya devices you have added to the Tuya Smart and Tuya Smart Life apps.

All Home Assistant platforms are supported by the Tuya integration, except the lock and remote platform.

## Prerequisites

You need to have the Tuya Smart or Smart Life app installed, with an account created and
at least one device added to that account.

During the setup process, you will need:
- A second screen (such as a phone, tablet, or another computer) to display the QR code that appears during configuration
- The Smart Life or Tuya Smart app installed on your mobile device to scan the QR code

If you have Bluetooth devices, add them to the app through a Tuya Bluetooth or multi-mode gateway, not directly through your phone. For more information, refer to [Bluetooth device is unavailable](#bluetooth-device-is-unavailable).

### Obtaining User Code for sign-in

To sign-in, you will need to get your **User Code** from the Smart Life /
Tuya Smart app. You can find it by opening the app and:

1. On the tab bar, select **Me**.
2. Select the **⚙️ (gear)** icon in the top-right corner.
3. Tap **Account and Security**.
4. At the bottom, **User Code** will be shown; you need to when setting up this integration.

{% include integrations/config_flow.md %}

### Scanning the QR code

To scan the QR code in the Smart Life app:
1. Open the Smart Life app
2. Tap the **+** button or **Add Device**
3. Select **Scan** or look for the QR code scanner option
4. Scan the QR code displayed on your Home Assistant screen

After adding new devices to your Tuya account through the Smart Life or Tuya Smart app, you need to reload the Tuya integration in Home Assistant for the new devices to appear:

1. Go to **{% my integrations title="Settings > Devices & services" %}**
2. Find the Tuya integration
3. Click the three dots menu
4. Select **Reload**

## Supported functionality

The **Tuya** integration creates entities based on the device category and the data points reported by the Tuya cloud for each device. Supported categories and notable device-specific entities include:

- **Air conditioners**: Climate controls, along with **Eco mode** and **Sleep** switches where supported by the model.
- **Cameras and pet feeders**: Live camera feeds and camera controls (including `cdsxj` camera models), plus **Food level** sensors and **Feed blocked** or **Food stuck** binary sensors on pet feeders with cameras.
- **Circuit breakers, smart electricity meters, and power clamps**: Power, energy, voltage, and current sensors, **Leakage current** and **Temperature** sensors, relay controls, and fault or alarm binary sensors (such as **Overcurrent**, **Overvoltage**, **Undervoltage**, **Overload**, **Short circuit**, and **Leakage current alarm**).
- **EV chargers**: Charging status (**Status** sensor), **Charging mode** select, **Charging current** number, and charging sensors.
- **Fresh air ventilators**: Fan and ventilation controls, including TION Breezer fresh air ventilators.
- **Presence sensors**: Occupancy detection, along with **Fall** and **Drop** binary sensors on sensors that support fall detection.
- **Standing desks**: Desk **Height** number, preset **Level** select, and **Up/Down** movement control.

## Scenes

Tuya supports scenes in their app. These allow triggering some of the more complex modes of various devices such as light changing effects. Scenes created in the Tuya app will automatically appear in the Scenes list in Home Assistant the next time the integration updates.

{% include integrations/actions.md %}

## Troubleshooting

### Unsupported device or missing device functionality

This integration relies on the official [Python SDK provided by Tuya](https://github.com/tuya/tuya-device-sharing-sdk), which does not expose all functionality available in SmartLife.

The data points provided by the SDK are visible in the Home Assistant device diagnostics JSON file, under the `status`, `status_range` and `function` keys:

1. Go to **{% my integrations title="Settings > Devices & services" %}**
2. Find the Tuya integration
3. Select the device
4. Under the device information, click the three dots menu
5. Select **Download diagnostics**
6. Open the diagnostic file, and check manually the `status`, `status_range` and `function` keys

If `status`, `status_range` and `function` are all empty, then only scenes declared inside Tuya (if any) will be available inside Home Assistant.

### Integration requires re-authenticating after every integration reload

When Tuya updates the terms and conditions of iot.tuya.com, the integration will require repeated authentication.

To fix this:

1. Log in to [iot.tuya.com](https://iot.tuya.com), and accept the terms and conditions.
2. Restart Home Assistant.
3. Reconfigure the Tuya integration.

### Feeder meal plan not supported


#### Symptom: "Feeder not supported" warning

Home Assistant shows a warning that this particular feeder is not supported.

#### Description

Feeders are dependent on [tuya-device-handlers](https://github.com/home-assistant-libs/tuya-device-handlers) to be integrated based on feeders `product_id`. 

#### Resolution

Open a issue to [tuya-device-handlers](https://github.com/home-assistant-libs/tuya-device-handlers) with information provided from QueryThingsDataModel API result from iot.tuya.com (under Cloud / API Explorer / Device Control).

### Bluetooth device is unavailable

#### Symptom: "Unavailable" entities on a Bluetooth device

The device works in the Tuya Smart or Smart Life app, but its entities are unavailable in Home Assistant.

#### Description

This integration only communicates with the Tuya cloud. It doesn't use Home Assistant's Bluetooth integration or Bluetooth proxies. The app can work because your phone connects to the device directly over Bluetooth, but Home Assistant relies on what the Tuya cloud reports.

#### Resolution

1. If the device is paired directly with your phone, add it to the app through a Tuya Bluetooth or multi-mode gateway instead. 
2. If it's already connected through a gateway, make sure the gateway and device show as online in the app. 
3. If they do and the entities are still unavailable, [open an issue](https://github.com/home-assistant/core/issues) and include the device diagnostics.
