## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

{% if site.installation.types[page.installation_type].board %}

Follow this guide if you want to get started with Home Assistant easily or if you have little to no Linux experience.

{% if page.installation_type == 'odroid' %}

## Suggested hardware

You will need a few things to get started with installing Home Assistant. The links below lead to Ameridroid. If you’re not in the US, you should be able to find these items in web stores in your country.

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

{% endif %}

{% if page.installation_type == 'generic-x86-64' %}

{% important %}

<b>Prerequisites</b>

This guide assumes that you have a dedicated {{ site.installation.types[page.installation_type].board }} PC to exclusively run the {% term "Home Assistant Operating System" %}.

- This is typically an Intel or AMD-based system.
- The system must be 64-bit capable and be able to boot using UEFI.
  - Most systems produced in the last 10 years support the UEFI boot mode.
- The boot medium must support 512-byte logical sectors (512n or 512e).
  - Most drives support this. However, some NVMe SSDs and hard drives use native 4K sectors (4Kn) only. Home Assistant OS cannot boot from these, so avoid them for your boot medium.

<b>Summary</b>

1. First, you will need to configure your {{ site.installation.types[page.installation_type].board }} PC to use UEFI boot mode.
2. Then, write the {% term "Home Assistant Operating System" %} disk image to your boot medium.

If you only need the image, [download the image][generic-x86-64].

{% endimportant %}

## Configure the BIOS on your x86-64 hardware

To boot Home Assistant OS, the BIOS needs to have UEFI boot mode enabled and Secure Boot disabled. The following screenshots are from a 7th generation Intel NUC system. The BIOS menu will likely look different on your system. However, the options should still be present and named similarly.

1. To enter the BIOS, start up your x86-64 hardware and repeatedly press the `F2` key (on some systems this might be `Del`, `F1` or `F10`).
![Enter BIOS using F2, Del, F1 or F10 key](/images/installation/intel-nuc-enter-bios.jpg)

2. Make sure the UEFI Boot mode is enabled.
![Enable UEFI Boot mode](/images/installation/intel-nuc-uefi-boot.jpg)

3. Disable Secure Boot.
![Disable Secure Boot mode](/images/installation/intel-nuc-disable-secure-boot.jpg)

4. Save your changes and exit.

The BIOS configuration is now complete.

## Write HAOS onto your x86-64 hardware

Next, you need to write the Home Assistant Operating System image to the *boot medium*, which is the medium your x86-64 hardware will boot from when it is running Home Assistant.

{% note %}
HAOS has no integrated installer that writes the image automatically. You will write it manually using either the <b>Disks</b> utility from Ubuntu or Balena Etcher.
{% endnote %}

Typically, an internal medium like S-ATA hard disk, S-ATA SSD, M.2 SSD, or a non-removable eMMC is used for the x86-64 boot medium. Alternatively, an external medium can be used such as a USB SDD, though this is not recommended.

To write the HAOS image to the boot medium on your x86-64 hardware, there are 2 different methods:

  **Method 1 (recommended)**: Boot Ubuntu from a USB flash drive and install the {% term "Home Assistant Operating System" %} from there. It also works on laptops and PCs with internal hard disks.

  **Method 2**: With this method, you write the Home Assistant Operating disk image directly onto a boot medium from your regular computer. The steps are a bit more complex. If you have non-removable internal mediums (for example because you are using a laptop) or do not have the necessary adapter (for example an USB to S-ATA adapter) use method 1 instead.

### Method 1: Installing HAOS via Ubuntu booting from a USB flash drive

#### Required material

- Computer
- The target x86-64 hardware, on which you want to install the {% term "Home Assistant Operating System" %} (HAOS)
- USB flash drive (USB thumb drive is sufficient, it should be at least 8&nbsp;GB in size)
- Internet connection

#### To install HAOS via Ubuntu from a USB flash drive

1. **Notice**: This procedure will write the {% term "Home Assistant Operating System" %} onto your device.
   - This means you will lose all the data as well as the previously installed operating system.
   - Back up your data before carrying out this procedure.
