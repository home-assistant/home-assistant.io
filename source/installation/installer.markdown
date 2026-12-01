---
title: "Using the Home Assistant Installer"
description: "Install the Home Assistant Installer on your computer. The installer sets up Home Assistant on your hardware, step by step."
---

The Home Assistant Installer is an app for your computer. It sets up Home Assistant on your hardware, step by step. For example, it writes the {% term "Home Assistant Operating System" %} to the SD card of a Raspberry Pi. It downloads the latest version, checks its signature, and checks what it wrote to the drive. When it's done, the installer finds your new Home Assistant on the network and opens it for you.

You only need the installer to set up Home Assistant. Home Assistant itself doesn't depend on it.

## What the Home Assistant Installer can set up

The Home Assistant Installer guides you through setting up the {% term "Home Assistant Operating System" %} on the following hardware or virtual machines:

- **Raspberry Pi & other boards**: Single board computers, like a [Raspberry Pi](/installation/raspberrypi/) or an [ODROID](/installation/odroid/)
- **Mini PC or other computer**: A small computer, like an Intel NUC, or a PC that you no longer use
- **Home Assistant hardware**: Reinstall Home Assistant on Home Assistant Green, Yellow, or Blue
- **Proxmox server**: A virtual machine on your Proxmox virtualization server
- **Virtual machine**: A virtual machine in the free UTM app, on a Mac with Apple silicon

## How the Home Assistant Installer works

Setting up Home Assistant with the Home Assistant Installer involves two systems: Your computer and the system that will run Home Assistant. Your computer runs the installer. The installer then sets up Home Assistant on the other system. For example, your laptop runs the installer, and a Raspberry Pi runs Home Assistant.

The system that runs Home Assistant stays on all the time, because Home Assistant controls your home around the clock. The {% term "Home Assistant Operating System" %} uses that entire system. The installer erases its drive, so don't use a computer that you still need for other things. With a virtual machine, only the virtual machine is used, not the server or Mac that it runs on. To find out which hardware you can use, refer to [What the Home Assistant Installer can set up](#what-the-home-assistant-installer-can-set-up).

The installation has the following stages:

1. Prepare the system that will run Home Assistant.
   - For example, put the SD card of your Raspberry Pi in your computer, or make sure your Proxmox server is running.
   - For what you need, refer to the installation guide of your system. For example, [Raspberry Pi](/installation/raspberrypi/).
2. Get the Home Assistant Installer on your computer, start it, and follow its steps.
   - For the steps, refer to the section for your computer: [Windows](#windows), [macOS](#macos), or [Linux](#linux).
   - Result: The installer sets up the {% term "Home Assistant Operating System" %} on your system. When Home Assistant is ready, the installer finds it on your network, and you can open it.

## Windows

## macOS

## Linux

On Linux, the Home Assistant Installer comes as an AppImage. An AppImage is a single file that you can start without installing it. The releases page also has `.deb` and `.rpm` packages, but this page describes the AppImage.

### Downloading the Home Assistant Installer on Linux

Prerequisites:

- A computer with a 64-bit Intel or AMD processor and one of the following Linux distributions:
  - Ubuntu 22.04 or newer
  - Debian 12 or newer
  - A maintained Fedora release
- You're signed in to a desktop that can show password prompts, like the standard desktop of Ubuntu, Debian, or Fedora. The installer asks for your password when it writes to a drive.
- An internet connection. The installer looks up the latest version of the {% term "Home Assistant Operating System" %} on `version.home-assistant.io`, downloads it from GitHub, and checks its signature with Sigstore.

To download the Home Assistant Installer on Linux:

1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Under **Assets** of the newest release, download the file that ends in `_amd64.AppImage`.
3. Allow the file to run as a program.
   - In the **Files** app of Ubuntu, right-click the file, select **Properties**, and turn on **Executable as Program**.
   - Or open a terminal and enter the following command:

     ```bash
     chmod +x ~/Downloads/Home.Assistant.Installer_*_amd64.AppImage
     ```

   - Result: You can now double-click the file to start the installer. You don't need to install anything else.

### Starting the Home Assistant Installer on Linux

Start the Home Assistant Installer when the system that will run Home Assistant is ready. For what to prepare, refer to [How the Home Assistant Installer works](#how-the-home-assistant-installer-works).

To start the Home Assistant Installer on Linux:

1. Double-click the `.AppImage` file that you downloaded.
   - Or open a terminal and enter `~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
   - Result: The installer opens on its welcome screen.
2. Select **Let's go** and follow the steps in the installer.
   - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.

### Updating the Home Assistant Installer on Linux

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer on Linux:

1. [Start the Home Assistant Installer](#starting-the-home-assistant-installer-on-linux).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, replaces the `.AppImage` file, and restarts.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Downloading the Home Assistant Installer on Linux](#downloading-the-home-assistant-installer-on-linux).

### Removing the Home Assistant Installer from your Linux computer

After you've set up Home Assistant, you can remove the Home Assistant Installer. Your Home Assistant keeps working.

To remove the Home Assistant Installer from your Linux computer:

1. In the **Files** app, go to the folder where you saved the `.AppImage` file.
   - Unless you moved it, it's in your **Downloads** folder.
2. Right-click the file and select **Move to Trash**.
   - Result: The installer is removed. The Home Assistant images that it downloaded are already gone, because the installer deletes them when it closes.

## Troubleshooting

For problems with the Home Assistant Installer, refer to [Troubleshooting installation problems](/installation/troubleshooting/). For example, that page helps when the installer doesn't list your drive or can't download Home Assistant.
