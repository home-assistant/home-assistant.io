---
description: Instructions on how to integrate Starlink into Home Assistant.
ha_release: 2023.2
ha_domain: starlink
---

The **Starlink** {% term integration %} connects Home Assistant to your [Starlink](https://www.starlink.com/) dish. Starlink is a satellite internet service from SpaceX. You can use the integration to monitor your internet connection and the dish, for example its throughput, ping, obstructions, and power use. You can also restart or stow the dish and set its sleep schedule.

The integration talks to the dish over your local network. You don't need to enter your Starlink account details.

## Use cases

- **Keep an eye on your connection**: Track ping, ping drop rate, and throughput over time, and see when outages happened.
- **Find the cause of a problem**: See whether the dish is obstructed, throttled by heat, or running on a slow Ethernet link.
- **Track power use**: Add the **Energy** sensor to the energy dashboard to see how much the dish uses.
- **Save power**: Put the dish to sleep on a schedule at times when nobody needs the internet.

## Supported devices

The integration uses the dish's local interface, so it should work with any Starlink dish that Home Assistant can reach on your network. It's known to work with the following dishes:

- Starlink Actuated (Gen 2)
- Starlink Mini
- Starlink V4

## Prerequisites

- Your Starlink dish is set up and powered on.
- Home Assistant can reach the dish at `192.168.100.1` on port `9200`. The dish always uses this address, even if your home network uses a different address range.
- If your Starlink router is in bypass mode, or you use your own router, you may need to add a static route to `192.168.100.1` in your router. Without it, Home Assistant can't reach the dish.

To check that the dish can be reached, open `http://192.168.100.1` in a browser on the same network as Home Assistant. If the Starlink page loads, your network can reach the dish.

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "The IP address and port of your Starlink dish. The default, `192.168.100.1:9200`, works for most setups. Only change it if you reach the dish at a different address, for example, over a VPN."
{% endconfiguration_basic %}

## Supported functionality

### Sensors

- Ping - The ping that Starlink has measured, in ms
- Ping drop rate - The percentage of failed ping requests (aka "dropped"). This is the inverse of "Uptime" in the Starlink app.
- Signal quality - The signal quality reported by Dishy, as a percentage
- Obstruction - How much of Dishy's view is obstructed, as a percentage
- Obstruction duration - The average length of a prolonged obstruction, in seconds. This sensor is disabled by default and is unknown if Dishy has not recorded any prolonged obstructions.
- Obstruction interval - The average time between the start of prolonged obstructions, in minutes. This sensor is disabled by default and is unknown if Dishy has not recorded any prolonged obstructions.
- Azimuth - The direction Dishy is facing in degrees
- Elevation - Dishy's current elevation in degrees
- Last restart - The time Starlink was last turned on
- Uplink throughput - The amount of data being uploaded through user terminal
- Downlink throughput - The amount of data being downloaded through user terminal
- Upload - Total number of bytes uploaded through user terminal
- Download - Total number of bytes downloaded through user terminal
- Power - Last measured power, in W
- Energy - Energy consumption, in kWh
- Connection state - What Starlink is doing, for example **Connected**, **Searching**, **Obstructed**, or **Thermal shutdown**. This gives more detail than the Connected binary sensor. It is unknown if Starlink reports a state that Home Assistant doesn't recognize. This is a diagnostic sensor.
- GPS satellites - The number of GPS satellites Dishy can see. This is a diagnostic sensor.

### Binary sensors

- Connected - Whether Starlink is connected to the Internet
- Update available - Whether there is an update pending install
- Roaming mode - Whether Starlink is "roaming". Roaming is an optional upgrade that allows you to use your Starlink outside of your home address (also known as "portability mode")

#### Diagnostic sensors

- Obstructed - Whether Dishy is currently obstructed
- Heating - Whether Dishy is currently heating. This may be due to cold temperatures, or an attempt to thaw snow and ice
- Sleep - Whether Starlink is "sleeping", as per the schedule defined in the Starlink app
- Mast near vertical - Whether Dishy is mounted straight
- Motors stuck - Whether Dishy is unable to move
- Slow ethernet - Whether the Ethernet link is at max (gigabit) speed
- Thermal throttle - Whether Starlink has reduced performance to avoid overheating
- Thermal shutdown - Whether Starlink has shut down to avoid overheating
- Power supply thermal throttle - Whether the power supply has reduced performance to avoid overheating
- Signal lower than predicted - Whether Dishy's signal is weaker than Starlink predicted.
- Unexpected location - Whether Starlink has detected operation outside of its designated area

### Buttons

- Restart - Restart your user terminal

### Switches

- Stowed - Controls whether Dishy is stowed
- Sleep schedule - Controls whether Starlink will enter a power-saving sleep mode at a predefined schedule
- Use Starlink positioning exclusively - Controls whether Dishy determines its position using Starlink satellites only, without GPS. This matches the **Use Starlink positioning exclusively** setting in the Starlink app and can help in areas where GPS is jammed or spoofed. Dishy turns this setting off when it restarts. To keep it on, create an automation that turns the switch back on when the **Last restart** sensor changes.

### Device trackers

- Device location - Tracks the latitude, longitude, and altitude of Dishy. You need to allow location access on the local network via the Starlink app for this to work. This is disabled by default in the Starlink app and is thus disabled by default in Home Assistant.

### Times

- Sleep start - The time at which Starlink will enter sleep mode, if "Sleep Schedule" is enabled
- Sleep end - The time at which Starlink will exit sleep mode, if "Sleep Schedule" is enabled

## Data updates

The integration {% term polling polls %} the dish every 5 seconds over your local network. This doesn't use your internet connection, so the entities keep updating during a Starlink outage.

## Starlink automation examples

Use the Starlink entities in your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when Starlink is back online

Send a notification after an outage, with how long it lasted. The notification is sent once the connection is back, because your phone might not receive it during the outage.

- **Trigger**: State changed
  - **Entity**: Starlink Connectivity (`binary_sensor.starlink_connectivity`)
  - **From**: Disconnected
  - **To**: Connected
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Starlink is back online`
  - **Message**: How long the outage lasted, using the template from the YAML example

{% details "YAML example for a notification after an outage" %}

Replace the entity IDs with the ones of your Starlink connectivity sensor and notification device.

{% example %}
automation: |
  alias: "Starlink is back online"
  triggers:
    - trigger: state
      entity_id: binary_sensor.starlink_connectivity
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Starlink is back online"
        message: >
          The outage lasted
          {{ time_since(trigger.from_state.last_changed) }}.
{% endexample %}

{% enddetails %}

### Automation: Keeping Starlink positioning on after a restart

The dish turns off **Use Starlink positioning exclusively** when it restarts. This automation turns it back on.

- **Trigger**: State changed
  - **Entity**: Starlink Last restart (`sensor.starlink_last_restart`)
  - **To**: Is not Unavailable or Unknown
- **Action**: Turn on switch
  - **Target**: Starlink Use Starlink positioning exclusively (`switch.starlink_use_starlink_positioning_exclusively`)

{% details "YAML example for keeping Starlink positioning on" %}

Replace the entity IDs with the ones of your Starlink entities.

{% example %}
automation: |
  alias: "Keep Starlink positioning on after a restart"
  triggers:
    - trigger: state
      entity_id: sensor.starlink_last_restart
      not_to:
        - "unavailable"
        - "unknown"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.starlink_use_starlink_positioning_exclusively
{% endexample %}

{% enddetails %}

## Known limitations

- The **Download**, **Upload**, and **Energy** sensors start at zero when you add the integration, and only count while Home Assistant is running. They don't match the totals in your Starlink account.
- If Home Assistant loses contact with the dish for more than 15 minutes, the usage before the last 15 minutes isn't counted, because the dish doesn't keep it for longer.
- The sleep schedule and the location of the dish aren't available on every Starlink plan and dish. If the dish doesn't support one of them, its entities aren't added.
- The integration doesn't provide information from your Starlink account, such as your plan or bills.
- All Starlink dishes use the same address. To add more than one dish, Home Assistant must be able to reach each one at its own address.

## Troubleshooting

{% details "Can't set up the integration" %}

### Symptom

When you set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant can't reach the dish on your network.

#### Resolution

1. Make sure the dish is powered on. After a restart, wait a few minutes for it to start.
2. Open `http://192.168.100.1` in a browser on the same network as Home Assistant.
3. If the page doesn't load, add a static route to `192.168.100.1` in your router. This is often needed when your Starlink router is in bypass mode, or when you use your own router.
4. Make sure the address in the form includes the port, for example, `192.168.100.1:9200`.

{% enddetails %}

{% details "The device location is unknown" %}

### Symptom

You enabled the **Device location** entity, but its state is unknown.

#### Description

The dish only shares its location after you allow it.

#### Resolution

In the Starlink app, allow access to the location on the local network.

{% enddetails %}

{% details "The sleep start and end times are unavailable" %}

### Symptom

The **Sleep start** and **Sleep end** entities are unavailable.

#### Description

The times can only be changed while the sleep schedule is on.

#### Resolution

Turn on the **Sleep schedule** switch, then set the times.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