2. Create a *live operating system* on a USB flash drive:
   - Follow the [Ubuntu Desktop instructions](https://documentation.ubuntu.com/desktop/en/latest/tutorial/try-ubuntu-desktop/) on writing an Ubuntu Desktop iso file onto a USB device.
3. Insert the USB flash drive into the system on which you want to run Home Assistant.
   - Boot the live operating system.
   - You might need to adjust boot order or use F10 (might be a different F-key depending on the BIOS) to select the USB flash drive as boot device.
4. When prompted, make sure to select **Try Ubuntu**. This runs Ubuntu on the USB flash device.
   - The system then starts Ubuntu.
   - Connect your system to your network and make sure it has internet access.
5. In Ubuntu, open a browser and open the current documentation page, so you can follow the steps.
   - From there, [download the image][generic-x86-64].
6. In Ubuntu, in the bottom left corner, select **Show Applications**.
7. In the applications, search and open **Disks** and start restoring the HAOS image:
   1. In **Disks**, on the left side, select the internal disk device you want to install HAOS onto.
   2. On top of the screen, select the three dots {% icon "mdi:dots-vertical" %} menu and select **Restore Disk Image...**.
      ![Restore disk image: select three dots menu](/images/installation/ubuntu_restore_disk_image.png)
   3. Select the image you just downloaded.
      ![Restore disk image: select image](/images/installation/select_haos.png)
   4. Select **Start Restoring...**.
      ![Restore disk image: start restoring](/images/installation/start_restoring.png)
   5. Confirm by selecting **Restore**.
      ![Restore disk image: select Restore](/images/installation/restore.png)
      - If you are getting an **Error unmounting filesystem** error message, stating that the **target is busy**:
      - Most likely, you are running Ubuntu on your internal disk. Instead, you need to run it on your stick.
        - Go back to step 3 and during start up, make sure you select **Try Ubuntu** (and NOT **Install Ubuntu**).
      - Another issue may be that live Ubuntu is using the Swap partition of an existing Linux installation.
        - If you see "Swap" listed as a partition on the drive you're going to install HAOS, just select the Swap partition, then press the stop button to unmount it and try the restore operation again.
   6. In the partitions overview, you should now see the restore operation in progress.
      - The Home Assistant Operating System is now being installed on your system.
        ![Restore disk image: Restoring...](/images/installation/haos_restoring.png)
8. Once the Home Assistant Operating System is installed, shut down the system.
   - Once Ubuntu has been shut down, remove the USB flash drive (Ubuntu will inform you when this is the case).
   - Your Home Assistant server is now set up and you can start using it.
   - To use it, proceed as described under [start up your generic x86-64](/installation/generic-x86-64#start-up-your-generic-x86-64).

### Method 2: Installing HAOS directly from a boot medium

{% note %}
Use this method only if Method 1 does not work for you.
{% endnote %}

#### Required material

- Computer
- The target x86-64 hardware, on which you want to install the {% term "Home Assistant Operating System" %} (HAOS)
- Boot medium
- Internet connection

#### Write the image to your boot medium

{% else %}

### Write the image to your boot medium

{% endif %}

1. **Notice**: This procedure will write the {% term "Home Assistant Operating System" %} onto your device.
   - This means you will lose all the data as well as the previously installed operating system.
   - Back up your data before continuing with the next step.
2. Attach the Home Assistant boot medium ({{site.installation.types[page.installation_type].installation_media}}) to your computer.
    {% if page.installation_type == 'odroid' %}
      If you are using ODROID-M1, note that booting from NVMe is not supported. If you want to boot from eMMC, [update the firmware](https://github.com/home-assistant/operating-system/blob/dev/Documentation/boards/hardkernel/odroid-m1.md) before installing the image.

      If you are using a [Home Assistant Blue](/blue) or ODROID-N2+, you can [attach your device directly](/installation/odroid#flashing-an-odroid-n2).

      If you are using an ODROID-M1S, you need to follow this guide to [boot your device into UMS mode](/installation/odroid#flashing-an-odroid-m1s).
    {% endif %}
3. Download and start <a href="https://www.balena.io/etcher" target="_blank">Balena Etcher</a>. You may need to run it with administrator privileges on Windows.
4. Download the image to your computer.
   - Copy the URL for the image.
   - If there are multiple links below, make sure to select the correct link for your version of {{site.installation.types[page.installation_type].board}}.
    {% if site.installation.types[page.installation_type].variants.size > 1 %}
    {% tabbed_block %}
    {% for variant in site.installation.types[page.installation_type].variants %}

    - title: {{ variant.name }}
      content: |

        ```text
        {{release_url}}/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
        ```

        {% if variant.key == "odroid-n2" %}
        [Guide: Flashing ODROID-N2 using OTG-USB](/installation/odroid#flashing-an-odroid-n2)
        {% elsif variant.key == "odroid-m1s" %}
        [Guide: Flashing ODROID-M1S using OTG-USB](/installation/odroid#flashing-an-odroid-m1s)
        {% elsif variant.key == "rpi4" or variant.key == "rpi3" %}
          *(64-bit is recommended)*
        {% endif %}

    {% endfor %}
    {% endtabbed_block %}
    {% else %}

    ```text
    {% assign board_key = site.installation.types[page.installation_type].variants[0].key %}
    {{release_url}}/{{site.data.version_data.hassos[board_key]}}/haos_{{ board_key }}-{{site.data.version_data.hassos[board_key]}}.img.xz
    ```

    {% endif %}

    *Select and copy the URL or use the "copy" button that appears when you hover it.*
5. Paste the URL into your browser to start the download.
6. Extract the file you just downloaded.
7. Select **Flash from file** and select the image you just extracted.
   - Do not use **Flash from URL**. It does not work on some systems.
    ![Screenshot of the Etcher software showing flash from URL selected.](/images/installation/etcher1_file.png)
8. **Select target**.
    ![Screenshot of the Etcher software showing the select target button highlighted.](/images/installation/etcher3.png)
9. Select the boot medium ({{site.installation.types[page.installation_type].installation_media}}) you want to use for your installation.
    ![Screenshot of the Etcher software showing the targets available.](/images/installation/etcher4.png)
10. Select **Flash!** to start writing the image.
    - If the operation fails, decompress the .xz file and try again.
    ![Screenshot of the Etcher software showing the Flash button highlighted.](/images/installation/etcher5.png)
    - When Balena Etcher has finished writing the image, you will see a confirmation.
    ![Screenshot of the Etcher software showing that the installation has completed.](/images/installation/etcher6.png)

### Start up your {{site.installation.types[page.installation_type].board}}

{% if page.installation_type == 'generic-x86-64' %}

- If you used method 1 for the installation, make sure the USB flash drive is removed from the system.

- If you used method 2 for the installation, install the boot medium into your x86-64 hardware.

1. Plug in an Ethernet cable that is connected to the network and to the internet.
   - Note: Internet is required because the newly installed Home Assistant OS does not contain all Home Assistant components yet. It downloads the latest version of Home Assistant Core on first start.
2. Power the system on. If you have a screen connected to the {{site.installation.types[page.installation_type].board}} system, after a minute or so the Home Assistant welcome banner will appear in the console.

{% note %}

If the machine complains about not being able to find a bootable medium, you might need to specify the EFI entry in your BIOS.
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

{% endnote %}

{% else %}

1. Insert the boot medium ({{ site.installation.types[page.installation_type].installation_media }}) you just created.
2. Plug in an Ethernet cable that is connected to the network and to the internet and power the system on.
   - Note: Internet is required because the newly installed Home Assistant OS does not contain all Home Assistant components yet. It downloads the latest version of Home Assistant Core on first start.

{% endif %}

3. In the browser of your desktop system, within a few minutes you will be able to reach your new Home Assistant at <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your {{site.installation.types[page.installation_type].board}}’s IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

{% else %}

Follow this guide if you are already running a supported virtual machine hypervisor. If you are not familiar with virtual machines, install Home Assistant OS directly on [Home Assistant Yellow](/installation/yellow), [Raspberry Pi](/installation/raspberrypi), or [ODROID](/installation/odroid).

{% if page.installation_type == 'macos' %}

If VirtualBox is not supported on your Mac and you have experience using virtual machines, you can try running the Home Assistant Operating System on [UTM](https://mac.getutm.app/).
{% endif %}

### Download the appropriate image

- [VirtualBox (Intel chip)][vdi] (.vdi)
{% if page.installation_type == 'macos' %}
- [VirtualBox (Apple Silicon chip)][vdi_aarch64] (.vdi)
{% elsif page.installation_type == 'alternative' %}
- [KVM/Proxmox][qcow2] (.qcow2)
- [VMware ESXi/vSphere][Virtual Appliance] (.ova)
{% endif %}
{% if page.installation_type == 'windows' %}
- [VMware Workstation][vmdk] (.vmdk)
- [Hyper-V][vhdx] (.vhdx)
{% endif %}

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

Minimum resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow the instructions for the hypervisor you use:

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}

{% unless page.installation_type == 'macos' %}

{% include installation/vm/unraid.md %}
{% include installation/vm/kvm_virt_manager.md %}
{% include installation/vm/kvm_virt_install.md %}

{% endunless %}

{% if page.installation_type == 'windows' %}

- title: VMware Workstation
  content: |
    1. Start VMware Workstation and select **Create a New Virtual Machine**.
       - Note: the exact name and location of the settings below depend on the VMware version. This procedure is based on version 17.
    2. Select **I will install the operating system later**, then select **Linux** > **Other Linux 5.x kernel 64-bit**.
    3. Give the VM a name, `home-assistant`, and define an easy to reach storage location, such as `C:\home-assistant`.
    4. Specify the disk size and select **Store virtual disk as a single file**.
    5. Select **Customize Hardware**.
    6. Define the amount of memory and the number of cores the VM is allowed to use.
    7. Remove the **New CD/DVD** entry. It will not be used.
    8. Connect an Ethernet cable and make sure it is connected to your network.
    9. Under **Network adapter**, select **Bridged: Connected directly to the physical network**.
       - Make sure **Replicate physical network connection state** is not selected.
       - Select **Configure Adapters**.
       - Make sure all virtual adapters and Bluetooth devices are deselected.
       - Select your host network adapter. Most likely, this is one of the first 2 checkboxes in the list:
         - Select the one for Ethernet.
         - The exact names of these adapters depend on your hardware.
    10. At the end of the wizard, select **Finish**.

      ## Edit the VM settings

      11. In Windows Explorer, go to the storage location of your newly created VM, for example under `C:\home-assistant`.
      12. Delete the `home-assistant.vmdk` file.
      13. In the `Downloads` folder, find the `haos_ova_xx.x.vmdk` file.
         - If you haven't unzipped the archive, unzip it.
         - Within the folder, find the `.vmdk` file and rename it to `home-assistant.vmdk`.
         - Paste the file (not the unzipped folder) into the `C:\home-assistant` folder.
      14. Locate the **Advanced** settings under the **Options** tab and change the **Firmware type** to **UEFI**.
      15. Now continue with the next step to start your VM.
         - If you see a message about side channel mitigations, select **OK**.
         - If you see a message stating that the `.vmdk` file could not be found, in step 13, you likely pasted the folder, not the file. Repeat step 13.


{% elsif page.installation_type == 'alternative' %}

- title: VMware ESXi/vSphere
  content: |
    Use the `E1000` or `E1000E` virtual network adapter. There are confirmed mDNS/Multicast discovery issues when using VMware’s `VMXnet3` virtual network adapter.

    If networking stops working and the virtual machine console repeatedly shows `e1000: Detected Tx Unit Hang`, the emulated `E1000` adapter has stalled. Restart the virtual machine to restore connectivity.

    If you change the network adapter type after installation, reset the network configuration afterwards. The hypervisor assigns the new adapter a different PCI slot, which changes the network interface name inside the virtual machine. The stored network profile no longer matches, and the machine starts up without network access.

    Resetting removes the saved settings of all network interfaces, not only the one that changed, such as static IP addresses. After the restart, set them up again. For the steps, refer to [Setting a static IP address](/docs/configuration/network/#setting-a-static-ip-address).

    To reset the network configuration, open the virtual machine console, enter `login` at the `ha >` prompt, and run:

    ```bash
    rm -r /mnt/overlay/etc/NetworkManager/system-connections
    reboot
    ```

    Home Assistant OS creates a new default DHCP profile for the new interface during boot. The MAC address stays the same, so an existing DHCP reservation keeps working.
{% endif %}
{% if page.installation_type == 'windows' %}
- title: Hyper-V
  content: |
    ⚠️ Hyper-V does not have USB support.

    1. Create a new virtual machine.
    2. Select **Generation 2**.
    3. Select **Connection** > **Your Virtual Switch that is bridged**.
    4. Select **Use an existing virtual hard disk** and select the VHDX file from above.

    After creation, go to **Settings** > **Security** and deselect **Enable Secure Boot**.
{% endif %}

{% endtabbed_block %}

### Start up your virtual machine

1. Start the virtual machine.
2. Observe the boot process of the Home Assistant Operating System.
3. Once completed, you will be able to reach Home Assistant on <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
{% if page.installation_type == 'windows' %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).
{% else %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).
{% endif %}

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

{% endif %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

{% if page.installation_type == 'odroid' %}

{% include common-tasks/flashing_n2_otg.md %}
{% include common-tasks/flashing_m1s_otg.md %}

{% endif %}

[generic-x86-64]: {{release_url}}/{{site.data.version_data.hassos['generic-x86-64']}}/haos_generic-x86-64-{{site.data.version_data.hassos['generic-x86-64']}}.img.xz
[vmdk]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vmdk.zip
[vdi_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.vdi.zip
[vhdx]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vhdx.zip
[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz
[Virtual Appliance]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.ova
