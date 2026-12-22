---
description: Get electricity and gas prices from Zonneplan in Home Assistant.
ha_release: '2026.10'
ha_domain: zonneplan
---

The **Zonneplan** {% term integration %} lets you retrieve electricity and gas price information from [Zonneplan](https://www.zonneplan.nl/), a Dutch provider of dynamic energy contracts and energy services, including home batteries and EV charge points.
This integration currently provides electricity and gas price entities, your electricity and gas usage and costs for the current month, the status, control mode and settings of your Zonneplan home battery, and the status of your EV charge point. Actions return all known electricity and gas prices, for example to plan when to charge an electric car.

## Prerequisites

To use this integration, you need an active Zonneplan account.

{% include integrations/config_flow.md %}

During setup, you are asked for the email address linked to your Zonneplan account. Zonneplan then sends a one-time password to that email address, which you need to enter to complete the setup.

## Data updates

The Zonneplan integration retrieves data from the Zonneplan cloud API on a regular interval: prices and usage every 15 minutes, the status and control mode of each home battery every 5 minutes (the battery settings refresh along with the control mode), and the status of each EV charge point every minute. The price sensors also update at the start of every quarter hour, using the prices from the last update.

## Supported functionality

### Sensors

The following sensors are provided by this integration:

- **Current electricity price**: The electricity price for the current hour.
- **Current quarter-hour electricity price**: The electricity price for the current quarter hour.
- **Next hour electricity price**: The electricity price for the next hour.
- **Current electricity tariff group**: How Zonneplan classifies the price of the current hour: Low, Normal, or High.
- **Current sustainability score**: Zonneplan's score, from 0 to 100%, for how sustainable the electricity supplied in the current hour is.
- **Lowest electricity price today**: The lowest electricity price for today.
- **Highest electricity price today**: The highest electricity price for today.
- **Lowest electricity price tomorrow**: The lowest electricity price for tomorrow, once published (typically around 13:00 CET/CEST).
- **Highest electricity price tomorrow**: The highest electricity price for tomorrow, once published (typically around 13:00 CET/CEST).
- **Electricity prices tomorrow status**: Indicates whether tomorrow's electricity prices are already `available`, or still `incoming`.
- **Gas price daily**: The gas price for today.
- **Electricity used this month**: The electricity you used from the grid so far this month, in kWh.
- **Electricity returned this month**: The electricity you returned to the grid so far this month, in kWh.
- **Gas used this month**: The gas you used so far this month, in m³.
- **Electricity cost this month**: The electricity delivery costs so far this month, including tax.
- **Gas cost this month**: The gas delivery costs so far this month, including tax.

The **Electricity price low today start time** and **Electricity price low today end time** sensors mark the block of consecutive hours around today's lowest price. The matching **tomorrow** sensors do the same for tomorrow, once its prices are published. This lets you build automations that act on the entire block of cheap hours instead of a single hour.

#### Home battery

If your account has a Zonneplan home battery, the integration adds a device for each battery with these sensors:

- **Battery**: The state of charge, in %.
- **Power**: The power the battery delivers, in W. Positive while discharging, negative while charging.
- **Battery state**: What the battery is doing: `Charging`, `Discharging`, `Operative`, `Standby`, `Sleeping`, `Starting`, `Throttled`, `Shutting down`, `Off`, `Updating`, `Cooling`, `Preheating`, `Backup power active`, `Fault`, `Permanent fault`, or `Unknown state`.
- **Inverter state**: What the battery inverter is doing, with the same states as **Battery state**.
- **Total earned**: What the battery has earned in total since it was installed.
- **Earned today**: What the battery has earned so far today. This can be negative.
- **Energy charged today**: The energy charged into the battery so far today, in kWh.
- **Energy discharged today**: The energy discharged from the battery so far today, in kWh.
- **Charge cycles**: The number of full charge cycles.
- **Backup power capacity** (diagnostic): The most energy that can be reserved for backup power, in Wh.

#### EV charge point

If your account has a Zonneplan EV charge point, the integration adds these sensors to each charge point device:

- **Status**: What the charge point is doing: `Standby`, `Vehicle detected`, `Charging`, or `Error`.
- **Power**: The power the charge point delivers to the car, in W.
- **Session energy**: The energy charged in the current or last session, in kWh.
- **Session cost**: The cost of the current or last session.
- **Session flex result**: What flexible charging saved in the current or last session.
- **Session average price**: The average electricity price of the current or last session, per kWh.
- **Session start**: When the current or last session started.
- **Session charged distance**: The driving range charged in the current or last session, in km.
- **Next schedule start** and **Next schedule end**: The start and end of the next planned charging window.
- **Load balancing health** (diagnostic, disabled by default): Whether dynamic load balancing works: `Healthy` or `Unhealthy`.

### Binary sensors

- **Electricity price low**: On while the current hour falls in today's block of cheapest hours, the same block as the low price start and end time sensors. Off at all other hours. The state updates at the start of every hour.

#### Home battery

Each home battery device also has these binary sensors:

- **Home optimization active**: On while home optimization is actively steering the battery.
- **Grid congestion**: On while grid congestion is limiting the battery.
- **Load balancing overload**: On while dynamic load balancing is limiting the battery to prevent overloading your grid connection.
- **Backup power active**: On while the battery supplies backup power to your home.

#### EV charge point

If your account has a Zonneplan EV charge point, the integration adds a device for each charge point with these binary sensors:

- **Connectivity**: On while the charge point is connected to Zonneplan.
- **Overload protection**: On while the charge point limits charging to prevent overloading your grid connection.
- **Automatic charging paused**: On after you stop a charging session by hand, while automatic charging stays paused.

### Selects

#### Home battery

Each home battery device has a **Control mode** select that sets how Zonneplan steers the battery:

- **Self-consumption**: The battery stores your own solar power and uses it in your home.
- **Home optimization**: Zonneplan charges and discharges the battery based on your usage and energy prices.
- **Dynamic charging**: Zonneplan trades with the battery on the energy market.
- **Day-ahead arbitrage**: The battery charges and discharges based on the day-ahead prices.

The select offers the modes available for your battery and always includes the current mode, even if it is marked as unavailable. Day-ahead arbitrage has to be set up once in the Zonneplan app; until then, selecting it shows an error.

### Numbers

#### Home battery

Each home battery device has these numbers, depending on what your battery supports:

- **Maximum charge power**: The most power home optimization charges the battery with, in W.
- **Maximum discharge power**: The most power home optimization discharges the battery with, in W.
- **Minimum price spread**: The minimum difference between day-ahead prices before day-ahead arbitrage charges or discharges the battery, from 0.04 to 0.20 EUR/kWh.
- **Backup power reserve** (disabled by default): The energy the battery keeps for backup power, in Wh, up to the **Backup power capacity**. Only available for batteries that support backup power.

Changing a setting in Zonneplan also turns on its control mode. To prevent the battery from switching modes unexpectedly, the power limits can only be changed while the control mode is **Home optimization**, and the price spread only while it is **Day-ahead arbitrage**. In any other mode, changing them shows an error.

{% include integrations/actions.md %}

## Known limitations

### Unsupported devices and functionality

The integration does not yet expose entities for Zonneplan solar panels. EV charge points can't be controlled yet. Only the charge point entities listed above are available. For home batteries, only the control mode and the numbers listed above can be changed; other battery settings are not available yet.

### Delayed usage data

Zonneplan receives usage data from your grid operator a day or more after the fact, so the monthly usage and cost sensors lag behind, and a day's values can still change afterwards. They stay unknown until the month has data. Because of this delay, these sensors are not suitable for the energy dashboard.

## Removing the integration

{% include integrations/remove_device_service.md %}
