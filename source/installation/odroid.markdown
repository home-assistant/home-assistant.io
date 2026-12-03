---
title: "ODROID"
description: "Install Home Assistant on a ODROID"
installation_type: odroid
---

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

## Suggested hardware

You need a few things to get started with installing Home Assistant. The links below lead to Ameridroid. If you’re not in the US, you should be able to find these items in web stores in your country.

To get started, we suggest the ODROID-N2+, the board that powers our [Home Assistant Blue](/blue/), or the ODROID-M1.

If unavailable, we also recommend the [ODROID-C4](https://ameridroid.com/products/odroid-c4).

Boards:

- ODROID-N2+, [2 GB RAM](https://ameridroid.com/products/odroid-n2-plus?variant=40371828719650) or [4 GB RAM](https://ameridroid.com/products/odroid-n2-plus?variant=40371828752418)
- [ODROID-C4](https://ameridroid.com/products/odroid-c4)
- [ODROID-M1](https://ameridroid.com/products/odroid-M1)
- ODROID-M1S, [4 GB RAM](https://ameridroid.com/products/odroid-m1s?variant=47425396474135) or [8 GB RAM](https://ameridroid.com/products/odroid-m1s?variant=47425396506903)

Related components:

- [Power Supply](https://ameridroid.com/products/12v-2a-power-supply-plug)
- [CR2032 Coin Cell](https://ameridroid.com/products/rtc-bios-battery)
- [eMMC Module](https://ameridroid.com/products/emmc-module-n2-linux-red-dot)
- [Case](https://ameridroid.com/products/odroid-n2-case)

*These are affiliated links. We get commissions for purchases made through links in this post.*

## Installing Home Assistant Operating System

This guide shows how to install the {% term "Home Assistant Operating System" %} onto your ODROID.
The recommended way is the [Home Assistant Installer](/installation/installer/).
If the installer doesn't work for you, use balenaEtcher instead. For the steps, refer to [Troubleshooting](#troubleshooting).

The installation has the following parts:

1. [Write Home Assistant to your boot medium](#writing-home-assistant-to-your-boot-medium).
2. [Start up your ODROID](#starting-up-your-odroid) with that boot medium.

Once the installation is complete, you can [access Home Assistant](#accessing-home-assistant).

### Writing Home Assistant to your boot medium

Prerequisites:

- The hardware listed under [Suggested hardware](#suggested-hardware).
- A way to connect the boot medium to your computer:
  - For an eMMC module: a USB eMMC adapter.
  - For an SD card: an SD card reader, if your computer doesn't have one.
- The Home Assistant Installer on your computer. For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).

To write Home Assistant to your boot medium with the Home Assistant Installer:

1. Connect the boot medium (eMMC module or SD card) to your computer with the USB eMMC adapter or the SD card reader.
   - If you are using an ODROID-N2+ and don't have a USB eMMC adapter, you can connect the board itself to your computer instead. This takes more steps. For the steps, refer to [Flashing an ODROID-N2+](#flashing-an-odroid-n2).
   - If you are using a [Home Assistant Blue](/blue/), select **Home Assistant hardware** > **Home Assistant Blue** > **Reinstall** in step 3 instead. The installer shows how to connect the eMMC of your Blue.
   - If you are using an ODROID-M1S, its eMMC is built into the board, so you can't use an adapter. Instead, [boot your device into UMS mode](#flashing-an-odroid-m1s).
   - If you are using an ODROID-M1, you can use an SD card or an eMMC module. To use an eMMC module, first update the Petitboot firmware of your ODROID-M1 to version 20230328 or later. For the steps, refer to [ODROID-M1](https://contributors.home-assistant.io/os/operating-system/odroid/#odroid-m1) in the developer documentation.
     - The ODROID-M1 can't start from an NVMe drive. You can add one as a data disk after the installation.
   - The installer erases everything on the boot medium when it writes Home Assistant in step 6. If the boot medium has files that you want to keep, copy them first.
2. Start the Home Assistant Installer and select **Let's go**.
   - For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).
3. Select **Raspberry Pi & other boards** and select your ODROID.
4. Under **Select your drive**, select your boot medium.
   - Check the size and model of the drive, so that you don't erase another drive.
   - If your boot medium isn't listed, select **Refresh**.
   - Select **Next**.
5. Check your selections and select **Install**.
6. In the **Erase drive and install?** dialog, select **Erase and install**.
   - Enter your password when your computer asks for it.
   - Result: The installer downloads Home Assistant, writes it to the boot medium, and verifies what it wrote. Then it ejects the boot medium.
   - If the installer says that your computer couldn't eject the drive, eject the boot medium before you take it out.
7. Keep the installer open and continue with [Starting up your ODROID](#starting-up-your-odroid).

### Starting up your ODROID

1. Insert the boot medium (eMMC module or SD card) you just created.
   - If you connected your ODROID-N2+ to your computer without an adapter, disconnect the USB and power cables, and toggle the boot mode switch back to MMC.
   - If you booted your ODROID-M1S into UMS mode, remove the SD card with the EMMC2UMS image.
2. If the Ethernet cable isn't connected, connect one end to your ODROID and the other end to your router or a network switch. Use the same network as your computer, and make sure that your network has internet access.
3. Connect the power cable to power on the ODROID.
4. If you used the Home Assistant Installer, select **Next** in it.
   - Result: The installer looks for your ODROID on the network. Keep the ODROID powered.

## Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="ODROID" %}

## Flashing an ODROID-N2+

If you don't have a USB eMMC adapter, you can write Home Assistant to the eMMC of an ODROID-N2+ without taking the eMMC module out.
You connect the board to your computer with the USB-OTG port on the front of the board.
The Petitboot bootloader of the board then makes the eMMC show up as a USB drive.
This takes more steps than the adapter. For the steps with the adapter, refer to [Writing Home Assistant to your boot medium](#writing-home-assistant-to-your-boot-medium).

_All these instructions work the same for the ODROID-N2 (non-plus version)._

Prerequisites:

- An HDMI cable and a monitor.
- A USB keyboard.
- A USB 2.0 to micro-USB cable.
- If your board came in a Home Assistant Blue: a No. 2 hex key to open the case.

### Enabling SPI boot mode

To enable the SPI boot mode:

1. Power off the ODROID-N2+ by unplugging the power cable.
2. Remove the case.

   ![Photo of the removed case](/images/hassio/screenshots/case-removed.jpg)

3. Locate the toggle for boot mode and switch it from MMC to SPI.

   ![Photo of the SPI toggle switch](/images/hassio/screenshots/toggle_spi.jpg)
   
4. Connect the ODROID-N2+ directly to your computer via the USB-OTG port located on the front of the board.
5. Connect a USB keyboard and a monitor (using HDMI) to your ODROID-N2+.
6. Plug in the power cable to power on the ODROID-N2+.

### Enabling USB drive mode

After the ODROID-N2+ is set to SPI boot mode and powered on, it boots into a terminal. To enable the USB drive mode:

1. Select `Exit to shell` from the menu.

   ![Exit to shell](/images/hassio/screenshots/exit-shell.png)

{% note %}
When using the command line, it may return the following message:
`can't access tty; job control turned off.`
You can safely ignore this message and proceed with the installation
{% endnote %}

1. Use the following command at the console to confirm the storage device node:

   ```bash
   ls /dev/mmc*
   ```

2. Set the storage device on the ODROID-N2+ as a mass storage device using the `ums` command (USB Mass storage mode).
This configures the ODROID-N2+ and OTG to act as a memory card reader:

   ```bash
   ums /dev/mmcblk0
   ```

### Writing Home Assistant to the eMMC

1. When the ODROID-N2+ shows up as a drive on your computer, write Home Assistant to it with the Home Assistant Installer.
   - For the steps, refer to [Writing Home Assistant to your boot medium](#writing-home-assistant-to-your-boot-medium). Under **Select your drive**, select the ODROID-N2+.
   - If you use [balenaEtcher](https://www.balena.io/etcher/) instead, use the latest stable version of Home Assistant OS for the [ODROID-N2+](https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos['odroid-n2']}}/haos_odroid-n2-{{site.data.version_data.hassos['odroid-n2']}}.img.xz) (haos_odroid-n2-{{site.data.version_data.hassos['odroid-n2']}}.img.xz).
   - In Balena, use **Flash from file**. **Flash from URL** does not work on all systems.
2. When the installer has finished writing, disconnect the ODROID-N2+ from your computer.
   - Remove the power cable.
   - Remove the USB and HDMI cables.
   - Make sure to toggle the boot mode switch back to MMC.
3. Put the ODROID back in its case.
4. Continue with [Starting up your ODROID](#starting-up-your-odroid).

## Flashing an ODROID-M1S

Home Assistant can be flashed to an ODROID-M1S by connecting the device directly to your computer via the USB-OTG connection on the front of the board. 
Unlike other ODROID boards, the M1S does not have a socket for an optional  <abbr title="embedded MultiMediaCard">eMMC</abbr> module. It also does not have a separate flash chip that holds a dedicated bootloader.
Instead, the M1S has a built-in 64GB <abbr title="embedded MultiMediaCard">eMMC</abbr> soldered directly on the board that holds a bootloader by default. This guide shows you how to install the {% term "Home Assistant Operating System" %} to the built-in <abbr title="embedded MultiMediaCard">eMMC</abbr>.

<ins>**Warning:</ins> Installing Home Assistant OS replaces the firmware and <abbr title="secondary program loader">SPL</abbr> on the <abbr title="embedded MultiMediaCard">eMMC</abbr> with the mainline version provided by the Home Assistant OS. As a result, it is not possible to use the SD card with the EMMC2UMS image anymore, because the mainline <abbr title="secondary program loader">SPL</abbr> is not compatible with U-Boot in the EMMC2UMS image at this time (February 2024). This does not pose any problem for standard use, just makes it more complicated in case you want to return to the Hardkernel-provided OS (see [Restoring the Hardkernel bootloader](#restoring-the-hardkernel-bootloader)).**

Prerequisites:

- A small SD card.
- Another computer.
- A USB 2.0 to micro-USB cable.
- The special Hardkernel eMMC-to-USB-mass-storage image.

### Booting into mass-storage mode

1. Download [ODROID-M1S_EMMC2UMS.img](https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img).
2. Use [balenaEtcher](https://www.balena.io/etcher/) or another tool to flash the UMS utility onto an SD card.
   - Use **Flash from file**. **Flash from URL** does not work on all systems.
      (balenaEtcher complains that something went wrong during flashing. You can ignore this message)
3. Insert that SD card into your ODROID-M1S.
4. Connect the ODROID-M1S to your computer with the USB 2.0 to micro-USB cable.
5. Connect the power to start the ODROID-M1S.
   - Result: The ODROID-M1S starts from the SD card, and its eMMC shows up as a USB drive on your computer.

### Writing Home Assistant to the eMMC of the ODROID-M1S

1. When the ODROID-M1S shows up as a drive on your computer, write Home Assistant to it with the Home Assistant Installer.
   - For the steps, refer to [Writing Home Assistant to your boot medium](#writing-home-assistant-to-your-boot-medium). Under **Select your drive**, select the ODROID-M1S.
   - If you use [balenaEtcher](https://www.balena.io/etcher/) instead, use the latest stable version of Home Assistant OS for the [ODROID-M1S](https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos['odroid-m1s']}}/haos_odroid-m1s-{{site.data.version_data.hassos['odroid-m1s']}}.img.xz).
2. When the installer has finished writing, disconnect the power and USB cables, and remove the SD card with the EMMC2UMS image.
3. Continue with [Starting up your ODROID](#starting-up-your-odroid).

#### Restoring the Hardkernel bootloader

If you want to restore your M1S back into Hardkernel's initial state, you have to restore the HK's bootloader.
A reliable way of reflashing the eMMC with an operating system of your choice is to use Home Assistant OS to flash the EMMC2UMS image which turns the ODROID-M1S into USB Mass Storage device. Once you have flashed the EMMC2UMS image, you can flash any OS again. You need a micro USB cable to connect ODROID-M1S to PC.

Note: These commands render your current Home Assistant OS installation unbootable!

Use the local terminal (HDMI/keyboard) to access the system console. On the Home Assistant CLI (command line), enter `login` to enter the root shell and use `curl` to download an image and `dd` it to the eMMC block device:

```sh
curl -L -A "Mozilla/5.0" https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img | sudo dd of=/dev/mmcblk0 bs=4M status=progress conv=fsync
```

This way, the device starts in the UMS mode on the next boot with the SD card removed. Follow the [Install over USB from PC](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide#install_over_usb_from_pc) to install a different operating system.

{% include installation/container.md %}

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't write Home Assistant to your boot medium.

#### Resolution

Write Home Assistant to your boot medium with balenaEtcher instead:

1. **Notice**: This procedure writes the {% term "Home Assistant Operating System" %} onto your device.
   - This means you lose all the data as well as the previously installed operating system.
   - Back up your data before continuing with the next step.
2. Attach the Home Assistant boot medium (eMMC module or SD card) to your computer.
   - For the notes on the ODROID-N2+, ODROID-M1S, and ODROID-M1, refer to step 1 of [Writing Home Assistant to your boot medium](#writing-home-assistant-to-your-boot-medium).
3. Download and start <a href="https://www.balena.io/etcher" target="_blank">balenaEtcher</a>. You may need to run it with administrator privileges on Windows.
4. Download the image to your computer.
   - Copy the URL for the image. Make sure to select the correct link for your version of ODROID.
    {% tabbed_block %}
    {% for variant in site.installation.types[page.installation_type].variants %}

    - title: {{ variant.name }}
      content: |

        {% raw %}```{% endraw %}text
        {{release_url}}/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
        {% raw %}```{% endraw %}

        {% if variant.key == "odroid-n2" %}
        [Guide: Flashing ODROID-N2 using OTG-USB](#flashing-an-odroid-n2)
        {% elsif variant.key == "odroid-m1s" %}
        [Guide: Flashing ODROID-M1S using OTG-USB](#flashing-an-odroid-m1s)
        {% endif %}

    {% endfor %}
    {% endtabbed_block %}

    *Select and copy the URL or use the "copy" button that appears when you hover it.*
   - Paste the URL into your browser to start the download.
5. Extract the file you just downloaded.
6. Select **Flash from file** and select the image you just extracted.
   - Do not use **Flash from URL**. It does not work on some systems.
    ![Screenshot of balenaEtcher showing Flash from file selected.](/images/installation/etcher1_file.png)
7. **Select target**.
    ![Screenshot of balenaEtcher showing the select target button highlighted.](/images/installation/etcher3.png)
8. Select the boot medium (eMMC module or SD card) you want to use for your installation.
    ![Screenshot of balenaEtcher showing the targets available.](/images/installation/etcher4.png)
9. Select **Flash!** to start writing the image.
    - If the operation fails, decompress the .xz file and try again.
    ![Screenshot of balenaEtcher showing the Flash button highlighted.](/images/installation/etcher5.png)
    - When balenaEtcher has finished writing the image, you see a confirmation.
    ![Screenshot of balenaEtcher showing that the installation has completed.](/images/installation/etcher6.png)

Then continue with [Starting up your ODROID](#starting-up-your-odroid).

Internet is required because Home Assistant OS from this image does not contain all Home Assistant components yet. It downloads the latest version of Home Assistant Core on first start.
You can reach your new Home Assistant within a few minutes. In the browser of your desktop system, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% enddetails %}

_We get commissions for purchases made through links in this post._
