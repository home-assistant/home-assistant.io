---
title: "Using the Home Assistant Installer"
description: "Install the Home Assistant Installer on your computer. The installer sets up Home Assistant on your hardware, step by step."
---

The Home Assistant Installer (HAI) is an app for your computer. It sets up Home Assistant on your hardware, step by step. For example, it writes the {% term "Home Assistant Operating System" %} to the SD card of a Raspberry Pi. It downloads the latest version, checks its signature, and checks what it wrote to the drive. After the installation, <abbr title="Home Assistant Installer">HAI</abbr> finds your new Home Assistant on the network and opens it for you.

You only need <abbr title="Home Assistant Installer">HAI</abbr> to set up Home Assistant. Home Assistant itself doesn't depend on it.

## How installing Home Assistant with <abbr title="Home Assistant Installer">HAI</abbr> works

Installing Home Assistant with <abbr title="Home Assistant Installer">HAI</abbr> involves two systems: Your computer and the system that will run Home Assistant. Your computer runs <abbr title="Home Assistant Installer">HAI</abbr>. <abbr title="Home Assistant Installer">HAI</abbr> then installs Home Assistant on the other system. For example, your laptop runs <abbr title="Home Assistant Installer">HAI</abbr>, and a Raspberry Pi runs Home Assistant.

The system that runs Home Assistant stays on all the time, because Home Assistant controls your home around the clock. The {% term "Home Assistant Operating System" %} uses that entire system. <abbr title="Home Assistant Installer">HAI</abbr> erases its drive, so don't use a computer that you still need for other things. With a virtual machine, only the virtual machine is used, not the server or Mac that it runs on. To find out which hardware you can use, refer to [Systems you can run Home Assistant on](/installation/how-home-assistant-runs/#systems-you-can-run-home-assistant-on).

The installation has the following stages:

