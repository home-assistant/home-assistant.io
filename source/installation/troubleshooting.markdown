---
title: "Troubleshooting installation problems"
description: "Common installation problems and their solutions."
---

It can happen that you run into trouble while installing and onboarding Home Assistant. This page is here to help you solve the most common problems.

## Problems starting the Home Assistant Installer

{% details "Windows protected your PC" %}

### Symptom: Windows protected your PC

When you start the setup of the Home Assistant Installer, Microsoft Defender SmartScreen shows the message **Windows protected your PC**.

#### Description

SmartScreen warns about apps that it doesn't know well yet. This can happen with a new release of the installer.

#### Resolution

1. Check that you downloaded the setup with the [download link for Windows](/installer/download/windows) or from the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Select **More info**.
3. Check that the publisher is the Open Home Foundation.
4. Select **Run anyway**.

{% enddetails %}

{% details "Failed to install WebView2" %}

### Symptom: Failed to install WebView2

On Windows, the setup of the Home Assistant Installer stops with the message "Failed to install WebView2! The app can't run without it. Try restarting the installer." Before that, the setup can show "Error: Downloading WebView2 Failed".

#### Description

The installer needs Microsoft Edge WebView2 to show its window. Windows 10 and 11 usually have it. If WebView2 is missing, the setup downloads it from the internet. Without an internet connection, or when your network blocks the download, the setup can't install it.

#### Resolution

1. Check that your computer is connected to the internet.
2. Run the setup of the Home Assistant Installer again.
3. If it still doesn't work, install the Evergreen WebView2 Runtime from the [Microsoft WebView2 page](https://developer.microsoft.com/microsoft-edge/webview2/). Then run the setup again.

{% enddetails %}

## Problems downloading or writing Home Assistant

{% details "Cannot reach version.home-assistant.io, GitHub, or Sigstore" %}

### Symptom: Cannot reach version.home-assistant.io, GitHub, or Sigstore

The Home Assistant Installer shows a message that it can't reach `version.home-assistant.io`, GitHub, or Sigstore.

#### Description

The installer needs these services to download Home Assistant and check its signature. If it can't reach one of them, your computer's network is blocking the connection.

#### Resolution

To resolve this issue, try the following steps:

1. Check that your computer is connected to the internet.
2. If you use a VPN, a firewall, or a DNS filter, make sure it allows `github.com`, `githubusercontent.com`, `home-assistant.io`, and `sigstore.dev`, including their subdomains.
   - To create a USB installer for a mini PC, also allow `alpinelinux.org`.
3. If your network has a sign-in page, for example in a hotel, sign in first.
4. In the installer, try again.

{% enddetails %}

{% details "GitHub's request limit has been reached for this network" %}

### Symptom: GitHub's request limit has been reached for this network

The Home Assistant Installer shows the message that GitHub's request limit has been reached for this network.

#### Description

GitHub limits how often a network can request release information.

#### Resolution

Wait the number of minutes that the message shows, then try again.

{% enddetails %}

{% details "Not enough free space on this computer for the image" %}

### Symptom: Not enough free space on this computer for the image

The Home Assistant Installer stops with the message "Not enough free space on this computer for the image", followed by how much space it needs.

#### Description

The installer downloads Home Assistant to your computer before it writes the drive. Your computer's own drive doesn't have enough free space for the download.

#### Resolution

1. Free up the space that the message shows on your computer. For example, empty the trash or delete files that you no longer need.
2. In the installer, select **Try again**.

{% enddetails %}

{% details "The Home Assistant Installer doesn't list your drive" %}

### Symptom: The Home Assistant Installer doesn't list your drive

When you select your drive in the [Home Assistant Installer](/installation/installer/), your drive isn't in the list, or you can't select it. The installer shows one of the following messages:

- **No drives found**
- "Minimum … drive required", on the card of your drive
- "This drive can't be used. You need a drive of at least …"

#### Description

The installer only lists removable drives, such as SD cards and USB drives. It never lists the drive that your computer runs from. A drive that is smaller than your hardware needs is in the list, but you can't select it.

#### Resolution

To resolve this issue, try the following steps:

1. Check that the SD card or drive is fully inserted, or that the USB adapter is connected.
2. Select **Refresh**.
3. If the drive is too small, use a larger one. The message shows the minimum size.
   - For the recommended size, refer to the installation guide of your hardware. For example, [Raspberry Pi](/installation/raspberrypi/).
4. If the drive is still not listed, connect it to another USB port, or use another card reader.

{% enddetails %}

{% details "Writing the drive stops after a password prompt" %}

### Symptom: Writing the drive stops after a password prompt

On Linux or macOS, the Home Assistant Installer stops before it writes the drive. Under **Installation failed**, it shows one of the following messages:

- On Linux: "Authorization was canceled"
- On macOS: "Installation was canceled." or "Administrator access was denied"

#### Description

