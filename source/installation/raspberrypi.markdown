---
title: "Raspberry Pi"
description: "Install Home Assistant on a Raspberry Pi"
installation_type: raspberrypi
---
{% comment %}
Included section for this page is located under source/_includes/installation
{% endcomment %}

{% assign board = "Raspberry Pi" %}
{% assign installation_media = "SD card" %}

## Suggested hardware

We will need a few things to get started with installing Home Assistant.

- [Raspberry Pi 5](https://www.amazon.com/dp/B0CRSPKPNG) or [Raspberry Pi 4](https://www.amazon.com/dp/B07TC2BK1X) with [power supply](https://www.amazon.com/dp/B07TYQRXTK) (make sure to choose a model with at least 2&nbsp;GB of RAM).
- [Micro SD Card](https://www.amazon.com/dp/B07G3GMRYF).
  - Ideally get one that is [Application Class 2](https://www.sdcard.org/developers/overview/application/index.html). Check for the label **A2** on the card. Application Class 2 cards perform better especially on small read and write operations and are better suited to host applications.
  - Make sure to use a card that provides at least 32&nbsp;GB.
- SD Card reader. This is already part of most laptops, but you can purchase a [standalone USB adapter](https://www.amazon.com/dp/B0B9QZ4W4Y) if you don't have one. The brand doesn't matter, just pick the cheapest.
- [Ethernet cable](https://www.amazon.com/dp/B00N2VISLW). An Ethernet connection is more reliable and highly recommended. Home Assistant can also work with Wi-Fi, which you can set up in <abbr title="Home Assistant Installer">HAI</abbr>.

{% note %}
Remember to ensure you're using an [appropriate power supply](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply) with your Raspberry Pi. Mobile chargers may not be suitable, since some are designed to only provide the full power with that manufacturer's handsets. USB ports on your computer also will not supply enough power and must not be used.
{% endnote %}

## Installing Home Assistant Operating System

This guide shows how to install the {% term "Home Assistant Operating System" %} onto your Raspberry Pi.
The recommended way is the [Home Assistant Installer (HAI)](/installation/installer/).
If <abbr title="Home Assistant Installer">HAI</abbr> doesn't work for you, use Raspberry Pi Imager instead. For the steps, refer to [Troubleshooting](#troubleshooting).

The installation has the following parts:

1. [Write Home Assistant to your SD card](#writing-home-assistant-to-your-sd-card-using-hai).
2. [Start up your Raspberry Pi](#starting-up-your-raspberry-pi) with that SD card.

Once the installation is complete, you can [access Home Assistant](#accessing-home-assistant).

### Writing Home Assistant to your SD card using <abbr title="Home Assistant Installer">HAI</abbr>

Prerequisites:

- The hardware listed under [Suggested hardware](#suggested-hardware).
- <abbr title="Home Assistant Installer">HAI</abbr> installed on your computer. For the steps, refer to the section for your computer: [Windows](/installation/installer/#windows), [macOS](/installation/installer/#macos), or [Linux](/installation/installer/#linux).

To write Home Assistant to your SD card using <abbr title="Home Assistant Installer">HAI</abbr>:

1. Insert the SD card into your computer.
   - <abbr title="Home Assistant Installer">HAI</abbr> erases everything on the SD card when you install Home Assistant in step 7. If the card has files that you want to keep, copy them first.
2. Start <abbr title="Home Assistant Installer">HAI</abbr> and select **Let's go**.
   - For the steps, refer to the section for your computer: [Windows](/installation/installer/#windows), [macOS](/installation/installer/#macos), or [Linux](/installation/installer/#linux).
3. Select **Raspberry Pi & other boards** and select your Raspberry Pi.
   - For example, select **Raspberry Pi 5**.
4. Under **Select your drive**, select your SD card.
   - Check the size and model of the drive, so that you don't erase another drive.
   - If your SD card isn't listed, select **Refresh**.
   - Select **Next**.
5. Under **Set up Wi-Fi**, leave **Connect to Wi-Fi** turned off to use Ethernet.
   - Ethernet is recommended. For more information, refer to [How Home Assistant runs](/installation/how-home-assistant-runs/).
   - To use Wi-Fi instead, turn on **Connect to Wi-Fi** and enter the **Network name** and **Password**. Only WPA2 and WPA2/WPA3 networks with a password work.
   - Select **Next**.
6. Check your selections and select **Install**.
7. In the **Erase drive and install?** dialog, select **Erase and install**.
   - Enter your password when your computer asks for it.
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> downloads Home Assistant, writes it to the SD card, and verifies what it wrote. Then it ejects the SD card.
   - If <abbr title="Home Assistant Installer">HAI</abbr> says that your computer couldn't eject the drive, eject the SD card before you take it out.
8. Keep <abbr title="Home Assistant Installer">HAI</abbr> open and continue with [Starting up your Raspberry Pi](#starting-up-your-raspberry-pi).

### Starting up your Raspberry Pi

You do not need to install or configure another operating system on your Raspberry Pi first.

1. Insert the SD card into your Raspberry Pi.
2. Connect one end of an Ethernet cable to your Raspberry Pi and the other end to your router or a network switch. Use the same network as your computer, and make sure that network has internet access.
   - If you set up Wi-Fi in <abbr title="Home Assistant Installer">HAI</abbr>, you can skip this step.
3. Connect the power supply to start up the device.
4. If you used <abbr title="Home Assistant Installer">HAI</abbr>, select **Next** in it.
   - Result: <abbr title="Home Assistant Installer">HAI</abbr> looks for your Raspberry Pi on the network. Keep the Raspberry Pi powered.

## Accessing Home Assistant

To access your new Home Assistant:

1. Open <abbr title="Home Assistant Installer">HAI</abbr>.
   - If you closed it, start it again. For the steps, refer to the section for your computer: [Windows](/installation/installer/#windows), [macOS](/installation/installer/#macos), or [Linux](/installation/installer/#linux).
2. Select **Open Home Assistant**.
   - <abbr title="Home Assistant Installer">HAI</abbr> shows this button when your Raspberry Pi is ready.
   - If you started <abbr title="Home Assistant Installer">HAI</abbr> again, it shows your new Home Assistant on its welcome screen instead, marked **Not set up yet**. Select it there.
   - If <abbr title="Home Assistant Installer">HAI</abbr> shows **Your device didn't show up**, follow the tips that it shows. For example, make sure that your computer is on the same network as your Raspberry Pi, not on a guest network or a VPN.
   - Result: Home Assistant opens in your browser.

You can also enter <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> in the browser of your computer.

{% note %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your Raspberry Pi’s IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

Congratulations! You finished the Raspberry Pi setup!

With the Home Assistant Operating System installed and accessible, you can now continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

<div style="margin-top:50px">
<p>
    <i>We get commissions for purchases made through links in this post.</i></p>
</div>

## Install Home Assistant Container

While we recommend using the {% term "Home Assistant Operating System" %}, you can also use the {% term "Home Assistant Container" %} method to install Home Assistant. To check the limitations and installation instructions, refer to [Home Assistant Container on Raspberry Pi](/installation/raspberrypi-other/).

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on your computer" %}

### Symptom: The Home Assistant Installer doesn't work on your computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant to your SD card.

#### Resolution

Write Home Assistant to your SD card with Raspberry Pi Imager instead:

1. Download and install the Raspberry Pi Imager on your computer as described under [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/).
   - If Raspberry Pi Imager is not supported by your platform, refer to **Raspberry Pi Imager doesn't work on your computer** below.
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

{% enddetails %}

{% details "Raspberry Pi Imager doesn't work on your computer" %}

### Symptom: Raspberry Pi Imager doesn't work on your computer

Raspberry Pi Imager is not supported by your platform.

#### Resolution

Download the Home Assistant image and write it with another imaging tool, such as Balena Etcher:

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
