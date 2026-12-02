---
title: "Proxmox"
description: "Run Home Assistant in a virtual machine on your Proxmox VE server. The Home Assistant Installer creates the virtual machine for you."
---

If you have a Proxmox VE server, you can run Home Assistant in a virtual machine on that server.
The {% term "Home Assistant Operating System" %} runs in the virtual machine, next to the other virtual machines and containers on your server.

You don't need to download an image or create the virtual machine yourself.
The [Home Assistant Installer](/installation/installer/) connects to your Proxmox server and creates the virtual machine for you.
The Home Assistant Installer runs on your computer, not on the Proxmox server.

## Setting up Home Assistant on Proxmox

Prerequisites:

- Proxmox VE 8.4.1 or later.
- The [Home Assistant Installer](/installation/installer/) on your computer.
  - Your computer must be able to open the Proxmox web interface.
  - Your computer needs an internet connection. The installer downloads the Home Assistant Operating System image to your computer, then uploads the image to your Proxmox server.
- The address of your Proxmox server, the same one you use to open the Proxmox web interface. For example, `https://192.168.1.100:8006`.
- The username and password of a Proxmox account that can create virtual machines and change storage settings. For example, the default administrator account `root@pam`.
  - If the account uses two-factor authentication, you also need a code from your authenticator app. The installer only supports authenticator app (TOTP) codes. The installer doesn't support security keys, Yubico OTP, or recovery codes.