1. Install <abbr title="Home Assistant Installer">HAI</abbr> on your computer.
   - For the steps, refer to the section for your computer: [Windows](#windows), [macOS](#macos), or [Linux](#linux).
2. Prepare the system that will run Home Assistant.
   - For example, put the SD card of your Raspberry Pi in your computer, or make sure your Proxmox server is running.
   - For what you need, refer to the installation guide of your system. For example, [Raspberry Pi](/installation/raspberrypi/).
3. Start <abbr title="Home Assistant Installer">HAI</abbr> and follow its steps.
   - For the steps, refer to the section for your computer: [Windows](#windows), [macOS](#macos), or [Linux](#linux).
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> installs the {% term "Home Assistant Operating System" %} on your system. When Home Assistant is ready, <abbr title="Home Assistant Installer">HAI</abbr> finds it on your network, and you can open it.

## Where <abbr title="Home Assistant Installer">HAI</abbr> can install Home Assistant

<abbr title="Home Assistant Installer">HAI</abbr> installs the {% term "Home Assistant Operating System" %}. You can install it on the following hardware or virtual machines:

- **Raspberry Pi & other boards**: Single board computers, like a [Raspberry Pi](/installation/raspberrypi/) or an [ODROID](/installation/odroid/)
- **Mini PC or other computer**: A small computer, like an Intel NUC, or a PC that you no longer use
- **Home Assistant hardware**: Home Assistant Green, Yellow, or Blue
- **Proxmox server**: A virtual machine on your Proxmox virtualization server
- **Virtual machine**: A virtual machine in the free UTM app, on a Mac with Apple silicon

## Windows

## macOS

## Linux

On Linux, <abbr title="Home Assistant Installer">HAI</abbr> comes as an AppImage. An AppImage is a single file that you can start without installing it. The releases page also has `.deb` and `.rpm` packages, but this page describes the AppImage.

### Installing <abbr title="Home Assistant Installer">HAI</abbr> on Linux

Prerequisites:

- A computer with a 64-bit Intel or AMD processor and one of the following Linux distributions:
  - Ubuntu 22.04 or newer
  - Debian 12 or newer
  - A maintained Fedora release
- You're signed in to a desktop that can show password prompts, like the standard desktop of Ubuntu, Debian, or Fedora. <abbr title="Home Assistant Installer">HAI</abbr> asks for your password when it writes to a drive.
- An internet connection. <abbr title="Home Assistant Installer">HAI</abbr> looks up the latest version of the {% term "Home Assistant Operating System" %} on `version.home-assistant.io`, downloads it from GitHub, and checks its signature with Sigstore.

To install <abbr title="Home Assistant Installer">HAI</abbr> on Linux:

1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Under **Assets** of the newest release, download the file that ends in `_amd64.AppImage`.
3. Allow the file to run as a program.
   - In the **Files** app of Ubuntu, right-click the file, select **Properties**, and turn on **Executable as Program**.
   - Or open a terminal and enter the following command:

     ```bash
     chmod +x ~/Downloads/Home.Assistant.Installer_*_amd64.AppImage
     ```

   - Result: You can now double-click the file to start <abbr title="Home Assistant Installer">HAI</abbr>. You don't need to install anything else.

### Starting <abbr title="Home Assistant Installer">HAI</abbr> on Linux

Start <abbr title="Home Assistant Installer">HAI</abbr> when the system that will run Home Assistant is ready. For what to prepare, refer to [How installing Home Assistant with <abbr title="Home Assistant Installer">HAI</abbr> works](#how-installing-home-assistant-with-hai-works).

To start <abbr title="Home Assistant Installer">HAI</abbr> on Linux:

1. Double-click the `.AppImage` file that you downloaded.
   - Or open a terminal and enter `~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> opens on its welcome screen.
2. Select **Let's go** and follow the steps in <abbr title="Home Assistant Installer">HAI</abbr>.
   - Below **Let's go**, <abbr title="Home Assistant Installer">HAI</abbr> lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.

### Updating <abbr title="Home Assistant Installer">HAI</abbr> on Linux

When a new version of <abbr title="Home Assistant Installer">HAI</abbr> is available, <abbr title="Home Assistant Installer">HAI</abbr> shows a message at the top of its welcome screen: "A new version of the installer is available".

To update <abbr title="Home Assistant Installer">HAI</abbr> on Linux:

1. [Start <abbr title="Home Assistant Installer">HAI</abbr>](#starting-hai-on-linux).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> downloads the new version, checks its signature, replaces the `.AppImage` file, and restarts.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Installing <abbr title="Home Assistant Installer">HAI</abbr> on Linux](#installing-hai-on-linux).

### Removing <abbr title="Home Assistant Installer">HAI</abbr> from your Linux computer

After you've set up Home Assistant, you can remove <abbr title="Home Assistant Installer">HAI</abbr>. Your Home Assistant keeps working.

To remove <abbr title="Home Assistant Installer">HAI</abbr> from your Linux computer:

1. In the **Files** app, go to the folder where you saved the `.AppImage` file.
   - Unless you moved it, it's in your **Downloads** folder.
2. Right-click the file and select **Move to Trash**.
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> is removed. The Home Assistant images that it downloaded are already gone, because <abbr title="Home Assistant Installer">HAI</abbr> deletes them when it closes.

## Troubleshooting

{% details "Cannot reach version.home-assistant.io, GitHub, or Sigstore" %}

<abbr title="Home Assistant Installer">HAI</abbr> needs these services to download Home Assistant and check its signature. If it can't reach one of them, your computer's network is blocking the connection.

To resolve this, try the following steps:

1. Check that your computer is connected to the internet.
2. If you use a VPN, a firewall, or a DNS filter, make sure it allows `github.com`, `githubusercontent.com`, `home-assistant.io`, and `sigstore.dev`, including their subdomains.
   - To create a USB installer for a mini PC, also allow `alpinelinux.org`.
3. If your network has a sign-in page, for example in a hotel, sign in first.
4. In <abbr title="Home Assistant Installer">HAI</abbr>, try again.

{% enddetails %}

{% details "GitHub's request limit has been reached for this network" %}

GitHub limits how often a network can request release information. Wait the number of minutes that the message shows, then try again.

{% enddetails %}

{% details "The drive is in use" %}

The installation stops with the message "The drive is in use. Close any applications using it, then try again." Before it writes to the drive, <abbr title="Home Assistant Installer">HAI</abbr> needs to be the only app that uses the drive. Another app still has the drive open. For example, a **Files** window that shows the SD card.

To resolve this, try the following steps:

1. Close every **Files** window and every terminal that shows the drive.
2. Close other apps that work with drives. For example, **Disks** or Raspberry Pi Imager.
3. In <abbr title="Home Assistant Installer">HAI</abbr>, select **Try again**.

{% enddetails %}
