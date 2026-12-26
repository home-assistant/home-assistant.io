---
title: "Home Assistant Installer"
description: "Get the Home Assistant Installer on your Windows, macOS, or Linux computer, and update or remove it."
---

The Home Assistant Installer is an app for your computer that installs Home Assistant on the system that will run it, like a Raspberry Pi, a mini PC, or a Proxmox server.
It starts by asking where you want to run Home Assistant, and then guides you through the steps for your choice.
It downloads the latest version of the {% term "Home Assistant Operating System" %}, checks its signature, and checks what it wrote to the drive.
When it's done, the installer finds your new Home Assistant on the network, and you can open it from there.

![The Home Assistant Installer asks what you would like to install on: Home Assistant hardware, Raspberry Pi & other boards, Mini PC or other computer, Proxmox server, Virtual machine, or Other options](/images/installation/installer/path-selection.png)

This page is about the installer app on your computer: getting it, updating it, and removing it.
To download it, or to find the installation guide for the system that will run Home Assistant, go to the [Home Assistant Installer page](/installer/).

## Getting the Home Assistant Installer on your computer

{% include installation/getting_installer.md device="system that runs Home Assistant" %}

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