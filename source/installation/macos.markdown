---
title: "macOS"
description: "Run Home Assistant on your Mac, in a virtual machine."
installation_type: macos
---
{% comment %}
The VirtualBox tab comes from source/_includes/installation/vm/virtualbox.md.
{% endcomment %}

On a Mac, Home Assistant runs in a virtual machine. Your Mac keeps running macOS, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Prerequisites:

- VirtualBox on your Mac.
  - If VirtualBox doesn't support your Mac and you have experience with virtual machines, you can try [UTM](https://mac.getutm.app/) instead.

### Download the appropriate image

Download the image that matches the chip of your Mac:

- [VirtualBox (Intel chip)][vdi] (.vdi)
- [VirtualBox (Apple silicon chip)][vdi_aarch64] (.vdi)

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow these steps:

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}

{% endtabbed_block %}

### Start up your virtual machine

1. Start the virtual machine.
   - Result: The Home Assistant Operating System starts. This can take a few minutes.
2. In the browser of your Mac, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[vdi_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.vdi.zip
