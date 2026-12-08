---
title: "Proxmox"
description: "Run Home Assistant in a virtual machine on your Proxmox VE server. The Home Assistant Installer creates the virtual machine for you."
---

If you have a Proxmox VE server, you can run Home Assistant in a virtual machine on that server.
The {% term "Home Assistant Operating System" %} runs in the virtual machine, next to the other virtual machines and containers on your server.

You don't need to download an image or create the virtual machine yourself.
The [Home Assistant Installer](/installation/installer/) connects to your Proxmox server and creates the virtual machine for you.
The Home Assistant Installer runs on your computer, not on the Proxmox server.

## Prerequisites

- Proxmox VE 8.4.1 or later.
  Older versions can't import a disk image through the Proxmox API, so the installer stops with a message to upgrade.
- A computer that can open the Proxmox web interface.
  The installer connects to the same address, for example `https://192.168.1.100:8006`.
- The username and password of a Proxmox account that can create virtual machines and change storage settings.
  For example, the default administrator account `root@pam`.
  To use another account, refer to [Using a Proxmox account other than root](#using-a-proxmox-account-other-than-root).
  - If the account uses two-factor authentication, you also need a code from your authenticator app. The installer only supports authenticator app (TOTP) codes. The installer doesn't support security keys, WebAuthn, Yubico OTP, or recovery codes.

## Preparing your Proxmox VE server

Your Proxmox VE server needs the following:

- A Proxmox node that is online and has at least 2 CPU cores.
  By default, the installer gives the virtual machine 4 CPU cores and 4 GB of memory. You can lower this to 2 CPU cores and 2 GB of memory. You can't assign more cores than the node has.
- Storage on the node for the disk of the virtual machine, with at least 32 GB of free space.
  This storage needs the disk image content type. On a new Proxmox server, this is `local-lvm` or `local-zfs`.
- Storage on the node for the upload of the Home Assistant image.
  The installer uploads the image to a directory storage with the import content type. On a new Proxmox server, this is `local`.
- A network bridge on the node that connects the virtual machine to your home network. A new Proxmox server has one, called `vmbr0`.

To prepare your Proxmox VE server:

1. In your browser, sign in to the Proxmox web interface.
2. Check the version of Proxmox VE.
   - The version shows at the top of the web interface, next to **Virtual Environment**.
   - If the version is older than 8.4.1, upgrade Proxmox VE first.
3. Go to **Datacenter** > **Storage** and check the **Content** column.
   - One storage needs **Disk image**. On a new Proxmox server, `local-lvm` or `local-zfs` has it.
4. Enable the import content type on a directory storage.
   - You can skip this step. If no storage has the import content type, the installer offers to enable it for you during the installation.
   - On a new Proxmox server, the import content type is usually not enabled yet.
   - Select the storage, for example `local`, then select **Edit**.
   - Under **Content**, select **Import**. Keep the other content types selected.
   - Select **OK**.
   - Result: Your Proxmox VE server is ready. Next, [get the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).

{% note %}
The import content type applies to your entire Proxmox cluster and stays enabled after the installation, also when the installer enabled it for you.
If nothing else on your Proxmox server needs it, you can deselect **Import** on the storage after the installation.
{% endnote %}

## Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="Proxmox server" %}

## Setting up Home Assistant OS on Proxmox

Prerequisites:

- Your Proxmox VE server, prepared as described in [Preparing your Proxmox VE server](#preparing-your-proxmox-ve-server).
- The Home Assistant Installer, started on your computer. For the steps, refer to [Getting the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).
  - The installer downloads the Home Assistant Operating System image to your computer, then uploads the image to your Proxmox server.

To set up Home Assistant OS on Proxmox, follow these steps:

1. In the Home Assistant Installer, select **Let's go**.
2. On the **What would you like to install on?** screen, select **Proxmox server**.
3. On the **Connect to Proxmox VE** screen, enter the **Server URL**, **Username**, and **Password**.
   - If your account uses two-factor authentication, also enter the **Authenticator app code**.

   ![The Connect to Proxmox VE screen of the Home Assistant Installer. The server URL is https://192.168.1.100:8006, the username is root@pam, a password is entered, and the authenticator app code is empty.](/images/installation/proxmox/01-connect.png)
4. Select **Next**.
   - If the installer asks **Trust this Proxmox server?**, check that the server is your own Proxmox server, then select **Trust and connect**. For details, refer to [Checking the certificate of your Proxmox server](#checking-the-certificate-of-your-proxmox-server).
5. On the **Configure virtual machine** screen, select the **Node**, the **Storage** for the virtual machine disk, and the **Network bridge**.
   - If the installer shows **Import storage required** below **Network bridge**, the installer needs to enable the import content type on a storage. This setting applies to your entire Proxmox cluster and stays enabled after the installation.
     - Under **Import storage required**, select **Enable Import...**.
     - Check the name of the storage, then select **Enable Import**.
     - Result: The installer adds the import content type to that storage. The other content types of the storage don't change.
     - To disable the import content type after the installation, refer to [Disabling the import content type on a storage](#disabling-the-import-content-type-on-a-storage).
   - If your network uses VLANs, open **Advanced**, then enter the **VLAN tag**. The network bridge must be VLAN-aware.
6. Check the **Display name**, **VM ID**, **CPU cores**, **Memory**, and **Disk size** of the virtual machine, then select **Next**.
   - The defaults suit most homes. For what each setting means, refer to [Virtual machine settings](#virtual-machine-settings).

   ![The Configure VM step of the Home Assistant Installer. The storage is local with 200 GB free, the network bridge is vmbr0, and the VM ID is 100. The sliders are set to 4 CPU cores, 4 GB of memory, and a 32 GB disk.](/images/installation/proxmox/02-configure.png)
7. On the **Ready to install** screen, check your settings, then select **Install**.

   ![The Ready to install screen of the Home Assistant Installer. It summarizes the settings: node pve, storage local, network bridge vmbr0, the virtual machine home-assistant with ID 100, 4 CPU cores, 4 GB of RAM, and a 32 GB disk.](/images/installation/proxmox/03-confirm.png)
   - Result: The installer downloads the Home Assistant Operating System and uploads the image to your Proxmox server. Then the installer creates and starts the virtual machine. The installer waits until Home Assistant is ready. These steps can take a few minutes.

   ![The Home Assistant Installer at step 1 of 6, downloading Home Assistant OS. A progress bar shows 0 of 419.4 MB.](/images/installation/proxmox/04-progress.png)
   - Result: The installer shows **You're all set!**, with the address of Home Assistant.
   - If the installer enabled the import content type on a storage, the screen also lists those storages.

   ![The You're all set! screen of the Home Assistant Installer. The next steps are to wait a few minutes, to open 192.168.1.150 in your browser, and to create your user account. A warning says that the installer enabled the import content type on the local storage.](/images/installation/proxmox/05-success.png)

## Accessing Home Assistant

When the installer shows **You're all set!**, open Home Assistant from there:

1. Select the address that the installer shows.
   - Result: Home Assistant opens in your browser.

With the Home Assistant Operating System installed and accessible, you can continue with [onboarding](/getting-started/onboarding/).

## Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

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

## Disabling the import content type on a storage

If the Home Assistant Installer enabled the import content type for a storage, the content type stays enabled after the installation.
Home Assistant doesn't need the content type anymore. If nothing else on your Proxmox server needs the import content type, you can disable it.

1. In the Proxmox web interface, go to **Datacenter** > **Storage**.
2. Select the storage, then select **Edit**.
3. Under **Content**, deselect **Import**. Keep the other content types selected.
4. Select **OK**.

## Using a Proxmox account other than root

If you don't want to use the `root@pam` account, you can use another Proxmox account.
Before it creates the virtual machine, the installer checks that the account has the permissions it needs.
If a permission is missing, the installer names the permission and the path where it's missing.

In the following paths, replace `VM_ID`, `STORAGE`, and `BRIDGE` with your own values.
The account needs these permissions:

- On the virtual machine, `/vms/VM_ID`:
  `VM.Allocate`, `VM.Config.CPU`, `VM.Config.Memory`, `VM.Config.Options`, `VM.Config.HWType`, `VM.Config.Network`, `VM.Config.Disk`, and `VM.PowerMgmt`.
- On the storage for the disk of the virtual machine, `/storage/STORAGE`:
  `Datastore.AllocateSpace`.
- On the storage with the **Import** content type, `/storage/STORAGE`:
  `Datastore.AllocateTemplate`, plus one of `Datastore.Allocate`, `Datastore.AllocateSpace`, or `Datastore.Audit`.
- On the network bridge, `/sdn/zones/localnetwork/BRIDGE`:
  `SDN.Use`.
  - If you use a <abbr title="virtual local area network">VLAN</abbr> tag, add the tag to the end of the path, for example `/sdn/zones/localnetwork/vmbr0/20`.
  - For an <abbr title="software-defined networking">SDN</abbr> VNet, replace `localnetwork` with the zone of the VNet.
    The account also needs `SDN.Audit` on the VNet.
- Optional: to let the installer enable the **Import** content type for you, `Datastore.Allocate` on `/storage`.
- Optional: permission to read the QEMU guest agent of the virtual machine.
  The installer reads the address of Home Assistant from the guest agent.
  Without this permission, Home Assistant still starts, but the installer can't show its address.
  Open `http://homeassistant.local:8123` after a few minutes, or look up the address of the virtual machine in Proxmox.

## Troubleshooting

For problems with the Home Assistant Installer, refer to [Troubleshooting installation problems](/installation/troubleshooting/).
