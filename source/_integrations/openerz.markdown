---
description: Instructions on how to integrate the OpenERZ waste collection calendar for the city of Zurich with Home Assistant.
ha_release: 0.109
ha_domain: openerz
related:
  - url: https://openerz.metaodi.ch/
    title: OpenERZ
---

The **Open ERZ** {% term integration %} uses the [OpenERZ](https://openerz.metaodi.ch/) API to get the waste collection calendar of Entsorgung + Recycling Zürich (ERZ). Each configuration creates one sensor that shows the date of the next pickup of the configured type of waste at the configured postcode.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Postcode:
  description: "The postcode of your home address."
Waste type:
  description: "The type of waste collection to track."
{% endconfiguration_basic %}

## Supported functionality

The integration creates one sensor, named after the waste type and the postcode, for example **Paper 8001**. The state of the sensor is the date of the next pickup, for example `2026-12-08`. If there is no pickup in the next 365 days, the state is unknown.

## Data updates

The **Open ERZ** integration {% term polling polls %} the OpenERZ API every 12 hours.

## Known limitations

- The integration only supports the postcodes of the city of Zurich.
- ERZ publishes the calendar for the next year toward the end of the year. Until it is published, the sensor state can be unknown even if pickups take place.
- For **Mobile recycling center** and **Special waste**, the date is the next stop assigned to your postcode. Note that this stop can be in a neighboring district.
- If the OpenERZ API cannot be reached or returns an error, the sensor becomes unavailable until the next successful update. If this happens when Home Assistant starts, the integration retries the setup later.

## Removing the integration

{% include integrations/remove_device_service.md %}
