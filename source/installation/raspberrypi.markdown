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

We will need a few things to get started with installing Home Assistant.

- [Raspberry Pi 5](https://www.amazon.com/dp/B0CRSPKPNG) or [Raspberry Pi 4](https://www.amazon.com/dp/B07TC2BK1X) with [power supply](https://www.amazon.com/dp/B07TYQRXTK) (make sure to choose a model with at least 2&nbsp;GB of RAM).
- [Micro SD Card](https://www.amazon.com/dp/B07G3GMRYF).
  - Ideally get one that is [Application Class 2](https://www.sdcard.org/developers/overview/application/index.html). Check for the label **A2** on the card. Application Class 2 cards perform better especially on small read and write operations and are better suited to host applications.
  - Make sure to use a card that provides at least 32&nbsp;GB.
- SD Card reader. This is already part of most laptops, but you can purchase a [standalone USB adapter](https://www.amazon.com/dp/B0B9QZ4W4Y) if you don't have one. The brand doesn't matter, just pick the cheapest.
- [Ethernet cable](https://www.amazon.com/dp/B00N2VISLW). An Ethernet connection is more reliable and highly recommended. Home Assistant can also work with Wi-Fi, which you can set up in the Home Assistant Installer.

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
3. On the **What would you like to install on?** screen, select **Raspberry Pi & other boards**.
4. On the **Select your device** screen, select your Raspberry Pi.
5. Under **Select your drive**, select your SD card.
   - Check the size and model of the drive, so that you don't erase another drive.
   - If your SD card isn't listed, select **Refresh**.
   - Select **Next**.
6. Under **Set up Wi-Fi**, leave **Connect to Wi-Fi** turned off to use Ethernet.
   - Ethernet is recommended. For more information, refer to [How Home Assistant runs](/installation/how-home-assistant-runs/).
   - To use Wi-Fi instead, turn on **Connect to Wi-Fi** and enter the **Network name** and **Password**. Only WPA2 and WPA2/WPA3 networks with a password work.
   - Select **Next**.
7. On the **Ready to install** screen, check your selections, then select **Install**.
8. In the **Erase drive and install?** dialog, select **Erase and install**.
   - Your computer asks for permission to write the drive. For what to select, refer to [Allowing the Home Assistant Installer to write to the drive](#allowing-the-home-assistant-installer-to-write-to-the-drive).
   - Result: The installer downloads Home Assistant OS, writes it to the SD card, and verifies what it wrote. Then it ejects the SD card.
   - If the installer says that your computer couldn't eject the drive, eject the SD card before you take it out.
9. Keep the installer open and continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

#### Allowing the Home Assistant Installer to write to the drive

{% include installation/drive_write_prompts.md %}

### Starting up your Raspberry Pi

You do not need to install or configure another operating system on your Raspberry Pi first.

1. Insert the SD card into your Raspberry Pi.
2. Connect one end of an Ethernet cable to your Raspberry Pi and the other end to your router or a network switch. Use the same network as your computer, and make sure that network has internet access.
   - If you set up Wi-Fi in the installer, you can skip this step.
3. Connect the power supply to start up the device.
4. If you used the Home Assistant Installer, select **Next** in it.
   - Result: The installer looks for your Raspberry Pi on the network. Keep the Raspberry Pi powered.

### Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="Raspberry Pi" %}

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

## Other ways to install the Home Assistant Operating System

The [Home Assistant Installer](/installation/installer/) is the recommended way to install the {% term "Home Assistant Operating System" %}.
If the installer doesn't run on your computer, or it can't write to your drive, write the Home Assistant Operating System with [Raspberry Pi Imager](#writing-home-assistant-os-with-raspberry-pi-imager) instead.

### Writing Home Assistant OS with Raspberry Pi Imager

If the Home Assistant Installer doesn't work for you, you can write Home Assistant OS to your SD card with Raspberry Pi Imager instead.

1. Download and install the Raspberry Pi Imager on your computer as described under [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/).
   - If Raspberry Pi Imager is not supported by your platform, refer to [Raspberry Pi Imager doesn't work on my computer](#symptom-raspberry-pi-imager-doesnt-work-on-my-computer).
2. Open the Raspberry Pi Imager and select **OS**.
    ![Open Raspberry Pi Imager](/images/installation/rpi_imager_start.png)
3. Choose the operating system type:
   - Select **Other specific-purpose OS** > **Home automation** > **Home Assistant**.
    ![Choose the operating system type: Other specific-purpose OS](/images/installation/rpi-ha-1.webp)
4. Choose the Home Assistant OS that matches your hardware (RPi&nbsp;4 or RPi&nbsp;5).
    ![Choose the Home Assistant OS](/images/installation/rpi-ha-2.webp)
5. Choose the storage:
   1. Insert the SD card into the computer. Note: the contents of the card will be overwritten.
   2. Select your SD card.
    ![Select the storage](/images/installation/rpi-select-sd-card.png)
6. Write the installer onto the SD card:
   1. To start the process, select **Next**, then choose **Write**.
   2. Wait for the Home Assistant OS to be written to the SD card.
    ![Select write](/images/installation/rpi_choose_write.png)
7. Select **Finish** and eject the SD card.

Then continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

Home Assistant is reachable within a few minutes after connecting the Raspberry Pi. In the browser of your desktop system, enter <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

- The time it takes for this page to become available depends on your hardware. On a Raspberry Pi 4 or 5, this page should be available within a minute.
  - If it does not show up after 5 minutes on a Pi 4 or 5, maybe the image was not written properly.
    - Try to flash the SD card again, possibly even try a different SD card.
  - If this did not help, view the console output on the Raspberry Pi.
    - To do this, connect a monitor via HDMI.

Then continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).
Home Assistant is reachable within a few minutes after you connect the Raspberry Pi. In the browser of your computer, enter <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

- The time it takes for this page to become available depends on your hardware. On a Raspberry Pi 4 or 5, this page should be available within a minute.
  - If it does not show up after 5 minutes on a Pi 4 or 5, maybe the image was not written properly.
    - Try to flash the SD card again, possibly even try a different SD card.
  - If this did not help, view the console output on the Raspberry Pi.
    - To do this, connect a monitor via HDMI.

## Installing Home Assistant Container

While we recommend using the {% term "Home Assistant Operating System" %}, you can also use the {% term "Home Assistant Container" %} method to install Home Assistant. To check the limitations and installation instructions, refer to [Home Assistant Container on Raspberry Pi](/installation/raspberrypi-other/).

<div style="margin-top:50px">
<p>
    <i>We get commissions for purchases made through links in this post.</i></p>
</div>

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant OS to your SD card.

#### Resolution

1. Check [Troubleshooting installation problems](/installation/troubleshooting/) for the problem that you see.
2. If the installer still doesn't work, write Home Assistant OS to your SD card with Raspberry Pi Imager instead. For the steps, refer to [Writing Home Assistant OS with Raspberry Pi Imager](#writing-home-assistant-os-with-raspberry-pi-imager).

{% enddetails %}

{% details "Raspberry Pi Imager doesn't work on my computer" %}

### Symptom: Raspberry Pi Imager doesn't work on my computer

Raspberry Pi Imager is not supported by your platform.

#### Resolution

Download the Home Assistant image and write it with another imaging tool, such as balenaEtcher:

1. Copy the correct URL for the Raspberry Pi 4 or 5 (Note: there are two different links below!):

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
