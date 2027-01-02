---
title: Dropair
description: Connect compatible Dropair Matter devices using the Matter integration.
ha_release: '2027.1'
ha_iot_class: Local Push
ha_categories:
  - climate.thermostats_heating
ha_domain: dropair
ha_integration_type: brand
ha_platforms:
  - climate
ha_iot_standard: matter
ha_brand: true
---

[Dropair](https://dropair.jp/) develops control products for compatible heating, ventilation, and air-conditioning equipment. The [Mini6X Matter Gateway](https://dropair.jp/products/mini6x/) is designed to connect compatible HVAC equipment to a Matter smart-home system.

## Add a device

Set up the [Matter integration](/integrations/matter/) first. In the Home Assistant Companion app, go to **Settings** > **Devices & services** > **Add integration** and search for **Dropair**. Select **Matter** if prompted.

- For a new Matter device, scan its Matter QR code when prompted.
- If another ecosystem already controls the device, use that ecosystem to share it with Home Assistant. Enter the newly generated pairing code.

{% my add_matter_device badge domain=page.ha_domain %}

After pairing, open the device under **Matter** to see the entities it exposes. Available controls depend on the connected equipment and firmware.