- On the Proxmox node where you want to run Home Assistant:
  - A storage that can hold virtual machine disks. In Proxmox, this storage has the **Disk image** content type.
  - A directory storage that accepts **Import**. The installer uploads the Home Assistant image there before the installer creates the virtual machine. If no storage accepts Import yet, the installer can turn on Import for you. For details, refer to [Enabling Import on a storage](#enabling-import-on-a-storage).
  - A network bridge. For example, `vmbr0`.

To set up Home Assistant on Proxmox, follow these steps:

1. Start the Home Assistant Installer and select **Proxmox server**.
2. On the **Connect to Proxmox VE** screen, enter the **Server URL**, **Username**, and **Password**.
   - If your account uses two-factor authentication, also enter the **Authenticator app code**.

   ![The Connect to Proxmox VE screen of the Home Assistant Installer. The server URL is https://192.168.1.100:8006, the username is root@pam, a password is entered, and the authenticator app code is empty.](/images/installation/proxmox/01-connect.png)
3. Select **Next**.
   - If the installer asks **Trust this Proxmox server?**, check that the server is your own Proxmox server, then select **Trust and connect**. For details, refer to [Checking the certificate of your Proxmox server](#checking-the-certificate-of-your-proxmox-server).
4. On the **Configure virtual machine** screen, select the **Node**, the **Storage** for the virtual machine disk, and the **Network bridge**.
   - If the installer shows **Import storage required**, select **Enable Import...**. For details, refer to [Enabling Import on a storage](#enabling-import-on-a-storage).
   - If your network uses VLANs, open **Advanced** and enter the **VLAN tag**. The network bridge must be VLAN-aware.
5. Check the **Display name**, **VM ID**, **CPU cores**, **Memory**, and **Disk size** of the virtual machine, then select **Next**.
   - The defaults suit most homes. For what each setting means, refer to [Virtual machine settings](#virtual-machine-settings).

   ![The Configure VM step of the Home Assistant Installer. The storage is local with 200 GB free, the network bridge is vmbr0, and the VM ID is 100. The sliders are set to 4 CPU cores, 4 GB of memory, and a 32 GB disk.](/images/installation/proxmox/02-configure.png)
6. On the **Ready to install** screen, check your settings, then select **Install**.

   ![The Ready to install screen of the Home Assistant Installer. It summarizes the settings: node pve, storage local, network bridge vmbr0, the virtual machine home-assistant with ID 100, 4 CPU cores, 4 GB of RAM, and a 32 GB disk.](/images/installation/proxmox/03-confirm.png)
   - Result: The installer downloads the Home Assistant Operating System and uploads the image to your Proxmox server. Then the installer creates and starts the virtual machine. These steps can take a few minutes.

   ![The Home Assistant Installer at step 1 of 6, downloading Home Assistant OS. A progress bar shows 0 of 419.4 MB.](/images/installation/proxmox/04-progress.png)
   - Result: The installer shows **You're all set!**, with the address of Home Assistant.
7. Wait a few minutes for Home Assistant to complete its initial setup. Then open the address that the installer shows in your browser.

   ![The You're all set! screen of the Home Assistant Installer. The next steps are to wait a few minutes, to open 192.168.1.150 in your browser, and to create your user account. A warning says that the installer enabled Import on the local storage.](/images/installation/proxmox/05-success.png)

The virtual machine starts automatically when your Proxmox server starts.
You can manage the Home Assistant virtual machine in the Proxmox web interface, like your other virtual machines.

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

## Virtual machine settings

The Home Assistant Installer asks for the following settings for the virtual machine:

- **Node**: The Proxmox node that runs the virtual machine. The list shows the current CPU usage of each node.
- **Storage**: The storage for the virtual machine disk. This storage needs the **Disk image** content type.
- **Network bridge**: The network that connects the virtual machine to your home network.
- **VLAN tag**: Optional. Only enter a VLAN tag if your network uses VLANs. The tag is a number from 1 to 4094, and the network bridge must be VLAN-aware.
- **Display name**: The name of the virtual machine in Proxmox. The default is `home-assistant`. Use letters, numbers, dashes, and periods. The name must start and end with a letter or a number.
- **VM ID**: The unique number of the virtual machine in Proxmox.
- **CPU cores**: 2 cores at minimum, 4 cores for most homes. You can't assign more cores than the node has.
- **Memory**: 2 GB at minimum, 4 GB for most homes. More memory helps if you use many {% term apps %} and integrations.
- **Disk size**: 32 GB at minimum. More space helps if you store camera recordings, backups, or a long history.

You can change the CPU cores and memory later in Proxmox.

## Checking the certificate of your Proxmox server

When the Home Assistant Installer connects to your Proxmox server, the installer checks the security certificate of the server.
Most Proxmox servers use a certificate that Proxmox created during the Proxmox installation. Your computer doesn't trust that certificate, so the installer asks **Trust this Proxmox server?**.
Your browser shows the same warning when you open the Proxmox web interface.
The installer only sends your password after you select **Trust and connect**.

To make sure the installer is connected to your own server, compare the certificate fingerprint:

1. In the Proxmox web interface, select your node, then go to **System** > **Certificates**.
2. Compare the fingerprint in Proxmox with the **Certificate fingerprint (SHA-256)** in the installer.
   - If the fingerprints match, select **Trust and connect**.
   - If the fingerprints don't match, or you didn't expect the question, select **Cancel**.

The installer remembers your answer until you close the installer.
If the certificate changes, the installer asks again and warns that the server now shows a different certificate than before.
Renewing the certificate in Proxmox also gives the server a different certificate. If you didn't renew the certificate, select **Cancel**.

## Enabling Import on a storage

The Home Assistant Installer first uploads the Home Assistant image to your Proxmox server. Then the installer creates the virtual machine disk from that image.
For the upload, the node needs a directory storage with the **Import** content type. For example, the `local` storage.

If no storage on the node accepts Import, the installer shows **Import storage required**. To let the installer turn on Import, follow these steps:

1. Select **Enable Import...**.
2. Check the name of the storage, then select **Enable Import**.
   - Result: Import is added to the content types of that storage. The existing content types of the storage don't change.

Turning on Import changes the storage settings for your entire Proxmox cluster.
The installer doesn't turn Import off again after the installation. When the installation is complete, the installer lists the storages where Import is now on.
To turn Import off again, refer to [Removing Import from a storage](#removing-import-from-a-storage).

You can also turn on Import yourself in Proxmox, before you start the installer. In the Proxmox web interface, go to **Datacenter** > **Storage**, edit the storage, and add **Import** to the **Content** of the storage.

## Removing Import from a storage

If the Home Assistant Installer turned on Import for a storage, Import stays on after the installation.
Home Assistant doesn't need Import anymore. If nothing else on your Proxmox server uses Import, you can turn off Import.

1. In the Proxmox web interface, go to **Datacenter** > **Storage**.
2. Select the storage, then select **Edit**.
3. Under **Content**, deselect **Import**. Keep the other content types selected.
4. Select **OK**.

## Troubleshooting

For problems with the Home Assistant Installer, refer to [Troubleshooting installation problems](/installation/troubleshooting/).
