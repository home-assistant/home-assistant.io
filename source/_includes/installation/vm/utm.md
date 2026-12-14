#### Create the virtual machine

The following steps use the UTM wizard to create the virtual machine and import the Home Assistant disk image (`.qcow2`) that you downloaded and decompressed earlier.

1. Open UTM and select **Create a New Virtual Machine**.
   - If you already have virtual machines in UTM, select the plus button {% icon "mdi:plus" %} on the toolbar instead.
2. Select **Virtualize**.
   - Don't select **Emulate**. Home Assistant runs much slower in an emulated virtual machine.
3. Under **Custom**, select **Other**.
4. In the **Other** step, specify the following settings:
   - **Boot Device**: Select **Drive Image**.
   - **Import Disk Image**: Select **Browse**, then select the `.qcow2` file.
   - **UEFI Boot**: Keep the checkbox selected. Home Assistant requires <abbr title="Unified Extensible Firmware Interface">UEFI</abbr> to boot.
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
   - If your Mac has a wired connection, select your Ethernet adapter. A wired connection is the most reliable choice for a bridged network.
   - If your Mac only uses Wi-Fi, select your Wi-Fi adapter. On most Macs, this is `en0`. Bridging over Wi-Fi works on many networks, but not on all of them. If the virtual machine doesn't get an address on your network, [use a shared network instead](#use-a-shared-network-if-bridging-doesnt-work).
   - Don't select a <abbr title="virtual private network">VPN</abbr> adapter or **Thunderbolt Bridge**. The virtual machine can't connect to your network through them.
4. Select **Save**.

#### Use a shared network if bridging doesn't work

UTM marks bridged networking as an advanced mode. Over Wi-Fi, a bridged virtual machine can't use its own network identity, because Wi-Fi only accepts one device address per connection. On some Wi-Fi networks, the virtual machine then doesn't get an address, and Home Assistant isn't reachable.

You know that bridging doesn't work on your network if, after the first start, both of the following are true:

- `http://homeassistant.local` doesn't open in the browser of your Mac, even after 20 minutes.
- In UTM, the details of the virtual machine show no **Guest IP**, or an address outside your home network.

In that case, use a shared network. With a shared network, the virtual machine shares the network connection of your Mac and always gets an address.

A shared network has the following limitations:

- Only your Mac can open Home Assistant. Your phone, the Home Assistant Companion app, and other computers on your network can't reach it.
- Home Assistant can't discover devices on your home network. Discovery uses network broadcasts, which don't pass through the shared network. You can still add devices by their address, if their integration allows it.
- Devices that need to connect to Home Assistant themselves, like ESPHome devices or HomeKit accessories, might not work.

To use a shared network:

1. In UTM, stop the virtual machine.
2. Select the virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
3. Go to the **Network** section.
4. In **Network Mode**, select **Shared Network**.
5. Select **Save**, then start the virtual machine.
6. In the details of the virtual machine, check the address under **Guest IP**, for example `192.168.64.2`.
7. In the browser of your Mac, go to `http://` followed by that address.
   - `http://homeassistant.local` might not work with a shared network.

#### Increase the disk size (optional)

The disk of the virtual machine has the size of the Home Assistant image. If you plan to keep camera recordings or many backups, give the disk more space before you start the virtual machine.

1. Select the **Home Assistant** virtual machine, then select **Edit** {% icon "mdi:tune-variant" %} on the toolbar.
2. Under **Drives**, select the drive that you imported.
3. Select **Resize…**, enter the new size, and confirm with **Resize**.
4. Select **Save**.
