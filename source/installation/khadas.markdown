---
title: "Khadas VIM3"
description: "Install the Home Assistant Operating System on a Khadas VIM3 with the Home Assistant Installer"
installation_type: khadas
---

You can use the [Home Assistant Installer](/installation/installer/) to install {% term "Home Assistant Operating System" %} on your Khadas VIM3.
The installer writes Home Assistant OS to a micro SD card on your computer.
Then you start your Khadas VIM3 from that SD card.

## Suggested hardware

To install Home Assistant on a Khadas VIM3, you need the following hardware:

<div class="hardware-list">

- ![](/images/installation/hardware/khadas-vim3.svg)[Khadas VIM3](https://www.khadas.com/vim3), the Basic or the Pro model.
  - The Khadas VIM3L is a different board. Home Assistant OS doesn't support it.
  - Home Assistant OS doesn't detect an NVMe SSD in the M.2 slot of the Khadas VIM3.
- ![](/images/installation/hardware/power-supply.svg)A USB-C power supply for your Khadas VIM3.
- ![](/images/installation/hardware/sd-card.svg)A micro SD card with at least 32&nbsp;GB.
- ![](/images/installation/hardware/card-reader.svg)An SD card reader.
  - Most laptops have one built in. If your computer doesn't, any USB SD card reader works.
- ![](/images/installation/hardware/ethernet-cable.svg)An Ethernet cable.
  - Home Assistant OS doesn't support the built-in Wi-Fi of the Khadas VIM3, so your Khadas VIM3 needs a wired connection to your network.

</div>

## Installing Home Assistant Operating System

Follow these sections in order. At the end, Home Assistant runs on your Khadas VIM3, and you can open it in your browser.

### Step 1: Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="Khadas VIM3" %}

### Step 2: Allowing the Home Assistant Installer to write to the SD card

{% include installation/drive_write_prompts.md %}

### Step 3: Writing Home Assistant OS to your SD card

To write Home Assistant OS to your SD card with the Home Assistant Installer:

1. Insert the SD card into your computer.
   - The installer erases everything on the SD card when it writes Home Assistant OS. If the card has files that you want to keep, copy them first.
2. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/odroid/01-welcome.png)

3. On the **What would you like to install on?** screen, select **Raspberry Pi & other boards**.

   ![The What would you like to install on? screen.](/images/installation/odroid/02-path-selection.png)

4. On the **Select your device** screen, select **Khadas VIM3**.

   ![The Select your device screen with Khadas VIM3 selected.](/images/installation/khadas/03-device.png)

5. Under **Select your drive**, select your SD card.
   - On Windows, the installer first says that writing to a drive needs administrator access. Select **Restart as administrator**, then select **Yes** in the Windows prompt. The installer opens again on this step, with your choices kept.

     ![The Select your drive screen on Windows with the message that writing to a drive needs administrator access and the Restart as administrator button.](/images/installation/odroid/04a-admin.png)

   - Check the size and name of the drive, so that you don't erase another drive.
   - If your SD card isn't listed, select **Refresh**.
   - Select **Next**.

   ![The Select your drive screen.](/images/installation/odroid/04-drive.png)

6. On the **Ready to install** screen, check your selections, then select **Install**.

   ![The Ready to install screen.](/images/installation/khadas/06-confirm.png)

7. In the **Erase drive and install?** dialog, select **Erase and install**.

   ![The Erase drive and install? dialog.](/images/installation/odroid/07-erase-dialog.png)

   - Result: The installer downloads Home Assistant OS, writes it to the SD card, and verifies what it wrote. Then it ejects the SD card.
   - If the installer says that your computer couldn't eject the drive, eject the SD card before you take it out.

   ![The installer downloading the Home Assistant image.](/images/installation/odroid/08-progress.png)

8. Keep the installer open and continue with [Starting up your Khadas VIM3](#step-4-starting-up-your-khadas-vim3).

   ![The Almost there! screen.](/images/installation/khadas/09-success.png)

### Step 4: Starting up your Khadas VIM3

To start your Khadas VIM3:

1. Insert the SD card into the micro SD card slot of your Khadas VIM3.
2. Connect one end of an Ethernet cable to your Khadas VIM3 and the other end to your router or a network switch. Use the same network as your computer, and make sure that network has internet access.
3. Connect the power supply to the USB-C port to start up the device.
4. If you wrote the SD card with the Home Assistant Installer, select **Next** in it.
   - Result: The installer looks for your Khadas VIM3 on the network. Keep the Khadas VIM3 powered.

   ![The installer looking for the device on the network.](/images/installation/odroid/10-setup.png)

5. Wait until Home Assistant has finished installing.
   - Allow about 20 minutes, depending on your internet connection. On its first start, Home Assistant OS downloads the latest version of Home Assistant.
   - If Home Assistant can't be reached after a few minutes, refer to [Troubleshooting](#troubleshooting).

   ![The You're all set! screen with the Open Home Assistant button.](/images/installation/odroid/11-done.png)

### Step 5: Opening Home Assistant

{% include installation/accessing_home_assistant.md device="Khadas VIM3" %}

After the installation, you can remove the Home Assistant Installer from your computer.
For the steps, refer to [Removing the Home Assistant Installer](/installation/installer/#removing-the-home-assistant-installer).

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant OS to your SD card.

#### Resolution

Check [Troubleshooting installation problems](/installation/troubleshooting/) for the problem that you see.

{% enddetails %}

{% details "The Khadas VIM3 starts another operating system instead of Home Assistant" %}

### Symptom: The Khadas VIM3 starts another operating system instead of Home Assistant

You inserted the SD card with Home Assistant OS and started the Khadas VIM3.
The installer doesn't find it on the network, and if you connect a monitor, it shows another operating system, like Android or Ubuntu.

#### Description

The Khadas VIM3 has built-in storage (eMMC).
If an operating system is installed on the eMMC, the Khadas VIM3 starts from it and ignores the SD card.

#### Resolution

1. Erase the eMMC of your Khadas VIM3 with OOWOW, the setup tool from Khadas.
   - Erasing the eMMC removes the operating system that is installed on it.
   - In OOWOW, select **Advanced** > **Internal storage** > **Erase eMMC Fast**. For the steps, refer to [Storage Erase](https://docs.khadas.com/software/oowow/how-to/erase-storage) in the Khadas documentation.
   - If you can't start OOWOW on your Khadas VIM3, refer to [VIM3/3L Erase eMMC](https://docs.khadas.com/products/sbc/vim3/development/erase-emmc) in the Khadas documentation for other ways.
2. Insert the SD card with Home Assistant OS, and start the Khadas VIM3 again, as described in [Starting up your Khadas VIM3](#step-4-starting-up-your-khadas-vim3).

{% enddetails %}

{% details "Home Assistant doesn't open after the Khadas VIM3 starts" %}

### Symptom: Home Assistant doesn't open after the Khadas VIM3 starts

A few minutes after you started the Khadas VIM3, <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> doesn't open in the browser of your computer.

#### Resolution

1. Check how long the Khadas VIM3 has been running.
   - Finishing the installation can take about 20 minutes.
2. If nothing opens after 5 minutes, Home Assistant OS might not have been written correctly. Write it to your SD card again, or try another SD card.
3. If that doesn't help, connect a monitor with HDMI to the Khadas VIM3, and check its console output.
   - If it shows another operating system, refer to [The Khadas VIM3 starts another operating system instead of Home Assistant](#symptom-the-khadas-vim3-starts-another-operating-system-instead-of-home-assistant).

{% enddetails %}
