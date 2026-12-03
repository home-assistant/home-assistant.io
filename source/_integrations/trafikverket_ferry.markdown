---
description: Instructions on how to integrate Trafikverket Ferry within Home Assistant.
ha_release: 2022.5
ha_domain: trafikverket_ferry
---

Retrieve ferry departure information from [Trafikverket](https://www.trafikverket.se/).

## Prerequisites

To get an API key, [register on the Trafikverket open data portal](https://data.trafikverket.se/).

{% include integrations/config_flow.md %}

## Use cases

- Retrieve the next departure and information connected to it.
- Destination harbor is optional and by leaving it empty it will show the next destination available from the selected departure harbor.
- By choosing a specific time it will only show departures after this.
- By deselecting from the pre-filled days of the week you can make selections such as only Monday to Friday if needed.

## Sensors

- Departure date and time by made selections.
- Departure sensor for following two departures after next ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))
- Departure harbor.
- Destination harbor.
- Modified time (this sensor is deactivated as standard).

Other information provided by Trafikverket related to the specific departure is shown as attribute on all sensors.

## Ferry harbour names

Click [here](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=1/373767.82/6890962.41/&Layers=Ferries%2b) to see examples of harbor names, use city name as harbor, as for example "Ekerö", "Svanesund".

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

If you no longer use the API key for anything else, you can also remove it from the [Trafikverket open data portal](https://data.trafikverket.se/).
