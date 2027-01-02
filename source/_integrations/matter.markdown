---
description: Instructions on how to integrate Matter with Home Assistant.
featured: true
ha_release: '2022.12'
ha_domain: matter
related:
  - docs: /connectivity/matter/
    title: About Matter
  - docs: /connectivity/thread/
    title: About Thread
  - docs: /integrations/homekit_controller/
    title: HomeKit
  - docs: /integrations/homekit_controller/#adding-a-homekit-device-through-thread
    title: Adding an Apple HomeKit device through Thread
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: Debug logs and diagnostics
---

The **Matter** {% term integration %} allows you to control Matter devices on your local Wi-Fi or {% term Thread %} network.

This page documents the **Matter** integration. To learn more about Matter, refer to [Matter](/connectivity/matter/).

For communicating with Matter devices, the Home Assistant integration runs its own "Matter controller" as an app (formerly known as add-on). This Matter Server app runs the controller software as a separate process and connects your Matter network (called Fabric in technical terms) and Home Assistant. The Home Assistant Matter integration connects to this server via a WebSocket connection.

## Supported installation types

It is recommended to run the Matter app (formerly known as Matter add-on) on Home Assistant OS. This is currently the only supported option. Other installation types are without support and at your own risk.

If you run Home Assistant in a container, you can run a Docker image of the [Matter server](https://github.com/matter-js/matterjs-server). The requirements and instructions for your host setup are described on that GitHub page.

## Matter cameras

Home Assistant supports cameras that use Matter 1.5 or later. Camera support requires the Matter Server app 9.3.0 or newer. If you run the Matter server in a container, use [Matter Server](https://github.com/matter-js/matterjs-server) 1.5.0 or newer.

After you add a Matter camera, you can watch its live video, take snapshots, and use the camera in your dashboards and automations, like any other camera in Home Assistant. The live video is streamed with <abbr title="Web Real-Time Communication">WebRTC</abbr>, directly between your browser and the camera. When privacy mode is turned on in the camera, the camera entity shows as off.
If your camera supports night vision, you can set it to **Off**, **On**, or **Auto** with the **Night vision** select entity.

If your camera supports two-way audio, you can also talk through it. For the steps, refer to [Talking through a Matter camera](#talking-through-a-matter-camera).

## Adding a Matter device to Home Assistant

Each Matter network is called a fabric. Each home automation controller that controls Matter devices has its own "fabric". You can add devices directly to the fabric of your Home Assistant instance, or share them from another fabric (for example from Google or Apple) to Home Assistant's fabric. We're going to explore all these options below.

The following diagram provides an overview of the steps involved in adding a Matter device, depending on whether your device is new or already in use on another platform, and whether it uses Wi-Fi or Thread.

<object type="image/svg+xml" data="/images/integrations/matter/matter-add-device-overview.svg" width="800" style="max-width: 100%; height: auto;" aria-label="Workflow for adding a Matter device">
  <img src="/images/integrations/matter/matter-add-device-overview.png" alt="Workflow for adding a Matter device: prepare Home Assistant, then either share a device that is already in use, or check the logos on the device, prepare your phone, and add the device with the Android or iOS Companion app. Thread devices need a Thread border router.">
</object>

Note: The section below mentions third-party Thread border routers such as the Nest Hub (2nd Gen) or the HomePod Mini. This doesn’t mean you have to add your devices to these ecosystems. Home Assistant only uses them to access the Thread radio network. The communication between the Home Assistant Matter controller and your Matter devices is encrypted. The Thread border router passes the data along. It cannot read its content.

### Prerequisites

Make sure you have all these components ready before trying to add a Matter device to Home Assistant.

#### Prepare Home Assistant

- Make sure you have the latest version of Home Assistant [installed](/installation/).
- In Home Assistant, have the Matter integration installed.
  - Go to {% my integrations title="**Settings** > **Devices & services**" %}.
  - Add the **Matter** integration.
  - When prompted to **Select the connection method**:
    - If you run Home Assistant OS in a regular setup: select **Submit**.
      - This will install the official Matter Server app for Home Assistant.
      - Note that the official Matter Server app for Home Assistant is not supported on 32-bit platforms.
    - If you are already running the Matter server in another Home Assistant app or a custom container:
      - Deselect the checkbox, then select **Submit**.
      - In the next step, provide the URL to your Matter server.

#### Check logos on the device

- On the device packaging, check for both the Matter logo and for either the Wi-Fi or the {% term Thread %} logo.
- Check if the QR code or the numeric setup code is on the device.
  - If you reset your device you'll need the QR code *or* numeric setup code to {% term commission %} that device again! Without this information, commissioning won't be possible.
  - If the QR code or the numeric setup code is only in accompanied documentation, it is a good practice to snap a picture of the QR code and/or numeric setup code as a backup, ideally along with the device for reference, and store it in a safe place.

#### Prepare Android or iPhone

- Have either an Android or iPhone ready and Bluetooth enabled. For information why Bluetooth is required, refer to the section on [Bluetooth used during commissioning](/connectivity/matter/#bluetooth-used-during-commissioning):
  - **Android**:
    - At a minimum, have Android version 8.1. Recommended is version 12 or higher.
    - Have the latest version of the Home Assistant Companion app, installed from the Play Store (full version).
    - Set the Home Assistant Companion app's **Location** permission to **Allow all the time**. During commissioning, the Google Matter UI takes the foreground and the Companion App runs in the background. Android restricts Wi-Fi SSID access for background apps when Location is set to "While using the app," which can cause commissioning to fail.
    - If you are using {% term Thread %}: Make sure there is a Thread border router device (Nest Hub (2nd Gen) or Nest Wi-Fi Pro or Home Assistant with the Home Assistant OpenThread Border Router app) present in your home network.
      - If you are using OpenThread (for Connect ZBT-1, ZBT-2, or SkyConnect) as border router, make sure you followed the steps in the [Thread documentation](/integrations/thread#turning-home-assistant-into-a-thread-border-router).
  - **iPhone**
    - Have the iOS version 16 or higher
    - Have the latest version of the Home Assistant Companion app installed.
    - If you are using {% term Thread %}: Make sure there is a Thread border router device (HomePod Mini or V2, Apple TV 4K or Home Assistant with the Home Assistant OpenThread Border Router app) present in your home network.
      - If you are using OpenThread (for Connect ZBT-1, ZBT-2, or SkyConnect) as border router, make sure you followed the steps in the [Thread documentation](/integrations/thread#turning-home-assistant-into-a-thread-border-router).
- Make sure the phone is in close range of the border router and your device.
- If you are adding a Wi-Fi-based Matter device: Matter devices often use the 2.4&nbsp;GHz frequency for Wi-Fi. For this reason, make sure your phone is in the same 2.4&nbsp;GHz network where you want to operate your devices.

### To add a new device using the iOS Companion app

This guide describes how to add a new device. This will use the Bluetooth connection of your phone to add the device.

1. Open The Home Assistant app on your phone.
2. Go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}.
3. Select the **Add device** button.
4. In the dialog, select **No. It’s new.**
5. Scan the QR-code of the Matter device with your phone camera or select **More options...** to manually enter the Commission code.
6. Select **Add to Home Assistant**.
   - This starts the commissioning process which may take a few minutes.
7. If you're adding a test board or beta device, you might get a prompt about an **Uncertified Accessory**. In this dialog, select **Add Anyway**.
8. If prompted, enter a custom **Accessory Name**.
   - You can type whatever you like here.
   - This is an internal reference for iOS. It won't be visible in Home Assistant.
   - After entering a name, select **Continue**.
9. Once the process is complete, select **Done**.
   - In Home Assistant, the **Device added** dialog opens. Optionally, enter a name and select an area for the device.
   - Select **Finish**, or **Skip and finish** if you didn't change anything.
   - You are now redirected to the device page within Home Assistant. It is ready for use.

### To add a new device using the Android Companion app

This guide describes how to add a new device. This will use the Bluetooth connection of your phone to add the device.

1. Open The Home Assistant app on your phone.
2. Power up the device by plugging it in or add a battery. Most devices will now go into pairing mode.
   - For some devices, you need to enable a pairing mode (like you do with Z-Wave or Zigbee device).
   - The instructions on how to set the device in pairing mode can usually be found in the device documentation.
3. For some devices, at this point, your phone shows a pop-up, prompting you to **Scan the QR code**.
   - Scan the QR code.
   - When prompted to **Choose an app**, make sure to select Home Assistant.
   - Once the process is complete, select **Done**, then select **Add device**.
4. If you did not see a pop-up, go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}.
   - Select the **Add device** button.
   - In the dialog, select **No. It’s new.**
   - Scan the QR-code of the Matter device with your phone camera or select **Setup without QR-code** to manually enter the commission code.
      - This starts the commissioning process which may take a few minutes.
   - If you're adding a test board (e.g. ESP32 running the example apps) and commissioning fails, you might need to take some actions in the Google Developer console, have a look at any instructions for your test device.
   - Once the process is complete, select **Done**.
5. In Home Assistant, the **Device added** dialog opens. Optionally, enter a name and select an area for the device.
   - Select **Finish**, or **Skip and finish** if you didn't change anything.
   - You are now redirected to the device page within Home Assistant. It is ready for use.

### Troubleshooting the installation

Check these steps if you are experiencing issues when trying to add a Matter device using the Home Assistant Companion app on your Android phone.

#### Symptom

While trying to add the Matter device, I get an error stating that _Matter is currently unavailable_.

#### Remedy

This could mean that not all required Matter modules that are needed by the Home Assistant Companion App have been downloaded yet. Try the following steps:

1. Wait up to 24 hours for the Google Play Services to download the necessary Matter modules.
2. Make sure the requirements listed in the [prerequisites](#prerequisites) are met. This includes meeting the minimum system requirements:
   - **Android**:
     - Minimum version is 8.1. Recommended is version 12 or higher.
       - More issues have been reported by people using older Android versions.
     - Use a regular, Google-account Android setup. No alternative Android versions.
     - Make sure the Google Play Services are all up to date.
   - **iPhone**:
     - Have the iOS version 16 or higher
3. Home Assistant Companion app:
   - Make sure you installed the (full) version, downloaded from the Play Store.
   - Make sure it is the latest version.
   - If you only just installed or updated the Home Assistant Companion app:
     - Wait.
     - It can take a while before the required components are installed in the background.
     - Try again after 1 hour to ensure the installation is complete.
4. Verify your device meets all requirements to support Matter:
   - On your Android device, go to **Settings** > **Google** > **Devices & Sharing**.
     - There should be an entry there for **Matter devices**.
5. Reinstalling the Home Assistant Companion app.
6. Try (re-)installing the Google Home app. Technically, this is not required, but it might trigger another installation attempt of the Matter modules.
7. Refer to this [Troubleshooting Guide from Google](https://developers.home.google.com/matter/verify-services).

## Sharing a device from another platform with Home Assistant

Use one of these methods if your Matter device was added to Apple Home or Google Home and you want to control it from both Apple or Google Home and Home Assistant.

### Prerequisites

- Latest version of the Home Assistant Companion App installed.
- Have the Matter device integrated to Apple Home or Google Home respectively
- In Home Assistant, have the Matter integration installed.
  - Go to {% my integrations title="**Settings** > **Devices & services**" %}.
  - Add the **Matter** integration.
  - When prompted to **Select the connection method**:
    - If you run Home Assistant OS in a regular setup: select **Submit**.
      - This will install the official Matter server app.
    - If you are running the Matter server in a custom container (not recommended):
      - Deselect the checkbox, then select **Submit**.
      - In the next step, provide the URL to your Matter server.

### To share a device from another Matter controller (like Apple or Google Home)

If your Matter device is already set up in another Matter controller, such as Apple Home or Google Home, follow these steps to also add it to Home Assistant.

1. Open the Home Assistant app on your phone.
2. Go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}.
3. Select the **Add device** button.
4. In the dialog, select **Yes. It’s already in use.**, then select the controller it is connected to: **Google Home**, **Apple Home**, or **Other controllers**.
5. Follow the instructions given in the dialog.
   - Troubleshooting: If Home Assistant fails to add the device, check if you have the Matter integration installed and the latest version of the Companion app.
6. Once the device has been added, the **Device added** dialog opens. Optionally, enter a name and select an area for the device.
   - Select **Finish**, or **Skip and finish** if you didn't change anything.
   - You are now redirected to the device page within Home Assistant.
   - You can now control the device from both Home Assistant and the controller it was already connected to.

### Using a Matter bridge

For some ecosystems, you can add some of their non-Matter devices into Home Assistant via a *Matter bridge*. Examples of Matter bridges are the SwitchBot&nbsp;Hub&nbsp;2, Aqara&nbsp;Hub&nbsp;M2, Ikea&nbsp;Dirigera, or the Philips Hue Bridge. Using a bridge allows you to keep controlling these devices via their native App, while having them available in Home Assistant at the same time. The Aqara Hub, for example, uses a cloud-based integration. By bridging it into Home Assistant via Matter (instead of using their cloud-based integration), you can make it use local communication.

Home Assistant, as a Matter controller, only supports **control** of Matter devices. Home Assistant is not a bridge itself and it cannot turn existing devices within Home Assistant into Matter compatible devices.

#### How to add a Matter bridge to Home Assistant

How you add a bridge to Home Assistant depends on the device. Check the documentation of that device for the specific steps. In case of SwitchBot&nbsp;Hub&nbsp;2, for example, you need to enable the Matter-paring mode within the app. It then gives you a pairing code and tells you to set the actual device into pairing mode. You can then add that bridge device to Home Assistant as a Matter device. There is no guarantee that all the devices from that ecosystem can be used in Home Assistant. SwitchBot Hub 2 V1.5, for example, allows you to use curtain, lock, and blind via Matter, but not light.

#### Suggested areas for bridged devices

If your bridge groups its devices into rooms (for example, in the Philips Hue app), Home Assistant uses that grouping to suggest an area for each bridged device the first time it is added. This only happens when a device is created in Home Assistant for the first time, so:

- Devices you already have won't be moved into an area automatically.
- Moving a device to another room in the bridge's app afterward does not move it to a different area in Home Assistant.
- A device the bridge adds later only gets an area if it was already placed in a room on the bridge by the time Home Assistant creates it.

You can always change or remove the suggested area afterward; Home Assistant never overrides an area you have already assigned yourself.

#### When not to use a bridge

In some cases, bridging devices into Home Assistant via Matter might not bring you benefits. So far, the Philips Hue Bridge, for example, supports Matter, but Matter only supports a limited set of features. The native Home Assistant integration of Philips Hue comes with a wide variety of features. It also runs locally. You would not gain anything by adding your Philips Hue devices to Home Assistant via Matter bridging. On the contrary, you would lose some of the features.

<lite-youtube videoid="rEugjMk-4II" videoStartAt="4192" videotitle="Bridge a Matter device to Home Assistant"></lite-youtube>

## Sharing a device across platforms

Follow these steps if you have added a Matter device to Home Assistant and you want to make it available in an other platform, such as Google Home or Apple Home.

1. Go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} and select **Devices**.
2. From the list of devices, select the device you want to share.
3. Select **Share device**, then in the dialog, select **Share device** again.
   - There is no need to press a hardware button on the device to set it to commissioning mode.
4. To join the device to the other platform, in their app, scan the QR code or enter the sharing code.
   - In the Home Assistant Companion app, you can instead select **Add to Apple Home** (iOS) or **Share with app** (Android, `full` flavor only), if shown. This adds the device directly, with its Home Assistant name.
5. Follow the instructions in their app. Once the process is complete, you can see that the device is shared in Home Assistant:
   - Next to the **Share device** button, select the three dots {% icon "mdi:dots-vertical" %} menu, then **Manage fabrics**.
   - In the list there, the new platform should be listed.
   - For example, if you shared it with Google Home, it lists **Google LLC**.
     ![image](/images/integrations/matter/matter_share-device-with-other-platform.png)

## Removing a device from a Matter controller

Follow these steps if you want to remove a device from a particular Matter controller.

1. Go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} and select **Devices**.
2. From the list of devices, select the device you want to remove from a controller.
3. In the **Device info** section, next to **Share device**, select the three dots {% icon "mdi:dots-vertical" %} menu. Then, select **Manage fabrics**.
4. From the list, remove the controller of interest.
   - If you want to remove Apple Home, also remove the Apple Keychain entry.
   ![image](/images/integrations/matter/matter-remove-from-network.png)
5. If you want to remove the device from Home Assistant itself, select the three dots {% icon "mdi:dots-vertical" %} menu and select **Delete**.

## About Matter device information

The device information section provides some diagnostic information of a device.

1. To view the device details, go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %} and select **Devices**.
2. From the list of devices, select the device you want to look at.

<p class='img'>
<img src='/images/integrations/matter/matter_device-info.png' alt='Matter device information'>
</p>

This section provides a bit more information on some of the categories:

**Network type**: Shows which network type the device belongs to. For example, Thread or Wi-Fi.

**Device type**: There are 4 device types:

- **End device**: End device that always keeps its radio on. Typically these devices are not battery-powered.
- **Sleepy end device**: non-routing end device. Normally sleeping, wakes on occasion to check for messages. Typically battery-powered.
- **Routing end device**: End device that always keeps its radio on and can route traffic for other, routing and non-routing end devices.
- **Bridge**

**Network name**: Name of the network the device joined when it was commissioned.

**IP addresses**: Typically more than one IPv6 address is shown: link local, unique local, and global unicast. In some cases a device also supports IPv4. In that case there will also be listed an IPv4 address here.

## Devices with several outlets

Some Matter devices, such as power strips and dual plugs, have several outlets.
Home Assistant shows each outlet as a separate [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) when one set of labels reported by the device gives every outlet a different name, such as Top and Bottom.
When the device cannot supply distinct names for all outlets from a single set of labels, Home Assistant groups the outlets on the main device.
This feature applies to plug-in outlets on devices connected directly to Home Assistant through Matter.

When Home Assistant can link a power or energy sensor to a single outlet, the sensor appears on that outlet's child device.
Sensors that measure the whole device or several outlets together stay on the main device.

You can rename each child device and assign it to its own {% term area %}.
By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.

## Talking through a Matter camera

Prerequisites:

- A [Matter camera](#matter-cameras) that supports two-way audio.
- Home Assistant opened over HTTPS. Browsers only allow microphone access over a secure connection.

To talk through the camera:

1. Go to {% my labs title="**Settings** > **System** > **Labs**" %} and turn on the **Two-way audio** preview feature.
2. Open the camera's live view and select **Start talking**.
3. If your browser asks for microphone access, allow it.
4. To stop, select **Stop talking**.

## Viewing your Matter network map

The network map is an interactive visualization of all your Matter devices and how they reach Home Assistant. It can help you find devices with a weak connection, or devices that are offline.

### Prerequisites

- Administrator rights in Home Assistant.
- The Matter Server app 9.2.0 or newer. If you run the Matter server yourself, you need version 1.4.0 or newer.

### To view your Matter network map

1. Go to {% my config_matter title="**Settings** > **Connectivity** > **Matter**" %}.
2. Under **My network**, select **Show map**.
   - The map shows Home Assistant in the middle, with your Matter devices around it. For what the shapes and lines mean, refer to [About the Matter network map](#about-the-matter-network-map).
   - The map updates by itself when your network changes.
   - If the map shows **No network topology data is available yet.**, Home Assistant has not received network details from your devices yet.
   - If the map shows **The connected Matter server does not support network topology.**, update the Matter Server app to 9.2.0 or newer. If you run the Matter server yourself, update it to version 1.4.0 or newer.
3. To see the details of a device or a connection, point to it or select it.
   - For a device, you see details such as its role, its network, whether it is online, its area, and when it was last seen.
   - For a connection, you see the network type and the signal strength, for each direction when it is available. For a connection that is only known from the routing table of a Thread device, you see its overall signal strength and **Learned from routing table** instead.
4. To open the page of a Matter device that is added to Home Assistant, select it on the map. Border routers, Wi-Fi access points, and unknown devices do not have a device page.
5. To find a device, enter its name, manufacturer, model, or node ID in the search field.
6. If the map seems outdated, select **Refresh topology** {% icon "mdi:refresh" %}.
   - Home Assistant then reads the network details from every online Matter device. This can take a few seconds.
   - Use it only when needed, because it sends a request to each of your devices.

### About the Matter network map

How Home Assistant reaches your Matter devices depends on the network they use:

- **Thread devices** through a Thread border router. The Thread devices form a mesh network, where routers pass messages on for other devices.
- **Wi-Fi devices** through a Wi-Fi access point.
- **Ethernet devices** through your wired network. The map shows these devices without a connection.

The legend on the map shows what each shape stands for. The colors below are those of the default theme:

- <iconify-icon inline icon="mdi:square-rounded" style="color: #009ac7" title="Blue square"></iconify-icon> (blue square) **Home Assistant**: the center of the map.
- <iconify-icon inline icon="mdi:square-rounded" style="color: #926bc7" title="Purple square"></iconify-icon> (purple square) **Border router**: a Thread border router that connects your Thread network to your home network.
- <iconify-icon inline icon="mdi:square-rounded" style="color: #ff9800" title="Orange square"></iconify-icon> (orange square) **Wi-Fi access point**: the access point that your Wi-Fi devices connect to.
- <iconify-icon inline icon="mdi:circle" style="color: #00bcd4" title="Cyan circle"></iconify-icon> (cyan circle) **Router**: a Thread device that can pass messages on for other devices. The router that leads the Thread network has an extra outline.
- <iconify-icon inline icon="mdi:circle" style="color: #009688" title="Teal circle"></iconify-icon> (teal circle) **End device**: a device that does not pass messages on for other devices.
- <iconify-icon inline icon="mdi:circle" style="color: #db4437" title="Red circle"></iconify-icon> (red circle) **Offline**: a device that is currently not reachable.
- <iconify-icon inline icon="mdi:circle" style="color: #bdbdbd" title="Gray circle"></iconify-icon> (gray circle) **Unknown devices**: Thread devices that your Matter devices see as neighbors, but that are not added to Home Assistant. For example, a device of another platform on the same Thread network. Some border routers can show up both as a border router and as an unknown device.

The lines between devices show how they connect, and how well they can reach each other:

- <iconify-icon inline icon="mdi:minus" style="color: #926bc7" title="Purple line"></iconify-icon> (purple line): a Thread connection.
- <iconify-icon inline icon="mdi:minus" style="color: #ff9800" title="Orange line"></iconify-icon> (orange line): a Wi-Fi connection.
- <iconify-icon inline icon="mdi:minus-thick" style="color: #9b9b9b" title="Thick line"></iconify-icon> (thick line): a thicker line means a stronger signal. The details of a connection show the signal as **Strong**, **Medium**, **Weak**, or **Unknown** when there is no measurement, together with the <abbr title="Link Quality Indicator">LQI</abbr> or <abbr title="Received Signal Strength Indicator">RSSI</abbr> value when it is available.
- <iconify-icon inline icon="tabler:line-dashed" style="color: #9b9b9b" title="Dashed line"></iconify-icon> (dashed line): the signal was only seen in one direction, it differs between the two directions, or one of the devices is offline or unknown.
- <iconify-icon inline icon="tabler:line-dotted" style="color: #9b9b9b" title="Dotted line"></iconify-icon> (dotted line): the connection is only known from the routing table of a Thread device. Its details show **Learned from routing table**.

A connection without any recent signal is not drawn. A device that has no known route to Home Assistant is shown without a connection.

## Importing a Thread network from a Matter border router

Some {% term "Thread border routers" %} are Matter devices themselves, like Wi-Fi routers with a built-in Thread border router that support Matter's Network Infrastructure Manager device type. They can share the credentials of their {% term Thread %} network with Home Assistant. Once Home Assistant has the credentials, you can use the network like any other Thread network in Home Assistant, for example as your [preferred network](/integrations/thread/#making-a-network-your-preferred-network).

When you add such a border router to Home Assistant, you can import its Thread network from its device page. Home Assistant does not read the credentials until you do.

### Prerequisites

- The border router is added to Home Assistant as a Matter device.
- The border router supports sharing its Thread network over Matter. This was introduced with Matter 1.4, and not every border router supports it. If the device page of your border router does not offer **Import Thread network**, it does not support it, or it has no Thread network yet.

### To import the Thread network of a Matter border router

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select the **Matter** integration, and open the device page of the border router.
2. In the **Device info** section, next to **Share device**, select the three dots {% icon "mdi:dots-vertical" %} menu. Then, select **Import Thread network**, and confirm with **Import**.
   - If you don't use the Thread integration yet, Home Assistant sets it up now.
   - If Home Assistant already has different credentials for this network that are at least as new, nothing is imported, and you get a message saying so.
3. To see the network, select **View Thread network** in the message that confirms the import, or go to {% my config_thread title="**Settings** > **Connectivity** > **Thread**" %}.
   - The **Network information** row on the network's card shows that Home Assistant has the credentials.

### Keeping an imported network up to date

After you have imported a network, Home Assistant keeps its credentials up to date. When a border router of that network changes the network's settings, for example its channel, Home Assistant reads the new credentials from the border router.

- This applies only to networks that you imported with **Import Thread network**. Home Assistant does not read the credentials of any other Thread network from your border routers.
- If Home Assistant already had the credentials of the network from somewhere else, for example from the OpenThread Border Router app, the import updates them once. Home Assistant then does not keep them up to date from the Matter border router.
- Some border routers do not report which Thread network they are on. Home Assistant keeps the credentials of their network up to date only until the Matter integration is reloaded, for example when Home Assistant restarts. To continue, select **Import Thread network** again.
- If reading the credentials fails, Home Assistant tries again a few times, and then every 15 minutes.

## Electric vehicle chargers (EVSE)

Home Assistant supports Matter electric vehicle chargers that implement the Energy EVSE cluster. Depending on the features the charger supports, the following entities are created:

- **Enable charging** (switch): Turns charging on or off. Charging is enabled up to the circuit capacity of the charger.
- **Charging status** (binary sensor): On when the vehicle is charging.
- **Plug state** (binary sensor): On when a vehicle is plugged in.
- **Charger supply state** (binary sensor): On when the charger is allowed to supply energy to the vehicle.
- **Fault state** (sensor): The current fault of the charger, or **OK** when there is none.
- **Circuit capacity** (sensor): The maximum current the circuit the charger is installed on can deliver.
- **Min charge current** and **Max charge current** (sensors): The charge current limits currently applied by the charger.
- **User max charge current** (sensor): The maximum charge current set by the user.
- **State of charge** (sensor): The battery level of the vehicle, if the charger can read it.
- **Session duration** (sensor): How long the current or last charging session has lasted. This entity is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
- **Session energy charged** (sensor): The energy delivered to the vehicle during the current or last charging session. It resets at the start of each session.
- **Mode** (select): The operating mode of the charger, such as manual or time-of-use, as offered by the device.

### Bidirectional charging (V2X)

Some chargers can also discharge the vehicle, to power the home (vehicle-to-home, V2H) or to export to the grid (vehicle-to-grid, V2G). When the charger supports this, the following entities are also created:

- **Enable discharging** (switch): Allows or stops discharging the vehicle. Discharging is allowed up to the circuit capacity of the charger.
- **Discharging status** (binary sensor): On when the vehicle is discharging.
- **Max discharge current** (sensor): The discharge current limit currently applied by the charger.
- **Session energy discharged** (sensor): The energy taken from the vehicle during the current or last session. It resets at the start of each session.

{% note %}
Matter has no command to stop only one direction. Turning off **Enable charging** or **Enable discharging** stops both charging and discharging. Turn the other switch back on to resume it.
{% endnote %}

Whether the vehicle actually discharges also depends on the vehicle, the charger settings, and your installation.

## Electricity tariffs

Some electricity meters can switch a load, such as a water heater, on and off with the tariff. If a Matter device reports this, Home Assistant creates a **Required auxiliary load state** sensor. It shows the state that the current tariff period requires for auxiliary load switch 1:

- **On**: The load should be on.
- **Off**: The load should be off.
- **No requirement**: The tariff doesn't require a state for the load.

The sensor is **Unknown** when the device doesn't report a required state for the current period.

You can use the sensor in automations, for example, to turn on a smart plug when the tariff requires the load to be on. The sensor is read-only: it can't control the switch of the meter, and it doesn't show whether the load is actually on.

## Thermostats

Some Matter thermostats can tell whether a room is occupied and use a different target temperature when nobody is there. If your thermostat supports this, you can set these temperatures in Home Assistant. Depending on whether the thermostat can heat, cool, or both, the following entities are created:

- **Unoccupied heating setpoint** (number): The temperature the thermostat heats to when the room is unoccupied.
- **Unoccupied cooling setpoint** (number): The temperature the thermostat cools to when the room is unoccupied.

The thermostat decides when to use these temperatures. Changing them doesn't change the target temperature of the thermostat's climate entity, which applies when the room is occupied.

The range you can choose from depends on the limits of your thermostat. If the thermostat can switch between heating and cooling automatically, the two temperatures must also stay a minimum distance apart. If you can't set the value you want, change the other temperature first.

## Matter OTA device updates

The Matter protocol supports OTA (Over-the-Air) software updates. But the OTA software update is an optional feature for Matter devices, so not all Matter devices implement it. Home Assistant creates an update entity for every Matter device which does support Matter updates.

The CSA operates a Distributed Compliance Ledger (DCL) which provides metadata for firmware updates. By default, the Matter update entities check the DCL every 12 hours for updates. If you want to force an update check, use the `homeassistant.update_entity` [action](/integrations/homeassistant/), with the update entity as the target. For example, Eve, Heiman, IKEA, insta, and Nanoleaf are using the DCL to provide updates. It is expected that in future, more and more firmware updates become available through the DCL.

<p class='img'>
<img src='/images/integrations/matter/matter_ota_message.png' alt='Matter device OTA update message'>
Notification of an OTA update for a Matter device
</p>

{% note %}
Home Assistant Matter updates currently don't work for Thread devices on a Thread network with (any) Apple border routers. Instead, you'll typically see a "Target node did not process the update file" error. Apple border routers don't forward the mDNS packets needed to discover the update provider on the Home Assistant end. The Apple Home ecosystem might offer updates from their end as an alternative (for example, for Eve devices).
{% endnote %}

## Showing messages on a Matter device

Some Matter devices with a screen, such as TVs, can show text messages. For each device that supports this, Home Assistant adds a **Messages** notify {% term entity %}. Use it in your automations to show alerts and reminders on a screen you are already looking at.

To show a message, use the [Send a notification message](/actions/notify.send_message/) action. The message has medium priority and is available for 60 seconds. It can be up to 256 characters long in plain English text. Accented letters, other scripts, and emoji count as more than one character.

Messages can't turn on a device. If your TV is off, a message may expire before you turn it on.

## Supported functionality

The **Matter** integration creates entities based on the device types and features each device supports. The following list highlights some of them and isn't complete.

### Covers

- **Window coverings and Matter 1.5 closures**
  - **Description**: Controls window coverings and Matter 1.5 closure devices, such as garage doors, gates, blinds, and roof windows. Depending on the device, you can open, close, and stop it, set its position, and tilt it.

### Selects

- **Night vision**
  - **Description**: Controls night vision on Matter cameras that support the night vision feature.
  - **Options**: **Off**, **On**, **Auto**

### Sensors

- **Battery quantity**
  - **Description**: Shows how many batteries the device uses, if the device reports it.

{% include integrations/actions.md %}

## Automate on a button press

You have a device that takes button presses as inputs (such as a Tuo Smart Button, VTM31SN dimmer by Inovelli, or the Matter Pushbutton Module by Innovation Matters) and now want to trigger an automation based on that button press. To learn how to create an automation triggered by a button press, refer to this [tutorial](/integrations/event/#automating-on-a-button-press).

## Automate on a doorbell ring

A Matter doorbell, including the button of an audio or video doorbell, creates a **Doorbell** {% term "event entity" %} with the [doorbell device class](/integrations/event/#device-class). Each time someone presses the doorbell button, the entity reports a **Ring** event.

A press reports a single **Ring** event, even on a doorbell that also detects long presses or multiple presses. The doorbell doesn't create a separate button entity for the same button.

To start an automation when the doorbell rings, use the [Doorbell rang](/triggers/doorbell.rang/) trigger and select the doorbell entity.

## Experiment with Matter using an ESP32 dev board

You do not yet have any Matter-compatible hardware but you do like to try it out or maybe create your own DIY Matter device? We have [prepared a page for you](https://nabucasa.github.io/matter-example-apps/) where you can easily flash Matter firmware to a supported ESP32 development board. We recommend the M5 Stamp C3 device running the Lighting app.

NOTE for Android users: You need to follow the instructions at the bottom of the page to add the test device to the Google developer console, otherwise {% term commissioning %} will fail. iOS users will not have this issue but they will get a prompt during {% term commissioning %} asking if you trust the development device.

1. Make sure you use Google Chrome or Microsoft Edge browser.
2. Open https://nabucasa.github.io/matter-example-apps/
3. Attach the ESP32 device using a USB cable.
4. Select the radio button next to the example you like to set up, in case of an M5 Stamp, click **Lighting app for M5STAMP C3**.
5. Select **Connect**.
6. In the popup dialog that appears, choose the correct serial device. This will usually be something like "cu-usbserial" or alike.
7. Click **Install Matter Lighting app example** and let it install the firmware on the device. This will take a few minutes.
8. Once the device is flashed with the Matter firmware, connect to the device again but this time choose **Logs & console**.
9. You are presented with a console interface where you see live logging of events. This is an interactive shell where you can type commands. For a list of all commands, type **matter help** and press enter.
10. To add the device, we need the QR code. In the console, type in `matter onboardingcodes ble` and copy/paste the URL into your browser.
11. Use the QR code to add the device using one of the above instructions on your phone, e.g. using the Home Assistant Companion app.

## Troubleshooting

### Downloading diagnostics

When you report an issue with a Matter device, you're usually asked for a diagnostics file. The Matter integration supports diagnostics at both the integration and device level.

To download integration-level diagnostics:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **Matter** integration card, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Download diagnostics**.

To download device-level diagnostics:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Matter** integration.
2. Select the device you want diagnostics for.
3. Select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Download diagnostics**.

The diagnostics file contains device attributes, cluster data, and network information with sensitive data redacted. For more general information, see [Download diagnostics](/docs/configuration/troubleshooting/#download-diagnostics).

### General recommendations

- Using Thread-based Matter devices in Home Assistant requires Home Assistant OS version 10 and above. Home Assistant OS with the Home Assistant Matter Server app is the supported path for using Matter with Home Assistant. Running Matter Server as a standalone Docker container is unsupported, but we provide [documentation](https://github.com/matter-js/matterjs-server/blob/main/docs/docker.md) including a description of the host and networking requirements.

- To use {% term Thread %} devices you will need a {% term Thread %} network with at least one Thread border router in your network nearby the {% term Thread %} device(s). Apple users, for example, need the Apple TV 4K or the HomePod Mini, while Google users need a Nest Hub (2nd Gen). Use the Thread integration in Home Assistant to diagnose your {% term Thread %} network(s).

- Start simple and work from there, keep your network simple and add for example an ESP32 test device. Once that works, move on to the next step or more devices.

- Realize that you are an early adopter, both on the hardware side and on the software (controller) side so you may run into compatibility issues or features that are still missing. Report any issues you may find and help out others if you find a workaround or tested a device.

- Make sure IPv6 (multicast) traffic travels freely from your network to the Home Assistant host. There is no requirement to have an IPv6-enabled internet connection or DHCPv6 server. However, IPv6 support has to be enabled on Home Assistant. Go to **{% my network title="Settings > System > Network" %}**, and make sure **IPv6** is set to **Automatic** or **static**, depending on your network setup. If you're unsure, use **Automatic**.

- For more detailed information on network configuration, refer to the [Matter server Docker documentation](https://github.com/matter-js/matterjs-server/blob/main/docs/docker.md).

### I get the message _You need to use the Home Assistant Companion app_

#### Symptom

When you add a new device, you select **Add device**, then **No. It’s new.** Instead of starting the setup, the dialog shows **You need to use the Home Assistant Companion app on your mobile phone to add Matter devices.**

#### Cause: Home Assistant is open in a browser

Adding a new Matter device only works in the Home Assistant Companion app. It is not available in the browser.

#### Remedy

Open the Home Assistant Companion app on your phone or tablet and add the device from there.

#### Cause: The app can't add Matter devices on your phone or tablet

You see this message in the Companion app, but your phone, tablet, or app version doesn't meet the requirements for adding Matter devices.

#### Remedy

Make sure the requirements listed in the [prerequisites](#prerequisites) are met. This includes meeting the minimum system requirements:

- **Android**:
  - Minimum version is 8.1. Recommended is version 12 or higher.
    - More issues have been reported by people using older Android versions.
  - Android Automotive is not supported.
  - Install the app from the Google Play Store. Versions of the app without Google Play services, such as the version from F-Droid, can't add Matter devices.
  - Make sure the Google Play Services are all up to date.
- **iPhone or iPad**:
  - Minimum version is iOS or iPadOS 16.4.
  - The Mac app can't add Matter devices. Use an iPhone or iPad instead.

### When trying to commission using Android, I get an error "Matter is unavailable"

Refer to the steps under [Troubleshooting the installation](#troubleshooting-the-installation).

### Android: stuck at "Checking network connectivity"

#### Symptom

You are trying to {% term commissioning commission %} a Matter device using an Android phone. During that process, you see the "Checking network connectivity" message and never get past that.

#### Remedy

1. Make sure the requirements listed in the [prerequisites](#prerequisites) are met.
2. This includes meeting the minimum system requirements for **Android**:

   - Minimum version is 8.1. Recommended is version 12 or higher.
     - More issues have been reported by people using older Android versions.
     - Use a regular, Google-account Android setup. No alternative Android versions.
     - Make sure the Google Play Services are all up to date.
3. If you are adding a {% term Thread %}-based Matter device, make sure the phone is in close range of the border router and your device.
4. If you are adding a Wi-Fi-based Matter device:
   - Matter devices often use the 2.4&nbsp;GHz frequency for Wi-Fi.
   - Make sure your phone is in the same 2.4&nbsp;GHz network where you want to operate your devices.

### Error "this device requires a border router"

#### Symptom

While trying to add a Matter device with your Home Assistant Companion app, you get the error "this device requires a border router".

#### Cause

To add a Matter device which is based on the {% term Thread %} radio protocol, you need a {% term "Thread border router" %} near the device and your phone needs to know the credentials of your (newly created) Thread network.

#### Remedy

Set up a {% term "Thread border router" %} and synchronize the credentials from Home Assistant to your Android device:

1. Follow the steps on [Turning Home Assistant into a Thread border router](/integrations/thread#turning-home-assistant-into-a-thread-border-router).
2. Make sure to Sync the Thread credentials as described in step 3.

### Error "Target node did not process the update file"

#### Symptom

You are trying to update a Matter over Thread device via Home Assistant and see the error "Target node did not process the update file".

#### Cause

Over-the-air (OTA) updates of Matter devices from Home Assistant are not supported with an Apple {% term "Thread border router" %}.

#### Remedy

- If you only have a {% term "Thread border router" %} from Apple, you cannot update the device from Home Assistant.
  - If you want to be able to use OTA updates on these devices, you could add another border router, for example by [turning Home Assistant into a Thread border router](/integrations/thread#turning-home-assistant-into-a-thread-border-router).

- If you have a mixture of Apple and other {% term "Thread border routers" %} such as the Home Assistant [OpenThread border router](/connectivity/thread/#openthread-border-routers), follow these steps:
  1. Power down all the Apple {% term "Thread border routers" %}.
  2. Wait at least 30 minutes.
  3. Try again to update the devices from Home Assistant.

### Unable to commission devices, it keeps giving errors or stops working randomly

#### Symptom

The initial {% term commissioning %} keeps failing, you experience issues with discovering devices, or devices become unavailable randomly.

#### Cause

- The Matter protocol relies on (local) IPv6 and <abbr title="multicast Domain Name System">mDNS</abbr> (multicast traffic) traveling freely in your network.
- Matter is designed for regular residential network setups and may not integrate well with enterprise networking solutions like <abbr title="virtual local area networks">VLANs</abbr>, Multicast filtering, and (malfunctioning) <abbr title="Internet Group Management Protocol i">IGMP</abbr> snooping.

#### Remedy

1. Make sure that Matter devices that use Wi-Fi (including {% term "Thread border router" %}) are on the same <abbr title="local area networks">VLANs</abbr>/<abbr title="virtual local area networks">VLAN</abbr> as Home Assistant.
2. Make sure that Matter devices that only use {% term Thread %} are joined to Thread networks for which there is at least one {% term "Thread border router" %} connected to the Home Assistant LAN.
3. Investigate your network topology.
   - For instance, a setting on your router or Wi-Fi access point to "optimize" multicast traffic can harm the (discovery) traffic from Matter devices. Keep this in mind when you experience issues trying to add or control Matter devices.
   - To avoid issues, try to keep your network topology as simple and flat as possible.

{% details "Commissioning times out on a host with more than one network interface" %}

### Symptom: Commissioning a Matter device fails after a long wait

Your Home Assistant host is connected to the same LAN through more than one network interface, for example Ethernet and Wi-Fi.
Commissioning a Matter device fails after a long wait, or devices that were added successfully become unavailable because their <abbr title="Certificate Authenticated Session Establishment">CASE</abbr> sessions time out.

#### Description

The Matter Server app sends its <abbr title="multicast Domain Name System">mDNS</abbr> and Matter traffic over one primary network interface. When several interfaces are connected to the same network, the app can pick a different interface than the one your Matter devices and the {% term "Thread border router" %} can reach.
The replies then never arrive.
The Matter Server app logs the interface it uses at startup: `Using 'INTERFACE_NAME' as primary network interface.`

#### Resolution

- If you use Home Assistant OS with the Matter Server app, connect the host to the network through a single interface. Go to {% my network title="**Settings** > **System** > **Network**" %}, select the interface you don't want to use, and set **IPv4** and **IPv6** to **Disabled**. Then restart the Matter Server app and check its log to confirm it uses the interface you expect.
- If you run the Matter Server in a container, set the primary interface with the `--primary-interface INTERFACE` command line option or the `PRIMARY_INTERFACE` environment variable, for example `eth0`. For details, refer to the [Matter Server Docker documentation](https://github.com/matter-js/matterjs-server/blob/main/docs/docker.md).

{% enddetails %}
