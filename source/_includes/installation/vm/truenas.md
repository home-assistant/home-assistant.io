- title: TrueNAS
  content: |

    Begin by downloading the **.qcow2.xz** image above and decompressing it until you have a **.qcow2** file (use **Extract all** in Windows), then copy the decompressed image to your TrueNAS server.

    In the TrueNAS UI, select **Virtual Machines** from the left-hand menu and select **Add** to begin creating a virtual machine.
    Below are the minimal recommended settings intended for new users.
    Additional fields not mentioned can be safely left at their default values.
    Most of these settings, including CPU cores, memory, and disk size, can be adjusted later as your installation grows.

    1. Under **Operating System**, specify the following settings:
       - **Guest Operating System**: Select **Linux**.
       - **Name**: VM name. This name is also used to generate the disk image name created below.
       - **System Clock**: Select **UTC** (recommended to minimize potential time sync issues).
       - **Boot Method**: Select **UEFI**.
       - **Enable Secure Boot**: Leave unchecked.
       - **Enable Trusted Platform Module (TPM)**: Leave unchecked.
       - **Start on Boot**: Leave checked.
       - **Enable Display (VNC)**: Uncheck.
    2. Under **CPU and Memory**, specify the following settings:
       - **Virtual CPUs**: Leave set to **1**.
       - **Cores**: Set to at least **2**.
       - **Threads**: Leave set to **1**.
       - **CPU Mode**: Select **Host Passthrough**.
       - **Memory Size**: Set to at least **2 GB**.
    3. Under **Disks**, specify the following settings:
       - **Create new disk image**: Select this to create a new zvol (ZFS volume) of the specified Size. TrueNAS uses the zvol as the VM's virtual disk.
       - **Import Image**: Check this box to import the **.qcow2** image.
       - **Image Source**: Select the decompressed **.qcow2** image you copied to TrueNAS.
       - **Select Disk Type**: Select **VirtIO**.
       - **Zvol Location**: Select a dataset to create the zvol.
       - **Size**: Set this to at least **32 GB**.
    4. Under **Network Interface**, specify the following settings:
       - **Adapter Type**: Select **VirtIO**.
       - **Attach NIC**: Select a network interface (a bridge such as **br0** is recommended to avoid mDNS or multicast discovery issues and so the VM can communicate with TrueNAS).
    5. Under **Installation Media**, leave the default settings and select **Next**.
    6. Under **GPU**, leave the default settings and select **Next**.
    7. Under **Confirm Options**, review the settings and select **Save**.
