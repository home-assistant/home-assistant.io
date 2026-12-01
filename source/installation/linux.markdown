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

{% include installation/operating_system.md %}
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
