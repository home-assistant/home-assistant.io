---
title: "macOS"
description: "Run Home Assistant on your Mac, in a virtual machine."
installation_type: macos
---
On a Mac, Home Assistant runs in a virtual machine.
Your Mac keeps running macOS, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.
The Home Assistant Installer creates the virtual machine for you in UTM, a free app for virtual machines on macOS.

A virtual machine on your Mac only runs while your Mac is on and you're signed in.
This works well for trying Home Assistant.
For everyday use, a device that only runs Home Assistant, like [Home Assistant Green](/installation/green/) or a [Raspberry Pi](/installation/raspberrypi/), works better.

## Installing the Home Assistant Operating System with the Home Assistant Installer

Follow these sections in order.
At the end, Home Assistant runs in a virtual machine in UTM, and you can open it in your browser.

### Getting the Home Assistant Installer on your Mac

Prerequisites:

- A Mac with Apple silicon and macOS 14.5 or newer.

{% include installation/getting_installer_macos.md %}

### Setting up Home Assistant OS in UTM

Prerequisites:

- A Mac with Apple silicon, for example an M1 chip or later, and macOS 14.5 or newer.
  - To check which chip your Mac has, go to **Apple menu** {% icon "mdi:apple" %} > **About This Mac**.
- The Home Assistant Installer, started on your Mac. For the steps, refer to [Getting the Home Assistant Installer on your Mac](#getting-the-home-assistant-installer-on-your-mac).

You don't need to install UTM first. The installer checks for it and helps you get it.

If your Mac has an Intel processor, you can use it to install Home Assistant on another device with the Home Assistant Installer, for example on a [Raspberry Pi](/installation/raspberrypi/), a [mini PC](/installation/generic-x86-64/), or a [Proxmox server](/installation/proxmox/).

To set up Home Assistant OS in UTM, follow these steps:

1. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/macos/welcome.png)

2. On the **What would you like to install on?** screen, select **Virtual machine**.
   - On a Mac with an Intel processor, the option says "Needs a Mac with Apple silicon" and you can't select it.

   ![The What would you like to install on? screen with the Virtual machine option.](/images/installation/macos/path-selection.png)

