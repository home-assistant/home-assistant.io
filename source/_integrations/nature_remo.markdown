---
title: Nature Remo
description: Instructions on how to integrate Nature Remo smart remote controllers with Home Assistant.
ha_release: '2026.11'
ha_categories:
  - buttons_remotes
  - energy.meters_monitoring
  - sensors.temperature_humidity
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_domain: nature_remo
ha_platforms:
  - sensor
ha_codeowners:
  - '@tnj'
ha_integration_type: hub
ha_quality_scale: bronze
---

The **Nature Remo** {% term integration %} connects the smart remote controllers made by [Nature](https://nature.global/) to Home Assistant through the [Nature Remo Cloud API](https://developer.nature.global/). The Remo series are infrared remote hubs with built-in environment sensors, popular for controlling air conditioners, TVs, and lights. The Remo E series is a separate product line: it has no infrared hardware and is instead an ECHONET Lite controller that reads and controls ECHONET Lite devices, most commonly a residential smart meter.

You can use this integration to track the temperature and humidity of every room that has a Remo without extra hardware, to feed the energy imported from and exported to the grid into the energy dashboard through a Remo E, and to notice that a room has been empty for a while from the timestamp of the last detected motion.

## Supported devices

The integration talks to the Nature cloud, so every Remo registered in the Nature Home app is picked up automatically, including devices in multiple homes on the same account. It has been verified with:

- Nature Remo 3
- Nature Remo mini
- Nature Remo (1st generation)
- Nature Remo Lapis
- Nature Remo E lite (ECHONET Lite controller)

Other models, such as the infrared hubs Nature Remo 2 and Remo nano and the Nature Remo E controller, use the same cloud API and are expected to work. Note that the Remo nano has no built-in sensors, so it provides no sensor entities.

## Prerequisites

1. Set up your Remo devices in the **Nature Home** app first; the integration only sees what the Nature cloud knows about.
2. Sign in to [home.nature.global](https://home.nature.global/) with your Nature account and generate an **access token**. Store it somewhere safe; the token is shown only once.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Access token:
  description: "The personal access token generated at [home.nature.global](https://home.nature.global/). One token gives access to all homes and devices of the account."
{% endconfiguration_basic %}

## Sensors

Remo hubs expose their built-in sensors (availability varies by model):

- **Temperature**
- **Humidity**
- **Illuminance**: the raw brightness level the device reports; Nature does not document a physical unit for it.
- **Last motion**: the timestamp of the most recent motion detection.

Remo E and Remo E lite expose their smart-meter readings, ready for the [energy dashboard](/docs/energy/):

- **Power**: the instantaneous power measured by the meter.
- **Imported energy**: the cumulative energy taken from the grid.
- **Exported energy**: the cumulative energy fed back into the grid, for example from solar panels. Only created when the meter reports it.

## Example automations

{% include docs/paste_yaml_tip.md %}

### Automation: warn when a room gets hot

This automation sends a notification when the living room stays above 28 °C for 10 minutes.

- **Trigger**: Numeric state
  - **Entity**: Living Remo Temperature (`sensor.living_remo_temperature`)
  - **Above**: `28`
  - **For**: 10 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: {% raw %}`Living room is at {{ states('sensor.living_remo_temperature') }} °C.`{% endraw %}

{% details "YAML example for a hot room warning" %}

{% example %}
automation: |
  alias: "Warn when the living room gets hot"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.living_remo_temperature
      above: 28
      for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          Living room is at
          {{ states('sensor.living_remo_temperature') }} °C.
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} the Nature cloud every 60 seconds (two API requests per cycle). The Nature API allows 30 requests per 5 minutes **per account**, shared by every API client using the same account, so configure the integration only once per account. If the account still runs into the rate limit, the integration pauses polling and retries once the reset time reported by the API has passed.

## Known limitations

### Polling delay

The Nature cloud has no push channel, so all data arrives by polling; state changes can take up to a minute to appear.

### Motion detection

Motion is reported only as the timestamp of the last detection. A real-time motion binary sensor is not possible with this API.

### Offline detection

Hubs running older firmware do not report an online/offline flag; an unplugged hub is only noticeable through readings that stop updating.

## Troubleshooting

{% details "Home Assistant asks you to reauthenticate" %}

The Nature cloud rejected the access token, because it was revoked or regenerated at [home.nature.global](https://home.nature.global/), or because it belongs to an account that no longer exists. The log shows "Access token is invalid or was revoked", and Home Assistant starts a reauthentication flow.

To resolve this issue, generate a new access token, select **Reconfigure** on the integration's notification, and enter the new token. The integration reconnects without losing your existing entities or automations.

The new token must belong to the same Nature account that the entry was set up with, so a token for a different account is rejected with **The access token belongs to a different Nature account.** To add a second Nature account, set the integration up again with that account's token.

{% enddetails %}

{% details "Log messages about the rate limit" %}

The 30-requests-per-5-minutes budget is shared across everything using your Nature account. If you see rate-limit errors, check for a second Home Assistant instance, scripts, or other integrations polling the same account, and remove the duplicates.

{% enddetails %}

{% details "A device shows no sensor entities" %}

Not every Remo model has every sensor: the Remo nano has none, only the Remo E family provides smart-meter readings, and humidity requires a model with a humidity sensor. Readings the device has never reported do not create entities.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After removing the integration, you can revoke the access token at [home.nature.global](https://home.nature.global/) if it is no longer used.
