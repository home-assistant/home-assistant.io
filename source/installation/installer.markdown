---
title: "Home Assistant Installer"
description: "What is the Home Assistant Installer, how it works and what you can do with it."
---

The Home Assistant Installer is an app for your computer that allows to install and run Home Assistant on the hardware or virtual machine that you choose.

For example, the installer can write the {% term "Home Assistant Operating System" %} to the SD card of a Raspberry Pi. It downloads the latest version, checks its signature, and checks what it wrote to the drive. When it's done, the installer finds your new Home Assistant on the network and opens it for you.

## How the Home Assistant Installer works

Installing Home Assistant with the Home Assistant Installer requires two main components:

- The computer where you download and run the Home Assistant Installer.
- The [supported hardware or virtual machine](#supported-hardware-and-virtual-machines) where {% term "Home Assistant Operating System" %} is installed and that runs Home Assistant.

For example, your laptop runs the installer, and a Raspberry Pi runs Home Assistant.

The hardware that runs Home Assistant stays on all the time, because Home Assistant controls your home around the clock. Therefore, the {% term "Home Assistant Operating System" %} uses that entire hardware resources.

If you choose a computer to install and run Home Assistant, the installer erases the computer drive, so don't use a computer that you still need for other things.
If you use a virtual machine to install and run Home Assistant, only the virtual machine is used, not the server or Mac that it runs on.
To find out which hardware you can use, refer to the [supported hardware and virtual machines](#supported-hardware-and-virtual-machines).

The installation with the Home Assistant Installer has the following stages:

1. Prepare the system that will run Home Assistant.
   - For example, put the SD card of your Raspberry Pi in your computer, or make sure your Proxmox server is running.
   - For what you need, refer to the installation guide of your system. For example, [Raspberry Pi](/installation/raspberrypi/).
2. Get the Home Assistant Installer on your computer, start it, and follow its steps.
   - For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).
   - Result: The installer sets up the {% term "Home Assistant Operating System" %} on your system. When Home Assistant is ready, the installer finds it on your network, and you can open it.

Refer to [Using the Home Assistant Installer](/installation/using-installer/) for the steps on how to install Home Assistant on your hardware or virtual machine.

## Supported hardware and virtual machines

The Home Assistant Installer guides you through setting up the {% term "Home Assistant Operating System" %} on the following hardware or virtual machines:

- **Raspberry Pi & other boards**: Single board computers, like a [Raspberry Pi](/installation/raspberrypi/) or an [ODROID](/installation/odroid/).
- **Mini PC or other computer**: A small computer, like an Intel NUC, or a PC that you no longer use.
- **Home Assistant hardware**: Reinstall Home Assistant on Home Assistant Green, Yellow, or Blue.
- **Proxmox server**: A virtual machine on your Proxmox virtualization server.
- **Virtual machine**: A virtual machine in the free UTM app, on a Mac with Apple silicon.
