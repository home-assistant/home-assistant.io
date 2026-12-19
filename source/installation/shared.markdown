---
title: "Shared with other things"
description: "Run Home Assistant next to your other software, in a virtual machine on Proxmox, macOS, Windows, or Linux, or in a container with Docker."
---

If you already have a server or a computer that runs other things, you can add Home Assistant to it.
Home Assistant then runs next to your other software, in a virtual machine or in a container.
The system needs to stay on all the time, because Home Assistant only runs while it's on.

## Virtual machines

A virtual machine runs the {% term "Home Assistant Operating System" %}, with {% term apps %} and one-click updates.
It only uses the resources you give it, not the entire system.

Select your system to open its installation guide:

- [Proxmox](/installation/proxmox/): The Home Assistant Installer creates the virtual machine on your Proxmox VE server for you.
- [macOS](/installation/macos/): The Home Assistant Installer creates the virtual machine in UTM, on a Mac with Apple silicon.
- [Windows](/installation/windows/): You create the virtual machine with VirtualBox, VMware Workstation, or Hyper-V.
- [Linux](/installation/linux/): You create the virtual machine with VirtualBox or KVM.
- [Other systems](/installation/alternative/): You create the virtual machine on another hypervisor, like VMware ESXi or unRAID.

## Containers

{% term "Home Assistant Container" %} runs Home Assistant in a container, for example with Docker.
It doesn't support {% term apps %}, and you update it yourself.
For the differences, refer to [Installation types](/installation/how-home-assistant-runs/#installation-types).

- [Linux](/installation/linux/#install-home-assistant-container): Run Home Assistant Container with Docker on your Linux system.
- [Raspberry Pi](/installation/raspberrypi-other/): Run Home Assistant Container with Docker on a Raspberry Pi.
- [Mini PC or other computer](/installation/generic-x86-64-other/): Run Home Assistant Container with Docker on a mini PC or other x86-64 computer.
- [NAS](/installation/alternative/#install-home-assistant-container): Run Home Assistant Container on a Synology or QNAP NAS.
