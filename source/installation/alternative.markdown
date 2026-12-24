---
title: "Other systems"
description: "Run Home Assistant on a hypervisor like VMware ESXi, or in a container on a Synology or QNAP NAS."
installation_type: alternative
---
{% comment %}
The shared VM tab comes from source/_includes/installation/vm/.
The Container section comes from source/_includes/installation/container.md.
{% endcomment %}

This page describes other ways to run Home Assistant:

- [Home Assistant Operating System in a virtual machine](#installing-home-assistant-operating-system): You run the {% term "Home Assistant Operating System" %} in a virtual machine on a hypervisor you already use. For example, VMware ESXi.
  - On Proxmox, the Home Assistant Installer creates the virtual machine for you. For the steps, refer to [Proxmox](/installation/proxmox/).
- [Home Assistant Container on a NAS](#install-home-assistant-container): With {% term "Home Assistant Container" %}, Home Assistant runs in a container on your Synology or QNAP NAS. The Container installation type doesn't support {% term apps %}.

If you are not familiar with virtual machines, use [Home Assistant Green](/green/) instead. It comes with Home Assistant already installed.
You can also install the Home Assistant Operating System directly on a [Raspberry Pi](/installation/raspberrypi) or an [ODROID](/installation/odroid).

## Installing Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

### Prerequisites

- A hypervisor. For example, VMware ESXi.
  - If you use Proxmox, follow the steps for [Proxmox](/installation/proxmox/).
  - If you use VirtualBox or KVM on your computer, follow the steps for [Windows](/installation/windows/) or [Linux](/installation/linux/).
  - If you use UTM on a Mac, follow the steps for [macOS](/installation/macos/).

### Step 1: Downloading the Home Assistant OS image

Download the appropriate image for your hypervisor:

- [KVM-based hypervisors][qcow2] (.qcow2)
- [VMware ESXi/vSphere][Virtual Appliance] (.ova)

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Step 2: Creating the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow the instructions for the hypervisor you use:

{% tabbed_block %}

{% include installation/vm/unraid.md %}
{% include installation/vm/truenas.md %}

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

{% endtabbed_block %}

### Step 3: Starting up your virtual machine

1. Start the virtual machine.
   - Result: The Home Assistant Operating System starts. This can take a few minutes.
2. In the browser of your computer, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz
[Virtual Appliance]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.ova

{% include installation/container.md %}

## Community provided guides

You can find more installation guides on the [Community Forum](https://community.home-assistant.io/tags/c/51/installation).

The community provides these guides as they are. Some of these installation methods are more limited than the methods on this page. Some integrations might not work because of limitations of the platform.
