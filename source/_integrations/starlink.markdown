---
description: Instructions on how to integrate Starlink into Home Assistant.
ha_release: 2023.2
ha_domain: starlink
---

The **Starlink** {% term integration %} connects Home Assistant to your [Starlink](https://www.starlink.com/) dish. Starlink is a satellite internet service from SpaceX. You can use the integration to monitor your internet connection and the dish, for example its throughput, ping, obstructions, and power use. You can also restart or stow the dish and set its sleep schedule.

The integration talks to the dish over your local network. You don't need to enter your Starlink account details.

## Prerequisites

- Your Starlink dish is set up and powered on.
- Home Assistant can reach the dish at `192.168.100.1` on port `9200`. The dish always uses this address, even if your home network uses a different address range.
- If your Starlink router is in bypass mode, or you use your own router, you may need to add a static route to `192.168.100.1` in your router. Without it, Home Assistant can't reach the dish.

To check that the dish can be reached, open `http://192.168.100.1` in a browser on the same network as Home Assistant. If the Starlink page loads, your network can reach the dish.

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "The IP address and port of your Starlink dish. The default, `192.168.100.1:9200`, works for most setups. Only change it if you reach the dish at a different address, for example, through port forwarding."
{% endconfiguration_basic %}

## Supported functionality

### Sensors

- Ping - The ping that Starlink has measured, in ms
- Ping drop rate - The percentage of failed ping requests (aka "dropped"). This is the inverse of "Uptime" in the Starlink app.
- Signal quality - The signal quality reported by Dishy, as a percentage
- Azimuth - The direction Dishy is facing in degrees
- Elevation - Dishy's current elevation in degrees
- Last restart - The time Starlink was last turned on
- Uplink throughput - The amount of data being uploaded through user terminal
- Downlink throughput - The amount of data being downloaded through user terminal
- Upload - Total number of bytes uploaded through user terminal
- Download - Total number of bytes downloaded through user terminal
- Power - Last measured power, in W
- Energy - Energy consumption, in kWh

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

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
