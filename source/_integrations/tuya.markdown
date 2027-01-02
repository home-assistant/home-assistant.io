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

To find your user code, open the Smart Life or Tuya Smart app.

1. On the tab bar, select **Me**.
2. Select the **⚙️ (gear)** icon in the top-right corner.
3. Tap **Account and Security**.
4. Find **User Code** at the bottom of the screen.
   When you set up Tuya in Home Assistant, enter the code exactly as shown.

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

The entities you get depend on the type of device and on what the device reports to the Tuya cloud. The following list shows some of the supported devices and isn't complete:

- **Air conditioners**: Climate controls, and **Eco mode** and **Sleep** switches on models that support them.
- **Cameras**: Live view and camera controls. Pet feeders with a camera can also have a **Food level** sensor, and **Feed blocked** and **Food stuck** binary sensors.
- **Circuit breakers, electricity meters, and power clamps**: Power, energy, voltage, and current sensors. Some models also have a **Leakage current** sensor, and binary sensors for faults, such as **Overcurrent** and **Short circuit**.
- **EV chargers**: **Status** sensor, **Charging mode** select, and **Charging current** number.
- **Fresh air ventilators**: Fan controls, for example for the TION Breezer.
- **Presence sensors**: Occupancy, and a **Fall** binary sensor on models that can detect a fall.
- **Standing desks**: **Height** number, and **Level** and **Up/Down** selects.
- **Vibration sensors**: Vibration, and a **Drop** binary sensor on models that can detect a drop.

## Child devices

Tuya devices with more than one channel, such as multi-gang switches, power strips, water valve controllers, and energy meters, are added with a [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) for each channel, named `Channel 1`, `Channel 2`, and so on.
Home Assistant shows the entities of a child device with the name of the parent device in front.
To tell the channels apart, you can [rename a child device](/docs/configuration/customizing-entities/#renaming-a-device), for example to `Lamp`, or [assign it its own area](/docs/organizing/areas/#to-assign-a-device-to-an-area).
When a child device has its own area, Home Assistant leaves out the name of the parent device.

## Scenes

Tuya supports scenes in their app. These allow triggering some of the more complex modes of various devices such as light changing effects. Scenes created in the Tuya app will automatically appear in the Scenes list in Home Assistant the next time the integration updates.

## Infrared air conditioners

Air conditioners that you added in the Smart Life or Tuya Smart app as a remote of a Tuya infrared hub are shown as a climate {% term entity %}.

- The entity shows the state the remote was last used with, including changes made in the app. Changes made with the original remote of the air conditioner are not shown, because the hub does not receive them.
- Every command sends the full state of the remote, so the air conditioner beeps once for every command. Changing the temperature or the fan speed while the air conditioner is off sends no command and does not beep.
- Not every combination of mode, temperature, and fan speed exists in the infrared code library of the remote. If you choose a combination that does not exist, the command is rejected and Home Assistant shows an error.

{% include integrations/actions.md %}

## Troubleshooting

{% details "I can't find where to update my Tuya password in Home Assistant" %}

### Symptom

You changed your password in the Smart Life or Tuya Smart app, but there's no password field in the Tuya integration settings.

#### Description

Home Assistant uses your user code and a QR code to connect to Tuya.
You don't need to update your app password in Home Assistant.

#### Resolution

If Home Assistant asks you to reauthenticate, make sure you're signed in to the same account in the Smart Life or Tuya Smart app.

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and select the issue for your Tuya account.
2. Follow the prompts to get a QR code.
   If Home Assistant asks for your [user code](#obtaining-user-code-for-sign-in), enter it exactly as shown in the app before selecting **Submit**.
3. Use the app to scan the QR code and complete the sign-in.
4. Return to Home Assistant and select **Submit**.

If Home Assistant asks you to [reauthenticate after every reload](#integration-requires-re-authenticating-after-every-integration-reload), you may need to accept Tuya's updated terms and conditions.

{% enddetails %}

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

Open an issue to [tuya-device-handlers](https://github.com/home-assistant-libs/tuya-device-handlers) with information provided from QueryThingsDataModel API result from iot.tuya.com (under Cloud / API Explorer / Device Control).

### Bluetooth device is unavailable

#### Symptom: "Unavailable" entities on a Bluetooth device

The device works in the Tuya Smart or Smart Life app, but its entities are unavailable in Home Assistant.

#### Description

This integration only communicates with the Tuya cloud. It doesn't use Home Assistant's Bluetooth integration or Bluetooth proxies. The app can work because your phone connects to the device directly over Bluetooth, but Home Assistant relies on what the Tuya cloud reports.

#### Resolution

1. If the device is paired directly with your phone, add it to the app through a Tuya Bluetooth or multi-mode gateway instead. 
2. If it's already connected through a gateway, make sure the gateway and device show as online in the app. 
3. If they do and the entities are still unavailable, [open an issue](https://github.com/home-assistant/core/issues) and include the device diagnostics.
