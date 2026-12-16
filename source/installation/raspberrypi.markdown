---
title: "Raspberry Pi"
description: "Install the Home Assistant Operating System on a Raspberry Pi with the Home Assistant Installer"
installation_type: raspberrypi
---
{% comment %}
Included section for this page is located under source/_includes/installation
{% endcomment %}

{% assign board = "Raspberry Pi" %}
{% assign installation_media = "SD card" %}

To install Home Assistant on your Raspberry Pi, you write the {% term "Home Assistant Operating System" %} to an SD card with the [Home Assistant Installer](/installation/installer/). Then you start your Raspberry Pi from that SD card.
This is the recommended way to install the Home Assistant Operating System.

If the installer doesn't work for you, refer to [Other ways to install the Home Assistant Operating System](#other-ways-to-install-the-home-assistant-operating-system).
To run Home Assistant next to other software instead, use [Home Assistant Container](#installing-home-assistant-container).
Home Assistant Container doesn't support apps.

## Suggested hardware

To install Home Assistant on a Raspberry Pi, you need the following hardware:

<div class="hardware-list">

- ![](/images/installation/hardware/raspberry-pi-5.svg)[Raspberry Pi 5](https://www.amazon.com/dp/B0CRSPKPNG) or [Raspberry Pi 4](https://www.amazon.com/dp/B07TC2BK1X) (make sure to choose a model with at least 2&nbsp;GB of RAM).
- ![](/images/installation/hardware/power-supply.svg)[Power supply](https://www.amazon.com/dp/B07TYQRXTK) for your Raspberry Pi.
- ![](/images/installation/hardware/sd-card.svg)[Micro SD Card](https://www.amazon.com/dp/B07G3GMRYF).
  - Ideally get one that is [Application Class 2](https://www.sdcard.org/developers/overview/application/index.html). Check for the label **A2** on the card. Application Class 2 cards perform better especially on small read and write operations and are better suited to host applications.
  - Make sure to use a card that provides at least 32&nbsp;GB.
- ![](/images/installation/hardware/card-reader.svg)SD Card reader. This is already part of most laptops, but you can purchase a [standalone USB adapter](https://www.amazon.com/dp/B0B9QZ4W4Y) if you don't have one. Any brand works.
- ![](/images/installation/hardware/ethernet-cable.svg)[Ethernet cable](https://www.amazon.com/dp/B00N2VISLW). An Ethernet connection is more reliable and highly recommended. Home Assistant can also work with Wi-Fi, which you can set up in the Home Assistant Installer.

</div>

{% note %}
Remember to ensure you're using an [appropriate power supply](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply) with your Raspberry Pi. Mobile chargers may not be suitable, since some are designed to only provide the full power with that manufacturer's handsets. USB ports on your computer also will not supply enough power and must not be used.
{% endnote %}

## Installing the Home Assistant Operating System with the Home Assistant Installer

Follow these sections in order. At the end, Home Assistant runs on your Raspberry Pi, and you can open it in your browser.

### Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="Raspberry Pi" %}

### Writing Home Assistant OS to your SD card

Prerequisites:

- The hardware listed under [Suggested hardware](#suggested-hardware).
- The Home Assistant Installer, started on your computer. For the steps, refer to [Getting the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).
- The password of an administrator account on your computer. The installer needs it to write the drive.

To write Home Assistant OS to your SD card with the Home Assistant Installer:

1. Insert the SD card into your computer.
   - The installer erases everything on the SD card when it writes Home Assistant OS. If the card has files that you want to keep, copy them first.
2. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/raspberrypi/01-welcome.png)

3. On the **What would you like to install on?** screen, select **Raspberry Pi & other boards**.

   ![The What would you like to install on? screen.](/images/installation/raspberrypi/02-path-selection.png)

4. On the **Select your device** screen, select your Raspberry Pi.

   ![The Select your device screen.](/images/installation/raspberrypi/03-device.png)

5. Under **Select your drive**, select your SD card.
   - On Windows, the installer first says that writing to a drive needs administrator access. Select **Restart as administrator**, then select **Yes** in the Windows prompt. The installer opens again on this step, with your choices kept.

     ![The Select your drive screen on Windows with the message that writing to a drive needs administrator access and the Restart as administrator button.](/images/installation/raspberrypi/04a-admin.png)

   - Check the size and name of the drive, so that you don't erase another drive.
   - If your SD card isn't listed, select **Refresh**.
   - Select **Next**.

   ![The Select your drive screen.](/images/installation/raspberrypi/04-drive.png)

6. Under **Set up Wi-Fi**, leave **Connect to Wi-Fi** turned off to use Ethernet.
   - Ethernet is recommended. For more information, refer to [How Home Assistant runs](/installation/how-home-assistant-runs/).
   - To use Wi-Fi instead, turn on **Connect to Wi-Fi** and enter the **Network name** and **Password**. Only WPA2 and WPA2/WPA3 networks with a password work. Open networks, WPA3-only networks, and hidden networks aren't supported.
   - Select **Next**.

   ![The Set up Wi-Fi screen.](/images/installation/raspberrypi/05-wifi.png)

7. On the **Ready to install** screen, check your selections, then select **Install**.

   ![The Ready to install screen.](/images/installation/raspberrypi/06-confirm.png)

8. In the **Erase drive and install?** dialog, select **Erase and install**.

   ![The Erase drive and install? dialog.](/images/installation/raspberrypi/07-erase-dialog.png)

   - On macOS and Linux, your computer asks for permission to write the drive. For what to select, refer to [Allowing the Home Assistant Installer to write to the drive](#allowing-the-home-assistant-installer-to-write-to-the-drive).
   - Result: The installer downloads Home Assistant OS, writes it to the SD card, and verifies what it wrote. Then it ejects the SD card.
   - If the installer says that your computer couldn't eject the drive, eject the SD card before you take it out.

   ![The installer downloading the Home Assistant image.](/images/installation/raspberrypi/08-progress.png)

9. Keep the installer open and continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

   ![The Almost there! screen.](/images/installation/raspberrypi/09-success.png)

#### Allowing the Home Assistant Installer to write to the drive

{% include installation/drive_write_prompts.md %}

### Starting up your Raspberry Pi

You do not need to install or configure another operating system on your Raspberry Pi first.

1. Insert the SD card into your Raspberry Pi.
2. Connect one end of an Ethernet cable to your Raspberry Pi and the other end to your router or a network switch. Use the same network as your computer, and make sure that network has internet access.
   - If you set up Wi-Fi in the installer, you can skip this step.
3. Connect the power supply to start up the device.
4. If you wrote the SD card with the Home Assistant Installer, select **Next** in it.
   - Result: The installer looks for your Raspberry Pi on the network. Keep the Raspberry Pi powered.

   ![The installer looking for the device on the network.](/images/installation/raspberrypi/10-setup.png)

5. Wait until Home Assistant has finished installing.
   - Allow about 20 minutes, depending on your internet connection. On its first start, Home Assistant OS downloads the latest version of Home Assistant.
   - If Home Assistant can't be reached after a few minutes, refer to [Home Assistant doesn't open after the Raspberry Pi starts](#symptom-home-assistant-doesnt-open-after-the-raspberry-pi-starts).

   ![The You're all set! screen with the Open Home Assistant button.](/images/installation/raspberrypi/11-done.png)

### Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="Raspberry Pi" %}

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

## Other ways to install the Home Assistant Operating System

The [Home Assistant Installer](/installation/installer/) is the recommended way to install the {% term "Home Assistant Operating System" %}.
If the installer doesn't run on your computer, or it can't write to your drive, write the Home Assistant Operating System with [Raspberry Pi Imager](#writing-home-assistant-os-with-raspberry-pi-imager) instead.

### Writing Home Assistant OS with Raspberry Pi Imager

If the Home Assistant Installer doesn't work for you, you can write Home Assistant OS to your SD card with Raspberry Pi Imager instead.

1. Download and install the Raspberry Pi Imager on your computer as described under [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/).
   - If Raspberry Pi Imager is not supported by your platform, refer to [Raspberry Pi Imager doesn't work on my computer](#symptom-raspberry-pi-imager-doesnt-work-on-my-computer).
   - If Raspberry Pi Imager is not supported by your platform, refer to [Raspberry Pi Imager doesn't work on my computer](#symptom-raspberry-pi-imager-doesnt-work-on-my-computer).
2. Open the Raspberry Pi Imager and select **OS**.

    ![Open Raspberry Pi Imager](/images/installation/rpi_imager_start.png)

3. Choose the operating system type:
   - Select **Other specific-purpose OS** > **Home automation** > **Home Assistant**.

    ![Choose the operating system type: Other specific-purpose OS](/images/installation/rpi-ha-1.webp)

4. Choose the Home Assistant OS that matches your hardware (RPi&nbsp;4 or RPi&nbsp;5).

    ![Choose the Home Assistant OS](/images/installation/rpi-ha-2.webp)

5. Choose the storage:
   1. Insert the SD card into the computer.
      - Raspberry Pi Imager erases everything on the SD card.
   2. Select your SD card.

    ![Select the storage](/images/installation/rpi-select-sd-card.png)

6. Write the installer onto the SD card:
   1. To start the process, select **Next**, then choose **Write**.
   2. Wait for the Home Assistant OS to be written to the SD card.

    ![Select write](/images/installation/rpi_choose_write.png)

7. Select **Finish** and eject the SD card.

Then continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

## Installing Home Assistant Container

The {% term "Home Assistant Operating System" %} is the recommended way to install Home Assistant.
You can also install Home Assistant with the {% term "Home Assistant Container" %} method.
To check the limitations and installation instructions, refer to [Home Assistant Container on Raspberry Pi](/installation/raspberrypi-other/).

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant OS to your SD card.

#### Resolution

1. Check [Troubleshooting installation problems](/installation/troubleshooting/) for the problem that you see.
2. If the installer still doesn't work, write Home Assistant OS to your SD card with Raspberry Pi Imager instead. For the steps, refer to [Writing Home Assistant OS with Raspberry Pi Imager](#writing-home-assistant-os-with-raspberry-pi-imager).

{% enddetails %}

{% details "The Raspberry Pi doesn't show up after you set up Wi-Fi" %}

### Symptom: The Raspberry Pi doesn't show up after you set up Wi-Fi

You set up Wi-Fi in the Home Assistant Installer. After you start the Raspberry Pi, the installer doesn't find it, and Home Assistant can't be reached after a few minutes.

#### Description

The Raspberry Pi can't join your Wi-Fi network. Often, the Wi-Fi password has a typo.
The network can also be of a type that isn't supported: an open network, a WPA3-only network, or a hidden network.

#### Resolution

1. Unplug the power of the Raspberry Pi.
2. Connect the Raspberry Pi to your router or a network switch with an Ethernet cable.
3. Plug the power back in.
   - Result: The Raspberry Pi starts and joins your network over Ethernet. The installer finds it.
4. If you want to use Wi-Fi, set it up later in Home Assistant, under {% my network title="**Settings** > **System** > **Network**" %}.

If you can't use Ethernet, write Home Assistant OS to your SD card again, and check the network name and password carefully. For the steps, refer to [Writing Home Assistant OS to your SD card](#writing-home-assistant-os-to-your-sd-card).

{% enddetails %}

{% details "Home Assistant doesn't open after the Raspberry Pi starts" %}

### Symptom: Home Assistant doesn't open after the Raspberry Pi starts

A few minutes after you started the Raspberry Pi, <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> doesn't open in the browser of your computer.

#### Resolution

1. Check how long the Raspberry Pi has been running.
   - On a Raspberry Pi 4 or 5, the first page of Home Assistant usually opens within a minute. Finishing the installation can take about 20 minutes.
2. If nothing opens after 5 minutes, Home Assistant OS might not have been written correctly. Write it to your SD card again, or try another SD card.
3. If that doesn't help, connect a monitor with HDMI to the Raspberry Pi, and check its console output.

{% enddetails %}

{% details "Raspberry Pi Imager doesn't work on my computer" %}

### Symptom: Raspberry Pi Imager doesn't work on my computer

Raspberry Pi Imager is not supported by your platform.

#### Resolution

Download the Home Assistant image and write it with another imaging tool, such as balenaEtcher:

1. Select the tab for your Raspberry Pi model and copy the URL:

   {% tabbed_block %}
   {% for variant in site.installation.types[page.installation_type].variants %}

   - title: {{ variant.name }}
     content: |

       {% raw %}```{% endraw %}text
       https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
       {% raw %}```{% endraw %}

   {% endfor %}
   {% endtabbed_block %}

2. Paste the URL into your browser to start the download.
3. Write the image to your SD card with your imaging tool.
4. Continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

{% enddetails %}
