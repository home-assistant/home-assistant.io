---
description: Instructions on how to integrate Roth Touchline within Home Assistant.
ha_release: 0.61
ha_domain: touchline
---

The **Roth Touchline** {% term integration %} lets you control [Touchline](https://www.roth-uk.com/en/roth-touchline.htm) floor heating thermostats from Roth. Home Assistant connects directly to the Touchline controller on your local network.

## Supported devices

The integration works with the Roth Touchline floor heating controller that has a network port, and with the thermostats that are paired with it.

## Unsupported devices

The newer **Roth Touchline SL** system is not supported by this integration. Use the [Roth Touchline SL](/integrations/touchline_sl/) integration instead.

## Prerequisites

- The Touchline controller must be connected to the same network as Home Assistant.
- If Home Assistant does not find the controller on your network during setup, you need its IP address or URL, for example `192.168.1.1`. This is the same address that opens the controller's web page in a browser.

{% include integrations/config_flow.md %}

Home Assistant finds Touchline controllers on your network in two ways. When a controller connects to your network, it is shown as **Discovered**. When you add the integration yourself, Home Assistant searches your network and lists the controllers it finds.

{% configuration_basic %}
Controller:
  description: Select a controller that Home Assistant found on your network, or choose to enter its URL manually. Controllers that are already set up are not listed.
Host:
  description: The IP address or URL of your Roth Touchline controller, for example `192.168.1.1` or `http://192.168.1.1`. If you leave out `http://`, Home Assistant adds it. Only asked for when you enter the URL manually.
{% endconfiguration_basic %}

## Reconfiguration

If the address of the controller changes, you can update it without removing and re-adding the integration:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Roth Touchline**.
2. Next to the controller, select the three dots {% icon "mdi:dots-vertical" %} menu and choose **Reconfigure**.
3. Enter the new IP address or URL of the controller and select **Submit**.

Home Assistant checks that it can reach the controller at the new address, and that it is the same controller. If it is a different controller, the address is not changed. Your thermostats keep their entities and entity IDs.

## Supported functionality

The controller is added to Home Assistant as a device, with its serial number and firmware version. Each thermostat that is paired with the controller is added as a separate device, connected through the controller.

### Climate

Each thermostat is added as a {% term climate %} {% term entity %}, which can:

- Show the current temperature in the room.
- Show whether the thermostat is heating or idle.
- Set the target temperature.
- Set a preset:
  - **None**: The thermostat keeps the target temperature.
  - **Sleep**: The thermostat uses its night temperature.
  - **Away**: The thermostat uses its holiday temperature.
  - **Program 1**, **Program 2**, and **Program 3**: The thermostat follows one of the week programs that are stored on the controller.

The only HVAC mode is **Heat**.

### Sensor

The controller device has an **Error** sensor that shows the error the controller reports:

- **No error**
- **High limit dew point**
- **High limit supply water**
- **RF communication interrupted**: The controller has lost contact with a thermostat, for example because its batteries are empty. The controller does not report which thermostat it is.

### Adding and removing thermostats

A thermostat that you pair with the controller is added to Home Assistant automatically within a minute. When you remove a thermostat from the controller, its entity becomes unavailable. To remove it from Home Assistant, go to its device page and select **Delete** from the {% icon "mdi:dots-vertical" %} menu. A thermostat that the controller still reports cannot be deleted.

## Roth Touchline automation examples

Use the Roth Touchline thermostats to heat only when it is needed. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Lower the temperature when everyone leaves

Set the living room and bathroom thermostats to the **Away** preset when nobody is home, and back to **Program 1** when someone comes home.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Home (`zone.home`)
  - **Below**: `1`
  - **Trigger ID**: `away`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: Home (`zone.home`)
  - **Above**: `0`
  - **Trigger ID**: `home`
- **Action**: Choose
  - **Option 1**: Triggered by `away`, then Set thermostat preset mode, with the target Living room (`climate.living_room`) and Bathroom (`climate.bathroom`), and **Preset mode** Away
  - **Option 2**: Triggered by `home`, then Set thermostat preset mode, with the target Living room (`climate.living_room`) and Bathroom (`climate.bathroom`), and **Preset mode** Program 1

{% details "YAML example for lowering the temperature when everyone leaves" %}

Replace the entity IDs with the ones of your Roth Touchline thermostats.

{% example %}
automation: |
  alias: "Floor heating follows presence"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
      id: away
    - trigger: numeric_state
      entity_id: zone.home
      above: 0
      id: home
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: away
          sequence:
            - action: climate.set_preset_mode
              target:
                entity_id:
                  - climate.living_room
                  - climate.bathroom
              data:
                preset_mode: away
        - conditions:
            - condition: trigger
              id: home
          sequence:
            - action: climate.set_preset_mode
              target:
                entity_id:
                  - climate.living_room
                  - climate.bathroom
              data:
                preset_mode: program_1
{% endexample %}

{% enddetails %}

### Automation: Turn down the heating when a window is open

Set the bathroom to 5 °C when the window has been open for 5 minutes.

- **Trigger**: State changed
  - **Entity**: Bathroom window (`binary_sensor.bathroom_window`)
  - **To**: Open
  - **For at least**: 5 minutes
- **Action**: Set thermostat target temperature
  - **Target**: Bathroom (`climate.bathroom`)
  - **Target temperature**: 5 °C

{% details "YAML example for turning down the heating when a window is open" %}

Replace the entity IDs with the ones of your window sensor and Roth Touchline thermostat.

{% example %}
automation: |
  alias: "Bathroom window open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_window
      to: "on"
      for:
        minutes: 5
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.bathroom
      data:
        temperature: 5
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} the controller every minute and reads the state of all thermostats in one request. After you change a target temperature or a preset, the integration reads the state again right away, so the change shows up in Home Assistant immediately. Changes made on a thermostat or on the controller's web page can take up to a minute to show up.

## Known limitations

- The integration only supports heating. Cooling is not available.
- Whether a thermostat is heating is estimated by the library from the temperatures, and can differ from what the controller does.
- The week programs can be selected, but not changed. Edit them on the controller.
- The name of a thermostat is set on the controller. Change the name in Home Assistant if you want a different name there.
- If you delete a thermostat in Home Assistant and later pair it with the controller again, reload the integration to add it back.

## Troubleshooting

{% details "Setup fails with Failed to connect" %}

### Symptom: Setup fails with "Failed to connect"

When you enter the address of the controller, the form shows **Failed to connect**.

#### Description

Home Assistant cannot reach the controller at the address you entered, or the controller did not report any thermostats.

#### Resolution

1. Open the address in a browser on a device in the same network. The controller's web page should open.
2. Make sure at least one thermostat is paired with the controller.

{% enddetails %}

{% details "All thermostats are unavailable" %}

### Symptom: All thermostats are unavailable

All climate entities of the controller are shown as unavailable.

#### Description

Home Assistant cannot reach the controller. This usually happens when the controller has lost power or its network connection, or when it got a new IP address from your router.

#### Resolution

1. Check that the controller is powered on and connected to the network.
2. Open the controller's web page in a browser to check that it responds.
3. If the controller got a new IP address, Home Assistant updates the URL automatically when it sees the controller on the network, as long as the URL contains an IP address. If you entered a host name instead, make sure it points to the new address, or [reconfigure](#reconfiguration) the integration with the new address.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
