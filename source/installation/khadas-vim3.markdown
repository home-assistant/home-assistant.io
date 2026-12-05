---
title: "Khadas VIM3"
description: "Install Home Assistant on a Khadas VIM3"
installation_type: khadas-vim3
---

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

## Installing Home Assistant Operating System

This guide shows how to install the {% term "Home Assistant Operating System" %} onto your Khadas VIM3.
The recommended way is the [Home Assistant Installer](/installation/installer/).
If the installer doesn't work for you, use balenaEtcher instead. For the steps, refer to [Troubleshooting](#troubleshooting).

The installation has the following parts:

1. [Write Home Assistant to your SD card](#writing-home-assistant-to-your-sd-card).
2. [Start up your Khadas VIM3](#starting-up-your-khadas-vim3) with that SD card.

Once the installation is complete, you can [access Home Assistant](#accessing-home-assistant).

### Writing Home Assistant to your SD card

Prerequisites:

- A Khadas VIM3 board with an appropriate power supply.
- A microSD card with at least 16&nbsp;GB of storage (32&nbsp;GB or larger is recommended) and an SD card reader.
- An Ethernet cable connected to your network with internet access.
- The Home Assistant Installer on your computer. For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).

To write Home Assistant to your SD card with the Home Assistant Installer:

1. Insert the SD card into your computer.
   - The installer erases everything on the SD card when it writes Home Assistant in step 7. If the card has files that you want to keep, copy them first.
2. Start the Home Assistant Installer and select **Let's go**.
   - For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).
3. On the **What would you like to install on?** screen, select **Raspberry Pi & other boards**.
4. On the **Select your device** screen, select **Khadas VIM3**.
5. Under **Select your drive**, select your SD card.
   - Check the size and model of the drive, so that you don't erase another drive.
   - If your SD card isn't listed, select **Refresh**.
   - Select **Next**.
6. On the **Ready to install** screen, check your selections, then select **Install**.
7. In the **Erase drive and install?** dialog, select **Erase and install**.
   - Enter your password when your computer asks for it.
   - Result: The installer downloads Home Assistant, writes it to the SD card, and verifies what it wrote. Then it ejects the SD card.
   - If the installer says that your computer couldn't eject the drive, eject the SD card before you take it out.
8. Keep the installer open and continue with [Starting up your Khadas VIM3](#starting-up-your-khadas-vim3).

### Starting up your Khadas VIM3

1. With the Khadas VIM3 powered off, insert the SD card you just created.
2. Connect an Ethernet cable that has internet access and connect power to the board.
   - If the internal eMMC already contains another operating system, hold the **Function** button while pressing the **Power** button (or clear the conflicting bootloader from eMMC) so the board boots from the SD card.
3. In the Home Assistant Installer, select **Next**.
   - Result: The installer looks for your Khadas VIM3 on the network. Keep the Khadas VIM3 powered on.

## Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="Khadas VIM3" %}

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on your computer" %}

### Symptom: The Home Assistant Installer doesn't work on your computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant to your SD card.

#### Resolution

Write Home Assistant to your SD card with [balenaEtcher](https://www.balena.io/etcher) instead:

1. **Notice**: This procedure writes the {% term "Home Assistant Operating System" %} onto your SD card.
   - This means you lose all data currently stored on the SD card.
   - Back up any important data before continuing.
2. Insert the SD card into your computer.
3. Download and start <a href="https://www.balena.io/etcher" target="_blank">balenaEtcher</a>. You may need to run it with administrator privileges on Windows.
4. Copy the URL for the latest stable Khadas VIM3 image and paste it into your browser to download it:

   ```text
   {{release_url}}/{{site.data.version_data.hassos['khadas-vim3']}}/haos_khadas-vim3-{{site.data.version_data.hassos['khadas-vim3']}}.img.xz
   ```

5. Extract the downloaded `.xz` file if needed.
6. Select **Flash from file** and choose the downloaded image file (do not use **Flash from URL**).
7. Select **Select target**, choose your SD card, and select **Flash!** to write the image.
8. When flashing finishes, eject the SD card and continue with [Starting up your Khadas VIM3](#starting-up-your-khadas-vim3).

{% enddetails %}
