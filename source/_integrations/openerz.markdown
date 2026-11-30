---
description: Instructions on how to integrate the OpenERZ waste collection calendar for the city of Zurich with Home Assistant.
ha_release: 0.109
ha_domain: openerz
related:
  - url: https://openerz.metaodi.ch/
    title: OpenERZ
---

The **Open ERZ** {% term integration %} uses the [OpenERZ](https://openerz.metaodi.ch/) API to get the waste collection calendar of Entsorgung + Recycling Zürich (ERZ), the waste disposal service of the city of Zurich. It creates a sensor that shows the date of the next pickup of one type of waste at one postcode.

To track several waste types or postcodes, add the integration once for each combination.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Postcode:
  description: "The postcode of your address. Select it from the list of postcodes of the city of Zurich."
Waste type:
  description: "The type of waste collection to track. For the available types, refer to [Waste types](#waste-types)."
{% endconfiguration_basic %}

## Waste types

The integration supports the waste types for which ERZ publishes collection dates:

- **Cardboard**
- **Mobile recycling center**
- **Organic waste**
- **Paper**
- **Special waste**
- **Waste**

For **Mobile recycling center** and **Special waste**, the date is the next stop assigned to your postcode. The stop can be in a neighboring district, and the integration does not show where it is.

## Supported functionality

The integration creates one sensor, named after the waste type and the postcode, for example **Paper 8001**. The state of the sensor is the date of the next pickup, for example `2026-12-08`. If there is no pickup in the next year, the state is unknown.

If the OpenERZ API cannot be reached or returns an error, the sensor becomes unavailable until the next successful update. If this happens when Home Assistant starts, the integration retries the setup later.

## Data updates

The **Open ERZ** integration {% term polling polls %} the OpenERZ API every 12 hours.

## Known limitations

- The integration only supports the postcodes of the city of Zurich. OpenERZ also provides calendars for other municipalities, but some of them divide a postcode into several collection areas, which the integration cannot select.
- ERZ publishes the calendar for the next year toward the end of the year. Until it is published, the sensor state can be unknown even if pickups take place.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
