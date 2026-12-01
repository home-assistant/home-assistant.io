---
title: "Windows"
description: "Run Home Assistant on your Windows computer, in a virtual machine."
installation_type: windows
---
{% comment %}
The VirtualBox tab comes from source/_includes/installation/vm/virtualbox.md.
{% endcomment %}

On a Windows computer, Home Assistant runs in a virtual machine. Your computer keeps running Windows, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.

If you want to use the computer only for Home Assistant, install the Home Assistant Operating System directly on it instead. For the steps, refer to [Generic x86-64](/installation/generic-x86-64/).

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Prerequisites:

- A hypervisor on your Windows computer. For example, VirtualBox, VMware Workstation, or Hyper-V.

### Download the appropriate image

- [VirtualBox][vdi] (.vdi)
- [VMware Workstation][vmdk] (.vmdk)
- [Hyper-V][vhdx] (.vhdx)

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow the instructions for the hypervisor you use:

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}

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

- title: Hyper-V
  content: |
    ⚠️ Hyper-V does not have USB support.

    1. Create a new virtual machine.
    2. Select **Generation 2**.
    3. Select **Connection** > **Your Virtual Switch that is bridged**.
    4. Select **Use an existing virtual hard disk** and select the VHDX file from above.

    After creation, go to **Settings** > **Security** and deselect **Enable Secure Boot**.

{% endtabbed_block %}

### Start up your virtual machine

1. Start the virtual machine.
   - Result: The Home Assistant Operating System starts. This can take a few minutes.
2. In the browser of your computer, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vmdk]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vmdk.zip
[vhdx]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vhdx.zip
[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
