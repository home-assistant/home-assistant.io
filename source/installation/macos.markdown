---
title: "macOS"
description: "Run Home Assistant on your Mac, in a virtual machine."
installation_type: macos
---
On a Mac, Home Assistant runs in a virtual machine. Your Mac keeps running macOS, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.

A virtual machine on your Mac only runs while your Mac is on and you're signed in.
This works well for trying Home Assistant.
For everyday use, a device that only runs Home Assistant, like [Home Assistant Green](/installation/green/) or a [Raspberry Pi](/installation/raspberrypi/), works better.

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Prerequisites:

- A Mac with Apple silicon, for example an M1 chip or later.
  - To check which chip your Mac has, go to **Apple menu** {% icon "mdi:apple" %} > **About This Mac**.
- [UTM](https://mac.getutm.app/) on your Mac.
  - UTM is a free app for virtual machines on macOS. The paid version from the Mac App Store also works.

These steps are for Macs with Apple silicon.
If your Mac has an Intel processor, you can use it to install Home Assistant on another device with the [Home Assistant Installer](/installation/installer/), for example on a [Raspberry Pi](/installation/raspberrypi/), a [mini PC](/installation/generic-x86-64/), or a [Proxmox server](/installation/proxmox/).

### Download the appropriate image

- [UTM][qcow2_aarch64] (.qcow2.xz)

After downloading the image, decompress it to a `.qcow2` file.
For example, double-click the file in Finder.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and <abbr title="central processing unit">CPU</abbr> resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of <abbr title="random-access memory">RAM</abbr>
- Processors: 2 <abbr title="virtual CPUs">vCPUs</abbr>

To create the virtual machine, follow these steps:

#### Create the virtual machine

The following steps use the UTM wizard to create the virtual machine and import the Home Assistant disk image (`.qcow2`) that you downloaded and decompressed earlier.

1. Open UTM and select **Create a New Virtual Machine**.
   - If you already have virtual machines in UTM, select the plus button {% icon "mdi:plus" %} on the toolbar instead.
2. Select **Virtualize**.
   - Don't select **Emulate**. Home Assistant runs much slower in an emulated virtual machine.
3. Under **Custom**, select **Other**.
4. In the **Other** step, specify the following settings:
   - **Boot Device**: Select **Drive Image**.
   - **Import Disk Image**: Select **Browse**, then select the `.qcow2` file.
   - **UEFI Boot**: Keep the checkbox selected. Home Assistant requires <abbr title="Unified Extensible Firmware Interface">UEFI</abbr> to boot.
5. Select **Continue**.
6. In the **Hardware** step, specify the following settings:
   - **Memory**: Set to at least **2048 MiB**, which is 2 GB.
   - **CPU Cores**: Set to at least **2**.
7. Select **Continue**.
8. In the **Shared Directory** step, leave the directory empty and select **Continue**.
   - Home Assistant doesn't use a shared directory.
9. In the **Summary** step, specify the following settings:
   - **Name**: Enter `Home Assistant`.
   - **Open VM Settings**: Select the checkbox.
10. Select **Save**.
    - Result: UTM imports the disk image and opens the settings of the new virtual machine.

#### Configure network

1. In the settings of the virtual machine, go to the **Network** section.
2. In **Network Mode**, select **Bridged (Advanced)**.
3. In **Bridged Interface**, select the network adapter you use for internet access. Home Assistant uses this adapter to communicate with other devices on your network.
   - If your Mac has a wired connection, select your Ethernet adapter. A wired connection is the most reliable choice for a bridged network.
   - If your Mac only uses Wi-Fi, select your Wi-Fi adapter. On most Macs, this is `en0`. Bridging over Wi-Fi works on many networks, but not on all of them. If Home Assistant doesn't open after the first start, refer to [Home Assistant doesn't open at homeassistant.local](#symptom-home-assistant-doesnt-open-at-homeassistantlocal).
   - Don't select a <abbr title="virtual private network">VPN</abbr> adapter or **Thunderbolt Bridge**. The virtual machine can't connect to your network through them.
4. Select **Save**.

{% details "Increase the disk size (optional)" %}

#### Increase the disk size (optional)

The disk of the virtual machine is 32 GB.
If you plan to keep camera recordings or many backups, give the disk more space before you start the virtual machine.

1. Select the **Home Assistant** virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
2. Under **Drives**, select the drive that you imported.
3. Select **Resize…**, enter the new size, and confirm with **Resize**.
4. Select **Save**.

{% enddetails %}

### Start up your virtual machine

1. In UTM, select the **Home Assistant** virtual machine, then select **Run** {% icon "mdi:play" %} on the toolbar.
   - Result: The Home Assistant Operating System starts. On the first start, it downloads and installs Home Assistant. This can take up to 20 minutes.
2. In the browser of your Mac, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at `http://homeassistant` or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's <abbr title="Internet Protocol">IP</abbr> address). In UTM, the address shows under **Guest IP** in the details of the virtual machine.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[qcow2_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.qcow2.xz

## Troubleshooting

For problems that aren't specific to a Mac, refer to [Troubleshooting installation problems](/installation/troubleshooting/).

{% details "Home Assistant doesn't open at homeassistant.local" %}

### Symptom: Home Assistant doesn't open at homeassistant.local

You started the virtual machine for the first time, and both of the following are true:

- `http://homeassistant.local` doesn't open in the browser of your Mac, even after 20 minutes.
- In UTM, the details of the virtual machine show no **Guest IP**, or an address outside your home network.

#### Description

The virtual machine uses a bridged network to get an address on your home network.
Bridging over Wi-Fi doesn't work on every network.
If it doesn't work on yours, the virtual machine doesn't get an address, and you can't open Home Assistant.

#### Resolution

Use a shared network.
With a shared network, the virtual machine shares the network connection of your Mac and always gets an address.

A shared network has the following limitations:

- Only your Mac can open Home Assistant. Your phone, the Home Assistant Companion app, and other computers on your network can't reach it.
- Home Assistant can't discover devices on your home network. Discovery uses network broadcasts, which don't pass through the shared network. You can still add devices by their address, if their integration allows it.
- Features where other devices connect to Home Assistant, like HomeKit Bridge for the Apple Home app, might not work.

To use a shared network:

1. In UTM, stop the virtual machine.
2. Select the virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
3. Go to the **Network** section.
4. In **Network Mode**, select **Shared Network**.
5. Select **Save**, then start the virtual machine.
6. In the details of the virtual machine, check the address under **Guest IP**, for example `192.168.64.2`.
7. In the browser of your Mac, go to `http://` followed by that address.
   - `http://homeassistant.local` might not work with a shared network.

{% enddetails %}
