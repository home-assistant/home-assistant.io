---
title: "Linux"
description: "Run Home Assistant on your Linux computer, in a virtual machine or as a container."
installation_type: linux
---
{% comment %}
Included sections for this page is located under source/_includes/installation
{% endcomment %}

This page describes two ways to run Home Assistant on a computer that runs Linux:

- [{% term "Home Assistant Operating System" %} in a virtual machine](#install-home-assistant-operating-system): Your computer keeps running Linux, and Home Assistant runs in a virtual machine next to it.
- [{% term "Home Assistant Container" %}](#install-home-assistant-container): Home Assistant runs in a container on your Linux system. For example, you can use Docker. The Container installation type doesn't support {% term apps %}.

If you want to use the computer only for Home Assistant, install the Home Assistant Operating System directly on it instead. For the steps, refer to [Generic x86-64](/installation/generic-x86-64/).

## Install Home Assistant Operating System

{% assign release_url = "https://github.com/home-assistant/operating-system/releases/download" %}

Follow this guide if you are already running a supported virtual machine hypervisor. If you are not familiar with virtual machines, install Home Assistant OS directly on [Home Assistant Yellow](/installation/yellow), [Raspberry Pi](/installation/raspberrypi), or [ODROID](/installation/odroid).

### Download the appropriate image

- [VirtualBox (Intel chip)][vdi] (.vdi)
- [KVM][qcow2] (.qcow2)
- [VMware Workstation][vmdk] (.vmdk)

After downloading the image, extract it if necessary. For example, if it comes in a ZIP file, unzip it.

### Create and configure the virtual machine

When creating the virtual machine, assign memory and CPU resources based on your expected workload. You can increase these resources later if your workload grows.

Minimum resources:

- Memory: 2 GB of RAM
- Processors: 2 vCPUs

To create the virtual machine, follow the instructions for the hypervisor you use:

{% tabbed_block %}

{% include installation/vm/virtualbox.md %}
{% include installation/vm/kvm_virt_manager.md %}
{% include installation/vm/kvm_virt_install.md %}

{% endtabbed_block %}

### Start up your virtual machine

1. Start the virtual machine.
2. Observe the boot process of the Home Assistant Operating System.
3. Once completed, you will be able to reach Home Assistant on <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>.

{% note %}
If you have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your virtual machine's IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

[vmdk]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vmdk.zip
[vdi]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.vdi.zip
[qcow2]: {{release_url}}/{{site.data.version_data.hassos['ova']}}/haos_ova-{{site.data.version_data.hassos['ova']}}.qcow2.xz

{% include installation/container.md %}

## Troubleshooting

{% details "Home Assistant doesn't open on other devices" %}

### Symptom: Home Assistant doesn't open on other devices

You use {% term "Home Assistant Container" %}. Home Assistant opens on the Linux computer itself, but not in the browser of another device on your network.

#### Description

Many Linux distributions block incoming connections with a firewall. Other devices then can't reach Home Assistant on port 8123.

#### Resolution

In the firewall of your Linux computer, allow incoming TCP connections on port 8123. How to do this depends on your Linux distribution and firewall. For example, with UFW on Ubuntu or Debian, enter the following command:

```bash
sudo ufw allow 8123/tcp
```

{% enddetails %}
