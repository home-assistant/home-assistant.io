---
title: "Using the Home Assistant Installer"
description: "How to use the Home Assistant Installer to set up Home Assistant on your hardware, step by step."
---

You can use the Home Assistant Installer to install Home Assistant on the hardware or virtual machine of your choice.

The installation has two main steps:

1. [Prepare the hardware or virtual machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).
2. [Use and remove the Home Assistant Installer from your computer](#step-2-use-and-remove-the-home-assistant-installer).

## Step 1: Prepare the machine that will run Home Assistant

Before you start the Home Assistant Installer, prepare the hardware device or virtual machine that will run Home Assistant.

### Raspberry Pi

### ODROID

## Step 2: Use and remove the Home Assistant Installer

The Home Assistant Installer runs on your computer, not on the device that will run Home Assistant.
It's available for Windows, macOS, and Linux.
On each operating system, you download the installer, start it, and follow the steps in its window.
Those steps are the same on every operating system.
Only how you download, start, update, and remove the installer differs, and how it gets permission to write to the drive.

### Linux

On Linux, the Home Assistant Installer comes as an AppImage. An AppImage is a single file that you can start without installing it. The releases page also has `.deb` and `.rpm` packages, but this page describes the AppImage.

#### Downloading the Home Assistant Installer on Linux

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

#### Starting the Home Assistant Installer on Linux

Start the Home Assistant Installer when the system that will run Home Assistant is ready. For what to prepare, refer to [Step 1: Prepare the machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).

To start the Home Assistant Installer on Linux:

1. Double-click the `.AppImage` file that you downloaded.
   - Or open a terminal and enter `~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
   - Result: The installer opens on its welcome screen.
2. Select **Let's go** and follow the steps in the installer.
   - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.

#### Updating the Home Assistant Installer on Linux

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer on Linux:

1. [Start the Home Assistant Installer](#starting-the-home-assistant-installer-on-linux).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, replaces the `.AppImage` file, and restarts.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Downloading the Home Assistant Installer on Linux](#downloading-the-home-assistant-installer-on-linux).

#### Removing the Home Assistant Installer from your Linux computer

After you've set up Home Assistant, you can remove the Home Assistant Installer. Your Home Assistant keeps working.

To remove the Home Assistant Installer from your Linux computer:

1. In the **Files** app, go to the folder where you saved the `.AppImage` file.
   - Unless you moved it, it's in your **Downloads** folder.
2. Right-click the file and select **Move to Trash**.
   - Result: The installer is removed. The Home Assistant images that it downloaded are already gone, because the installer deletes them when it closes.

### macOS

### Windows

## Troubleshooting

{% details "Cannot reach version.home-assistant.io, GitHub release information, or Sigstore" %}

The Home Assistant Installer needs these services to download Home Assistant and check its signature. If it can't reach one of them, your computer's network is blocking the connection.

To resolve this, try the following steps:

1. Check that your computer is connected to the internet.
2. If you use a VPN, a firewall, or a DNS filter, make sure it allows `github.com`, `githubusercontent.com`, `home-assistant.io`, and `sigstore.dev`, including their subdomains.
   - To create a USB installer for a mini PC, also allow `alpinelinux.org`.
3. If your network has a sign-in page, for example in a hotel, sign in first.
4. In the installer, try again.

{% enddetails %}

{% details "GitHub's request limit has been reached for this network" %}

GitHub limits how often a network can request release information. Wait the number of minutes that the message shows, then try again.

{% enddetails %}

{% details "The drive is in use" %}

The installation stops with the message "The drive is in use. Close any applications using it, then try again." Before it writes to the drive, the Home Assistant Installer needs to be the only app that uses the drive. Another app still has the drive open. For example, a **Files** window that shows the SD card.

To resolve this, try the following steps:

1. Close every **Files** window and every terminal that shows the drive.
2. Close other apps that work with drives. For example, **Disks** or Raspberry Pi Imager.
3. In the installer, select **Try again**.

{% enddetails %}