3. If the installer shows **UTM is not installed**, install UTM:
   1. Select **Download UTM**.
      - Result: The UTM website opens in your browser.
   2. On the website, select **Download for Mac**, open the downloaded `.dmg` file, and drag **UTM** to the **Applications** folder.
   3. In the installer, select **I've installed UTM**.

   ![The Virtual machine setup screen with UTM is not installed, and the Download UTM and I've installed UTM buttons.](/images/installation/macos/01a-utm-not-installed.png)

4. When the installer shows **UTM is installed**, select **Allow control of UTM**.
   - Result: UTM opens, and macOS asks whether Home Assistant Installer may control UTM.

   ![The Virtual machine setup screen. It says UTM is installed, explains that the installer needs to control UTM, and shows the Allow control of UTM button. Next is unavailable.](/images/installation/macos/01-check.png)

5. In the macOS prompt, select **Allow**.
   - The installer needs this permission to create the virtual machine in UTM.
   - If you selected **Don't Allow**, refer to [The Home Assistant Installer is not allowed to control UTM](#symptom-the-home-assistant-installer-is-not-allowed-to-control-utm).
   - Result: The installer shows **Ready to create a Home Assistant virtual machine**.

   ![The Virtual machine setup screen. It says UTM is installed and Ready to create a Home Assistant virtual machine. Next is available.](/images/installation/macos/02-check-allowed.png)

6. Select **Next**.
7. On the **Configure virtual machine** screen, check the **Display name**, **CPU cores**, **Memory**, and **Disk size**, then select **Next**.
   - The defaults suit most homes: 4 CPU cores, 4 GB of memory, and a 32 GB disk. For what each setting means, refer to [Virtual machine settings](#virtual-machine-settings).

   ![The Configure virtual machine screen. The display name is Home Assistant, and the sliders are set to 4 CPU cores, 4 GB of memory, and a 32 GB disk.](/images/installation/macos/03-configure.png)

8. On the **Ready to install** screen, check your settings, then select **Install**.
   - The installer downloads the Home Assistant Operating System, creates the virtual machine in UTM, and starts it. Then it waits while Home Assistant installs. Allow up to 20 minutes, depending on your internet connection.
   - Keep the installer open until it shows **You're all set!**. If you select **Cancel** before the virtual machine is created, the installation stops, and you need to start over.
   - Result: The installer shows **You're all set!** and **Home Assistant is now running in UTM as "Home Assistant"**, with the address of Home Assistant.

   ![The Ready to install screen. It lists the virtual machine Home Assistant with 4 CPU cores and 4 GB of RAM, 32 GB of storage, and Home Assistant OS version 16.3.](/images/installation/macos/04-confirm.png)

   ![The Home Assistant Installer at step 1 of 5, downloading Home Assistant OS. A progress bar shows 0 of 419.4 MB.](/images/installation/macos/05-progress.png)

   ![The You're all set! screen. It says that Home Assistant is running in UTM, lists two next steps, and has a tip that the virtual machine keeps running after you close the installer.](/images/installation/macos/06-success.png)

### Accessing Home Assistant

When the installer shows **You're all set!**, open Home Assistant from there:

1. On the **You're all set!** screen, under **Next steps**, select the address of Home Assistant, for example `192.168.1.100`.
   - If you closed the installer, enter `http://homeassistant.local` in your browser instead. If that doesn't open, use the IP address of the virtual machine. In UTM, it shows under **Guest IP** in the details of the virtual machine.
   - Result: Home Assistant opens in your browser.

With the Home Assistant Operating System installed and accessible, you can continue with [onboarding](/getting-started/onboarding/).

The virtual machine keeps running after you close the installer.
To stop or start it later, open UTM.

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

## Virtual machine settings

The installer creates the virtual machine with the following settings:

- **Display name**: The name of the virtual machine in UTM. The default is `Home Assistant`. UTM can't have 2 virtual machines with the same name.
- **CPU cores**: The default is 4. Home Assistant needs at least 2.
- **Memory**: The default is 4 GB. Home Assistant needs at least 2 GB.
- **Disk size**: The default is 32 GB. Choose more if you plan to keep camera recordings or many backups.
- **Network**: The installer connects the virtual machine to your home network with a bridged network, on the network adapter your Mac uses for internet access. Other devices on your network can then reach Home Assistant.

## Troubleshooting

For problems that aren't specific to a Mac, refer to [Troubleshooting installation problems](/installation/troubleshooting/).

{% details "The Home Assistant Installer is not allowed to control UTM" %}

### Symptom: The Home Assistant Installer is not allowed to control UTM

The installer shows **Home Assistant Installer is not allowed to control UTM**.

#### Description

macOS only lets an app control another app after you allow it.
If you selected **Don't Allow** in the macOS prompt, the installer can't create the virtual machine.

#### Resolution

1. Go to **System Settings** > **Privacy & Security** > **Automation**.
2. Under **Home Assistant Installer**, turn on **UTM**.
3. In the installer, try again.

{% enddetails %}

{% details "The virtual machine doesn't get an address on your network" %}

### Symptom: The virtual machine doesn't get an address on your network

The installation fails, and the installer shows: "The virtual machine did not report an IPv4 address within 5 minutes. Check that it is running in UTM and connected to the network, then try again."
In UTM, the virtual machine is **Started**, but **Guest IP** is empty or shows only an address that starts with `fe80:`.

#### Description

Home Assistant is running in the virtual machine, but the virtual machine has no address on your home network.
An address that starts with `fe80:` is one the virtual machine gives itself. It doesn't come from your router.

The virtual machine uses a bridged network to get an address on your home network.
Bridging over Wi-Fi doesn't work on every network.
For details, refer to the [network settings in the UTM documentation](https://docs.getutm.app/settings-qemu/devices/network/network/).
If it doesn't work on yours, the virtual machine doesn't get an address, and you can't open Home Assistant.

#### Resolution

First, check that the virtual machine is running: open UTM and look at the status of the virtual machine.
If it's stopped, start it, then select **Try again** in the installer.

If the virtual machine is running but still has no address, the bridged network doesn't work on your network.
If your Mac can use a wired connection, connect it with an Ethernet cable, then run the installer again.

Otherwise, use a shared network.
With a shared network, the virtual machine shares the network connection of your Mac and always gets an address.

A shared network has the following limitations:

- Only your Mac can open Home Assistant. Other devices on your network, like your phone, can't reach it.
  With [Home Assistant Link](/link/), you can still open Home Assistant from your phone and other devices.
- Home Assistant can't discover devices on your home network. Discovery uses network broadcasts, which don't pass through the shared network. You can still add devices by their address, if their integration allows it.
- Features where other devices connect to Home Assistant, like HomeKit Bridge for the Apple Home app, might not work.

To use a shared network:

1. In UTM, stop the virtual machine: in the upper-right corner, select the stop icon {% icon "mdi:square" %}.
2. Select the virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
3. Go to the **Network** section.
4. In **Network Mode**, select **Shared Network**.
5. Select **Save**, then start the virtual machine: in the upper-right corner, select the play icon {% icon "mdi:play" %}.
6. In the details of the virtual machine, check the address under **Guest IP**, for example `192.168.64.2`.
7. In the browser of your Mac, go to `http://` followed by that address.
   - `http://homeassistant.local` might not work with a shared network.

With the Home Assistant Operating System installed and accessible, you can continue with [onboarding](/getting-started/onboarding/).

{% enddetails %}

{% details "UTM already has a virtual machine with this name" %}

### Symptom: UTM already has a virtual machine with this name

The installer shows **UTM already has a virtual machine named "Home Assistant"**.

#### Resolution

On the **Configure virtual machine** screen, enter another **Display name**.
Or, if you don't need the old virtual machine anymore, remove it in UTM first.

{% enddetails %}

{% include installation/troubleshooting_mac_local_network.md %}
