---
description: Instructions on how to set up Proximity monitoring within Home Assistant.
ha_release: 0.13
ha_domain: proximity
---

The **Proximity** {% term integration %} allows you to monitor the proximity of devices or persons to a particular [zone](/integrations/zone/) and the direction of travel.

This integration is useful to reduce the number of automation rules required when wanting to perform automations based on locations outside a particular zone. The [zone](/docs/automation/trigger#zone-trigger) and [state](/docs/automation/trigger#state-trigger) based triggers allow similar control but the number of rules grows exponentially when factors such as direction of travel need to be taken into account.

Some examples of its use include:

- Increase thermostat temperature as you near home
- Decrease temperature the further away from home you travel

{% include integrations/config_flow.md %}

{% note %}
When adding the **Proximity** integration, you are prompted to define the **Minimum speed**. The minimum speed must be provided in meters per second (m/s) and defaults to 0.5 m/s (about 1.8 km/h). A tracked device or person moving slower than this is considered `stationary`. It is also considered `stationary` when most of the positions it reported during the last 3 minutes stay within a small area around their median position. The radius of this area is the minimum speed multiplied by 90 seconds (45 m by default). This filters out the small changes of GPS coordinates caused by the inaccuracy of GPS.
{% endnote %}

## Sensors

The following sensor entities will be created.

### Distance

For each tracked [device](/integrations/device_tracker/) or [person](/integrations/person/), a sensor is created showing the distance from the edge of monitored zone in a unit depending on your [Home Assistant Unit System](/docs/configuration/basic) selection. When a tracked person or device enters the monitored zone, the distance is set to 0.

### Direction of travel

For each tracked device or person, a sensor is created showing the direction of travel to or from the monitored zone. Possible states are:

- `arrived`: the device or person is inside the monitored zone.
- `away_from`: the device or person is moving and getting further from the monitored zone. A device or person that leaves the monitored zone is reported as `away_from` right away, without waiting for its speed to be established. If it then stops reporting its position, this state does not last more than 10 minutes.
- `stationary`: the device or person is not moving, see the **Minimum speed** above.
- `towards`: the device or person is moving and getting closer to the monitored zone.
- `unknown`: there is not enough data yet, for example when fewer than two positions have been reported, or when no direction could be determined yet.

The direction of travel is derived from the positions reported during the last 10 minutes, whether the position changed or was reported again unchanged. For a person, this includes the unchanged reports of the device tracker the person currently comes from. The integration keeps the latest position of each minute, so the result does not depend on how often the device or person reports its position. The last known position is also kept, however old it is, so that a movement is detected as soon as the next position is reported after a long silence. It compares the distance to the monitored zone with the distance from a position at least 50 m and 30 seconds earlier. The device or person is moving `towards` or `away_from` the zone when this distance changed by more than half of the distance traveled in between. When it changed by less, for example when going around the zone, the last direction is kept.

{% important %}
To calculate the distance, the direction of travel and the speed for a tracked device or person, they must specify a geo-location.
{% endimportant %}

{% tip %}
The direction of travel needs a few positions to be determined. For a reliable result, the tracked device or person should report its position at least every few minutes while it is moving.
{% endtip %}

### Speed

For each tracked device or person, a sensor is created showing its average speed over the last 10 minutes, in meters per second (m/s) or in miles per hour (mph) depending on your [Home Assistant Unit System](/docs/configuration/basic) selection. It is computed from the distance traveled between the positions reported during that period.

The state is `unknown` until a second position has been reported, and while the device or person reports no coordinates. When the recent positions stay within the small area described above, the speed is set to 0. Until there are enough recent positions for this check (about 3 minutes), a device or person moving slower than the minimum speed is reported as `stationary` by the direction of travel sensor while its speed is still nonzero. When it stops reporting its position while moving, the speed goes down gradually, and is back to 0 at most 10 minutes after the last reported position. After a long silence, the speed is the average over the whole silence. A movement is still detected when its distance is at least the minimum speed multiplied by 10 minutes (300 m by default), and is not when it is smaller, as the position of a GPS drifts over the hours.

### Nearest device

A sensor is created showing the device or person which is nearest (_shortest distance_) to the monitored zone. If several devices or persons are at the same nearest distance, this sensor displays them all.

### Nearest distance

This sensor shows the distance of the device or person nearest to the monitored zone. The unit depends on your settings for the [Home Assistant unit system](/docs/configuration/basic). When a tracked person or device enters the monitored zone, the distance is set to 0.

### Nearest Direction of travel

This sensor shows the direction of travel of the nearest device or person to the monitored zone. The possible states are the same as for the [direction of travel](#direction-of-travel) sensor of each device or person.

### Nearest speed

This sensor shows the speed of the device or person nearest to the monitored zone. The unit is the same as for the [speed](#speed) sensor of each device or person.

### Video tutorial

This comprehensive video tutorial explains how to use the Proximity integration to automatically adjust the heating in your home based on your presence, whether you're leaving or entering an area around your house.

<lite-youtube videoid="0ojMz1s3Y84" videotitle="Mastering Geofencing in Home Assistant with Proximity and Presence Detection: An Ultimate Guide" posterquality="maxresdefault"></lite-youtube>
