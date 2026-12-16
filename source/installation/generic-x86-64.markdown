---
title: "Generic x86-64"
description: "Install the Home Assistant Operating System on Generic x86-64 systems such as the Intel NUC with the Home Assistant Installer"
installation_type: generic-x86-64
---
{% comment %}
The Container section comes from source/_includes/installation/container.md.
{% endcomment %}

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

On an x86-64 computer, the {% term "Home Assistant Operating System" %} runs directly on the hardware, without another operating system.
For example, an Intel NUC, a Beelink or Minisforum mini PC, or a desktop PC that you no longer use.
The Home Assistant Operating System replaces everything on the drive of that computer.

The [Home Assistant Installer](/installation/installer/) installs the Home Assistant Operating System for you. For the steps, refer to [Installing the Home Assistant Operating System with the Home Assistant Installer](#installing-the-home-assistant-operating-system-with-the-home-assistant-installer).
This is the recommended way to install the Home Assistant Operating System.

If the installer doesn't work for you, refer to [Other ways to install the Home Assistant Operating System](#other-ways-to-install-the-home-assistant-operating-system).
To run Home Assistant next to other software instead, use [Home Assistant Container](#install-home-assistant-container).
Home Assistant Container doesn't support apps.

In this guide, *mini PC* means the x86-64 computer that will run Home Assistant.
*Your computer* means the computer where you run the Home Assistant Installer.

## Prerequisites

<div class="hardware-list">

- ![](/images/installation/hardware/mini-pc.svg)A mini PC with an Intel or AMD processor that supports 64-bit and UEFI boot.
  - Most computers made in the last 10 years support UEFI boot.
- ![](/images/installation/hardware/ssd.svg)A drive in the mini PC for Home Assistant, with at least 32&nbsp;GB. For example, an SSD or NVMe drive.
  - The drive must support 512-byte logical sectors (512n or 512e). Most drives support this. Some NVMe SSDs and hard drives only use native 4K sectors (4Kn). Home Assistant OS can't start from these drives.
- ![](/images/installation/hardware/ethernet-cable.svg)An Ethernet cable that connects the mini PC to your network. The network needs internet access, because Home Assistant downloads its latest version on the first start.
  - With [Method 2](#method-2-writing-home-assistant-os-to-the-drive-of-your-mini-pc), you can use Wi-Fi instead, if your mini PC has Wi-Fi.

</div>

## Preparing your mini PC

Before you install the Home Assistant Operating System, connect the mini PC and change a few settings in its BIOS.
The BIOS is the settings menu of the mini PC. It opens before any operating system starts.
Make sure the following are set in the mini PC's BIOS:

- UEFI boot mode must be enabled.
- Secure Boot must be disabled.
- To start the mini PC from a USB stick, booting from USB must be allowed.
- The SATA mode must be AHCI for Home Assistant OS to find the drive.

Every BIOS looks different, and the settings can have slightly different names. Some tips for finding your way:

- You use the BIOS with the keyboard. Move with the arrow keys, open or change a setting with <kbd>Enter</kbd>, and go back with <kbd>Esc</kbd>. Some BIOS versions also work with a mouse.
- Most BIOS versions list the keys at the bottom of the screen. For example, <kbd>F10</kbd> to save and exit.
- Most settings are in menus with names like **Boot**, **Security**, or **Advanced**.
- If you're not sure about a setting, leave it as it is. To leave the BIOS without saving anything, press <kbd>Esc</kbd> and choose to discard your changes.

The following screenshots are from a 7th generation Intel NUC system. The BIOS menu will likely look different on your system. However, the options should still be present and named similarly.

To prepare your mini PC, follow these steps:

1. With the mini PC powered off, connect a keyboard, a screen, and an Ethernet cable to the mini PC.
   - Connect the other end of the Ethernet cable to your router or a network switch. Use the same network as your computer, and make sure that your network has internet access.
2. To enter the BIOS, power on your mini PC and repeatedly press the `F2` key (on some systems this might be `Del`, `Esc`, `F1`, or `F10`).
   - Start pressing the key right after you power on the mini PC. If the mini PC starts its operating system instead, power it off and try again, or try another key.

   ![Enter BIOS using F2, Del, F1, or F10 key](/images/installation/intel-nuc-enter-bios.jpg)

3. Make sure the UEFI Boot mode is enabled.
   - Look in the **Boot** menu. The setting is often called **UEFI Boot**, **Boot mode**, or **UEFI/Legacy boot**. Choose **UEFI**, not **Legacy** or **CSM**.

   ![Enable UEFI Boot mode](/images/installation/intel-nuc-uefi-boot.jpg)

4. Disable Secure Boot.
   - Look in the **Boot** or **Security** menu. The setting is usually called **Secure Boot**.

   ![Disable Secure Boot mode](/images/installation/intel-nuc-disable-secure-boot.jpg)

5. If the BIOS has a SATA mode setting, set it to **AHCI**, not RAID or RST.
   - Look in the **Advanced** menu, under a name like **SATA configuration** or **Storage**. If you can't find this setting, skip this step.
6. If the BIOS has a setting for booting from USB devices, enable it.
   - You need this for Method 1, for Method 3 with a USB stick, and for the Ubuntu method. You don't need it if you write the drive on your computer, with Method 2 or with balenaEtcher.
   - Look in the **Boot** menu. The setting is often called **USB boot** or **Boot from USB devices**. If you can't find this setting, skip this step.
7. Save your changes, then power off the mini PC.
   - Use the save key shown at the bottom of the screen, often <kbd>F10</kbd>, or choose **Save changes and exit** in the **Exit** menu. Confirm with <kbd>Enter</kbd>.
   - Result: The mini PC restarts. Power it off before it starts an operating system, or let it start and shut it down.

### Changing the boot order of your mini PC

The boot order decides which drive or USB stick the mini PC starts from. The mini PC tries the devices from the top of the list down.
You might need to change the boot order in these cases:

- The mini PC doesn't start from your USB stick, and its boot menu doesn't list the USB stick.
- After the installation, the mini PC starts another operating system instead of Home Assistant.

To change the boot order, follow these steps:

1. If you want to start from a USB stick, insert the USB stick into the mini PC first.
   - Many BIOS versions only list USB sticks that are connected.
2. Power on the mini PC and enter the BIOS, the same way as in [Preparing your mini PC](#preparing-your-mini-pc).
3. Open the **Boot** menu and find the boot order.
   - It's often called **Boot priority**, **Boot order**, or **Boot option #1**.
4. Move the device that you want to start from to the top of the list.
   - The keys for this are often shown on the screen. For example, <kbd>+</kbd> and <kbd>-</kbd>, or <kbd>F5</kbd> and <kbd>F6</kbd>.
   - Some BIOS versions show a list of slots instead. Select **Boot option #1**, then select the device.
   - The USB stick is often listed with its brand name. The Home Assistant drive is listed with the name of the drive, for example its model.
5. Save your changes and exit.
   - Result: The next time the mini PC starts, it starts from the device at the top of the list.

## Installing the Home Assistant Operating System with the Home Assistant Installer

Follow these sections in order. At the end, Home Assistant runs on your mini PC, and you can open it in your browser.

### Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="mini PC" %}

### Allowing the Home Assistant Installer to write to the drive

{% include installation/drive_write_prompts.md %}

### Installing Home Assistant OS with one of three methods

With the Home Assistant Installer, you can install the {% term "Home Assistant Operating System" %} on your mini PC in three ways.
Choose one of the following methods, and follow only the steps of that method.
All three methods install the same Home Assistant Operating System.

- [Method 1: Installing Home Assistant OS from a USB installer](#method-1-installing-home-assistant-os-from-a-usb-installer): The installer writes a USB stick on your computer. You start the mini PC from the USB stick, and the USB stick installs Home Assistant on the drive of the mini PC. This is the recommended method.
- [Method 2: Writing Home Assistant OS to the drive of your mini PC](#method-2-writing-home-assistant-os-to-the-drive-of-your-mini-pc): You take the drive out of the mini PC and connect the drive to your computer with a USB adapter. The installer writes Home Assistant OS to the drive.
- [Method 3: Installing Home Assistant OS from an ISO file](#method-3-installing-home-assistant-os-from-an-iso-file): The installer saves an ISO file. You write the file to a USB stick with another tool, burn it to a disc, or attach it to a virtual machine.

#### Method 1: Installing Home Assistant OS from a USB installer

With this method, the Home Assistant Installer writes a USB stick on your computer. Then you start the mini PC from the USB stick, and the USB stick installs Home Assistant OS on the drive of the mini PC.
This is the recommended method.

Prerequisites:

- You prepared your mini PC. For the steps, refer to [Preparing your mini PC](#preparing-your-mini-pc).
- A USB stick with at least 4&nbsp;GB. The installer erases everything on the USB stick.
- Administrator access on your computer. The installer needs it to write the drive.

To install Home Assistant OS from a USB installer, follow these steps:

1. Insert the USB stick into your computer.
2. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/minipc-installer/welcome.png)

3. On the **What would you like to install on?** screen, select **Mini PC or other computer**.

   ![The What would you like to install on? screen with the Mini PC or other computer option.](/images/installation/minipc-installer/path-selection.png)

4. On the **How will you install?** screen, select **Create a USB installer**.

   ![The How will you install? screen with Create a USB installer as the first option.](/images/installation/minipc-usb-stick/01-method.png)

5. On the **Select your drive** screen, select your USB stick, then select **Next**.

   ![The Select your drive screen with the USB stick selected.](/images/installation/minipc-usb-stick/02-usb-stick.png)

   - On Windows, the installer first says that writing to a drive needs administrator access. Select **Restart as administrator**, then select **Yes** in the Windows prompt. The installer opens again on this step, with your choices kept.

     ![The Select your drive screen on Windows with the message that writing to a drive needs administrator access and the Restart as administrator button.](/images/installation/minipc-usb-stick/02a-admin.png)

   - Check the size and name of the drive, so that you don't erase another drive.
   - If your USB stick isn't listed, select **Refresh**.
6. On the **Ready to create** screen, check your selections, then select **Create**.

   ![The Ready to create screen with the Home Assistant OS version and the USB stick.](/images/installation/minipc-usb-stick/03-summary.png)

7. In the **Erase drive and install?** dialog, select **Erase and install**.

   ![The Erase drive and install? dialog for the USB stick.](/images/installation/minipc-usb-stick/04-erase-dialog.png)

   - On macOS and Linux, your computer asks for your password to write the drive. For what to select, refer to [Allowing the Home Assistant Installer to write to the drive](#allowing-the-home-assistant-installer-to-write-to-the-drive).
   - If the installer says that your computer couldn't eject the drive, eject the USB stick before you remove it.
   - Result: The installer downloads Home Assistant OS, writes the USB stick, checks it, and ejects it. Then it shows **Your USB stick is ready**.

   ![The installer downloading Home Assistant OS to create the USB installer.](/images/installation/minipc-usb-stick/05-progress.png)

   ![The Almost there! screen that says the USB stick is ready.](/images/installation/minipc-usb-stick/06-success.png)

8. Remove the USB stick from your computer, and insert it into the mini PC.
   - Keep the Home Assistant Installer open on your computer.
9. Power on the mini PC and start it from the USB stick.
   - To start from the USB stick, open the boot menu of the mini PC while it starts. Often, the key for the boot menu is <kbd>F10</kbd>, <kbd>F11</kbd>, or <kbd>F12</kbd>.
   - If the mini PC has no boot menu, or the USB stick isn't listed, move the USB stick to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
   - Result: The mini PC shows **Home Assistant Installer**, with a list of disks.
10. On the mini PC, select the drive for Home Assistant and press <kbd>Enter</kbd>.

    ![The Home Assistant Installer on the mini PC with a list of disks.](/images/installation/minipc-live-installer/01-disks.png)

    - Use the arrow keys and <kbd>Enter</kbd>.
    - Some devices are listed under **Not shown** instead. For example, the USB stick itself, other USB drives, SD cards, and disks without 512-byte sectors.
11. On the **Erase this disk?** screen, select **Erase and install**.

    ![The Erase this disk? screen on the mini PC.](/images/installation/minipc-live-installer/02-erase-confirm.png)

    - Keep the USB stick connected.
    - Result: The installer on the USB stick writes Home Assistant OS to the drive, then shows **Home Assistant OS is installed**.

    ![The installer on the mini PC writing Home Assistant OS to the drive.](/images/installation/minipc-live-installer/03-writing.png)

    ![The Home Assistant OS is installed screen on the mini PC.](/images/installation/minipc-live-installer/04-done.png)

12. Remove the USB stick from the mini PC, then select **Restart**.
    - If the mini PC starts another operating system instead of Home Assistant, move the drive with Home Assistant to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
    - Result: Home Assistant starts on the mini PC and downloads its latest version.
13. On your computer, select **Next** in the Home Assistant Installer.

    ![The installer looking for the device on the network.](/images/installation/minipc-usb-stick/07-setup.png)

    - Keep the mini PC powered, and don't select **Skip** in the installer.
    - Allow about 20 minutes for Home Assistant to finish installing, depending on your internet connection.
    - If the installer shows **This is taking longer than usual** after 5 minutes, or **Your device didn't show up** after 30 minutes, follow the tips that it shows.
    - Result: The installer shows **Open Home Assistant**.

    ![The You're all set! screen with the Open Home Assistant button.](/images/installation/minipc-usb-stick/08-done.png)

14. Continue with [Accessing Home Assistant](#accessing-home-assistant).

#### Method 2: Writing Home Assistant OS to the drive of your mini PC

With this method, you connect the drive of the mini PC to your computer, and the Home Assistant Installer writes Home Assistant OS to the drive.
Then you put the drive back into the mini PC and start it.

Prerequisites:

- You prepared your mini PC. For the steps, refer to [Preparing your mini PC](#preparing-your-mini-pc).
- A USB adapter for the drive of the mini PC. For example, a USB-to-NVMe adapter or a USB-to-SATA adapter.
- Administrator access on your computer. The installer needs it to write the drive.

To write Home Assistant OS to the drive of your mini PC, follow these steps:

1. Take the drive out of the mini PC and connect the drive to your computer with the USB adapter.
2. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/minipc-installer/welcome.png)

3. On the **What would you like to install on?** screen, select **Mini PC or other computer**.

   ![The What would you like to install on? screen with the Mini PC or other computer option.](/images/installation/minipc-installer/path-selection.png)

4. On the **How will you install?** screen, select **Write the mini PC's drive here**.

   ![The How will you install? screen with Write the mini PC's drive here as the second option.](/images/installation/minipc-usb-stick/01-method.png)

5. On the **Which processor does your mini PC have?** screen, select **Intel/AMD (x86-64)**.

   ![The Which processor does your mini PC have? screen.](/images/installation/minipc-drive/02-architecture.png)

   - The **ARM (aarch64)** option is for ARM64 computers with UEFI firmware. For example, Ampere-based servers. This guide doesn't cover them. For these computers, refer to [Generic systems](https://contributors.home-assistant.io/os/operating-system/generic/) in the developer documentation.
6. On the **Select your drive** screen, select the drive of the mini PC, then select **Next**.

   ![The Select your drive screen with the drive of the mini PC selected.](/images/installation/minipc-drive/03-drive.png)

   - On Windows, the installer first says that writing to a drive needs administrator access. Select **Restart as administrator**, then select **Yes** in the Windows prompt. The installer opens again on this step, with your choices kept.

     ![The Select your drive screen on Windows with the message that writing to a drive needs administrator access and the Restart as administrator button.](/images/installation/minipc-drive/03a-admin.png)

   - Check the size and name of the drive, so that you don't erase another drive.
   - If the drive isn't listed, select **Refresh**.
7. Under **Set up Wi-Fi**, leave **Connect to Wi-Fi** turned off to use Ethernet.

   ![The Set up Wi-Fi screen with Connect to Wi-Fi turned off.](/images/installation/minipc-drive/04-wifi.png)

   - Ethernet is recommended. For more information, refer to [How Home Assistant runs](/installation/how-home-assistant-runs/).
   - To use Wi-Fi instead, turn on **Connect to Wi-Fi** and enter the **Network name** and **Password**. Only WPA2 and WPA2/WPA3 networks with a password work. Open networks, WPA3-only networks, and hidden networks aren't supported.
   - Select **Next**.
8. On the **Ready to install** screen, check your selections, then select **Install**.

   ![The Ready to install screen with the processor, the target drive, and the Home Assistant OS version.](/images/installation/minipc-drive/05-confirm.png)

9. In the **Erase drive and install?** dialog, select **Erase and install**.

   ![The Erase drive and install? dialog for the drive.](/images/installation/minipc-drive/06-erase-dialog.png)

   - On macOS and Linux, your computer asks for your password to write the drive. For what to select, refer to [Allowing the Home Assistant Installer to write to the drive](#allowing-the-home-assistant-installer-to-write-to-the-drive).
   - Result: The installer downloads Home Assistant OS, writes it to the drive, and verifies what it wrote. Then the installer ejects the drive.
   - If the installer says that your computer couldn't eject the drive, eject the drive before you disconnect it.

   ![The installer downloading the Home Assistant image.](/images/installation/minipc-drive/07-progress.png)

   ![The Almost there! screen that says Home Assistant OS has been written to the storage device.](/images/installation/minipc-drive/08-success.png)

10. Keep the installer open and continue with [Starting up your mini PC](#starting-up-your-mini-pc).

#### Method 3: Installing Home Assistant OS from an ISO file

With this method, the Home Assistant Installer saves an ISO file on your computer. Then you write the ISO file to a USB stick with another tool, or burn it to a disc, and install Home Assistant OS from there.
Use this method if you want to use your own tool to write the USB stick, or if you want to install Home Assistant OS in a virtual machine.

Prerequisites:

- For a mini PC: You prepared your mini PC. For the steps, refer to [Preparing your mini PC](#preparing-your-mini-pc).
- For a virtual machine: The virtual machine uses UEFI boot with Secure Boot disabled, and has a network connection with internet access.

To install Home Assistant OS from an ISO file, follow these steps:

1. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/minipc-installer/welcome.png)

2. On the **What would you like to install on?** screen, select **Mini PC or other computer**.

   ![The What would you like to install on? screen with the Mini PC or other computer option.](/images/installation/minipc-installer/path-selection.png)

3. On the **How will you install?** screen, select **Save an ISO file**.

   ![The How will you install? screen with Save an ISO file as the third option.](/images/installation/minipc-usb-stick/01-method.png)

4. On the **Where should the ISO be saved?** screen, choose the **Folder** and the **File name**, then select **Next**.

   ![The Where should the ISO be saved? screen with the Folder and File name fields.](/images/installation/minipc-iso-file/01-save-location.png)

5. On the **Ready to create** screen, check your selections, then select **Create**.

   ![The Ready to create screen with the Home Assistant OS version and the save location.](/images/installation/minipc-iso-file/02-summary.png)

   - Result: The installer downloads Home Assistant OS and builds the ISO file. Then it shows **Your ISO file is saved**.

   ![The installer downloading Home Assistant OS and building the ISO file.](/images/installation/minipc-iso-file/03-progress.png)

   ![The Almost there! screen that says the ISO file is saved.](/images/installation/minipc-iso-file/04-success.png)

6. Prepare the ISO file:
   - For a mini PC, write the ISO file to a USB stick with a tool like Rufus or [balenaEtcher](https://www.balena.io/etcher), or burn the ISO file to a disc.
   - For a virtual machine, attach the ISO file as a CD/DVD drive.
7. Power on the mini PC or the virtual machine and start it from the USB stick, the disc, or the ISO file.
   - On a mini PC, open the boot menu while it starts. Often, the key for the boot menu is `F10`, `F11`, or `F12`.
   - If the mini PC has no boot menu, or the USB stick or disc isn't listed, move the USB stick or disc to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
   - Result: The mini PC or virtual machine shows **Home Assistant Installer**, with a list of disks.
8. Select the drive for Home Assistant and press <kbd>Enter</kbd>.

   ![The Home Assistant Installer on the mini PC with a list of disks.](/images/installation/minipc-live-installer/01-disks.png)

   - Use the arrow keys and <kbd>Enter</kbd>.
   - The list shows which disks can't be used, and why. For example, **Can't be used: smaller than 32 GB**.
   - Some devices are listed under **Not shown:** instead. For example, the USB stick itself, other USB drives, SD cards, and disks without 512-byte sectors.
9. On the **Erase this disk?** screen, select **Erase and install**.

   ![The Erase this disk? screen on the mini PC.](/images/installation/minipc-live-installer/02-erase-confirm.png)

   - Keep the USB stick, disc, or ISO file connected.
   - Result: The installer writes Home Assistant OS to the drive, then shows **Home Assistant OS is installed**.

   ![The installer on the mini PC writing Home Assistant OS to the drive.](/images/installation/minipc-live-installer/03-writing.png)

   ![The Home Assistant OS is installed screen on the mini PC.](/images/installation/minipc-live-installer/04-done.png)

10. Remove the USB stick or disc, or detach the ISO file, then select **Restart**.
    - If the mini PC starts another operating system instead of Home Assistant, move the drive with Home Assistant to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
    - Result: Home Assistant starts and downloads its latest version.
11. On your computer, select **Next** in the Home Assistant Installer.

    ![The installer looking for the device on the network.](/images/installation/minipc-iso-file/05-setup.png)

    - Keep the mini PC or virtual machine powered, and don't select **Skip** in the installer.
    - Allow about 20 minutes for Home Assistant to finish installing, depending on your internet connection.
    - If the installer shows **This is taking longer than usual** after 5 minutes, or **Your device didn't show up** after 30 minutes, follow the tips that it shows.
    - Result: The installer shows **Open Home Assistant**.

    ![The You're all set! screen with the Open Home Assistant button.](/images/installation/minipc-iso-file/06-done.png)

12. Continue with [Accessing Home Assistant](#accessing-home-assistant).

### Starting up your mini PC

Follow these steps after [Method 2: Writing Home Assistant OS to the drive of your mini PC](#method-2-writing-home-assistant-os-to-the-drive-of-your-mini-pc).

1. Install the drive in your mini PC.
2. If the Ethernet cable isn't connected, connect one end to your mini PC and the other end to your router or a network switch. Use the same network as your computer, and make sure that your network has internet access.
   - If you set up Wi-Fi in the installer, you can skip this step.
3. Power on the mini PC.
   - If you have a screen connected to the mini PC, after a minute or so the Home Assistant welcome banner appears.
   - If the mini PC starts another operating system instead of Home Assistant, move the drive with Home Assistant to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
4. In the Home Assistant Installer, select **Next**.

   ![The installer looking for the device on the network.](/images/installation/minipc-drive/09-setup.png)

   - Keep the mini PC powered, and don't select **Skip** in the installer.
   - Allow about 20 minutes for Home Assistant to finish installing, depending on your internet connection.
   - If the installer shows **This is taking longer than usual** after 5 minutes, or **Your device didn't show up** after 30 minutes, follow the tips that it shows.
   - Result: The installer shows **Open Home Assistant**.

   ![The You're all set! screen with the Open Home Assistant button.](/images/installation/minipc-drive/10-done.png)

5. Continue with [Accessing Home Assistant](#accessing-home-assistant).

### Accessing Home Assistant

{% include installation/accessing_home_assistant.md device="mini PC" %}

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

## Other ways to install the Home Assistant Operating System

The [Home Assistant Installer](/installation/installer/) is the recommended way to install the {% term "Home Assistant Operating System" %}.
If the installer doesn't run on your computer, or it can't write to your drive, write the Home Assistant Operating System with [Ubuntu on a USB flash drive](#method-1-installing-home-assistant-os-from-ubuntu-on-a-usb-flash-drive) or [balenaEtcher](#method-2-writing-home-assistant-os-with-balenaetcher) instead.

To install the Home Assistant Operating System without the Home Assistant Installer, choose one of the following methods, and follow only the steps of that method.
If you only need the image, [download the image][generic-x86-64].

### Method 1: Installing Home Assistant OS from Ubuntu on a USB flash drive

Prerequisites:

- You prepared your mini PC. For the steps, refer to [Preparing your mini PC](#preparing-your-mini-pc).
- A USB flash drive with at least 8&nbsp;GB.
- An internet connection.
- You backed up the data on the internal drive of your mini PC.
  If Home Assistant is already installed on it, [create a backup](/common-tasks/general/backups/#creating-a-manual-backup) and [download it](/common-tasks/general/backups/#downloading-your-local-backups) to another device.

{% caution %}
**Risk of data loss**

This procedure writes the {% term "Home Assistant Operating System" %} onto the internal drive of your mini PC.
It erases all data on it, including any operating system that is installed.
Back up your data before you continue.
{% endcaution %}

To install Home Assistant OS from Ubuntu on a USB flash drive, follow these steps:

1. Create a *live operating system* on a USB flash drive:
   - Follow the [Ubuntu Desktop instructions](https://documentation.ubuntu.com/desktop/en/latest/tutorial/try-ubuntu-desktop/) on writing an Ubuntu Desktop ISO file onto a USB device.
2. Insert the USB flash drive into the system on which you want to run Home Assistant.
   - Boot the live operating system.
   - You might need to adjust boot order or use <kbd>F10</kbd> (it might be a different F-key depending on the BIOS) to select the USB flash drive as boot device. For the steps to change the boot order, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
3. When prompted, make sure to select **Try Ubuntu**. This runs Ubuntu on the USB flash device.
   - The system then starts Ubuntu.
   - Connect your system to your network and make sure it has internet access.
4. In Ubuntu, open a browser and open the current documentation page, so you can follow the steps.
   - From there, [download the image][generic-x86-64].
5. In Ubuntu, in the bottom left corner, select **Show Applications**.
6. In the applications, search and open **Disks** and start restoring the Home Assistant OS image:
   1. In **Disks**, on the left side, select the internal disk device you want to install Home Assistant OS onto.
   2. On top of the screen, select the three dots {% icon "mdi:dots-vertical" %} menu and select **Restore Disk Image...**.

      ![Restore disk image: select three dots menu](/images/installation/ubuntu_restore_disk_image.png)

   3. Select the image you just downloaded.

      ![Restore disk image: select image](/images/installation/select_haos.png)

   4. Select **Start Restoring...**.

      ![Restore disk image: start restoring](/images/installation/start_restoring.png)

   5. Confirm by selecting **Restore**.

      ![Restore disk image: select Restore](/images/installation/restore.png)

      - If you get an **Error unmounting filesystem** message that says **target is busy**, one of the following is the likely cause:
        - Ubuntu is running from your internal disk instead of the USB flash drive. Restart the mini PC from the USB flash drive. When prompted, select **Try Ubuntu**, not **Install Ubuntu**.
        - Live Ubuntu is using the swap partition of an existing Linux installation. If the drive you're installing Home Assistant OS onto has a **Swap** partition, select it and select the stop button to unmount it. Then try restoring again.
   6. In the partitions overview, you should now see the restore operation in progress.
      - The Home Assistant Operating System is now being installed on your system.

        ![Restore disk image: Restoring...](/images/installation/haos_restoring.png)

7. After the Home Assistant Operating System is installed, shut down the system.
   - After Ubuntu has been shut down, remove the USB flash drive (Ubuntu will inform you when this is the case).
8. Power on the mini PC.
   - If the mini PC starts another operating system instead of Home Assistant, move the drive with Home Assistant to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
9. In the browser of your computer, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.
    - If Home Assistant doesn't open, try the other addresses in [Accessing Home Assistant](#accessing-home-assistant).

### Method 2: Writing Home Assistant OS with balenaEtcher

Prerequisites:

- You prepared your mini PC. For the steps, refer to [Preparing your mini PC](#preparing-your-mini-pc).
- A USB adapter for the drive of the mini PC.
- An internet connection.
- You backed up the data on the drive of your mini PC.
  If Home Assistant is already installed on it, [create a backup](/common-tasks/general/backups/#creating-a-manual-backup) and [download it](/common-tasks/general/backups/#downloading-your-local-backups) to another device.

{% caution %}
**Risk of data loss**

This procedure writes the {% term "Home Assistant Operating System" %} onto the drive of your mini PC.
It erases all data on it, including any operating system that is installed.
Back up your data before you continue.
{% endcaution %}

To write the image to the drive with balenaEtcher, follow these steps:

1. Attach the Home Assistant boot medium (storage device) to your computer.
2. Download and start <a href="https://www.balena.io/etcher" target="_blank">balenaEtcher</a>. You might need to run it with administrator privileges on Windows.
3. Download the image to your computer.
   - Copy the URL for the image.

    {% raw %}```{% endraw %}text
    {{release_url}}/{{site.data.version_data.hassos['generic-x86-64']}}/haos_generic-x86-64-{{site.data.version_data.hassos['generic-x86-64']}}.img.xz
    {% raw %}```{% endraw %}

4. Paste the URL into your browser to start the download.
5. Extract the file you just downloaded.
6. Select **Flash from file** and select the image you just extracted.
   - Do not use **Flash from URL**. It does not work on some systems.

    ![balenaEtcher showing Flash from file selected.](/images/installation/etcher1_file.png)
    
7. **Select target**.

    ![balenaEtcher showing the select target button highlighted.](/images/installation/etcher3.png)
    
8. Select the boot medium (storage device) you want to use for your installation.

    ![balenaEtcher showing the targets available.](/images/installation/etcher4.png)
    
9. Select **Flash!** to start writing the image.
    - If the operation fails, extract the .xz file and try again.

    ![balenaEtcher showing the Flash button highlighted.](/images/installation/etcher5.png)
    
    - When balenaEtcher has finished writing the image, you will see a confirmation.

    ![balenaEtcher showing that the installation has completed.](/images/installation/etcher6.png)
    
10. Install the drive in your mini PC.
11. If the Ethernet cable isn't connected, connect one end to your mini PC and the other end to your router or a network switch. Use the same network as your computer, and make sure that your network has internet access.
12. Power on the mini PC.
    - If the mini PC starts another operating system instead of Home Assistant, move the drive with Home Assistant to the top of the boot order. For the steps, refer to [Changing the boot order of your mini PC](#changing-the-boot-order-of-your-mini-pc).
    - Result: Home Assistant starts and downloads its latest version. Allow about 20 minutes, depending on your internet connection.
13. In the browser of your computer, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.
    - If Home Assistant doesn't open, try the other addresses in [Accessing Home Assistant](#accessing-home-assistant).

{% include installation/container.md %}

## Troubleshooting

{% details "The Home Assistant Installer doesn't work on my computer" %}

### Symptom: The Home Assistant Installer doesn't work on my computer

The Home Assistant Installer doesn't run on your computer, or it can't install Home Assistant on your mini PC.

#### Resolution

1. Check [Troubleshooting installation problems](/installation/troubleshooting/) for the problem that you see. For example, a blocked network, the request limit of GitHub, or a drive that is in use.
2. If the installer still doesn't work, write the {% term "Home Assistant Operating System" %} image yourself. For the steps, refer to [Other ways to install the Home Assistant Operating System](#other-ways-to-install-the-home-assistant-operating-system).

{% enddetails %}

{% details "The mini PC can't find a bootable medium" %}

### Symptom: The mini PC can't find a bootable medium

After you install Home Assistant OS, the mini PC says that it can't find a bootable medium.

#### Resolution

You might need to add the EFI entry in your BIOS.
This can be accomplished either by using a live operating system (for example, Ubuntu) and running the following command (replace `<drivename>` with the appropriate drive name assigned by Linux, typically this will be `sda` or `nvme0n1` on NVMe SSDs):

  ```text
  efibootmgr --create --disk /dev/<drivename> --part 1 --label "HAOS" \
     --loader '\EFI\BOOT\bootx64.efi'
  ```

The efibootmgr command will only work if you booted the live operating system in UEFI mode, so be sure to boot from your USB flash drive in this mode.
Depending on your privileges on the prompt, you may need to run efibootmgr using sudo.

Or else, the BIOS might provide you with a tool to add boot options, there you can specify the path to the EFI file:

  ```text
  \EFI\BOOT\bootx64.efi
  ```

{% enddetails %}

[generic-x86-64]: {{release_url}}/{{site.data.version_data.hassos['generic-x86-64']}}/haos_generic-x86-64-{{site.data.version_data.hassos['generic-x86-64']}}.img.xz
