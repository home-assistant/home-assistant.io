---
description: Instructions on how to convert any Home Assistant switch into something else.
ha_release: 2022.4
ha_domain: switch_as_x
---

The **Change device type of a switch** helper {% term integration %} lets you convert any Home Assistant switch into
a Home Assistant Light, Cover, Fan, Lock, Siren, or Valve.

In Home Assistant's world, a wall plug is a switch. And while that is correct
for a wall plug in general, those plugs are often used with e.g, a light
fixture or a fan. General-purpose relays are similar, as they are sometimes used for
things like locks or garage doors.

Using the **Change device type of a switch** helper integration, you can convert those switches into the
entity types that best matches your use case.

{% include integrations/config_flow.md name="Switch as X" %}

{% configuration_basic %}
Switch entity:
  description: The switch entity you want to convert into something else.
Type:
  description: The type of entity you want the switch to become.
{% endconfiguration_basic %}

## **Change device type of a switch** from the existing entity

Where compatible, **Change device type of a switch** will appear on entity properties. A list of entities can be found in **{% my entities title="Settings > Devices & services > Entities" %}**.

![Entity properties example](/images/integrations/switch_as_x/Entities_Properties.png)

## Name of the new entity

The new entity belongs to the same {% term device %} as the switch, and it gets the same name as the switch. If you renamed the switch, the new entity gets your name too.

Like other entities of a device, the new entity is shown with the device name in front of its own name. If the entity name repeats the device name, you see it twice. For example, if the device is called _Plug lamp XYZ_ and you name the new entity _Lamp XYZ_, it's shown as _Plug lamp XYZ Lamp XYZ_.

To avoid this, choose one of these options:

- Rename the device to what the switch controls, for example _Lamp XYZ_, and give the entity a name that only adds what's missing, or no name.
- Keep the device name and give the entity a short name for what's connected, for example _Lamp_. It's then shown as _Plug lamp XYZ Lamp_.

For more about how names are built, see [Entity and card naming](/dashboards/naming/#default-name).
