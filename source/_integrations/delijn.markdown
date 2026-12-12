---
description: Instructions on how to integrate De Lijn public transport departures within Home Assistant.
ha_release: 0.97
ha_domain: delijn
---

The **De Lijn** {% term integration %} shows real-time departure information
for stops of [De Lijn](https://www.delijn.be/), the public transport company
of Flanders (Belgium).

## Prerequisites

You need a free De Lijn Open Data API key:

1. Create a developer account at the [De Lijn API portal](https://data.delijn.be/).
2. Subscribe to the free **Open Data** product.
3. Copy the subscription key from your profile page.

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: Your De Lijn Open Data subscription key. It is entered once and shared by all your stops.
{% endconfiguration_basic %}

Existing YAML configuration is imported automatically: one integration
entry is created for the API key, and each configured stop is added to it.
After the import, the YAML configuration can be removed from your
`configuration.yaml`. A stop that no longer exists at De Lijn is not
imported; a repair tells you which stop number it is.

If your YAML has several `delijn` blocks with the same API key, the stops of
only one block are imported. A repair is raised for every stop that was not
imported, so you can add it yourself with the **Add stop** button.

## Adding stops

Each stop is added under the De Lijn entry with the **Add stop** button:

{% configuration_basic %}
Stop:
  description: A De Lijn stop number (shown on the physical stop sign and on delijn.be), or part of a stop name to search for. Leave empty to get suggestions near a location instead.
Number of departures:
  description: How many upcoming departures to keep as sensor attributes (1-20, default 5).
Search near a location:
  description: Pick a location on the map to find nearby stops. If both the stop and the location are left empty, stops near your Home Assistant home location are suggested.
{% endconfiguration_basic %}

A stop number adds the stop directly. A name or a location shows a list of
matching stops to pick from. Stops with the same name on both sides of the
road have different stop numbers, which are shown in the list.

Stops can be removed individually. To change the number of departures of a
stop, remove the stop and add it again.

## Sensors

Each stop provides one timestamp sensor, named after the stop, with the
time of the next departure. Its attributes contain the details of the
upcoming departures, including the line number, destination, transport
type, real-time status, cancellation status, and the line's display colors.
The sensors keep the entity IDs and attributes they had with the YAML
configuration, so existing dashboard cards keep working.

## Data updates

The integration polls the De Lijn API every 30 seconds per stop. If the API
is unreachable or a stop has no upcoming departures, the sensor becomes
unavailable until data is available again.

## Removing the integration

This integration follows standard integration removal; individual stops
can also be removed separately from the De Lijn entry. No extra steps are
required.

{% include integrations/remove_device_service.md %}
