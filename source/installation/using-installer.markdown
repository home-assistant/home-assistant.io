---
title: "Using the Home Assistant Installer"
description: "How to use the Home Assistant Installer to set up Home Assistant on your hardware, step by step."
---

You can use the Home Assistant Installer to install Home Assistant on the hardware or virtual machine of your choice.

The installation has four main steps:

1. [Prepare the hardware or virtual machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).
2. [Download and start the Home Assistant Installer on your computer](#step-2-download-and-start-the-home-assistant-installer).
3. [Run the Home Assistant Installer](#step-3-install-home-assistant-on-your-machine).
4. [Remove the Home Assistant Installer from your computer](#step-4-remove-the-home-assistant-installer-from-your-computer).

## Step 1: Prepare the machine that will run Home Assistant

Before you start the Home Assistant Installer, prepare the hardware device or virtual machine that will run Home Assistant.

### Raspberry Pi

### ODROID



### Proxmox VE server

If you have a Proxmox VE server, you can run Home Assistant in a virtual machine on that server.
The {% term "Home Assistant Operating System" %} runs in the virtual machine, next to the other virtual machines and containers on your server.

You don't need to download an image or create the virtual machine yourself.
The Home Assistant Installer connects to your Proxmox server, uploads the Home Assistant Operating System image, and creates and starts the virtual machine for you.
The installer runs on your computer, not on the Proxmox server.

#### Preparing your Proxmox VE server

Prerequisites:

- Proxmox VE 8.4.1 or later.
  Older versions can't import a disk image through the Proxmox API, so the installer stops with a message to upgrade.
- A computer that can open the Proxmox web interface.
  The installer connects to the same address, for example `https://192.168.1.100:8006`.
- The username and password of a Proxmox account that can create virtual machines and change storage settings.
  For example, the default administrator account `root@pam`.
  To use another account, refer to [Using a Proxmox account other than root](/installation/proxmox/#using-a-proxmox-account-other-than-root).
  - If the account uses two-factor authentication, you also need a code from your authenticator app. The installer only supports authenticator app (TOTP) codes. The installer doesn't support security keys, WebAuthn, Yubico OTP, or recovery codes.
- A Proxmox node that is online and has at least 2 CPU cores.
  By default, the installer gives the virtual machine 4 CPU cores and 4 GB of memory. You can lower this to 2 CPU cores and 2 GB of memory. You can't assign more cores than the node has.
- Storage on the node for the disk of the virtual machine, with at least 32 GB of free space.
  This storage needs the disk image content type. On a new Proxmox server, this is `local-lvm` or `local-zfs`.
- Storage on the node for the upload of the Home Assistant image.
  The installer uploads the image to a directory storage with the import content type. On a new Proxmox server, this is `local`.
- A network bridge on the node that connects the virtual machine to your home network. A new Proxmox server has one, called `vmbr0`.

To prepare your Proxmox VE server:

1. In your browser, sign in to the Proxmox web interface.
2. Check the version of Proxmox VE.
   - The version shows at the top of the web interface, next to **Virtual Environment**.
   - If the version is older than 8.4.1, upgrade Proxmox VE first.
3. Go to **Datacenter** > **Storage** and check the **Content** column.
   - One storage needs **Disk image**. On a new Proxmox server, `local-lvm` or `local-zfs` has it.
4. Enable the import content type on a directory storage.
   - On a new Proxmox server, the import content type is usually not enabled yet.
   - Select the storage, for example `local`, then select **Edit**.
   - Under **Content**, select **Import**. Keep the other content types selected.
   - Select **OK**.
   - Or skip this step. If no storage has the import content type, the installer offers to enable it for you during the installation.
   - Result: Your Proxmox VE server is ready. Next, [use the Home Assistant Installer](#step-2-download-and-start-the-home-assistant-installer).

{% note %}
The import content type applies to your entire Proxmox cluster and stays enabled after the installation, also when the installer enabled it for you.
If nothing else on your Proxmox server needs it, you can deselect **Import** on the storage after the installation.
{% endnote %}

## Step 2: Download and start the Home Assistant Installer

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

#### Updating the Home Assistant Installer on Linux

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer on Linux:

1. [Start the Home Assistant Installer](#starting-the-home-assistant-installer-on-linux).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, replaces the `.AppImage` file, and restarts.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Downloading the Home Assistant Installer on Linux](#downloading-the-home-assistant-installer-on-linux).

#### Starting the Home Assistant Installer on Linux

Start the Home Assistant Installer when the system that will run Home Assistant is ready. For what to prepare, refer to [Step 1: Prepare the machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).

To start the Home Assistant Installer on Linux:

1. Double-click the `.AppImage` file that you downloaded.
   - Or open a terminal and enter `~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
   - Result: The installer opens on its welcome screen.
2. Select **Let's go** and follow the steps in the installer.
   - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.

### macOS

### Windows

On Windows, the Home Assistant Installer comes as a setup file (`.exe`).

#### Adding the Home Assistant Installer to your Windows computer

Prerequisites:

- A computer with Windows 10 or 11 and a 64-bit Intel or AMD processor.
- The password of an administrator account on the computer. The installer needs administrator access when it writes to a drive.
- An internet connection. The setup downloads Microsoft Edge WebView2 if your computer doesn't have it yet. The installer looks up the latest version of the {% term "Home Assistant Operating System" %} on `version.home-assistant.io`, downloads it from GitHub, and checks its signature with Sigstore.

To add the Home Assistant Installer to your Windows computer:

1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Under **Assets** of the newest release, download the file that ends in `_x64-setup.exe`.
3. Double-click the downloaded `.exe` file.
   - If Smart App Control blocks the run, go to **Settings** > **Privacy & security** > **Windows Security** > **App & browser control**, select **Smart App Control settings** and turn it **Off**.
   - If Windows shows **Windows protected your PC**, select **More info**, then **Run anyway**.
   - Result: The setup of the Home Assistant Installer opens on its welcome screen. The setup adds the installer for your user account only, so it doesn't ask for an administrator password.
4. Select **Next**.
5. Keep the suggested folder and select **Install**.
   - If your computer doesn't have Microsoft Edge WebView2 yet, the setup downloads and installs it first.
6. When the setup shows **Installation Complete**, select **Next**.
7. On the last screen, select **Finish**.
   - To start the installer right away, keep **Run Home Assistant Installer** selected.
   - To add a shortcut to your desktop, select **Create desktop shortcut** first.
   - Result: The Home Assistant Installer is in your **Start** menu.

#### Starting the Home Assistant Installer on Windows

Start the Home Assistant Installer when the system that will run Home Assistant is ready. For what to prepare, refer to [Step 1: Prepare the machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).

To start the Home Assistant Installer on Windows:

1. Open the **Start** menu and select **Home Assistant Installer**.
   - Result: The installer opens on its welcome screen.
2. Select **Let's go** and follow the steps in the installer.
   - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.
   - If you select a drive to write to: 
     - The installer asks to restart as administrator. Select **Restart as administrator**, then select **Yes** when Windows asks whether the app may make changes to your device. The installer opens again on the same step, with your choices kept.
     - After the installer has written the drive, Windows might offer to format it. Select **Cancel**.

#### Updating the Home Assistant Installer on Windows

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer on Windows:

1. [Start the Home Assistant Installer](#starting-the-home-assistant-installer-on-windows).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, and closes. A setup window shows the progress of the update, then the installer starts again. You don't need to select anything.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Adding the Home Assistant Installer to your Windows computer](#adding-the-home-assistant-installer-to-your-windows-computer).

## Step 3: Install Home Assistant on your machine

To install Home Assistant on your hardware or virtual machine, you need to run the Home Assistant Installer. For the steps, select the section below that matches your machine.

### Raspberry Pi

### ODROID

### Proxmox VE server

## Step 4: Remove the Home Assistant Installer from your computer

After you've set up Home Assistant, you can remove the Home Assistant Installer. Your Home Assistant keeps working.

### Removing the Home Assistant Installer on Linux

After you've set up Home Assistant, you can remove the Home Assistant Installer. Your Home Assistant keeps working.

To remove the Home Assistant Installer from your Linux computer:

1. In the **Files** app, go to the folder where you saved the `.AppImage` file.
   - Unless you moved it, it's in your **Downloads** folder.
2. Right-click the file and select **Move to Trash**.
   - Result: The installer is removed. The Home Assistant images that it downloaded are already gone, because the installer deletes them when it closes.

### Removing the Home Assistant Installer on Windows

To remove the Home Assistant Installer from your Windows computer:

1. Go to **Settings** > **Apps** > **Installed apps**.
2. Next to **Home Assistant Installer**, select the three dots {% icon "mdi:dots-horizontal" %} > **Uninstall**, and confirm with **Uninstall**.
   - On Windows 10, go to **Settings** > **Apps** > **Apps & features** instead. Select **Home Assistant Installer**, then select **Uninstall** twice.
   - Result: The uninstall window of the Home Assistant Installer opens.
3. Select **Uninstall**.
   - To also remove the settings of the installer, select **Delete the application data** first.
   - Result: The installer is removed.

On Windows, the Home Assistant Installer comes as a setup file (`.exe`).

#### Adding the Home Assistant Installer to your Windows computer

Prerequisites:

- A computer with Windows 10 or 11 and a 64-bit Intel or AMD processor.
- The password of an administrator account on the computer. The installer needs administrator access when it writes to a drive.
- An internet connection. The setup downloads Microsoft Edge WebView2 if your computer doesn't have it yet. The installer looks up the latest version of the {% term "Home Assistant Operating System" %} on `version.home-assistant.io`, downloads it from GitHub, and checks its signature with Sigstore.

To add the Home Assistant Installer to your Windows computer:

1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Under **Assets** of the newest release, download the file that ends in `_x64-setup.exe`.
3. Double-click the downloaded `.exe` file.
   - If Smart App Control blocks the run, go to **Settings** > **Privacy & security** > **Windows Security** > **App & browser control**, select **Smart App Control settings** and turn it **Off**.
   - If Windows shows **Windows protected your PC**, select **More info**, then **Run anyway**.
   - Result: The setup of the Home Assistant Installer opens on its welcome screen. The setup adds the installer for your user account only, so it doesn't ask for an administrator password.
4. Select **Next**.
5. Keep the suggested folder and select **Install**.
   - If your computer doesn't have Microsoft Edge WebView2 yet, the setup downloads and installs it first.
6. When the setup shows **Installation Complete**, select **Next**.
7. On the last screen, select **Finish**.
   - To start the installer right away, keep **Run Home Assistant Installer** selected.
   - To add a shortcut to your desktop, select **Create desktop shortcut** first.
   - Result: The Home Assistant Installer is in your **Start** menu.

#### Starting the Home Assistant Installer on Windows

Start the Home Assistant Installer when the system that will run Home Assistant is ready. For what to prepare, refer to [Step 1: Prepare the machine that will run Home Assistant](#step-1-prepare-the-machine-that-will-run-home-assistant).

To start the Home Assistant Installer on Windows:

1. Open the **Start** menu and select **Home Assistant Installer**.
   - Result: The installer opens on its welcome screen.
2. Select **Let's go** and follow the steps in the installer.
   - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.
   - If you select a drive to write to: 
     - The installer asks to restart as administrator. Select **Restart as administrator**, then select **Yes** when Windows asks whether the app may make changes to your device. The installer opens again on the same step, with your choices kept.
     - After the installer has written the drive, Windows might offer to format it. Select **Cancel**.

#### Updating the Home Assistant Installer on Windows

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer on Windows:

1. [Start the Home Assistant Installer](#starting-the-home-assistant-installer-on-windows).
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, and closes. A setup window shows the progress of the update, then the installer starts again. You don't need to select anything.
   - Troubleshooting: If the update can't be installed, download the new version as described in [Adding the Home Assistant Installer to your Windows computer](#adding-the-home-assistant-installer-to-your-windows-computer).

#### Removing the Home Assistant Installer from your Windows computer

After you've set up Home Assistant, you can remove the Home Assistant Installer. Your Home Assistant keeps working.

To remove the Home Assistant Installer from your Windows computer:

1. Go to **Settings** > **Apps** > **Installed apps**.
2. Next to **Home Assistant Installer**, select the three dots {% icon "mdi:dots-horizontal" %} > **Uninstall**, and confirm with **Uninstall**.
   - On Windows 10, go to **Settings** > **Apps** > **Apps & features** instead. Select **Home Assistant Installer**, then select **Uninstall** twice.
   - Result: The uninstall window of the Home Assistant Installer opens.
3. Select **Uninstall**.
   - To also remove the settings of the installer, select **Delete the application data** first.
   - Result: The installer is removed.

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