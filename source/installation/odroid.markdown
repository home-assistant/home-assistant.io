---
title: "ODROID"
description: "Install the Home Assistant Operating System on an ODROID with the Home Assistant Installer"
installation_type: odroid
---

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

To install Home Assistant on your ODROID, you connect its boot medium to your computer and write the {% term "Home Assistant Operating System" %} to it with the [Home Assistant Installer](/installation/installer/). Then you start your ODROID from that boot medium.
This is the recommended way to install the Home Assistant Operating System.

If the installer doesn't work for you, refer to [Other ways to install the Home Assistant Operating System](#other-ways-to-install-the-home-assistant-operating-system).
To run Home Assistant next to other software instead, use [Home Assistant Container](#install-home-assistant-container).
Home Assistant Container doesn't support apps.

## Suggested hardware

You need a few things to get started with installing Home Assistant. The links below lead to Ameridroid. If you’re not in the US, you should be able to find these items in web stores in your country.

To get started, we suggest the ODROID-N2+, the board that powers our [Home Assistant Blue](/blue/), or the ODROID-M1.

If unavailable, we also recommend the [ODROID-C4](https://ameridroid.com/products/odroid-c4).

<div class="hardware-list">

- ![](/images/installation/hardware/odroid.svg)One of these boards:
  - ODROID-N2+, [2 GB RAM](https://ameridroid.com/products/odroid-n2-plus?variant=40371828719650) or [4 GB RAM](https://ameridroid.com/products/odroid-n2-plus?variant=40371828752418)
  - [ODROID-C4](https://ameridroid.com/products/odroid-c4)
  - [ODROID-M1](https://ameridroid.com/products/odroid-M1)
  - ODROID-M1S, [4 GB RAM](https://ameridroid.com/products/odroid-m1s?variant=47425396474135) or [8 GB RAM](https://ameridroid.com/products/odroid-m1s?variant=47425396506903)
- ![](/images/installation/hardware/power-supply.svg)[Power supply](https://ameridroid.com/products/12v-2a-power-supply-plug)
- ![](/images/installation/hardware/battery-cr2032.svg)[CR2032 coin cell](https://ameridroid.com/products/rtc-bios-battery)
- ![](/images/installation/hardware/emmc-module.svg)[eMMC module](https://ameridroid.com/products/emmc-module-n2-linux-red-dot) or SD card
- ![](/images/installation/hardware/emmc-card-reader.svg)SD card reader or USB eMMC adapter, to connect the boot medium to your computer

</div>

## Installing the Home Assistant Operating System with the Home Assistant Installer

Follow these sections in order. At the end, Home Assistant runs on your ODROID, and you can open it in your browser.

### Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="ODROID" %}

### Connecting the boot medium to your computer

Home Assistant is written to the boot medium of your ODROID: an eMMC module or an SD card.
Connect it to your computer first, both for the Home Assistant Installer and for balenaEtcher.
How you connect it depends on your board.
Follow only the section for your board:

- ODROID-N2+, ODROID-C2, or ODROID-C4, or an ODROID-M1 with an SD card: [use a USB adapter or a card reader](#connecting-an-emmc-module-or-sd-card-with-an-adapter-or-card-reader).
- ODROID-N2+ without a USB eMMC adapter: [connect the board itself](#connecting-an-odroid-n2-without-an-adapter).
- ODROID-M1S: its eMMC is built into the board. [Boot it into mass-storage mode](#booting-an-odroid-m1s-into-mass-storage-mode).
- ODROID-M1 with an eMMC module: [update Petitboot first](#updating-petitboot-on-an-odroid-m1), then use a USB adapter.
- Home Assistant Blue: in the Home Assistant Installer, select **Home Assistant hardware** > **Home Assistant Blue** > **Reinstall**. The installer shows how to connect the eMMC of your Blue.

Writing Home Assistant OS erases everything on the boot medium. If the boot medium has files that you want to keep, copy them first.

{% details "Connecting an eMMC module or SD card with an adapter or card reader" %}

#### Connecting an eMMC module or SD card with an adapter or card reader

Prerequisites:

- For an eMMC module: a USB eMMC adapter.
- For an SD card: an SD card reader, if your computer doesn't have one.

1. Connect the boot medium (eMMC module or SD card) to your computer with the USB eMMC adapter or the SD card reader.
2. Continue with [Writing Home Assistant OS to your boot medium](#writing-home-assistant-os-to-your-boot-medium), or with [Writing Home Assistant OS with balenaEtcher](#writing-home-assistant-os-with-balenaetcher) if you use balenaEtcher.

{% enddetails %}

{% details "Connecting an ODROID-N2+ without an adapter" %}

#### Connecting an ODROID-N2+ without an adapter

If you don't have a USB eMMC adapter, you can write Home Assistant OS to the eMMC of an ODROID-N2+ without taking the eMMC module out.
You connect the board to your computer with the USB-OTG port on the front of the board.
The Petitboot bootloader of the board then makes the eMMC show up as a USB drive.
This takes more steps than the adapter.

_All these instructions work the same for the ODROID-N2 (non-plus version)._

Prerequisites:

- An HDMI cable and a monitor.
- A USB keyboard.
- A USB 2.0 to micro-USB cable.
- If your board came in a Home Assistant Blue: a number 2 hex key to open the case.

To connect the ODROID-N2+ to your computer, follow these steps:

1. Power off the ODROID-N2+ by unplugging the power cable.
2. Remove the case.

   ![Photo of the removed case](/images/hassio/screenshots/case-removed.jpg)

3. Locate the boot mode switch and switch it from MMC to SPI.

   ![Photo of the SPI toggle switch](/images/hassio/screenshots/toggle_spi.jpg)

4. Connect the ODROID-N2+ directly to your computer via the USB-OTG port located on the front of the board.
5. Connect a USB keyboard and a monitor (using HDMI) to your ODROID-N2+.
6. Plug in the power cable to power on the ODROID-N2+.
   - Result: The ODROID-N2+ starts in SPI boot mode and shows a menu.
7. Select **Exit to shell** from the menu.
   - If the shell shows `can't access tty; job control turned off.`, you can ignore this message.

   ![Exit to shell](/images/hassio/screenshots/exit-shell.png)

8. To confirm the storage device node, enter the following command:

   ```bash
   ls /dev/mmc*
   ```

9. To make the eMMC show up as a USB drive on your computer, enter the following command:

   ```bash
   ums /dev/mmcblk0
   ```

   - Result: The ODROID-N2+ and its USB-OTG port act as a memory card reader.

Result: The ODROID-N2+ shows up as a drive on your computer. Continue with [Writing Home Assistant OS to your boot medium](#writing-home-assistant-os-to-your-boot-medium), and select the ODROID-N2+ as the drive. If you use balenaEtcher, continue with [Writing Home Assistant OS with balenaEtcher](#writing-home-assistant-os-with-balenaetcher) instead.

{% enddetails %}

{% details "Booting an ODROID-M1S into mass-storage mode" %}

#### Booting an ODROID-M1S into mass-storage mode

Home Assistant can be flashed to an ODROID-M1S by connecting the device directly to your computer via the USB-OTG connection on the front of the board.
Unlike other ODROID boards, the M1S does not have a socket for an optional  <abbr title="embedded MultiMediaCard">eMMC</abbr> module. It also does not have a separate flash chip that holds a dedicated bootloader.
Instead, the M1S has a built-in 64GB <abbr title="embedded MultiMediaCard">eMMC</abbr> soldered directly on the board that holds a bootloader by default. This guide shows you how to install the {% term "Home Assistant Operating System" %} to the built-in <abbr title="embedded MultiMediaCard">eMMC</abbr>.

{% caution %}
**Risk of not being able to use the EMMC2UMS SD card again**

Installing Home Assistant OS replaces the firmware and <abbr title="secondary program loader">SPL</abbr> on the <abbr title="embedded MultiMediaCard">eMMC</abbr> with the mainline version provided by Home Assistant OS.
After that, the SD card with the EMMC2UMS image no longer works, because the mainline <abbr title="secondary program loader">SPL</abbr> isn't compatible with U-Boot in the EMMC2UMS image (February 2024).
This doesn't affect normal use. It only makes it more complicated to return to the Hardkernel-provided operating system.

To return to it later, follow the steps in [Restoring the Hardkernel bootloader on an ODROID-M1S](#restoring-the-hardkernel-bootloader-on-an-odroid-m1s).
{% endcaution %}

Prerequisites:

- A small SD card.
- Another computer.
- A USB 2.0 to micro-USB cable.
- The special Hardkernel eMMC-to-USB-mass-storage image.

1. Download [ODROID-M1S_EMMC2UMS.img](https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img).
2. Use [balenaEtcher](https://www.balena.io/etcher/) or another tool to flash the UMS utility onto an SD card.
   - Use **Flash from file**. **Flash from URL** does not work on all systems.
      (balenaEtcher complains that something went wrong during flashing. You can ignore this message)
3. Insert that SD card into your ODROID-M1S.
4. Connect the ODROID-M1S to your computer with the USB 2.0 to micro-USB cable.
5. Connect the power to start the ODROID-M1S.
   - Result: The ODROID-M1S starts from the SD card, and its eMMC shows up as a USB drive on your computer.
6. Continue with [Writing Home Assistant OS to your boot medium](#writing-home-assistant-os-to-your-boot-medium), and select the ODROID-M1S as the drive.
   - If you use balenaEtcher, continue with [Writing Home Assistant OS with balenaEtcher](#writing-home-assistant-os-with-balenaetcher) instead.

{% enddetails %}

{% details "Updating Petitboot on an ODROID-M1" %}

#### Updating Petitboot on an ODROID-M1

The ODROID-M1 can start from an SD card or an eMMC module.
To use an eMMC module, first update the Petitboot firmware of your ODROID-M1 to version 20230328 or later. For the steps, refer to [ODROID-M1](https://contributors.home-assistant.io/os/operating-system/odroid/#odroid-m1) in the developer documentation.
Then connect the eMMC module with a USB adapter, as described in [Connecting an eMMC module or SD card with an adapter or card reader](#connecting-an-emmc-module-or-sd-card-with-an-adapter-or-card-reader).

The ODROID-M1 can't start from an NVMe drive. You can add one as a data disk after the installation.

{% enddetails %}

### Writing Home Assistant OS to your boot medium

Prerequisites:

- The boot medium, connected to your computer as described in [Connecting the boot medium to your computer](#connecting-the-boot-medium-to-your-computer). It needs at least 16 GB storage, and 32 GB or more is recommended.
- The Home Assistant Installer, started on your computer. For the steps, refer to [Getting the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).
- Administrator access on your computer. The installer needs it to write the drive.

To write Home Assistant OS to your boot medium with the Home Assistant Installer:

1. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/odroid/01-welcome.png)

2. Select **Raspberry Pi & other boards** and select your ODROID.

   ![The What would you like to install on? screen.](/images/installation/odroid/02-path-selection.png)

   ![The Select your device screen.](/images/installation/odroid/03-device.png)

3. Under **Select your drive**, select your boot medium.
   - On Windows, the installer first says that writing to a drive needs administrator access. Select **Restart as administrator**, then select **Yes** in the Windows prompt. The installer opens again on this step, with your choices kept.

     ![The Select your drive screen on Windows with the message that writing to a drive needs administrator access and the Restart as administrator button.](/images/installation/odroid/04a-admin.png)

   - Check the size and name of the drive, so that you don't erase another drive.
   - If your boot medium isn't listed, select **Refresh**.
   - Select **Next**.

   ![The Select your drive screen.](/images/installation/odroid/04-drive.png)

4. Check your selections and select **Install**.

   ![The Ready to install screen.](/images/installation/odroid/06-confirm.png)

5. In the **Erase drive and install?** dialog, select **Erase and install**.

   ![The Erase drive and install? dialog.](/images/installation/odroid/07-erase-dialog.png)

   - On macOS and Linux, your computer asks for permission to write the drive. For what to select, refer to [Allowing the Home Assistant Installer to write to the drive](#allowing-the-home-assistant-installer-to-write-to-the-drive).
   - Result: The installer downloads Home Assistant OS, writes it to the boot medium, and verifies what it wrote. Then it ejects the boot medium.
   - If the installer says that your computer couldn't eject the drive, eject the boot medium before you take it out.

   ![The installer downloading the Home Assistant image.](/images/installation/odroid/08-progress.png)

6. Keep the installer open and continue with [Starting up your ODROID](#starting-up-your-odroid).

   ![The Almost there! screen.](/images/installation/odroid/09-success.png)

#### Allowing the Home Assistant Installer to write to the drive

{% include installation/drive_write_prompts.md %}

### Starting up your ODROID

1. Get your ODROID ready to start from the boot medium, depending on how you connected it:
   - If you used a USB adapter or card reader, insert the eMMC module or SD card into your ODROID.
   - If you connected an ODROID-N2+ without an adapter, disconnect the power, USB, HDMI, and keyboard cables. Set the [boot mode switch](#connecting-an-odroid-n2-without-an-adapter) back to MMC, and put the board back in its case.
   - If you booted an ODROID-M1S into mass-storage mode, disconnect the power and USB cables, and remove the SD card with the EMMC2UMS image.
2. If the Ethernet cable isn't connected, connect one end to your ODROID and the other end to your router or a network switch. Use the same network as your computer, and make sure that your network has internet access.
3. Connect the power cable to power on the ODROID.
4. If you wrote the boot medium with the Home Assistant Installer, select **Next** in it.
   - Keep the ODROID powered.
   - Result: The installer looks for your ODROID on the network.

   ![The installer looking for the device on the network.](/images/installation/odroid/10-setup.png)

5. Wait until Home Assistant has finished installing.
   - Allow about 20 minutes, depending on your internet connection. On its first start, Home Assistant OS downloads the latest version of Home Assistant, so your network needs internet access.

   ![The You're all set! screen with the Open Home Assistant button.](/images/installation/odroid/11-done.png)

### Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="ODROID" %}

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

## Other ways to install the Home Assistant Operating System

The [Home Assistant Installer](/installation/installer/) is the recommended way to install the {% term "Home Assistant Operating System" %}.
If the installer doesn't run on your computer, or it can't write to your drive, write the Home Assistant Operating System with [balenaEtcher](#writing-home-assistant-os-with-balenaetcher) instead.

### Writing Home Assistant OS with balenaEtcher

If the Home Assistant Installer doesn't work for you, you can write Home Assistant OS to your boot medium with balenaEtcher instead.
On an ODROID-N2+ or ODROID-M1S, you can also use balenaEtcher after you connected the board itself. Use **Flash from file**. **Flash from URL** does not work on all systems.

Prerequisites:

- You backed up the data on your boot medium.
  If Home Assistant is already installed on it, [create a backup](/common-tasks/general/backups/#creating-a-manual-backup) and [download it](/common-tasks/general/backups/#downloading-your-local-backups) to another device.

{% caution %}
**Risk of data loss**

This procedure writes the {% term "Home Assistant Operating System" %} onto your boot medium.
It erases all data on it, including any operating system that is installed.
Back up your data before you continue.
{% endcaution %}

1. Attach the Home Assistant boot medium (eMMC module or SD card) to your computer.
   - For your board, refer to [Connecting the boot medium to your computer](#connecting-the-boot-medium-to-your-computer).
2. Download and start <a href="https://www.balena.io/etcher" target="_blank">balenaEtcher</a>. You might need to run it with administrator privileges on Windows.
3. Download the image to your computer.
   - Copy the URL for the image. Make sure to select the correct link for your version of ODROID.
    {% tabbed_block %}
    {% for variant in site.installation.types[page.installation_type].variants %}

    - title: {{ variant.name }}
      content: |

        {% raw %}```{% endraw %}text
        {{release_url}}/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
        {% raw %}```{% endraw %}

        {% if variant.key == "odroid-n2" %}
        [Guide: Flashing ODROID-N2 using OTG-USB](#connecting-an-odroid-n2-without-an-adapter)
        {% elsif variant.key == "odroid-m1s" %}
        [Guide: Flashing ODROID-M1S using OTG-USB](#booting-an-odroid-m1s-into-mass-storage-mode)
        {% endif %}

    {% endfor %}
    {% endtabbed_block %}

   - Paste the URL into your browser to start the download.
4. Extract the file you just downloaded.
5. Select **Flash from file** and select the image you just extracted.
   - Do not use **Flash from URL**. It does not work on some systems.

    ![balenaEtcher showing Flash from file selected.](/images/installation/etcher1_file.png)

6. **Select target**.

    ![balenaEtcher showing the select target button highlighted.](/images/installation/etcher3.png)

7. Select the boot medium (eMMC module or SD card) you want to use for your installation.

    ![balenaEtcher showing Flash from file selected.](/images/installation/etcher1_file.png)

8. **Select target**.

    ![balenaEtcher showing the select target button highlighted.](/images/installation/etcher3.png)

9. Select the boot medium (eMMC module or SD card) you want to use for your installation.

    ![balenaEtcher showing the targets available.](/images/installation/etcher4.png)

10. Select **Flash!** to start writing the image.
    - If the operation fails, decompress the .xz file and try again.

    ![balenaEtcher showing the Flash button highlighted.](/images/installation/etcher5.png)

    - When balenaEtcher has finished writing the image, you see a confirmation.

    ![balenaEtcher showing that the installation has completed.](/images/installation/etcher6.png)

Then continue with [Starting up your ODROID](#starting-up-your-odroid).

{% include installation/container.md %}

## Restoring the Hardkernel bootloader on an ODROID-M1S

If you want to restore your M1S back into Hardkernel's initial state, you have to restore the HK's bootloader.
A reliable way of reflashing the eMMC with an operating system of your choice is to use Home Assistant OS to flash the EMMC2UMS image which turns the ODROID-M1S into USB Mass Storage device. Once you have flashed the EMMC2UMS image, you can flash any OS again. You need a micro USB cable to connect ODROID-M1S to PC.

{% caution %}
**Risk of Home Assistant OS no longer starting**

After you run these commands, your current Home Assistant OS installation no longer starts.
{% endcaution %}

To write the EMMC2UMS image to the eMMC, follow these steps:

1. On another computer, download [ODROID-M1S_EMMC2UMS.img](https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img).
   - Don't download the image on the ODROID-M1S itself. Hardkernel's download site blocks scripted downloads, and an incomplete download written to the eMMC can leave the device unable to start.
2. Copy the image to the `/tmp` folder of the ODROID-M1S, for example with `scp`:

   ```sh
   scp -P 22222 ODROID-M1S_EMMC2UMS.img root@homeassistant.local:/tmp/
   ```

   - This needs SSH access to the host on port 22222. For the steps, refer to [SSH on port 22222](https://contributors.home-assistant.io/os/operating-system/debugging/#ssh-on-port-22222) in the developer documentation.
3. Open the root shell of the Home Assistant OS host.
   - Use the local terminal (HDMI and keyboard): on the Home Assistant CLI, enter `login`. Or use SSH on port 22222.
   - You are logged in as root, so you don't need `sudo`.
4. Write the image to the eMMC:

   ```sh
   dd if=/tmp/ODROID-M1S_EMMC2UMS.img of=/dev/mmcblk0
   ```

This way, the device starts in the UMS mode on the next boot with the SD card removed. Follow the [Install over USB from PC](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide#install_over_usb_from_pc) to install a different operating system.

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant OS to your boot medium.

#### Resolution

1. Check [Troubleshooting installation problems](/installation/troubleshooting/) for the problem that you see.
2. If the installer still doesn't work, write Home Assistant OS to your boot medium with balenaEtcher instead. For the steps, refer to [Writing Home Assistant OS with balenaEtcher](#writing-home-assistant-os-with-balenaetcher).

{% enddetails %}

