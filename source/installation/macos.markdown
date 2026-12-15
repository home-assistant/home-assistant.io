---
title: "macOS"
description: "Run Home Assistant on your Mac, in a virtual machine."
installation_type: macos
---
{% comment %}
The UTM steps come from source/_includes/installation/vm/utm.md.
{% endcomment %}

On a Mac, Home Assistant runs in a virtual machine. Your Mac keeps running macOS, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.

A virtual machine on your Mac only runs while your Mac is on and you're signed in.
This works well for trying Home Assistant.
For everyday use, a device that only runs Home Assistant, like [Home Assistant Green](/installation/green/) or a [Raspberry Pi](/installation/raspberrypi/), works better.

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Prerequisites:

- A Mac with Apple silicon, for example an M1 chip or later.
  - To check which chip your Mac has, go to **Apple menu** {% icon "mdi:apple" %} > **About This Mac**.
  - On a Mac with an Intel processor, you can't run Home Assistant in UTM. You can still use the [Home Assistant Installer](/installation/installer/) to write a drive for another device, like the SD card of a [Raspberry Pi](/installation/raspberrypi/) or a USB drive for a [mini PC](/installation/generic-x86-64/), or to install Home Assistant in a virtual machine on a [Proxmox server](/installation/proxmox/).
- [UTM](https://mac.getutm.app/) on your Mac.
  - UTM is a free app for virtual machines on macOS. The paid version from the Mac App Store also works.

### Download and decompress the appropriate image

Download the image for Macs with Apple silicon:

- [UTM (Apple silicon chip)][qcow2_aarch64]

After downloading the image, decompress it to a `.qcow2` file.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and <abbr title="central processing unit">CPU</abbr> resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of <abbr title="random-access memory">RAM</abbr>
- Processors: 2 <abbr title="virtual CPUs">vCPUs</abbr>

To create the virtual machine, follow these steps:

{% include installation/vm/utm.md %}

### Start up your virtual machine

1. In UTM, select the **Home Assistant** virtual machine, then select **Run** {% icon "mdi:play" %} on the toolbar.
   - Result: The Home Assistant Operating System starts. On the first start, it downloads and installs Home Assistant. This can take up to 20 minutes.
2. In the browser of your Mac, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at `http://homeassistant` or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's <abbr title="Internet Protocol">IP</abbr> address). In UTM, the address shows under **Guest IP** in the details of the virtual machine.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[qcow2_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.qcow2.xz
