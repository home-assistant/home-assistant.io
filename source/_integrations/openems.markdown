---
title: OpenEMS
description: Instructions on how to integrate OpenEMS and FENECON FEMS energy management systems with Home Assistant.
ha_release: 2027.1
ha_categories:
  - energy.ev_charging
  - energy.meters_monitoring
  - energy.solar_batteries
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - "@Lamarqe"
ha_domain: openems
ha_integration_type: hub
ha_platforms:
  - sensor
ha_quality_scale: bronze
related:
  - url: https://openems.io/
    title: OpenEMS
  - url: https://fenecon.de/
    title: FENECON
---

The **OpenEMS** {% term integration %} connects [OpenEMS] energy management systems to Home Assistant. OpenEMS is an open-source energy management system for batteries, PV systems, EV chargers, heat pumps and meters. [FENECON] sells it as FEMS, as part of its home and commercial storage systems.

The integration reads the data of all components of the system, such as the battery, the inverter, the meters and the EV charger, locally and in real time.

[OpenEMS]: https://openems.io/
[FENECON]: https://fenecon.de/

## Use cases

- **Use the Energy dashboard**: Add the grid, PV production and battery counters of your system to the Home Assistant Energy dashboard.
- **Monitor your storage system**: Track the state of charge, charge and discharge power and the state of each component on your dashboards.
- **Automate with your energy flows**: For example, start appliances when your PV system produces a surplus, or get notified when the battery is full or a component reports a fault.

## Supported devices

The integration works with OpenEMS edges, the OpenEMS software running on the energy management system of a site, and with OpenEMS backends that manage several edges:

- FENECON FEMS, for example in the FENECON Home and FENECON Commercial storage systems
- Other systems running OpenEMS

## Prerequisites

- The system is reachable from Home Assistant: in your local network, or through the FENECON online monitoring.
- You know the username and password for the connection:
  - For the local monitoring of a FEMS, the username is `x` and the password is usually `user` or `owner`.
  - For the FENECON online monitoring, use the credentials of your FENECON portal account.
- Each OpenEMS edge has its own hostname. A FEMS is named by its FEMS number, for example `fems12345`. Other OpenEMS edges may still have a default hostname: change it before adding a second edge.

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Host:
  description: The hostname or IP address of your FENECON or OpenEMS system in your local network. Not used for the FENECON online monitoring and custom URLs.
Username:
  description: The username to access the system. Use `x` for the local monitoring.
Password:
  description: The password of the user. For the local monitoring, common values are `user` or `owner`.
Connection type:
  description: |
    How Home Assistant connects to the system, under **More options**:
    - **Direct edge WebSocket connection**: directly to the edge, on port 8085 (default).
    - **FEMS local monitoring**: via the local monitoring of a FEMS, on port 80.
    - **OpenEMS local monitoring**: via the local monitoring of OpenEMS, on port 8082.
    - **FENECON online monitoring**: via the FENECON portal at portal.fenecon.de.
    - **Custom WebSocket URL**: via a URL of your choice.
Custom URL:
  description: The WebSocket URL for the **Custom WebSocket URL** connection type, for example `ws://192.168.1.100:8888/websocket`.
{% endconfiguration_basic %}

If your account has access to several edges, for example in the FENECON online monitoring, Home Assistant asks which edge to add. Only edges that are online are offered. Add the integration once for each edge.

If a FEMS that is already set up is added again at a new address, Home Assistant takes over the new address for the existing entry, as long as the connection type is the same.

## Supported functionality

The integration creates a device for the edge and one device for each component of the edge, such as the battery, the inverter, a meter or the EV charger. The component devices are linked to the edge device.

### Sensors

The integration creates a sensor for each readable channel of each component. To keep the number of entities manageable:

- The main channels of each component, for example the state of charge of the battery or the active power of the grid meter, are enabled by default.
- All other channels are disabled by default. You can enable the ones you need. Their names are generated from the channel ID, for example **Tower 0 module 1 temperature**, and are only available in English.
- Components without main channels, for example debug or system controllers, start with a disabled device, and disabled devices have no entities. Enabling the device creates the sensors of the component, but as none of them is a main channel, they are all disabled by default. Enable the ones you need. Such components can have hundreds of channels, so the integration does not enable them all at once.

Energy counters can be used in the Energy dashboard, for example **Grid buy active energy**, **Grid sell active energy** and **Production active energy** of the `_sum` component, which sums up the values of the whole system.

## Data updates

The system sends the values of all enabled sensors to Home Assistant as soon as they change, so there is no {% term polling %}.

Reading the configuration of the components takes one request per component. The integration therefore stores it and uses it when Home Assistant starts. Afterwards, it reads the configuration again in the background. If components were added, removed or changed, the integration reloads automatically. Devices of components that no longer exist are removed.

## Known limitations

- Devices and entities are identified by the hostname of the edge. If the hostname of an edge changes, the integration is not set up again with the new hostname, so that devices, entities and their settings are kept, and a repair issue is shown. Change the hostname back and reload the integration, or remove the integration entry and add the system again, which creates new devices and entities.
- The names of channels that are disabled by default are generated in English.
- The integration currently provides sensors only. Settings of the components cannot be changed from Home Assistant yet.

## Troubleshooting

### Cannot connect

1. Check that you can open the local monitoring of your system in a browser, using the same hostname or IP address.
2. Check that the connection type matches your system: a FEMS offers its local monitoring on port 80, other OpenEMS systems on port 8082. The direct edge connection uses port 8085.

### A component or sensor is missing

- Check whether the device of the component is disabled. Components without main channels start with a disabled device. Enable the device to create its sensors, then enable the sensors you need.
- Check whether the sensor is disabled. Only the main channels are enabled by default.
- If the component was added to the system recently, reload the integration.

### The login is rejected

If the password of the system or your portal account changes, Home Assistant asks you to enter the new credentials. Follow the reauthentication steps shown in **Settings** > **Devices & services**.

## Moving from the custom integration

If you used the [custom integration](https://github.com/Lamarqe/ha_openems) from HACS before:

1. Remove the custom integration in HACS and restart Home Assistant. As long as it is installed, it replaces this integration.
2. The entries of the custom integration cannot be loaded by this integration. Remove the entry and add the system again.

Devices and entities keep their unique IDs, so entities usually get their previous entity IDs back and their history continues.

This integration currently provides sensors only. Automations that use other entities or the actions of the custom integration stop working. If you use them, keep the custom integration until this integration covers the features you need.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
