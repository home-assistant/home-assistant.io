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
       - **OS Distribution**: Select **Oracle Linux**.
       - **OS Version**: Select **Oracle Linux (64-bit)**.
    3. Select **Next**.
    4. In the **Specify virtual hardware** step, specify the following settings:
       - **Base Memory**: Set to at least **2048 MB**, which is 2 GB.
       - **Number of CPUs**: Set to at least **2**.
       - **Use EFI**: Select the checkbox to use UEFI instead of legacy BIOS. Home Assistant requires UEFI to boot.
    5. Select **Next**.
       - If VirtualBox 7.2.24 on Windows takes you directly to the **Summary** step, cancel the wizard. In the VirtualBox preferences, switch to **Expert** mode. Create a new virtual machine using the same settings, but without a virtual hard disk. Select **Finish** and continue with the next section.
    6. In the **Virtual hard disk** step, select **Do not add a virtual hard disk**.
       - Home Assistant uses the disk image you attach in the next section.
       - If VirtualBox asks whether to continue without a hard disk, select **Continue**.
    7. In the **Summary** step, review the settings and select **Finish**.

    #### Attach the Home Assistant disk (VDI)

    Configure the virtual machine to use the Home Assistant disk (VDI) that you downloaded and extracted earlier.

    1. Select your new **Home Assistant** VM in the list, and then select **Settings** on the toolbar.
    2. Go to the **Storage** section.
    3. Next to **Controller: SATA**, select the **Add hard disk** icon (the blue disk with a plus sign).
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
    VBoxManage storageattach "Home Assistant" --storagectl "SATA" --port 0 --device 0 --nonrotational on --discard on
    ```

    On Windows, `VBoxManage` is not added to the `PATH` environment variable by default. If PowerShell does not recognize the command, run it with the full path. This example uses the default installation folder. If you installed VirtualBox in a different folder, change the path.

    ```powershell
    & "C:\Program Files\Oracle\VirtualBox\VBoxManage.exe" storageattach "Home Assistant" --storagectl "SATA" --port 0 --device 0 --nonrotational on --discard on
    ```

    For more information about the command, see [VBoxManage storageattach command](https://www.virtualbox.org/manual/ch08.html#vboxmanage-storageattach).

    #### If the virtual machine doesn't start

    If the virtual machine fails to start with the error `Not in a hypervisor partition`, enable hardware virtualization (Intel VT-x, or AMD-V, also called SVM) in your computer's BIOS or UEFI settings.
