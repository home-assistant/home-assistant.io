---
title: "macOS"
description: "Run Home Assistant on your Mac, in a virtual machine."
installation_type: macos
---
{% comment %}
The UTM tab comes from source/_includes/installation/vm/utm.md.
{% endcomment %}

On a Mac, Home Assistant runs in a virtual machine. Your Mac keeps running macOS, and the {% term "Home Assistant Operating System" %} runs in a virtual machine next to it.

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Prerequisites:

- [UTM](https://mac.getutm.app/) on your Mac. UTM is a free app for virtual machines on macOS. The paid version from the Mac App Store also works.

### Download the appropriate image

Download the image that matches the chip of your Mac:

- [UTM (Apple silicon chip)][qcow2_aarch64] (.qcow2)
- [UTM (Intel chip)][qcow2] (.qcow2)

To check which chip your Mac has, go to **Apple menu** {% icon "mdi:apple" %} > **About This Mac**.

After downloading the image, unzip the image before continuing. To unzip it, double-click the `.qcow2.xz` file. The result is a `.qcow2` file.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

The virtual machine needs at least the following resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow these steps:

{% tabbed_block %}

{% include installation/vm/utm.md %}

{% endtabbed_block %}

### Start up your virtual machine

1. In UTM, select the **Home Assistant** virtual machine and select **Run** {% icon "mdi:play" %} on the toolbar.
   - Result: The Home Assistant Operating System starts. On the first start, it downloads and installs Home Assistant. This can take up to 20 minutes.
2. In the browser of your Mac, go to <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address). In UTM, the address shows under **Guest IP** in the details of the virtual machine.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz
[qcow2_aarch64]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_generic-aarch64-{{site.data.version_data.hassos['ova']}}.qcow2.xz
