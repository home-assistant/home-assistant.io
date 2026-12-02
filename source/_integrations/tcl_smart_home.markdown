---
title: TCL Smart Home
description: Instructions on how to integrate TCL Smart Home accounts and devices with Home Assistant.
ha_category:
  - Climate
  - Hub
ha_release: "2027.1"
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@xuhuatao'
ha_domain: tcl_smart_home
ha_platforms:
  - climate
ha_integration_type: hub
ha_quality_scale: bronze
---

The **TCL Smart Home** {% term integration %} connects Home Assistant to TCL accounts in mainland China and overseas regions. It discovers cloud-registered appliances and creates climate entities for reviewed air conditioner products.

One Home Assistant configuration entry maps to one TCL account country. The selected country chooses the matching TCL account center, QR authorization flow, IoT gateway, and timezone. Add the integration again with another country if you manage more than one TCL account.

## Supported devices

Air conditioners are supported when the product has a reviewed capability profile. Capability discovery is fail-closed: only reviewed `productKey` and schema pairs become climate controls.

Additional appliance types and platforms may be added in follow-up updates after the initial Core merge.

## Prerequisites

1. Create or use a TCL account in the TCL mobile app for your region.
2. Add and register your appliances in that app so they appear under the same account.
3. Know the **country or region where the TCL account is registered** (not necessarily where Home Assistant runs).

{% include integrations/config_flow.md %}

{% configuration_basic %}
Account country or region:
  description: "The country or region of your TCL account. Mainland China uses the domestic account center and IoT gateway; other countries map to the matching overseas account center and regional gateway."
{% endconfiguration_basic %}

During setup, Home Assistant shows a QR code. Open the TCL app, scan the code, approve access, then continue in Home Assistant.

## Supported functionality

### Climate

Reviewed air conditioners create a climate entity for:

- Power on/off
- HVAC mode
- Target temperature
- Fan mode, when the reviewed profile includes it

## TCL Smart Home automation examples

### Automation: turn on cooling when the living room is warm

{% raw %}

```yaml
automation:
  - alias: "Cool living room when warm"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.living_room_temperature
        above: 26
    actions:
      - action: climate.set_temperature
        target:
          entity_id: climate.living_room_ac
        data:
          hvac_mode: cool
          temperature: 24
```

{% endraw %}

### Automation: turn off the AC when leaving home

{% raw %}

```yaml
automation:
  - alias: "Turn off TCL AC when away"
    triggers:
      - trigger: state
        entity_id: person.you
        to: "not_home"
    actions:
      - action: climate.turn_off
        target:
          entity_id: climate.living_room_ac
```

{% endraw %}

## Data updates

The integration {% term polling polls %} the TCL cloud about every 30 seconds. Device Thing Models are cached and refreshed periodically. After a successful climate command, Home Assistant refreshes that device's status.

## Known limitations

- Only products with a reviewed capability profile expose climate controls. New cloud models need a profile update.
- Communication is cloud polling only; there is no local LAN discovery or local control path.
- Some appliances may accept a command from the cloud but not change state when the unit reports faults or is a lab/virtual device.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

1. Remove each TCL Smart Home configuration entry you added (one per account country).
2. Cloud tokens stored with the configuration entry are deleted with the entry. If the TCL app offers account authorization revocation, you can revoke access there as well.
