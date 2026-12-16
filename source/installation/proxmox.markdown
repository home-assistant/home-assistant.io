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

<div class="hardware-list">

- ![](/images/installation/hardware/proxmox-ve.svg)Proxmox VE 8.4.1 or later.
- ![](/images/installation/hardware/mini-pc.svg)A computer that can open the Proxmox web interface.
  The installer connects to the same address, for example `https://192.168.1.100:8006`.
- ![](/images/installation/hardware/proxmox-credentials.svg)The username and password of a Proxmox account that can create virtual machines and change storage settings.
  For example, the default administrator account `root@pam`.
  To use another account, refer to [Using a Proxmox account other than root](#using-a-proxmox-account-other-than-root).
  - If the account uses two-factor authentication, you also need a code from your authenticator app. The installer only supports authenticator app (TOTP) codes. The installer doesn't support security keys, WebAuthn, Yubico OTP, or recovery codes.

</div>

## Installing Home Assistant Operating System

Follow these sections in order. At the end, Home Assistant runs in a virtual machine on your Proxmox VE server, and you can open it in your browser.

### Step 1: Preparing your Proxmox VE server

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
   - Result: Your Proxmox VE server is ready. Next, [get the Home Assistant Installer on your computer](#step-2-getting-the-home-assistant-installer-on-your-computer).

{% note %}
The import content type applies to your entire Proxmox cluster and stays enabled after the installation, also when the installer enabled it for you.
If nothing else on your Proxmox server needs it, you can deselect **Import** on the storage after the installation.
{% endnote %}

### Step 2: Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="Proxmox server" %}

### Step 3: Setting up Home Assistant OS on Proxmox

Prerequisites:

- Your Proxmox VE server, prepared as described in [Preparing your Proxmox VE server](#step-1-preparing-your-proxmox-ve-server).
- The Home Assistant Installer, started on your computer. For the steps, refer to [Getting the Home Assistant Installer on your computer](#step-2-getting-the-home-assistant-installer-on-your-computer).

To set up Home Assistant OS on Proxmox, follow these steps:

1. In the Home Assistant Installer, select **Let's go**.

   ![The welcome screen of the Home Assistant Installer.](/images/installation/proxmox/welcome.png)

2. On the **What would you like to install on?** screen, select **Proxmox server**.

   ![The What would you like to install on? screen with the Proxmox server option.](/images/installation/proxmox/path-selection.png)

3. On the **Connect to Proxmox VE** screen, enter the **Server URL**, **Username**, and **Password**.
   - If your account uses two-factor authentication, also enter the **Authenticator app code (optional)**.

   ![The Connect to Proxmox VE screen of the Home Assistant Installer. The server URL is https://192.168.1.100:8006, the username is root@pam, a password is entered, and the authenticator app code is empty.](/images/installation/proxmox/01-connect.png)

4. Select **Next**.
   - If the installer asks **Trust this Proxmox server?**, check that the server is your own Proxmox server, then select **Trust and connect**. For details, refer to [Checking the certificate of your Proxmox server](#checking-the-certificate-of-your-proxmox-server).
5. On the **Configure virtual machine** screen, select the **Node**, the **Storage** for the virtual machine disk, and the **Network bridge**.

   ![The Configure virtual machine screen. The display name is home-assistant, the node is pve, the storage is local, the network bridge is vmbr0, the VM ID is 100, and the sliders are set to 4 CPU cores, 4 GB of memory, and a 32 GB disk.](/images/installation/proxmox/02-configure.png)

   - If your network uses <abbr title="virtual local area networks">VLANs</abbr>, open **Advanced**, then enter the **VLAN tag (optional)**. The network bridge must be VLAN-aware.

     ![The Advanced section of the Configure virtual machine screen with the VLAN tag (optional) field.](/images/installation/proxmox/02c-advanced-vlan.png)

6. If the installer shows **Import storage required** below **Network bridge**, select **Enable Import...**. Then check the name of the storage and select **Enable Import**.

   ![The Configure virtual machine screen with Import storage required below Network bridge. The Enable Import button is highlighted, and the Next button is unavailable.](/images/installation/proxmox/02a-import-storage-required.png)

   ![The Enable Import on storage? dialog with the Not now and Enable Import buttons.](/images/installation/proxmox/02b-enable-import-dialog.png)

   - Until a storage has the import content type, **Next** isn't available.
   - The import content type applies to your entire Proxmox cluster and stays enabled after the installation. To disable it later, refer to [Disabling the import content type on a storage](#disabling-the-import-content-type-on-a-storage).
   - Result: The installer adds the import content type to that storage. The other content types of the storage don't change.
7. On the same screen, check the **Display name**, **VM ID**, **CPU cores**, **Memory**, and **Disk size** of the virtual machine, then select **Next**.
   - The defaults suit most homes. For what each setting means, refer to [Virtual machine settings](#virtual-machine-settings).
8. On the **Ready to install** screen, check your settings, then select **Install**.

   ![The Ready to install screen of the Home Assistant Installer. It lists the Proxmox node, the storage, the network bridge, the virtual machine settings, and the Home Assistant OS version.](/images/installation/proxmox/03-confirm.png)

   - The installer downloads the Home Assistant Operating System and uploads the image to your Proxmox server. Then it creates and starts the virtual machine and waits while Home Assistant installs. Allow up to 20 minutes, depending on your internet connection.
   - If you close the installer during the last step, the virtual machine keeps running and Home Assistant finishes installing on its own.
   - If the installer shows an error, follow what it says. For example, "The virtual machine did not report an IPv4 address within 5 minutes" means that you check in Proxmox that the virtual machine is running and connected to your network.
   - Result: The installer shows **You're all set!**, with the address of Home Assistant. If the installer enabled the import content type on a storage, the screen also lists those storages.

   ![The Home Assistant Installer at step 1 of 6, downloading Home Assistant OS. A progress bar shows 0 of 419.4 MB.](/images/installation/proxmox/04-progress.png)

   ![The You're all set! screen. It says that Home Assistant is running on Proxmox, lists two next steps, and warns that the installer enabled the import content type on the local storage.](/images/installation/proxmox/05-success.png)

### Step 4: Opening Home Assistant

When the installer shows **You're all set!**, open Home Assistant from there:

1. On the **You're all set!** screen, select the address of Home Assistant.

   ![The top of the You're all set! screen. Under Next steps, it says to open 192.168.1.150 in your browser.](/images/installation/proxmox/06-access-address.png)

   - If you closed the installer, enter `http://homeassistant.local` in your browser instead. If that doesn't open, use the IP address of the virtual machine. It shows in the Proxmox web interface, on the **Summary** of the virtual machine.
   - Result: Home Assistant opens in your browser.

With the Home Assistant Operating System installed and accessible, you can continue with [onboarding](/getting-started/onboarding/).

### Removing the Home Assistant Installer

{% include installation/removing_installer.md %}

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

   ![The Connect to Proxmox VE screen with the Trust this Proxmox server? dialog. It shows the certificate fingerprint and the Cancel and Trust and connect buttons.](/images/installation/proxmox/01a-trust-server.png)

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
  - `VM.Allocate`
  - `VM.Config.CPU`
  - `VM.Config.Disk`
  - `VM.Config.HWType`
  - `VM.Config.Memory`
  - `VM.Config.Network`
  - `VM.Config.Options`
  - `VM.PowerMgmt`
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
  Open `http://homeassistant.local` after a few minutes, or look up the address of the virtual machine in Proxmox.

## Troubleshooting

For problems with the Home Assistant Installer, refer to [Troubleshooting installation problems](/installation/troubleshooting/).
