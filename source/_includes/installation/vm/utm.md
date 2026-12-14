- title: UTM
  content: |

    #### Create the virtual machine

    The following steps use the UTM wizard to create the virtual machine and import the Home Assistant disk image (`.qcow2`) that you downloaded and unzipped earlier.

    1. Open UTM and select **Create a New Virtual Machine**.
       - If you already have virtual machines in UTM, select the plus button {% icon "mdi:plus" %} on the toolbar instead.
    2. Select **Virtualize**.
       - Don't select **Emulate**. Home Assistant runs much slower in an emulated virtual machine.
    3. Under **Custom**, select **Other**.
    4. In the **Other** step, specify the following settings:
       - **Boot Device**: Select **Drive Image**.
       - **Import Disk Image**: Select **Browse**, then select the `.qcow2` file.
       - **UEFI Boot**: Keep the checkbox selected. Home Assistant requires UEFI to boot.
    5. Select **Continue**.
    6. In the **Hardware** step, specify the following settings:
       - **Memory**: Set to at least **2048 MiB**, which is 2 GB.
       - **CPU Cores**: Set to at least **2**.
    7. Select **Continue**.
    8. In the **Shared Directory** step, leave the directory empty and select **Continue**.
       - Home Assistant doesn't use a shared directory.
    9. In the **Summary** step, specify the following settings:
       - **Name**: Enter **Home Assistant**.
       - **Open VM Settings**: Select the checkbox.
    10. Select **Save**.
        - Result: UTM imports the disk image and opens the settings of the new virtual machine.

    #### Configure network

    1. In the settings of the virtual machine, go to the **Network** section.
    2. In **Network Mode**, select **Bridged (Advanced)**.
    3. In **Bridged Interface**, select the network adapter you use for internet access. Home Assistant uses this adapter to communicate with other devices on your network.
       - If your Mac uses Wi-Fi, select your Wi-Fi adapter. On most Macs, this is `en0`.
       - If your Mac uses a wired connection, select your Ethernet adapter.
       - Don't select a <abbr title="virtual private network">VPN</abbr> adapter or **Thunderbolt Bridge**. The virtual machine can't connect to your network through them.
    4. Select **Save**.

    #### Increase the disk size (optional)

    The disk of the virtual machine has the size of the Home Assistant image. If you plan to keep camera recordings or many backups, give the disk more space before you start the virtual machine.

    1. Select the **Home Assistant** virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
    2. Under **Drives**, select the drive that you imported.
    3. Select **Resize…**, enter the new size, and confirm with **Resize**.
    4. Select **Save**.
