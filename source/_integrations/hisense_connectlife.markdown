---
title: Hisense ConnectLife
description: Instructions on how to integrate Hisense air conditioners through ConnectLife into Home Assistant.
ha_categories:
  - climate.heat_pumps_air_conditioning
ha_release: 2027.1
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@qingshi688'
ha_domain: hisense_connectlife
ha_platforms:
  - climate
ha_integration_type: hub
ha_quality_scale: bronze
related:
  - docs: /integrations/climate/
    title: Climate entity
---

The **Hisense ConnectLife** {% term integration %} lets you control Hisense air conditioners that are linked to a [ConnectLife](https://www.connectlife.io) account.

It creates a climate entity for each supported air conditioner so you can turn the unit on or off, change the HVAC mode, set the target temperature, and adjust fan and swing modes.

## Prerequisites

- A [ConnectLife](https://www.connectlife.io) account
- At least one Hisense air conditioner added in the ConnectLife app
- Home Assistant with internet access, so it can reach the ConnectLife cloud

{% include integrations/config_flow.md %}

Sign in with your ConnectLife account when Home Assistant opens the ConnectLife authorization page.

## Supported functionality

### Climate

Each supported air conditioner is added as a climate entity. Depending on the device, you can:

- Turn the unit on or off
- Set HVAC mode (for example heat, cool, dry, fan only, or auto)
- Set the target temperature
- Change the fan speed
- Change the swing mode

## Data updates

The integration polls the ConnectLife cloud about every 30 seconds. When a live connection is available, device state can also update sooner.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
