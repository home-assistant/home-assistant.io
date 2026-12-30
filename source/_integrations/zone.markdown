---
description: Instructions on how to set up zones within Home Assistant.
ha_release: 0.69
ha_domain: zone
related:
  - docs: /integrations/device_tracker/
    title: Device tracker
  - docs: /integrations/person/
    title: Person
  - docs: /docs/configuration/basic/
    title: Editing basic settings
  - docs: /docs/organizing/areas/
    title: Areas
  - docs: /getting-started/onboarding/
    title: Onboarding
  - docs: /getting-started/presence-detection/
    title: Presence detection
---

Zones allow you to specify certain regions on a map. They enable [zone presence-detection](/getting-started/presence-detection/). This information can be used in automations. For example, to start the vacuum after you left home or start the heating at home when you leave the office.

Create a zone for each area you want to automate on. For example, work, school, and home. Different technologies can be used to detect presence in these zones. A common method is app-based detection using a mobile phone. Zone automations work with [person](/integrations/person/) and [device tracker](/integrations/device_tracker/) entities.

<p class='img'>
    <img src="/images/integrations/zone/zones-page.png" alt="Screenshot of the Zones page in Home Assistant. A map shows the home and supermarket zones with their circles, and a list shows the home, gym, school, supermarket, and work zones."/>
    The Zones page, with the zones on a map next to the list of zones.
</p>

## About the home zone

During the [onboarding process](/getting-started/onboarding/), Home Assistant asked for your home location. You either entered this manually or asked Home Assistant to detect it automatically. This location was used to create the home zone with a 100&nbsp;m radius. The home zone is a special, pre-defined zone with a few characteristics that set it apart from other zones.

