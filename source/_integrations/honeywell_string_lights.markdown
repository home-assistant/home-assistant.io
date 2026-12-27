---
description: Instructions on how to integrate Honeywell String Lights into Home Assistant.
ha_release: 2026.5
ha_domain: honeywell_string_lights
---

The **Honeywell String Lights** {% term integration %} lets you control a Honeywell radio frequency (RF) remote-controlled string light set from Home Assistant.

## Prerequisites

{% include integrations/radio_frequency_controlled.md %}

The transmitter must support 433.92&nbsp;MHz OOK transmissions. For example, you can use an ESPHome device with an OOK transmitter.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Radio frequency transmitter:
  description: "Select the RF transmitter that Home Assistant should use to control the lights. Only transmitters that support 433.92&nbsp;MHz OOK transmissions are shown."
{% endconfiguration_basic %}

## Reconfiguring the integration

If you replace your RF transmitter, you can switch the lights to the new one without removing and re-adding the integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the **Honeywell String Lights** integration and select it.
3. Next to the lights, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
4. Select the RF transmitter you want to use, then select **Submit**.

The same rule as during setup applies: an RF transmitter can only be used for one set of Honeywell String Lights.

## Assumed state

Because RF transmission is a one-way broadcast, Home Assistant cannot confirm whether the lights actually turned on or off. The integration therefore uses the [assumed state](/integrations/light#assumed-state) pattern: the state is the last state Home Assistant set, and it is restored across restarts.

## Supported devices

The integration has been tested with the Honeywell String Lights sold with a 433.92&nbsp;MHz OOK remote.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
