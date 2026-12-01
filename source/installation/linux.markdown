---
title: "Linux"
description: "Run Home Assistant on your Linux computer, in a virtual machine or as a container."
installation_type: linux
---
{% comment %}
Included sections for this page is located under source/_includes/installation
{% endcomment %}

This page describes two ways to run Home Assistant on a computer that runs Linux:

- [{% term "Home Assistant Operating System" %} in a virtual machine](#install-home-assistant-operating-system): Your computer keeps running Linux, and Home Assistant runs in a virtual machine next to it.
- [{% term "Home Assistant Container" %}](#install-home-assistant-container): Home Assistant runs in a container on your Linux system. For example, you can use Docker. The Container installation type doesn't support {% term apps %}.

If you want to use the computer only for Home Assistant, install the Home Assistant Operating System directly on it instead. For the steps, refer to [Generic x86-64](/installation/generic-x86-64/).

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Follow this guide if you are already running a supported virtual machine hypervisor. If you are not familiar with virtual machines, install Home Assistant OS directly on [Home Assistant Yellow](/installation/yellow), [Raspberry Pi](/installation/raspberrypi), or [ODROID](/installation/odroid).

### Download the appropriate image

- [VirtualBox (Intel chip)][vdi] (.vdi)
- [KVM][qcow2] (.qcow2)
- [VMware Workstation][vmdk] (.vmdk)

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

Minimum resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow the instructions for the hypervisor you use:

{% tabbed_block %}

- title: VirtualBox
  content: |

    #### Create the virtual machine

    The following steps use VirtualBox Basic Mode, which provides a simplified wizard for creating and configuring a virtual machine.

    1. Open VirtualBox, and select **New** on the toolbar.
    2. In the **Virtual machine name and operating system** step, specify the following settings:
       - **Name**: Enter **Home Assistant**.
       - **VM Folder**: Select a location to store the virtual machine files.
       - **ISO Image**: Leave blank.
       - **OS**: Select **Linux**.
       - **OS Distribution**: Select **Oracle Linux (64-bit)**. If you use a Mac with Apple silicon (M1, M2, M3, or M4), also set **OS Version** to **Oracle Linux (ARM 64-bit)**.
    3. Select **Next**.
    4. In the **Specify virtual hardware** step, specify the following settings:
       - **Base Memory**: Set to at least **2048 MB**, which is 2 GB.
       - **Number of CPUs**: Set to at least **2**.
       - **Use EFI**: Select the checkbox to use UEFI instead of legacy BIOS. Home Assistant requires UEFI to boot.
    5. Select **Next**.
    6. In the **Virtual hard disk** step, select **Do not add a virtual hard disk**.
       - Home Assistant uses the disk image you attach in the next section.
       - If VirtualBox asks whether to continue without a hard disk, select **Continue**.
    7. In the **Summary** step, review the settings and select **Finish**.

    #### Attach the Home Assistant disk (VDI)

    Configure the virtual machine to use the Home Assistant disk (VDI) that you downloaded and extracted earlier.

    1. Select your new **Home Assistant** VM in the list, and then select **Settings** on the toolbar.
    2. Go to the **Storage** section.
    3. Next to **Controller: SATA** (or **Controller: VirtioSCSI**), select the **Add hard disk** icon (the blue disk with a plus sign).
    4. In the dialog that appears, select the **Add** button.
    5. Find and select the downloaded `.vdi` file.
    6. Select **Choose** to confirm the file.

    #### Configure network

    1. While still in the **Settings** window, go to the **Network** section.
    2. In **Attached to**, change the setting to **Bridged Adapter**.
    3. In **Name**, select the network adapter you use for internet access. Home Assistant uses this adapter to communicate with other devices on your network. If your computer uses Wi-Fi, select your Wi-Fi adapter. If it uses a wired connection, select your Ethernet adapter.
    4. Select **OK**.

    #### Enable automatic disk space reclamation (optional)

    {% icon "mdi:alert-outline" %} By default, VirtualBox does not reclaim unused disk space from virtual disks. To enable automatic disk shrinking for the Home Assistant VDI, run the following command on the host machine:

    ```bash
    VBoxManage storageattach <VM name> --storagectl "SATA" --port 0 --device 0 --nonrotational on --discard on
    ```

    Note: For Mac with Apple silicon, replace **SATA** with **VirtioSCSI**.

    For more information about the command, see [VBoxManage storageattach command](https://www.virtualbox.org/manual/ch08.html#vboxmanage-storageattach).

- title: KVM (virt-manager)
  content: |
    1. Create a new virtual machine in `virt-manager`.
    2. Select **Import existing disk image**, provide the path to the QCOW2 image above.
    3. Choose **Generic Default** for the operating system.
    4. Check the box for **Customize configuration before install**.
    5. Under **Network Selection**, select your bridge.
    6. Under customization select **Overview** > **Firmware** > **UEFI x86_64: ...**. Make sure to select a non-secureboot version of OVMF (does not contain words such as `secure` or `secboot`), for example `/usr/share/edk2/ovmf/OVMF_CODE.fd`.
    7. Select **Add Hardware** (bottom left), and select **Channel**.
    8. Select device type: **unix**.
    9. Select name: **org.qemu.guest_agent.0**.
    10. Finally, select **Begin Installation** (upper left corner).

- title: KVM (virt-install)
  content: |

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi
    ```

    {% icon "mdi:alert-outline" %} If you have a USB
    dongle to attach, you need to add the option `--hostdev busID.deviceId`. You can
    discover these IDs via the `lsusb` command. As example, if `lsusb` output is:

    ```bash
       Bus 004 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 003 Device 004: ID 30c9:0052 Luxvisions Innotech Limited Integrated RGB Camera
       Bus 003 Device 003: ID 1a86:55d4 QinHeng Electronics SONOFF Zigbee 3.0 USB Dongle Plus V2
       Bus 003 Device 002: ID 06cb:00fc Synaptics, Inc.
       Bus 003 Device 005: ID 8087:0033 Intel Corp.
       Bus 003 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
       Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
    ```

    You can recognize the Sonoff dongle at `Bus 003 Device 003`. So the command to install the VM will become:

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi --hostdev 003.003
    ```

    Note that this configuration (bus 003, device 003) is just an example, your dongle could be on another bus and/or with another device ID.
    Please check the correct IDs of your USB dongle with `lsusb`.

{% endtabbed_block %}

### Start up your virtual machine

1. Start the virtual machine.
2. Observe the boot process of the Home Assistant Operating System.
3. Once completed, you will be able to reach Home Assistant on <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vmdk]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vmdk.zip
[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz
{% include installation/container.md %}

## Troubleshooting

{% details "Home Assistant doesn't open on other devices" %}

### Symptom: Home Assistant doesn't open on other devices

You use {% term "Home Assistant Container" %}. Home Assistant opens on the Linux computer itself, but not in the browser of another device on your network.

#### Description

Many Linux distributions block incoming connections with a firewall. Other devices then can't reach Home Assistant on port 8123.

#### Resolution

In the firewall of your Linux computer, allow incoming TCP connections on port 8123. How to do this depends on your Linux distribution and firewall. For example, with UFW on Ubuntu or Debian, enter the following command:

```bash
sudo ufw allow 8123/tcp
```

{% enddetails %}