To write a drive, the installer needs administrator access. Your computer asks for it with a password prompt. If you cancel the prompt or enter a wrong password, the installer can't write the drive. Nothing has been written yet.

#### Resolution

1. In the installer, select **Try again**.
2. When your computer asks for a password, enter the password of an administrator account and confirm.
3. On macOS, if the message says that macOS blocked access to the drive, turn on access to removable volumes.
   - For the steps, refer to [macOS blocked access to the drive](#symptom-macos-blocked-access-to-the-drive).

{% enddetails %}

{% details "Writing to a drive on Windows needs administrator access" %}

### Symptom: Writing to a drive on Windows needs administrator access

On Windows, when you select your drive, the Home Assistant Installer shows the message "Writing to a drive on Windows needs administrator access." If you didn't allow the restart, it also shows "The installer wasn't restarted as administrator."

#### Description

To write a drive on Windows, the installer needs to run as administrator. It can restart itself as administrator. After the restart, it opens again on the same step, with your choices kept.

#### Resolution

1. Select **Restart as administrator**.
2. When Windows asks whether the app may make changes to your device, select **Yes**.
   - If you aren't signed in as an administrator, enter the password of an administrator account.

{% enddetails %}

{% details "The Home Assistant Installer doesn't ask for your password on Linux" %}

### Symptom: The Home Assistant Installer doesn't ask for your password on Linux

On Linux, the Home Assistant Installer stops before it writes the drive, without asking for your password. Under **Installation failed**, it shows a message that you're not authorized. For example, "Not authorized to access the device".

#### Description

On Linux, your desktop shows the password prompt with a polkit authentication agent. The standard desktops of Ubuntu, Debian, and Fedora include one. Some minimal desktops and window managers don't start one. Without an agent, the installer can't ask for your password, so it can't write the drive.

#### Resolution

1. Sign in to the standard desktop of your Linux distribution, then start the installer again.
2. If you use a minimal desktop, install and start a polkit authentication agent. For the steps, refer to the documentation of your Linux distribution.
3. In the installer, select **Try again**.

{% enddetails %}

{% details "macOS blocked access to the drive" %}

### Symptom: macOS blocked access to the drive

The installation stops with a message that macOS blocked access to the drive, and that this is the removable volumes privacy setting.

#### Description

You entered the right password, but macOS doesn't allow the Home Assistant Installer to access removable drives.

#### Resolution

1. Go to **System Settings** > **Privacy & Security** > **Files and Folders**.
2. Under **Home Assistant Installer**, turn on **Removable Volumes**.
3. In the installer, select **Try again**.

{% enddetails %}

{% details "Windows blocked writing to this drive" %}

### Symptom: Windows blocked writing to this drive

The installation stops with the message "Windows blocked writing to this drive. Security software or a policy, such as Controlled folder access, may be blocking the installer."

#### Description

Security software on your computer stopped the installer from writing the drive. On Windows, this can be the Controlled folder access feature of Windows Security, or another antivirus app.

#### Resolution

To resolve this issue, try the following steps:

1. Open **Windows Security** and go to **Virus & threat protection** > **Protection history**.
   - If it shows that the installer was blocked, allow it.
2. If you use Controlled folder access, allow the Home Assistant Installer through it.
3. If you use another antivirus app, allow the installer in that app.
4. In the installer, select **Try again**.

{% enddetails %}

{% details "The drive is in use" %}

### Symptom: The drive is in use

The installation stops with the message "The drive is in use. Close any applications using it, then try again."

#### Description

Before it writes to the drive, the Home Assistant Installer needs to be the only app that uses the drive. Another app still has the drive open. For example, a **Files** window that shows the SD card.

#### Resolution

To resolve this issue, try the following steps:

1. Close every **Files** window and every terminal that shows the drive.
2. Close other apps that work with drives. For example, **Disks** or Raspberry Pi Imager.
3. In the installer, select **Try again**.

{% enddetails %}

## Problems reaching Home Assistant

{% details "The Home Assistant Installer doesn't find your device" %}

### Symptom: The Home Assistant Installer doesn't find your device

After you start your device, the Home Assistant Installer stays on **Looking for your device on the network**, or it shows **Your device didn't show up**.

#### Description

After the installer has written the drive, it waits for Home Assistant to appear on your network. If your device doesn't show up, it might still be starting, or your computer might not be able to see it on the network. Home Assistant can still be installing on your device.

#### Resolution

To resolve this issue, try the following steps:

1. Check that your device is on and connected to your network.
   - If you set up Wi-Fi in the installer, check that the Wi-Fi name and password are correct. If you're not sure, connect the device with an Ethernet cable.
2. Check that your computer is on the same network as your device, not on a guest network or a VPN.
3. If the installer still doesn't find your device, select **Skip**.
   - Result: The installer shows how to open Home Assistant yourself. Home Assistant can take about 20 minutes to finish installing.
4. In your browser, open <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.
   - If that doesn't open, find the IP address of your device in your router, then open `http://X.X.X.X`. Replace `X.X.X.X` with the IP address.
   - For more help, refer to [Can't access Home Assistant in your browser](#symptom-cant-access-home-assistant-in-your-browser).

{% enddetails %}

{% details "Can't access Home Assistant in your browser" %}

### Symptom: Can't access Home Assistant in your browser

When trying to access Home Assistant in the browser, the browser shows the message “This site can’t be reached”.

#### Description

This means the browser can’t find your Home Assistant installation on the network.

#### Resolution

To resolve this issue, try the following steps:

1. Make sure your Home Assistant device is powered up (LEDs are on).
2. Make sure your Home Assistant installation is connected to the internet:
   - Make sure the Ethernet cable is plugged-in to both Home Assistant and to your router or switch.
   - Make sure your network has internet access.
     - During first startup, time will be synchronized. Ensure NTP is allowed in your network.
     - During first startup, Home Assistant completes the installation. It needs access to the following URLs:
       - version.home-assistant.io: to fetch new version information.
       - github.com: to update metadata of the Home Assistant app store.
       - ghcr.io: the GitHub container registry to fetch new Home Assistant updates.
3. Make sure the system on which you opened the browser to access Home Assistant is connected to the same network as Home Assistant.
   - For example, if the system your browser runs on is using Wi-Fi, make sure it is using the same Wi-Fi Home Assistant is connected to.
4. Make sure you typed the address correctly.
   - For Home Assistant Operating System, the typical URL is [http://homeassistant.local/](http://homeassistant.local/).
   - If Home Assistant does not open at that address, try [http://homeassistant.local:8123/](http://homeassistant.local:8123/). This can happen if another service, such as a reverse proxy, is already using port `80`.
   - If you are running an older Windows version or have a stricter network configuration, try [http://homeassistant/](http://homeassistant/) or [http://homeassistant:8123/](http://homeassistant:8123/) instead.
   - For Home Assistant Container, use the address shown in the installation guide, typically `http://<host>:8123`.
5. The system might still be starting up. Wait for a couple of minutes and refresh the page.
   - Refreshing might work differently depending on your browser. Look for the refresh {% icon "mdi:refresh" %} icon, or press CTRL+R or CTRL+SHIFT+R.
6. Check your router's web interface to see what IP address is assigned to your Home Assistant installation.
   - Enter this IP address directly into your browser. For Home Assistant Operating System, try `http://x.x.x.x` first, then `http://x.x.x.x:8123` if needed. For Home Assistant Container, use `http://x.x.x.x:8123`.
7. If you still can’t reach Home Assistant, connect keyboard and monitor to the device Home Assistant is running on to access the console and see where Home Assistant gets stuck.
   - If you are using a Home Assistant Green, follow these steps [to access the console](https://support.nabucasa.com/hc/articles/25153288092829).
   - If you are using a Home Assistant Yellow, follow these steps [to access the console from Windows](https://support.nabucasa.com/hc/articles/25454894609693), or [to access the console from Linux or macOS](https://support.nabucasa.com/hc/articles/25454972435357).
8. [Reach out to our community for help](/help/).

{% enddetails %}

{% include installation/troubleshooting_mac_local_network.md %}

## Problems during the first start

{% details "Error installing Home Assistant" %}

### Symptom: Error installing Home Assistant

When you open Home Assistant for the first time, the **Preparing Home Assistant** screen shows the message **Error installing Home Assistant**.

![Error installing Home Assistant during onboarding](/images/getting-started/error_installing_ha.png)

#### Resolution

1. Make sure your network has internet access.
     - During first startup, time will be synchronized. Ensure NTP is allowed in your network.
     - During first startup, Home Assistant completes the installation. It needs access to the following URLs:
       - version.home-assistant.io: to fetch new version information.
       - github.com: to update metadata of the Home Assistant app store.
       - ghcr.io: the GitHub container registry to fetch new Home Assistant updates.
2. After changing your network environment, wait a few minutes. Home Assistant will try to reconnect.
3. [Reach out to our community for help](/help/).

{% enddetails %}

{% details "Stuck at Preparing Home Assistant" %}

### Symptom: Stuck at Preparing Home Assistant

When you open Home Assistant for the first time, the **Preparing Home Assistant** screen doesn't move on.

#### Resolution

1. Select **Show details** to view the log files.
   - The log files might provide more information on the current status.
2. Make sure your network has internet access.
     - During first startup, time will be synchronized. Ensure NTP is allowed in your network.
     - During first startup, Home Assistant completes the installation. It needs access to the following URLs:
       - version.home-assistant.io: to fetch new version information.
       - github.com: to update metadata of the Home Assistant app store.
       - ghcr.io: the GitHub container registry to fetch new Home Assistant updates.
3. After changing your network environment, wait a few minutes. Home Assistant will try to reconnect.
4. [Reach out to our community for help](/help/).

{% enddetails %}
