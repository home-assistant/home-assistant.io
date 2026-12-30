---
description: Instructions on how to integrate an Intergas gateway with Home Assistant.
ha_release: 0.93
ha_domain: incomfort
---

This {% term integration %} links Home Assistant with your Intergas gateway, including the boiler and any room thermostats attached to it.
The integration uses the [incomfort-client](https://pypi.org/project/incomfort-client/) library.

### Supported devices

The Intergas Gateway connects thermostats based on the OpenTherm standard. An example of such a thermostat is the [Comfort Touch Thermostat](https://www.intergas-verwarming.nl/en/consumer/products/comfort-touch-thermostat/). The thermostats and LAN2RF gateway are often sold as a set. The gateway is suitable for use with Intergas Kombi Kompakt HRE and HReco appliances from year of manufacture 2014. If the Comfort Touch thermostat is used together with the gateway, then this will work in combination with Intergas Kombi Kompakt HRE, HReco, or Xtreme devices from year of manufacture 2017.

{% important %}

The V3 version (EAN: 8718556040273) of the Intergas LAN2RF Gateway is not supported by this integration.

{% endimportant %}

### Boiler

The boiler is represented as a **Water heater** device. It will report the boiler's `state` and `current_temperature`. The gateway does not expose any means to directly control the boiler or change its configuration.

Note that the `current_temperature` will switch between the CV (circulating volume) and Tap temperatures according to the current operating mode of the boiler. If the boiler is neither pumping nor tapping, it will be reported as the higher of the two.

### Rooms

Any room thermostats (there can be 0, 1 or 2) are represented as **Climate** devices. They will report the thermostat's target `temperature` and `current_temperature` and the target temperature can be changed. This is similar to changing the target temperature override using the Comfort Touch App that comes with the thermostat/gateway. Note that any override will be reset when a new set point is reached on the thermostat's schedule.

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
    description: "Hostname or IP-address of the Intergas gateway."
    required: true
    type: string
username:
    description: "The username to log into the gateway. This is `admin` in most cases."
    required: false
    type: string
password:
    description: "The password to log into the gateway, is printed at the bottom of the gateway or is `intergas` for some older devices."
    required: false
    type: string
{% endconfiguration_basic %}

The hub does not have to be in the same network as HA, but must be reachable via port 80/HTTP.

The above configuration can also be adjusted later via
{% my integrations title="**Settings** > **Devices & services**" %},
select "Intergas gateway" and click {% icon "mdi:dots-vertical" %} and select **Reconfigure**.

{% important %}

Some older room thermostats might report the wrong setpoint when the setpoint is manually changed on the room thermostat. If you encounter this behavior, you can enable the `Legacy setpoint handling` option.

{% endimportant %}

{% include integrations/option_flow.md %}

### Sensors for diagnostics

Note that **all** sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

- **Sensors**
  - Boiler Pressure: Indicates the boilers pressure.
  - Boiler Temperature: Indicates the central heating temperature.
  - Boiler Tap temperature: Indicates the tap water temperature.
- **Binary sensors**
  - Boiler Burner: Indicates if the burner is on.
  - Boiler Fault: Indicates if there is a problem. The fault code is set as an attribute.
  - Boiler Hot water tap: Indicates if the hot water tap is running.
  - Boiler Pump: Indicate the pump is running for cental heating.

Other properties are available via each device's attributes.

## Intergas gateway automation examples

Use the diagnostic sensors of your boiler to get warned about problems. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Sending an alert when the pressure is low

Send an alert when the CV pressure drops below 1 bar. The **Boiler Pressure** sensor is disabled by default, so enable it first.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Boiler Pressure (`sensor.boiler_pressure`)
  - **Below**: `1.0`
- **Action**: Send a notification with pushbullet_notifier
  - **Title**: `Warning: low CH pressure`
  - **Message**: The name and pressure of the sensor, using the template from the YAML example

{% details "YAML example for an alert when the pressure is low" %}

Replace the entity ID with the one of your boiler pressure sensor, and `notify.pushbullet_notifier` with your notification action.

{% example %}
automation: |
  alias: "Low CV pressure alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.boiler_pressure
      below: 1.0
  actions:
    - action: notify.pushbullet_notifier
      data:
        title: "Warning: low CH pressure"
        message: >
          {{ trigger.to_state.attributes.friendly_name }}
          is low, {{ trigger.to_state.state }} bar.
{% endexample %}

{% enddetails %}

## Troubleshooting

In case setting up an older gateway type fails, then try to leave `username` and `password` fields empty.

## Data updates

The Intergas gateway will fetch state data from the gateway every 30 seconds. When the target temperature on the thermostat is changed, it might take some time for the set point to be updated on the Home Assistant climate {% term entity %}.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
