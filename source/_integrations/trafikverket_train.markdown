---
description: Instructions on how to integrate Trafikverket Train within Home Assistant.
ha_release: 0.96
ha_domain: trafikverket_train
---

Retrieve train departure information from [Trafikverket](https://www.trafikverket.se/).

## Use cases

- Retrieve the next departure between two stations.
- Retrieve information for a specific departure time between two stations.
- Set up an alert or perform actions if your train is delayed or canceled.

## Retrieved data

- Next departure for the specific train line.
- Canceled status.
- Delayed time.
- Planned time if no delays occur.
- Estimated time of arrival if delays occur.
- Actual time - when it did arrive.
- Other information / additional texts.
- Deviations.

The next departure is calculated from actual, estimated, and planned to provide the most accurate information about departure.

If a specific departure time has not been set, the integration will return the 3 next departures.

You can filter based on product descriptions such as `SJ Regionaltåg` to only see specific trains between the two stations.

## Prerequisites

Please click [here](https://data.trafikverket.se/) and register to obtain the API key.

{% include integrations/config_flow.md %}

## Train station names

Click [here](https://www.trafikverket.se/trafikinformation/tag/?ArrDep=departure&) to see examples of train station names.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

If you no longer use the API key for anything else, you can also remove it from the [Trafikverket open data portal](https://data.trafikverket.se/).
