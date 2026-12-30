---
description: Instructions on how to integrate FRITZ! Smart Home (former AVM FRITZ!DECT) components into Home Assistant.
ha_release: 0.68
ha_domain: fritzbox
---

The **FRITZ!SmartHome** {% term integration %} for Home Assistant allows you to integrate [FRITZ! Smart Home](https://fritz.com/en/collections/smart-home/) (_former AVM FRITZ!DECT_) devices like plugs, thermostats or shutter drivers as also trigger so called smart home templates (_contains settings for Smart Home devices of the same type_).

#### Tested devices

- FRITZ!Box routers
  - FRITZ!Box 4050
  - [FRITZ!Box 5590 Fiber][fritzbox_5590_fiber]
  - FRITZ!Box 6490 Cable
  - FRITZ!Box 6591 Cable
  - [FRITZ!Box 6690 Cable][fritzbox_6690_cable]
  - FRITZ!Box 7590
  - FRITZ!Box 7490
  - FRITZ!Box 7430
  - [FRITZ!Box 7590 AX][fritzbox_7590_ax]
  - [FRITZ!Box 7530 AX][fritzbox_7530_ax]
- [FRITZ!Smart Gateway][fritz_smart_gateway]
- FRITZ!SmartHome devices
  - [FRITZ!Smart Energy 200][fritzdect_200] (_former FRITZ!DECT 200_)
  - [FRITZ!Smart Energy 210][fritzdect_210] (_former FRITZ!DECT 210_)
  - FRITZ!Smart Thermo 301 (_former FRITZ!DECT 301_)
  - [FRITZ!Smart Thermo 302][fritzdect_302] (_former FRITZ!DECT 302_)
  - FRITZ!DECT 500
- Smart home devices from other vendors
  - Eurotronic Comet DECT
  - Magenta SmartHome LED E27 Color
  - Magenta SmartHome LED E27 warmwhite
  - [Homepilot RolloTron DECT 1213][rademacher_rollotron_dect_1213] (_former Rademacher RolloTron DECT 1213_)

## Prerequisites

In a [mesh](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3329_Mesh-with-FRITZ/) setup, only the FRITZ!Box with the mesh master role should be added with the FRITZ!SmartHome integration.

### Username

It is recommended to create a separate user to connect Home Assistant to your FRITZ!Box. To create a user, in the FRITZ!Box go to **System** > **FRITZ!Box Users** > **Users** > **Add User**. Make sure the user has the **Smart Home** permission.

{% note %}
If you still want to use the predefined user, as of FRITZ!OS 7.24, the FRITZ!Box creates a random username for the admin user if you didn't set one yourself. This can be found after logging into the FRITZ!Box and visit **System** > **FRITZ!Box Users** > **Users**. The username starts with `fritz` followed by four random numbers. Under properties on the right it says `created automatically`. Before FRITZ!OS 7.24, the default username was `admin`.
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "The URL of your FRITZ!Box. For example, `http://192.168.178.1`, or `http://fritz.box`, or `https://abcdef.myfritz.net:48317`."
Username:
  description: "Name of the user to connect Home Assistant to your FRITZ!Box (_see [Username](#username)_)"
Password:
  description: "Password for the user to connect Home Assistant to your FRITZ!Box (_see [Username](#username)_)"
Verify SSL:
  description: "Whether to verify the SSL certificate when SSL encryption is used to connect to your FRITZ!Box."
{% endconfiguration_basic %}

## Data fetching and limitations

Since the API of the FRITZ!Box does not provide a push mechanism, this integration polls the data every 30 seconds from the FRITZ!Box. Because of this, the integration can't support the main features of event-based devices like the [FRITZ!Smart Control 350][fritzdect_350] door/window contact sensors or the [FRITZ!Smart Control 440][fritzdect_440] buttons (_see the [other devices](#other-devices) section for details_).

## Devices

### Light bulbs

Light bulbs like the FRITZ!DECT 500 or Magenta SmartHome LED E27 Color will be integrated as {% term light %} entities.

{% note %}
The FRITZ!DECT 500 light bulb supports only 36 colors. When a color is picked in Home Assistant that is not supported by the device, a color that comes close will be activated.
{% endnote %}

### Plugs

Plugs like the [FRITZ!Smart Energy 200][fritzdect_200] or [FRITZ!Smart Energy 210][fritzdect_210] will be integrated as {% term switch %} entities.

Further there are additional {% term sensor %} and {% term "binary sensor" %} entities created for each device, based on its capabilities:

- Button lock via UI
- Button lock on device
- Electric Current
- Power Consumption
- Temperature
- Total Energy
- Voltage

### Routines

Self-defined [routines](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3707_Creating-a-routine-for-smart-home-devices) within the FRITZ!The box smart home configuration menu will be integrated as {% term switch %} entities. Those entities can be activated or deactivated from Home Assistant.

### Shutter drivers

Shutter drivers like the [Homepilot RolloTron DECT 1213][rademacher_rollotron_dect_1213] will be integrated as {% term cover %} entities.

### Templates

Self defined [templates](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3708_Creating-a-template-and-scene-for-smart-home-devices) within the FRITZ!Box smart home configuration menu, will be integrated as {% term button %} entities and those can be triggered from within Home Assistant.

### Thermostats

Thermostats like the FRITZ!Smart Thermo series or Eurotronic Comet DECT will be integrated as {% term climate %} entities.

Further there are additional {% term sensor %} and {% term "binary sensor" %} entities created for each device which can be useful for {% term automations %} and {% term templates %}, based on its capabilities:

- Battery
- Battery low
- Button lock via UI
- Button lock on device
- Comfort Temperature
- Current Scheduled Preset
- Eco Temperature
- Holiday mode
- Next Scheduled Change Time
- Next Scheduled Preset
- Next Scheduled Temperature
- Open window detected
- Summer mode
- Temperature

If you use a separate window sensor, you can let the thermostat know that a window is open or closed with the [Notify open window](/actions/fritzbox.set_window_open/) and [Notify closed window](/actions/fritzbox.set_window_close/) actions.

### Other devices

Event based devices like motion detection sensors or window/door contacts or buttons (_for example, [FRITZ!Smart Control 350][fritzdect_350] or the [FRITZ!Smart Control 440][fritzdect_440]_) cannot be controlled or used via this integration, but their sensors can still be integrated.

The availability of these {% term sensor %} and {% term "binary sensor" %} entities depends on the features and capabilities of the connected device and can be one or multiple of:

- Battery
- Battery low
- Button lock via UI
- Button lock on device
- Humidity
- Open window detected
- Temperature

[fritzbox_5590_fiber]: https://fritz.com/en/products/fritz-box-5590-fiber-20002981
[fritzbox_6690_cable]: https://fritz.com/en/products/fritz-box-6690-cable-20002965
[fritzbox_7590_ax]: https://fritz.com/en/products/fritz-box-7590-ax-20002998
[fritzbox_7530_ax]: https://fritz.com/en/products/fritz-box-7530-ax-20002930
[fritzdect_200]: https://fritz.com/en/products/fritz-dect-200-20002572
[fritzdect_210]: https://fritz.com/en/products/fritz-dect-210-20002723
[fritzdect_302]: https://fritz.com/en/products/fritz-smart-thermo-302-20003120
[fritzdect_350]: https://fritz.com/en/products/fritz-dect-440-20002905
[fritzdect_440]: https://fritz.com/en/products/fritz-smart-control-350-20003119
[fritz_smart_gateway]: https://fritz.com/en/products/fritz-smart-gateway-20003012
[rademacher_rollotron_dect_1213]: https://www.rademacher.de/shop/rollladen-sonnenschutz/elektrischer-gurtwickler/rollotron-dect-1213

{% include integrations/actions.md %}

## FRITZ!SmartHome automation examples

Use your FRITZ!SmartHome thermostats and lights in automations, for example to heat only when someone is home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Control heating by presence

Apply the **comfort** preset to `climate.livingroom` when at least one person is in `zone.home`, and apply **eco** when nobody is in the zone.

- **Trigger**: State changed
  - **Entity**: Home (`zone.home`)
- **Condition**: Not
  - **Condition**: State
    - **Entity**: Home (`zone.home`)
    - **State**: Unavailable, Unknown
- **Action**: If-then
  - **If**: Numeric state, Home (`zone.home`) above `0`
  - **Then**: Set thermostat preset mode, with the target Livingroom (`climate.livingroom`) and the preset mode Comfort
  - **Else**: Set thermostat preset mode, with the target Livingroom (`climate.livingroom`) and the preset mode Eco

{% details "YAML example for controlling heating by presence" %}

Replace the entity ID with the one of your thermostat.

{% example %}
automation: |
  alias: "Control heating by presence"
  description: "Set comfort when at least one person is home, otherwise set eco."
  triggers:
    - trigger: state
      entity_id: zone.home
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: zone.home
          state:
            - unavailable
            - unknown
  actions:
    - if:
        - condition: numeric_state
          entity_id: zone.home
          above: 0
      then:
        - action: climate.set_preset_mode
          target:
            entity_id: climate.livingroom
          data:
            preset_mode: comfort
      else:
        - action: climate.set_preset_mode
          target:
            entity_id: climate.livingroom
          data:
            preset_mode: eco
{% endexample %}

{% enddetails %}

### Automation: Control lights based on sun state

Turn on `light.outdoor` at sunset and turn it off at sunrise.

- **Trigger**: State changed
  - **Entity**: Sun (`sun.sun`)
- **Condition**: Not
  - **Condition**: State
    - **Entity**: Sun (`sun.sun`)
    - **State**: Unavailable, Unknown
- **Action**: If-then
  - **If**: State, Sun (`sun.sun`) is Below horizon
  - **Then**: Turn on light, with the target Outdoor (`light.outdoor`)
  - **Else**: Turn off light, with the target Outdoor (`light.outdoor`)

{% details "YAML example for controlling lights by the sun" %}

Replace the entity ID with the one of your light.

{% example %}
automation: |
  alias: "Control lights based on sun state"
  description: "Turn on the outdoor lights when the sun goes down."
  triggers:
    - trigger: state
      entity_id: sun.sun
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: sun.sun
          state:
            - unavailable
            - unknown
  actions:
    - if:
        - condition: state
          entity_id: sun.sun
          state: below_horizon
      then:
        - action: light.turn_on
          target:
            entity_id: light.outdoor
      else:
        - action: light.turn_off
          target:
            entity_id: light.outdoor
{% endexample %}

{% enddetails %}

## Troubleshooting

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue re-occurs stop the debug logging again (_download of debug log file will start automatically_). Further _if still possible_, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

## Removing the integration

{% include integrations/remove_device_service.md %}

If you don't use the separate created FRITZ!Box user anymore, than remove it from the FRITZ!Box under to **System** > **FRITZ!Box Users** > **Users**.
