---
title: "Home Assistant Installer"
description: "What the Home Assistant Installer is, how it works, and what you can do with it."
---

The Home Assistant Installer is an app for your computer that allows you to install and run Home Assistant on the hardware or virtual machine that you choose.

For example, the installer can write the {% term "Home Assistant Operating System" %} to the SD card of a Raspberry Pi. It downloads the latest version, checks its signature, and checks what it wrote to the drive. When it's done, the installer finds your new Home Assistant on the network, and you can open it from there.

The installer starts by asking where you want to run Home Assistant, and then guides you through the steps for your choice.

To get it on your computer, go to the [Home Assistant Installer download page](/installer/).

![The Home Assistant Installer asks what you would like to install on: Home Assistant hardware, Raspberry Pi & other boards, Mini PC or other computer, Proxmox server, Virtual machine, or Other options](/images/installation/installer/path-selection.png)

## Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="system that runs Home Assistant" %}

## How the Home Assistant Installer works

Installing Home Assistant with the Home Assistant Installer requires two main components:

- The computer where you download and run the Home Assistant Installer.
- The [supported hardware or virtual machine](#supported-hardware-and-virtual-machines) where {% term "Home Assistant Operating System" %} is installed and that runs Home Assistant.

For example, your laptop runs the installer, and a Raspberry Pi runs Home Assistant.

The "Home Assistant Operating System" uses all of the hardware's resources.
When you use a computer to install and run Home Assistant, the installer erases the computer drive, so don't choose a computer that you still need for other things.
If you use a virtual machine to install and run Home Assistant, only the virtual machine is used, not the server or PC that it runs on.

The installation with the Home Assistant Installer has the following stages:

1. Prepare the system that will run Home Assistant.
   - For example, if you use a Proxmox server, make sure it is running.
2. Get the Home Assistant Installer on your computer, start it, and follow its steps.
   - Result: The installer sets up the Home Assistant Operating System on your system. When Home Assistant is ready, the installer finds it on your network, and you can open it.
3. Optionally, remove the installer from your computer.

The installation guide of your system has the steps for each stage.
For instructions on getting the Home Assistant Installer, refer to [Getting the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).

## Supported hardware and virtual machines

The Home Assistant Installer guides you through setting up the {% term "Home Assistant Operating System" %} on the following hardware or virtual machines:

- **Raspberry Pi & other boards**: Single board computers, like a [Raspberry Pi](/installation/raspberrypi/) or an [ODROID](/installation/odroid/).
- **Mini PC or other computer**: A small computer, like an [Intel NUC](/installation/mini-pc/), or a PC that you no longer use.
- **Home Assistant hardware**: Reinstall Home Assistant on [Home Assistant Green](https://support.nabucasa.com/hc/categories/24638797677853), [Yellow](https://support.nabucasa.com/hc/categories/24734575925149), or Blue.
- **Proxmox server**: A virtual machine on your [Proxmox](/installation/proxmox/) virtualization server.
- **Virtual machine**: A virtual machine in the free UTM app, on a Mac with Apple silicon.

## Updating the Home Assistant Installer

When a new version of the Home Assistant Installer is available, the installer shows a message at the top of its welcome screen: "A new version of the installer is available".

To update the Home Assistant Installer:

1. Start the Home Assistant Installer.
2. In the message at the top of the welcome screen, select **Update and restart**.
   - To see what changed first, select **What's new**.
   - Result: The installer downloads the new version, checks its signature, and restarts.

What happens during the update depends on your computer:

{% tabbed_block %}

- title: Windows
  content: |

    A setup window shows the progress of the update, then the installer starts again. You don't need to select anything.

- title: macOS
  content: |

    - If the message says to move the installer to your **Applications** folder first, quit the installer. Then drag it to the **Applications** folder and start it from there.
    - Enter the password of an administrator if your Mac asks for it.

- title: Linux
  content: |

    The installer replaces the `.AppImage` file and restarts. You don't need to select anything.

{% endtabbed_block %}

If the update can't be installed, download the new version the same way as the first time. For the steps, refer to [Getting the Home Assistant Installer on your computer](#getting-the-home-assistant-installer-on-your-computer).

## Removing the Home Assistant Installer

{% include installation/removing_installer.md %}