- The name of this zone is defined by the name of your Home Assistant installation name (which defaults to "Home").
- The home zone cannot be deleted and is designated with the home icon in the zone configuration page.
- The home zone's location is used by integrations that are location-based. For example, the [Sun integration](/integrations/sun/), which uses it to calculate the position of the sun relative to your home.
- During onboarding, Home Assistant used the location to define settings such as the unit system and time zone. If you change the location later, unit system and time zone will not be changed automatically anymore.
- People and devices that are in the home zone are shown at the home zone on the [Map dashboard](/dashboards/dashboards/#map-dashboard). When several people are at home, they share one bubble above the home icon.

## Adding a new zone or editing zones

{% note %}
If you have configured the zone or some of the general settings in YAML, as described in [editing zones in YAML](/integrations/zone/#editing-zones-in-yaml) and in [editing the general settings in YAML](/integrations/homeassistant/#editing-the-general-settings-in-yaml), you cannot edit them using the UI.
{% endnote %}

1. Go to {% my zones title="**Settings** > **Areas, labels & zones**" %} and select the **Zones** tab.
   - Each zone in the list has a colored icon that matches its color on the map.
   - On a wide screen, your zones are also shown on a map next to the list. Select a zone in the list to zoom the map to it. Point at a zone on the map to see its name.
2. To edit an existing zone, select the edit {% icon "mdi:edit" %} button. To add a new zone, select **Create zone**.
   - On a wide screen, the new zone starts at the center of the map. Move the map to the right place before you select **Create zone**.
   - To add a zone where a person is right now, open the {% term "more info dialog" %} of the [person](/integrations/person/) and select **Create zone from current location**.
3. Give your zone a name, for example `Nina's office`, or `school`.
   - The home zone always has the name of your Home Assistant installation. To change the name of the home, go to {% my general title="**Settings** > **System** > **General**" %}.
4. Pick any icon from [Material Design Icons](https://pictogrammers.com/library/mdi/) and prefix the name with `mdi:`.
   - For example, `mdi:school`, `mdi:briefcase`, `mdi:home`, `mdi:cart`, or `mdi:castle`.
   - For the home zone, the icon cannot be changed.
5. To change the location, do one of the following:
   - Search for an address or a place: Enter it in **Search address**, then press <kbd>Enter</kbd> or select **Search** {% icon "mdi:map-search-outline" %}. From the search results, select the place. The marker on the map moves to the place, and **Latitude** and **Longitude** are updated. The radius doesn't change.
   - Enter the GPS coordinates in **Latitude** and **Longitude**.
   - Drag the icon on the map.

   Searches are sent directly to [OpenStreetMap](https://www.openstreetmap.org/), which might receive your IP address. For details, refer to the [OpenStreetMap privacy policy](https://osmfoundation.org/wiki/Privacy_Policy). Home Assistant doesn't store the address, only the coordinates.

   To change the zone radius, drag the handle on the edge of the zone circle or edit the **Radius** in meters.

    ![Screenshot of the UI for adding or editing a zone](/images/integrations/zone/zone_edit_ui.png)

6. If you want to hide the zone from the frontend and not use the zone for device tracker state, enable **Passive**. You can still use it in automations.
   - For the home zone, **Passive** is not available.
7. To save your changes, select **Save** if you are editing a zone or **Create** if you are adding a new zone.

On a wide screen, you can also move and resize your zones directly on the map next to the list, without opening a zone. Drag a zone to move it, or drag the handle on the edge of its circle to change the radius. The change is saved right away. Passive zones are shown on this map too, but when you open the page, the map is fitted to your other zones.

## Editing zones in YAML

Zones can also be configured via {% term "`configuration.yaml`" %}. If you define these settings in YAML, they cannot be edited in the UI. They will appear greyed out.

```yaml
# Example configuration.yaml entry
zone:
  - name: School
    latitude: 32.8773367
    longitude: -117.2494053
    radius: 250
    icon: mdi:school

  - name: Work
    latitude: 32.8753367
    longitude: -117.2474053

  # This will override the default home zone
  - name: Home
    latitude: 32.8793367
    longitude: -117.2474053
    radius: 100
    icon: mdi:account-multiple
```

{% configuration %}
name:
  description: The friendly name of the zone.
  required: true
  type: string
latitude:
  description: The latitude of the center point of the zone.
  required: true
  type: float
longitude:
  description: The longitude of the center point of the zone.
  required: true
  type: float
radius:
  description: The radius of the zone in meters.
  required: false
  type: integer
  default: 100
icon:
  description: The icon to show instead of name.
  required: false
  type: string
passive:
  description: To only use the zone for automation and hide it from the frontend and not use the zone for device tracker state.
  required: false
  type: boolean
  default: false
{% endconfiguration %}

To find the latitude and longitude of a place:

- In Bing Maps, right-click and copy the coordinates.
- In Google Maps, right-click and select **What is here?**.

## How Home Assistant decides if someone is in a zone

Home Assistant uses the location that a [person](/integrations/person/) or [device tracker](/integrations/device_tracker/) reports, and its GPS accuracy. The GPS accuracy forms a circle around the location: the device is somewhere in that circle.

By default, a device counts as inside a zone as soon as its GPS accuracy circle touches the zone. A device near a zone that reports poor GPS accuracy can therefore count as inside the zone, even if it isn't.

### Improved zone presence detection

{% labs %}
Requires the **Improved zone presence detection** Labs preview feature. Enable it at {% my labs title="**Settings** > **System** > **Labs**" %}.
{% endlabs %}

With **Improved zone presence detection**, Home Assistant uses a stricter method:

- A device only counts as inside a zone when its whole GPS accuracy circle fits inside the zone.
- A device only counts as outside a zone when its GPS accuracy circle no longer touches the zone.
- While the GPS accuracy circle only partly overlaps the zone, the device keeps its previous zone state.

This reduces false arrivals from devices near a zone that report poor GPS accuracy. A device that reports poor GPS accuracy might never count as inside a small zone, so make sure your zones are large enough.

Keep in mind:

- When you enable or disable the feature, zone states are updated right away. This can run automations that are triggered by entering or leaving a zone.
- Some devices report which zones they are in. For example, the [Home Assistant Companion app](https://companion.home-assistant.io/) can do this. For these devices, Home Assistant uses the zones that the device reports, and this feature doesn't apply.
- Home Assistant keeps the previous zone state only while it runs. After a restart, a device whose first location only partly overlaps a zone counts as outside that zone.

## State

The state of a zone is a number, which represents the number of {% my people title="persons" %} that are currently in a zone.

The number of persons in a zone can be helpful for automations. For example, you can determine if someone is home, if one person is home, or if no one is home. The same applies to all other zones.

## Supported functionality

Zones provide triggers, conditions, and actions for automations. You can use them to react when people or tracked devices enter or leave a zone, or to check whether a zone is occupied.

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## Zone automation examples

These examples show how you can use zone triggers and conditions in automations.

{% include docs/paste_yaml_tip.md %}

### Automation: notify when Nina arrives at work

When Nina enters the work zone, this automation sends a notification to your phone.

- **Trigger**: Zone entered
  - **Target**: Nina (`person.nina`)
  - **Zone**: Work (`zone.work`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a work arrival notification" %}

{% example %}
automation: |
  alias: "Notify when Nina arrives at work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.nina
      options:
        zone: zone.work
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Nina arrived at work."
{% endexample %}

{% enddetails %}

### Automation: turn off the office fan when home is empty

When the home zone becomes empty, this automation checks that Nina is not in the home zone and turns off the office fan.

- **Trigger**: Zone occupancy cleared
  - **Zone**: Home (`zone.home`)
- **Condition**: Is not in zone
  - **Target**: Nina (`person.nina`)
  - **Zone**: Home (`zone.home`)
- **Action**: Turn off fan
  - **Target**: Office fan (`fan.office`)

{% details "YAML example for turning off the office fan when home is empty" %}

{% example %}
automation: |
  alias: "Turn off the office fan when home is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
{% endexample %}

{% enddetails %}
