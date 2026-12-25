---
description: Instructions on how to integrate Starlink into Home Assistant.
ha_release: 2023.2
ha_domain: starlink
---

The **Starlink** {% term integration %} allows you to integrate your [Starlink](https://www.starlink.com/) into Home Assistant.

**Important:** If your Starlink is in bypass mode, you will need to open a route to it so that the local API can be accessed. Otherwise this integration will not work.

{% include integrations/config_flow.md %}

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
