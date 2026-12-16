---
title: "Home Assistant Container on Raspberry Pi"
description: "Instructions to install Home Assistant Container on a Raspberry Pi using Docker."
installation_type: raspberrypi-other
related:
  - docs: /installation/raspberrypi/
    title: Installing the Home Assistant OS on Raspberry Pi
---

{% comment %}
Included section for this page is located under source/_includes/installation
{% endcomment %}

{% assign board = "Raspberry Pi" %}
{% assign installation_media = "SD card" %}

While we recommend using the {% term "Home Assistant Operating System" %}, you can also use the {% term "Home Assistant Container" %} method to install Home Assistant. Before you continue, be aware of the limitations and differences compared to the {% term "Home Assistant Operating System" %}. You can find more information on the [installation page](/installation/how-home-assistant-runs/#installation-types). Most notably,
<a href="/docs/apps-and-integrations/#apps">apps</a> are only available with the Home Assistant Operating System.

{% include installation/container.md %}
