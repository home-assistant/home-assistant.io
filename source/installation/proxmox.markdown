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
- Storage on the Proxmox node for the virtual machine disk and for the upload of the Home Assistant image.
  - A new Proxmox server has both: `local-lvm` or `local-zfs` for the disk, and `local` for the upload.
  - The installer uploads the image to a storage with the import content type. On a new Proxmox server, this content type is usually not enabled yet. In that case, the installer asks to enable it for you. For details, refer to [Enabling the import content type on a storage](#enabling-the-import-content-type-on-a-storage).
- A network bridge on the Proxmox node. A new Proxmox server has one, called `vmbr0`.

To set up Home Assistant on Proxmox, follow these steps:

1. Start the Home Assistant Installer.
2. On the **What would you like to install on?** screen, select **Proxmox server**.
3. On the **Connect to Proxmox VE** screen, enter the **Server URL**, **Username**, and **Password**.
   - If your account uses two-factor authentication, also enter the **Authenticator app code**.

   ![The Connect to Proxmox VE screen of the Home Assistant Installer. The server URL is https://192.168.1.100:8006, the username is root@pam, a password is entered, and the authenticator app code is empty.](/images/installation/proxmox/01-connect.png)
4. Select **Next**.
   - If the installer asks **Trust this Proxmox server?**, check that the server is your own Proxmox server, then select **Trust and connect**. For details, refer to [Checking the certificate of your Proxmox server](#checking-the-certificate-of-your-proxmox-server).
5. On the **Configure virtual machine** screen, select the **Node**, the **Storage** for the virtual machine disk, and the **Network bridge**.
   - If the installer shows **Import storage required**, select **Enable Import...**. For details, refer to [Enabling the import content type on a storage](#enabling-the-import-content-type-on-a-storage).
   - If your network uses VLANs, open **Advanced**, then enter the **VLAN tag**. The network bridge must be VLAN-aware.
6. Check the **Display name**, **VM ID**, **CPU cores**, **Memory**, and **Disk size** of the virtual machine, then select **Next**.
   - The defaults suit most homes. For what each setting means, refer to [Virtual machine settings](#virtual-machine-settings).

   ![The Configure VM step of the Home Assistant Installer. The storage is local with 200 GB free, the network bridge is vmbr0, and the VM ID is 100. The sliders are set to 4 CPU cores, 4 GB of memory, and a 32 GB disk.](/images/installation/proxmox/02-configure.png)
7. On the **Ready to install** screen, check your settings, then select **Install**.

   ![The Ready to install screen of the Home Assistant Installer. It summarizes the settings: node pve, storage local, network bridge vmbr0, the virtual machine home-assistant with ID 100, 4 CPU cores, 4 GB of RAM, and a 32 GB disk.](/images/installation/proxmox/03-confirm.png)
   - Result: The installer downloads the Home Assistant Operating System and uploads the image to your Proxmox server. Then the installer creates and starts the virtual machine. The installer waits until Home Assistant is ready. These steps can take a few minutes.

   ![The Home Assistant Installer at step 1 of 6, downloading Home Assistant OS. A progress bar shows 0 of 419.4 MB.](/images/installation/proxmox/04-progress.png)
   - Result: The installer shows **You're all set!**, with the address of Home Assistant.
8. To go to Home Assistant, select the address that the installer shows.
   - Result: Home Assistant opens in your browser.

   ![The You're all set! screen of the Home Assistant Installer. The next steps are to wait a few minutes, to open 192.168.1.150 in your browser, and to create your user account. A warning says that the installer enabled the import content type on the local storage.](/images/installation/proxmox/05-success.png)

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

## Virtual machine settings

The Home Assistant Installer creates the virtual machine with the settings that you choose.
After the installation, you manage the Home Assistant virtual machine in the Proxmox web interface, like your other virtual machines.
For example, you can change the CPU cores and memory there.
The virtual machine starts automatically when your Proxmox server starts.

The installer asks for the following settings:

- **Node**: The Proxmox node that runs the virtual machine. The list shows the current CPU usage of each node.
- **Storage**: The storage for the virtual machine disk. This storage needs the disk image content type.
- **Network bridge**: The network that connects the virtual machine to your home network.
- **VLAN tag**: Optional. Only enter a VLAN tag if your network uses VLANs. The tag is a number from 1 to 4094, and the network bridge must be VLAN-aware.
- **Display name**: The name of the virtual machine in Proxmox. The default is `home-assistant`. Use letters, numbers, dashes, and periods. The name must start and end with a letter or a number.
- **VM ID**: The unique number of the virtual machine in Proxmox.
- **CPU cores**: 2 cores at minimum, 4 cores for most homes. You can't assign more cores than the node has.
- **Memory**: 2 GB at minimum, 4 GB for most homes. More memory helps if you use many {% term apps %} and integrations.
- **Disk size**: 32 GB at minimum. More space helps if you store camera recordings, backups, or a long history.

## Checking the certificate of your Proxmox server

When the Home Assistant Installer connects to your Proxmox server, the installer checks the security certificate of the server.
Most Proxmox servers use a certificate that Proxmox created during the Proxmox installation. Your computer doesn't trust that certificate, so the installer asks **Trust this Proxmox server?**.
Your browser shows the same warning when you open the Proxmox web interface.
The installer only sends your password after you select **Trust and connect**.

To make sure the installer is connected to your own server, compare the certificate fingerprint:

1. In the Proxmox web interface, select your node, then go to **System** > **Certificates**.
2. Under **Certificates**, select the certificate, then select **View Certificate**.
   - If the list has `pveproxy-ssl.pem`, select that certificate. Otherwise, select `pve-ssl.pem`.
3. Compare the fingerprint in Proxmox with the **Certificate fingerprint (SHA-256)** in the installer.
   - If the fingerprints match, select **Trust and connect**.
   - If the fingerprints don't match, or you didn't expect the question, select **Cancel**.

The installer remembers your answer until you close the installer.
If the certificate changes, the installer asks again and warns that the server now shows a different certificate than before.
Renewing the certificate in Proxmox also gives the server a different certificate. If you didn't renew the certificate, select **Cancel**.

## Enabling the import content type on a storage

The Home Assistant Installer first uploads the Home Assistant image to your Proxmox server. Then the installer creates the virtual machine disk from that image.
For the upload, the node needs a directory storage with the import content type. For example, the `local` storage.

If no storage on the node has the import content type enabled, the installer shows **Import storage required**. To let the installer enable the content type, follow these steps:

1. Select **Enable Import...**.
2. Check the name of the storage, then select **Enable Import**.
   - Result: The installer adds the import content type to that storage. The other content types of the storage don't change.

Enabling the import content type changes the storage settings for your entire Proxmox cluster.
The installer doesn't disable the content type again after the installation. When the installation is complete, the installer lists the storages that now have the import content type enabled.
To disable the content type again, refer to [Disabling the import content type on a storage](#disabling-the-import-content-type-on-a-storage).

You can also enable the import content type yourself in Proxmox, before you start the installer. In the Proxmox web interface, go to **Datacenter** > **Storage**. Select the storage, then select **Edit**. Under **Content**, select **Import**, then select **OK**.

## Disabling the import content type on a storage

If the Home Assistant Installer enabled the import content type for a storage, the content type stays enabled after the installation.
Home Assistant doesn't need the content type anymore. If nothing else on your Proxmox server needs the import content type, you can disable it.

1. In the Proxmox web interface, go to **Datacenter** > **Storage**.
2. Select the storage, then select **Edit**.
3. Under **Content**, deselect **Import**. Keep the other content types selected.
4. Select **OK**.

## Troubleshooting

For problems with the Home Assistant Installer, refer to [Troubleshooting installation problems](/installation/troubleshooting/).
