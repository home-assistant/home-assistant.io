---
description: Instructions on how to integrate Teslemetry within Home Assistant.
ha_release: 2024.2
ha_domain: teslemetry
---

The **Teslemetry** {% term integration %} exposes various commands and sensors from the Tesla vehicles and energy sites connected to a [Teslemetry](https://teslemetry.com/) subscription.

## Prerequisites

You must have a [Teslemetry](https://teslemetry.com) account with active subscription.

The [virtual key](https://teslemetry.com/docs/topics/virtualkey) is Teslemetry's public key, installed in your vehicle through the Tesla app. It is required for fleet telemetry (live streaming) and signed vehicle commands. Since nearly all vehicles support both, nearly all customers need it: if your vehicle supports the virtual key, install it as a standard setup step. Until the key is installed on such a vehicle, Home Assistant shows a repair issue, the vehicle's data does not update, and its commands fail. Once the key is installed, streaming starts without reloading the integration. Vehicles without virtual-key support are the exception. They still work with Teslemetry at reduced capability—data by polling instead of streaming, and commands unsigned where Tesla permits.

{% include integrations/config_flow.md %}

## Bluetooth vehicle control

By default, Teslemetry sends every vehicle command through the cloud. If Home Assistant has access to a [Bluetooth adapter](/integrations/bluetooth/), you can pair a vehicle over Bluetooth so its commands are sent directly to the car over a local connection, with an automatic fallback to the cloud when the local connection isn't available.

### Requirements

- A Bluetooth adapter available to Home Assistant, such as a built-in adapter or a [Bluetooth proxy](/connectivity/bluetooth/#remote-adapters-bluetooth-proxies).
- The vehicle must be within Bluetooth range of that adapter while you set up pairing.
- The vehicle must support Tesla's vehicle command protocol. Vehicles that don't, such as certain pre-2021 Model S and Model X vehicles, are not listed when you add a local vehicle.

### Setting up Bluetooth control

Bluetooth control is opt-in and set up per vehicle. You add each vehicle you want to control locally from the Teslemetry integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Teslemetry** integration.
2. Select **Add local vehicle**.
3. Choose the account vehicle you want to control over Bluetooth, then select **Submit**.
4. Home Assistant looks for the vehicle over Bluetooth. Make sure the vehicle is within range and that fewer than three phone keys are nearby, then continue.
5. If the vehicle doesn't have Home Assistant's Bluetooth key on its key list yet, Home Assistant asks you to add it. Select **Submit**, then tap your key card on the center console card reader within about 30 seconds. The vehicle's touchscreen shows a prompt while it waits for the card. If the card isn't tapped in time, select **Submit** again and tap it sooner.

You only need to do this once per vehicle. If Home Assistant's key is later removed from the vehicle's key list, the next time you add the vehicle, Home Assistant asks you to tap a key card again.

When the vehicle is within Bluetooth range, its commands use the local connection first, with an automatic fallback to the cloud when needed. This can make commands like locking, unlocking, or flashing the lights feel noticeably faster. When the vehicle is away, its commands use the cloud, and it switches back to Bluetooth on its own when it returns.

### Re-approving the Bluetooth key

If the vehicle stops accepting Home Assistant's key, for example because the key was removed from the vehicle's **Locks** screen, its commands keep working through the cloud and Home Assistant raises a repair for that vehicle. To fix it:

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and select the **Re-approve the Bluetooth key** repair for the vehicle.
2. Make sure the vehicle is within Bluetooth range, then select **Submit**. Home Assistant checks the key over Bluetooth, which works even while the vehicle is asleep. If the vehicle accepts the key again, the repair is resolved.
3. If the vehicle still rejects the key, Home Assistant continues into the vehicle's Bluetooth reconfiguration. Select **Submit** to look for the vehicle over Bluetooth.
4. When prompted, select **Submit**, then approve Home Assistant's virtual key by placing your key card against the center console card reader of the vehicle.

You can also start the reconfiguration yourself: go to {% my integrations title="**Settings** > **Devices & services**" %}, select the **Teslemetry** integration, and on the vehicle's Bluetooth entry, select the cogwheel {% icon "mdi:cog-outline" %} (**Reconfigure local vehicle**).

### Bluetooth connectivity sensors

Each vehicle paired for Bluetooth control gets two diagnostic binary sensors. Vehicles without Bluetooth control don't have them.

- **Bluetooth**: On when a Home Assistant Bluetooth adapter can currently see the vehicle, meaning the car is in range and reachable over Bluetooth. It does not mean Home Assistant is connected to the vehicle. It only listens for the vehicle's Bluetooth broadcasts, so it never connects to or wakes the car. When the vehicle leaves range, it can take up to about 195 seconds for its broadcasts to be considered stale, plus up to 300 seconds for Home Assistant's next check, before this sensor turns off.
- **Bluetooth session**: On while Home Assistant has an open Bluetooth connection to the vehicle. A connection is only held while a command is being sent, so this sensor is off most of the time. It is disabled by default.

### Removing Bluetooth control

Removing the Teslemetry integration, or the pairing for a single vehicle, stops Home Assistant from routing that vehicle's commands over Bluetooth and forgets the stored Bluetooth address. It does not revoke Home Assistant's virtual key from the vehicle itself. That key stays authorized on the car until you remove it there.

To fully revoke Home Assistant's access:

1. Sit in the vehicle, and on the touchscreen, select **Controls** > **Locks**.
2. In the list of keys, find the one that was added when you set up Bluetooth control for Home Assistant, and select its trash icon.
3. When prompted, confirm the removal by tapping an authenticated key card or key fob against the center console card reader.

If you use other apps that also connect to the vehicle over a virtual key, they'll appear in the same list, so make sure you remove the correct one.

If you remove the key from the vehicle but keep the vehicle's Bluetooth pairing in Home Assistant, Home Assistant raises a repair the next time a command is rejected over Bluetooth. Remove the vehicle's pairing from the Teslemetry integration as well to stop using Bluetooth for it.

## Local Powerwall control

By default, Teslemetry sends energy site commands through the cloud. If your energy site includes a Powerwall 2 or Powerwall 3, you can pair Home Assistant with your Powerwall so it can send commands directly over your local network. Local commands are faster. Home Assistant automatically falls back to the cloud whenever the local connection isn't available, so your existing cloud-based energy entities keep working.

### Requirements

- A Powerwall 2 or Powerwall 3 that's reachable on your local network.

### Setting up local control

Local control is optional and you add it per energy site. Only sites with a Powerwall can be added, so sites with only a wall connector or solar panels aren't offered.

To pair your Powerwall or Backup Gateway:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Teslemetry** integration.
2. Select **Add local energy site**.
3. Under **Energy site**, choose the site whose Powerwall you want to control over your local network, then continue.
4. On the **Approve the local access key** step, flick the On/Off switch on your primary Powerwall off and back on to approve Home Assistant's access, then continue. You only need to do this once.
5. On the **Connect to your Powerwall system** step, confirm the local network address that Home Assistant discovered, or edit it if needed, and enter your Powerwall's Wi-Fi password in the **Password** field. Only the last 5 characters are needed - find them on the QR label behind the front cover of your Powerwall 3, or behind the Backup Gateway door on Powerwall 2.
   If your site has a Backup Gateway 1, Home Assistant asks for its full gateway password instead.

Once paired, Home Assistant stores your Powerwall's address and password and sends energy commands to it directly, falling back to the cloud automatically whenever your Powerwall can't be reached.

If the saved address later reaches a different Powerwall system, for example, after your router gives that address to another device, Home Assistant first tries to find your Powerwall at its new address and saves that address automatically.
If it can't find your Powerwall, Home Assistant sends the commands for that energy site through the cloud and shows the **Local control unavailable** repair.
To fix it, go to {% my repairs title="**Settings** > **System** > **Repairs**" %}, select the repair, and enter the current address of your Powerwall.
To keep this from happening again, give your Powerwall a fixed address on your router.

A paired energy site also gets extra entities that are only available from your Powerwall over your local network, such as **Grid OK** and **Contactor closed**. They are marked **Local** in the [energy site entity table](#energy-sites). Each one is only created when your Powerwall reports its value, and it becomes unavailable while your Powerwall can't be reached. If your Powerwall can't be reached when Home Assistant starts, these entities are still created and stay unavailable, then update on their own once your Powerwall responds, with no reload needed.

The [Dispatch battery power](/actions/teslemetry.dispatch_battery_power/) action, which charges or discharges the Powerwall at a set power for a set time, and the [Resume battery operation](/actions/teslemetry.resume_battery_operation/) action, which returns it to its normal operation early, work for any energy site with a Powerwall. On a paired energy site whose Powerwall runs firmware older than 27.2, they are sent directly to your Powerwall first, and through Teslemetry whenever your Powerwall can't be reached. Powerwall firmware 27.2 and later only accepts these actions through Teslemetry, which needs Remote Services turned on for the energy site in the Tesla app. If Remote Services is off, the action fails and Home Assistant shows a repair asking you to turn it on. The repair clears once a battery action succeeds.

The **Grid export limit** and **Grid import limit** numbers set the most power, in kW, that your site may send to or draw from the grid, and the **Solar curtailment** switch sets whether your Powerwall may reduce solar production to stay within the export limit. On a paired energy site, they're sent directly to your Powerwall, whatever firmware it runs. Otherwise, they're sent through Teslemetry, so they only appear on an energy site with local control or that Teslemetry is paired with. The **Solar curtailment** switch also needs an energy site that reports solar. A limit shows as unknown when no limit is set on your Powerwall. The **Solar curtailment** state is read from your Powerwall, so it's unknown on an energy site without local control.

A paired energy site also gets the voltage, current, and state of each solar string connected to your primary Powerwall 3, such as **PV string A voltage** and **PV string A current**. Like the other **Local** entities, each one is only created when your Powerwall reports its value.

A paired energy site also gets two diagnostic sensors for its Powerwalls: **Energy left**, the energy stored in them, and **Total pack energy**, their total capacity. **Total pack energy** is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
Tesla's cloud doesn't report these values, so unlike the other **Local** entities, both are created for every paired energy site.
They stay unavailable until Home Assistant first reads them from your Powerwall, and whenever your Powerwall can't be reached.

{% note %}
Removing the Teslemetry integration doesn't revoke the access key from your Powerwall system, so other apps or integrations using the same key keep working.
{% endnote %}

### Load power with solar your Powerwall doesn't measure

While Home Assistant reads your Powerwall over your local network, the **Load power** sensor doesn't count solar that your Powerwall doesn't measure, such as solar from a separate SMA or SunPower inverter.
**Load power** then reads lower than your home's actual usage, and it goes below 0 when that solar produces more than your home uses.
The cloud values don't go below 0, so you only see negative values from a [paired energy site](#setting-up-local-control).

Some services, such as PVOutput, reject negative usage values.
For those, you can create a sensor that stays at 0 or above.

#### Keeping load power at 0 or above

This creates a [template sensor](/integrations/template/) that shows your **Load power** value, or 0 while that value is negative.

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper**.
2. Select **Template**, then select **Sensor**.
3. In **Name**, enter a name for the new sensor, such as `Home load power for PVOutput`.
4. In **State**, enter the following template. Replace `sensor.home_load_power` with the entity ID of your **Load power** sensor.

   {% raw %}

   ```jinja
   {{ [states('sensor.home_load_power') | float, 0] | max }}
   ```

   {% endraw %}

5. In **Unit of measurement**, select the unit your **Load power** sensor shows, such as **kW**.
6. In **Device class**, select **Power**, and in **State class**, select **Measurement**.
7. Open **Additional options**. In **Availability**, enter the following template with the same entity ID. The new sensor is then unavailable while **Load power** has no value.

   {% raw %}

   ```jinja
   {{ has_value('sensor.home_load_power') }}
   ```

   {% endraw %}

8. Select **Submit**, then select **Finish**.

Use the new sensor wherever a negative value isn't accepted.
The new sensor doesn't add the unmeasured solar back, so it shows 0, not your actual usage, while **Load power** is negative.

## Entities

These are the entities available in the Teslemetry integration. Not all entities are enabled by default, and not all values are always available.
Entities in the device tracker platform specifically require the `Vehicle location` scope, and will appear unavailable otherwise.
The Supercharger sensors require the `Vehicle Charging Management` scope. All except **Supercharger energy** are only created after the vehicle's first Supercharger session. Sessions billed by the minute have no energy value, so **Supercharger energy** doesn't include them.
The **Charge on solar** switch and **Charge on solar lower limit** number are part of a Labs preview feature and only appear once you enable it, as described in [Charge on solar](#charge-on-solar) below.
The **Enable keep accessory power** and **Disable keep accessory power** buttons are only created for vehicles on firmware 2025.38 or newer. The **Start battery preconditioning** and **Stop battery preconditioning** buttons are only created for vehicles on firmware 2026.44 or newer.

### Vehicles

The **Bluetooth** column marks entities whose commands can control the vehicle over Bluetooth when it's paired and within range of a Home Assistant Bluetooth adapter. See [Bluetooth vehicle control](#bluetooth-vehicle-control) for setup and requirements.

{% note %}
Only vehicle controls send commands over Bluetooth. While a paired vehicle that streams its data is within Bluetooth range, the states it broadcasts over Bluetooth also update the **Lock**, the four door binary sensors, the **Charge port door**, **Frunk**, and **Trunk** covers, the Cybertruck tonneau cover, and the **Shift state** sensor, alongside Teslemetry's data stream. Every other state, and all state for a vehicle that polls, comes through Teslemetry's cloud connection or data stream, even for an entity marked **Yes**. The exceptions are the [Bluetooth connectivity sensors](#bluetooth-connectivity-sensors), which come from Home Assistant's own Bluetooth adapters, and the [charge on solar](#charge-on-solar) settings, which are read from a paired vehicle. When the vehicle is out of Bluetooth range, its commands use the cloud, and individual commands the local connection can't complete fall back to the cloud automatically. Energy site and Wall Connector entities are not controlled over vehicle Bluetooth.
{% endnote %}

|Domain|Name|Enabled|Data|Bluetooth|
|---|---|---|---|---|
|Binary sensor|Automatic blind spot camera|No|Streaming|No|
|Binary sensor|Automatic emergency braking off|No|Streaming|No|
|Binary sensor|Battery heater|No|Both|No|
|Binary sensor|Blind spot collision warning chime|No|Streaming|No|
|Binary sensor|Bluetooth|Yes|Bluetooth|No|
|Binary sensor|Bluetooth session|No|Bluetooth|No|
|Binary sensor|BMS full charge|No|Streaming|No|
|Binary sensor|Brake pedal|No|Streaming|No|
|Binary sensor|Cabin overheat protection actively cooling|No|Polling|No|
|Binary sensor|Cellular|Yes|Streaming|No|
|Binary sensor|Charge cable|Yes|Both|No|
|Binary sensor|Charge enable request|No|Streaming|No|
|Binary sensor|Charge port cold weather mode|No|Streaming|No|
|Binary sensor|Charger has multiple phases|No|Both|No|
|Binary sensor|Charging|Yes|Both|No|
|Binary sensor|Dashcam|No|Polling|No|
|Binary sensor|DC DC|No|Streaming|No|
|Binary sensor|Defrost for preconditioning|No|Streaming|No|
|Binary sensor|Drive rail|No|Streaming|No|
|Binary sensor|Driver seat belt warning|No|Streaming|No|
|Binary sensor|Driver seat occupied|No|Streaming|No|
|Binary sensor|Emergency lane departure avoidance|No|Streaming|No|
|Binary sensor|Europe vehicle|No|Streaming|No|
|Binary sensor|Fast charger present|No|Streaming|No|
|Binary sensor|Front driver door|Yes|Both|No|
|Binary sensor|Front driver window|Yes|Both|No|
|Binary sensor|Front passenger door|Yes|Both|No|
|Binary sensor|Front passenger window|Yes|Both|No|
|Binary sensor|GPS state|No|Streaming|No|
|Binary sensor|Guest mode enabled|No|Streaming|No|
|Binary sensor|Hazard lights|No|Streaming|No|
|Binary sensor|High beams|No|Streaming|No|
|Binary sensor|Homelink nearby|No|Streaming|No|
|Binary sensor|HVAC auto mode|No|Streaming|No|
|Binary sensor|High voltage interlock loop fault|No|Streaming|No|
|Binary sensor|Located at favorite|Yes|Streaming|No|
|Binary sensor|Located at home|Yes|Streaming|No|
|Binary sensor|Located at work|Yes|Streaming|No|
|Binary sensor|Offroad lightbar|No|Streaming|No|
|Binary sensor|Pin to drive enabled|No|Streaming|No|
|Binary sensor|Preconditioning enabled|No|Both|No|
|Binary sensor|Preconditioning|No|Polling|No|
|Binary sensor|Rear display HVAC|No|Streaming|No|
|Binary sensor|Rear driver door|Yes|Both|No|
|Binary sensor|Rear driver window|Yes|Both|No|
|Binary sensor|Rear passenger door|Yes|Both|No|
|Binary sensor|Rear passenger window|Yes|Both|No|
|Binary sensor|Remote start|No|Streaming|No|
|Binary sensor|Right hand drive|No|Streaming|No|
|Binary sensor|Scheduled charging pending|No|Both|No|
|Binary sensor|Seat vent enabled|No|Streaming|No|
|Binary sensor|Service mode|No|Streaming|No|
|Binary sensor|Speed limited|No|Streaming|No|
|Binary sensor|Status|Yes|Both|No|
|Binary sensor|Supercharger session trip planner|No|Streaming|No|
|Binary sensor|Tire pressure warning front left|No|Polling|No|
|Binary sensor|Tire pressure warning front right|No|Polling|No|
|Binary sensor|Tire pressure warning rear left|No|Polling|No|
|Binary sensor|Tire pressure warning rear right|No|Polling|No|
|Binary sensor|Trip charging|No|Polling|No|
|Binary sensor|User present|Yes|Polling|No|
|Binary sensor|Wi-Fi|Yes|Streaming|No|
|Binary sensor|Wiper heat|No|Streaming|No|
|Button|Disable keep accessory power|Yes|—|Yes|
|Button|Enable keep accessory power|Yes|—|Yes|
|Button|Flash lights|Yes|—|Yes|
|Button|HomeLink|Yes|—|Yes|
|Button|Honk horn|Yes|—|Yes|
|Button|Keyless driving|Yes|—|Yes|
|Button|Play fart|Yes|—|Yes|
|Button|Start battery preconditioning|Yes|—|Yes|
|Button|Stop battery preconditioning|Yes|—|Yes|
|Button|Wake|Yes|—|Yes|
|Climate|Cabin overheat protection|Yes|Both|Yes|
|Climate|Climate|Yes|Both|Yes|
|Climate|Passenger climate|No|Both|Yes|
|Cover|Charge port door|Yes|Both|Yes|
|Cover|Frunk|Yes|Both|Yes|
|Cover|Sunroof|No|Polling|Yes|
|Cover|Trunk|Yes|Both|Yes|
|Cover|Vent windows|Yes|Both|Yes|
|Device tracker|Location|Yes|Both|No|
|Device tracker|Origin|No|Streaming|No|
|Device tracker|Route|Yes|Both|No|
|Lock|Charge cable lock|Yes|Both|Yes|
|Lock|Lock|Yes|Both|Yes|
|Lock|Speed limit|Yes|Both|Yes|
|Media player|Media player|Yes|Both|Yes|
|Number|Charge current|Yes|Both|Yes|
|Number|Charge limit|Yes|Both|Yes|
|Number|Charge on solar lower limit|Yes|Both|No|
|Select|Seat cooler front left|Yes|Both|Yes|
|Select|Seat cooler front right|Yes|Both|Yes|
|Select|Seat heater front left|Yes|Both|Yes|
|Select|Seat heater front right|Yes|Both|Yes|
|Select|Seat heater rear center|No|Both|Yes|
|Select|Seat heater rear left|No|Both|Yes|
|Select|Seat heater rear right|No|Both|Yes|
|Select|Seat heater third row left|No|Polling|Yes|
|Select|Seat heater third row right|No|Polling|Yes|
|Select|Steering wheel heater|Yes|Both|Yes|
|Sensor|AC charging energy in|No|Streaming|No|
|Sensor|AC charging power|No|Streaming|No|
|Sensor|Battery level|Yes|Both|No|
|Sensor|Battery range|Yes|Polling|No|
|Sensor|BMS state|No|Streaming|No|
|Sensor|Brake pedal position|No|Streaming|No|
|Sensor|Brick voltage max|No|Streaming|No|
|Sensor|Brick voltage min|No|Streaming|No|
|Sensor|Charge cable|No|Both|No|
|Sensor|Charge energy added|Yes|Both|No|
|Sensor|Charge rate|Yes|Polling|No|
|Sensor|Charger current|Yes|Both|No|
|Sensor|Charger power|Yes|Both|No|
|Sensor|Charger voltage|Yes|Both|No|
|Sensor|Charging|Yes|Both|No|
|Sensor|Cruise follow distance|No|Streaming|No|
|Sensor|Cruise set speed|No|Streaming|No|
|Sensor|Current speed limit|No|Streaming|No|
|Sensor|DC charging energy in|No|Streaming|No|
|Sensor|DC charging power|No|Streaming|No|
|Sensor|Destination|No|Both|No|
|Sensor|Distance to arrival|Yes|Both|No|
|Sensor|Driver temperature setting|No|Polling|No|
|Sensor|Estimate battery range|No|Both|No|
|Sensor|Exterior color|No|Both|No|
|Sensor|Fast charger type|No|Both|No|
|Sensor|Front drive inverter axle speed|No|Streaming|No|
|Sensor|Front drive inverter battery voltage|No|Streaming|No|
|Sensor|Front drive inverter heatsink temperature|No|Streaming|No|
|Sensor|Front drive inverter motor current|No|Streaming|No|
|Sensor|Front drive inverter state|No|Streaming|No|
|Sensor|Front drive inverter temperature|No|Streaming|No|
|Sensor|Front drive unit actual torque|No|Streaming|No|
|Sensor|Front drive unit stator temperature|No|Streaming|No|
|Sensor|HVAC power state|No|Streaming|No|
|Sensor|Ideal battery range|No|Both|No|
|Sensor|Inside temperature|Yes|Both|No|
|Sensor|Last Supercharger cost|Yes|History|No|
|Sensor|Last Supercharger energy|Yes|History|No|
|Sensor|Last Supercharger location|Yes|History|No|
|Sensor|Last Supercharger session|Yes|History|No|
|Sensor|Left temperature request|No|Streaming|No|
|Sensor|Lifetime energy gained regen|No||No|
|Sensor|Miles since reset|No||No|
|Sensor|Odometer|No|Both|No|
|Sensor|Outside temperature|Yes|Both|No|
|Sensor|Passenger temperature setting|No|Polling|No|
|Sensor|Power|No|Polling|No|
|Sensor|Rear drive inverter axle speed|No|Streaming|No|
|Sensor|Rear drive inverter battery voltage|No|Streaming|No|
|Sensor|Rear drive inverter heatsink temperature|No|Streaming|No|
|Sensor|Rear drive inverter motor current|No|Streaming|No|
|Sensor|Rear drive inverter state|No|Streaming|No|
|Sensor|Rear drive inverter temperature|No|Streaming|No|
|Sensor|Rear drive unit actual torque|No|Streaming|No|
|Sensor|Rear drive unit stator temperature|No|Streaming|No|
|Sensor|Rear left drive inverter axle speed|No|Streaming|No|
|Sensor|Rear left drive inverter battery voltage|No|Streaming|No|
|Sensor|Rear left drive inverter heatsink temperature|No|Streaming|No|
|Sensor|Rear left drive inverter motor current|No|Streaming|No|
|Sensor|Rear left drive inverter state|No|Streaming|No|
|Sensor|Rear left drive inverter temperature|No|Streaming|No|
|Sensor|Rear left drive unit actual torque|No|Streaming|No|
|Sensor|Rear left drive unit stator temperature|No|Streaming|No|
|Sensor|Rear right drive inverter axle speed|No|Streaming|No|
|Sensor|Rear right drive inverter battery voltage|No|Streaming|No|
|Sensor|Rear right drive inverter heatsink temperature|No|Streaming|No|
|Sensor|Rear right drive inverter motor current|No|Streaming|No|
|Sensor|Rear right drive inverter state|No|Streaming|No|
|Sensor|Rear right drive inverter temperature|No|Streaming|No|
|Sensor|Rear right drive unit actual torque|No|Streaming|No|
|Sensor|Rear right drive unit stator temperature|No|Streaming|No|
|Sensor|Right temperature request|No|Streaming|No|
|Sensor|Roof color|No|Both|No|
|Sensor|Scheduled charging mode|No|Streaming|No|
|Sensor|Scheduled charging start time|No|Both|No|
|Sensor|Scheduled departure time|No|Both|No|
|Sensor|Secondary drive unit torque command|No|Streaming|No|
|Sensor|Self-driving miles since reset|No||No|
|Sensor|Sentry mode|Yes|Streaming|No|
|Sensor|Shift state|No|Both|No|
|Sensor|Speed|No|Both|No|
|Sensor|State of charge at arrival|No|Both|No|
|Sensor|Supercharger cost (one per currency)|Yes|History|No|
|Sensor|Supercharger energy|Yes|History|No|
|Sensor|Time at arrival|Yes|Both|No|
|Sensor|Time at full charge|Yes|Both|No|
|Sensor|Time to arrival|Yes|Both|No|
|Sensor|Time to full charge|Yes|Both|No|
|Sensor|Tire pressure front left|No|Both|No|
|Sensor|Tire pressure front right|No|Both|No|
|Sensor|Tire pressure last measured front left|No|Both|No|
|Sensor|Tire pressure last measured front right|No|Both|No|
|Sensor|Tire pressure last measured rear left|No|Both|No|
|Sensor|Tire pressure last measured rear right|No|Both|No|
|Sensor|Tire pressure rear left|No|Both|No|
|Sensor|Tire pressure rear right|No|Both|No|
|Sensor|Traffic delay|No|Both|No|
|Sensor|Usable Battery level|No|Both|No|
|Sensor|Drive unit torque command|No|Streaming|No|
|Switch|Auto seat climate left|Yes|Both|Yes|
|Switch|Auto seat climate right|Yes|Both|Yes|
|Switch|Auto steering wheel heater|Yes|Both|Yes|
|Switch|Charge|Yes|Both|Yes|
|Switch|Charge on solar|Yes|Both|No|
|Switch|Defrost|Yes|Both|Yes|
|Switch|Guest mode|Yes|Streaming|Yes|
|Switch|Sentry mode|Yes|Both|Yes|
|Switch|Valet mode|Yes|Both|Yes|
|Update|Update|Yes|Both|Yes|

### Energy sites

|Domain|Name|Enabled|Data|
|---|---|---|---|
|Binary sensor|Backup capable|Yes|Polling|
|Binary sensor|Contactor closed|Yes|Local|
|Binary sensor|ESCAN firmware updating|Yes|Local|
|Binary sensor|Grid OK|Yes|Local|
|Binary sensor|Grid services active|Yes|Polling|
|Binary sensor|Grid services enabled|Yes|Polling|
|Binary sensor|Grid status|Yes|Polling|
|Binary sensor|Microgrid OK|Yes|Local|
|Binary sensor|PW3CAN firmware updating|Yes|Local|
|Binary sensor|Site manager running|Yes|Local|
|Binary sensor|Site running|Yes|Local|
|Binary sensor|Storm watch active|Yes|Polling|
|Calendar|Buy tariff|Yes|Polling|
|Calendar|Sell tariff|Yes|Polling|
|Number|Backup reserve|Yes|Polling|
|Number|Grid export limit|Yes|Polling|
|Number|Grid import limit|Yes|Polling|
|Number|Off grid reserve|Yes|Polling|
|Select|Allow export|Yes|Polling|
|Select|Operation mode|Yes|Polling|
|Sensor|Battery power|Yes|Polling|
|Sensor|Conductor power|No|Local|
|Sensor|Consumer imported from battery|No|Polling|
|Sensor|Consumer imported from generator|No|Polling|
|Sensor|Consumer imported from grid|No|Polling|
|Sensor|Consumer imported from solar|No|Polling|
|Sensor|Country|No|Local|
|Sensor|Distributor|No|Local|
|Sensor|Energy left|Yes|Local|
|Sensor|Generator exported|Yes|Polling|
|Sensor|Generator power|No|Polling|
|Sensor|Grid code|No|Local|
|Sensor|Grid exported|Yes|Polling|
|Sensor|Grid exported from battery|No|Polling|
|Sensor|Grid exported from generator|No|Polling|
|Sensor|Grid exported from solar|No|Polling|
|Sensor|Grid imported|No|Polling|
|Sensor|Grid power|Yes|Polling|
|Sensor|Grid services exported|No|Polling|
|Sensor|Grid services imported|No|Polling|
|Sensor|Grid services power|Yes|Polling|
|Sensor|Home usage|Yes|Polling|
|Sensor|Island status|Yes|Polling|
|Sensor|Load power|Yes|Polling|
|Sensor|Percentage charged|Yes|Polling|
|Sensor|PV power|Yes|Local|
|Sensor|PV string A current|Yes|Local|
|Sensor|PV string A state|Yes|Local|
|Sensor|PV string A voltage|Yes|Local|
|Sensor|PV string B current|Yes|Local|
|Sensor|PV string B state|Yes|Local|
|Sensor|PV string B voltage|Yes|Local|
|Sensor|PV string C current|Yes|Local|
|Sensor|PV string C state|Yes|Local|
|Sensor|PV string C voltage|Yes|Local|
|Sensor|PV string D current|Yes|Local|
|Sensor|PV string D state|Yes|Local|
|Sensor|PV string D voltage|Yes|Local|
|Sensor|PV string E current|Yes|Local|
|Sensor|PV string E state|Yes|Local|
|Sensor|PV string E voltage|Yes|Local|
|Sensor|PV string F current|Yes|Local|
|Sensor|PV string F state|Yes|Local|
|Sensor|PV string F voltage|Yes|Local|
|Sensor|Solar exported|No|Polling|
|Sensor|Solar generated|Yes|Polling|
|Sensor|Solar power|Yes|Polling|
|Sensor|Solar RGM power|No|Local|
|Sensor|Total pack energy|No|Local|
|Sensor|Version|Yes|Polling|
|Sensor|VPP backup reserve|Yes|Polling|
|Switch|Allow charging from grid|Yes|Polling|
|Switch|Solar curtailment|Yes|Polling|
|Switch|Storm watch|Yes|Polling|

### Wall connector

|Domain|Name|Enabled|Data|
|---|---|---|---|
|Sensor|Energy delivered|Yes|Streaming|
|Sensor|Fault state|No|Polling|
|Sensor|Power|Yes|Polling|
|Sensor|State|Yes|Polling|
|Sensor|Vehicle|Yes|Polling|

### Powerwall

These entities only exist for energy sites paired for [local Powerwall control](#local-powerwall-control).
The paired Powerwall and each of its expansion packs have their own device with these sensors.
The AC, **Battery power**, and firmware sensors are only available on the **Powerwall** device of a paired Powerwall 3.

|Domain|Name|Enabled|Data|
|---|---|---|---|
|Sensor|AC frequency|No|Local|
|Sensor|AC power|Yes|Local|
|Sensor|AC voltage AB|No|Local|
|Sensor|AC voltage AN|No|Local|
|Sensor|AC voltage BN|No|Local|
|Sensor|Battery power|Yes|Local|
|Sensor|Energy remaining|Yes|Local|
|Sensor|Full pack energy|Yes|Local|
|Sensor|PCH firmware|No|Local|
|Sensor|PWS firmware|No|Local|

### Metadata

|Domain|Name|Enabled|Data|
|---|---|---|---|
|Sensor|Teslemetry credits|Yes|Streaming|

{% include integrations/actions.md %}

## Charge on solar

{% labs %}
Requires the **Charge on solar** Labs preview feature. Enable it at {% my labs title="**Settings** > **System** > **Labs**" %}.
{% endlabs %}

Charge on solar lets your Tesla vehicle keep charging while your home has excess solar power, and pause again once that excess runs out. Enabling the **Charge on solar** Labs preview feature adds two entities to each vehicle when your Teslemetry account has granted the `Vehicle commands` scope:

- A **Charge on solar** switch to turn the mode on or off.
- A **Charge on solar lower limit** number for the battery percentage the vehicle keeps charging to even without solar, so it doesn't sit too low.

There's no separate upper limit entity for charge on solar. It reuses the vehicle's existing **Charge limit** number as the upper bound, so the lower limit can never be set above it. If you lower the charge limit below the current lower limit, the lower limit follows it down on the next update from the vehicle.

For a vehicle [paired over Bluetooth](#bluetooth-vehicle-control), the switch and lower limit show the settings read from the vehicle, including changes made in the Tesla app. Home Assistant reads them when the vehicle wakes, when it returns after at least 20 minutes out of range, and every 20 minutes while it's awake. Reading them never wakes the vehicle. While the vehicle is asleep or out of range, both keep their last settings. A lower limit you set while charge on solar is off is kept until you turn it on.

If you disable the Labs preview feature, or the `Vehicle commands` scope is no longer granted, both entities are removed until they become available again.

## Passenger climate

The **Passenger climate** entity controls the front passenger temperature. Its **Sync with driver** preset sets the passenger temperature to the driver temperature, and its **Split** preset lets you set a separate passenger temperature. Tesla does not report whether the front temperatures are synced, so the preset shows **Sync with driver** whenever both temperatures are equal. While the passenger temperature is split, changing the **Climate** temperature keeps the passenger temperature.

## Energy dashboard

The Tesla Fleet API only provides power data for Powerwall and Solar products. This means they cannot be used on the energy dashboard directly.

Energy flows can be calculated from `Battery power` and `Grid power` sensors using a [Template Sensor](/integrations/template/) to separate the positive and negative values into positive import and export values.
The `Load power`, `Solar power`, and the templated sensors can then use a [Riemann Sum](/integrations/integration/) to convert their instant power (kW) values into cumulative energy values (kWh),
which then can be used within the energy dashboard.
If your **Load power** sensor can go negative, use a sensor that [keeps load power at 0 or above](#keeping-load-power-at-0-or-above) instead.

## Teslemetry automation examples

Use the Teslemetry entities to control your Tesla vehicle together with the rest of your home. For example, you can:

- Automate your vehicle's charging current or state based on excess solar production to maximize renewable energy usage.
- Use calendar events or time-based triggers to precondition your vehicle's cabin temperature before you depart.
- Automatically open your garage door when you approach your home while navigating.

Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Charging from solar power

Start charging your vehicle at 16 A when your solar panels produce more than 3000 W.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Home Solar power (`sensor.home_solar_power`)
  - **Above**: `3000`
- **Action**: Turn on switch
  - **Target**: My Tesla Charge (`switch.my_tesla_charge`)
- **Action**: Set number value
  - **Target**: My Tesla Charge current (`number.my_tesla_charge_current`)
  - **Value**: `16`

{% details "YAML example for charging from solar power" %}

Replace the entity IDs with the ones of your solar power sensor and your vehicle.

{% example %}
automation: |
  alias: "Charge Tesla from solar"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_solar_power
      above: 3000
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.my_tesla_charge
    - action: number.set_value
      target:
        entity_id: number.my_tesla_charge_current
      data:
        value: 16
{% endexample %}

{% enddetails %}

### Automation: Preconditioning the vehicle before calendar events

Turn on the climate of your vehicle 15 minutes before an event in your work calendar starts.

- **Trigger**: Calendar
  - **Event**: Event start
  - **Offset**: 15 minutes before
  - **Entity**: Work (`calendar.work`)
- **Action**: Turn on thermostat
  - **Target**: My Tesla Climate (`climate.my_tesla_climate`)

{% details "YAML example for preconditioning the vehicle before calendar events" %}

Replace the entity IDs with the ones of your calendar and your vehicle.

{% example %}
automation: |
  alias: "Precondition for work"
  triggers:
    - trigger: calendar
      event: start
      offset: "-00:15:00"
      entity_id: calendar.work
  actions:
    - action: climate.turn_on
      target:
        entity_id: climate.my_tesla_climate
{% endexample %}

{% enddetails %}

### Automation: Opening the garage door when you arrive

Open your garage door when your vehicle is close to home. This uses the **Distance to arrival** sensor, so it only works while you are navigating to your home, even if you don't need the directions.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: My Tesla Distance to arrival (`sensor.my_tesla_distance_to_arrival`)
  - **Above**: `0`
  - **Below**: `1`
- **Condition**: Is in zone
  - **Target**: My Tesla Route (`device_tracker.my_tesla_route`)
  - **Zone**: Home (`zone.home`)
- **Action**: Open cover
  - **Target**: Garage door (`cover.garage_door`)
- **Mode**: Restart

{% details "YAML example for opening the garage door when you arrive" %}

Replace the entity IDs with the ones of your vehicle and garage door, and `1` with the distance to your home at which the door should open. The distance uses the unit that the sensor shows.

{% example %}
automation: |
  alias: "Teslemetry garage door opener"
  mode: restart
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tesla_distance_to_arrival
      above: 0
      below: 1
  conditions:
    - condition: zone.in_zone
      target:
        entity_id: device_tracker.my_tesla_route
      options:
        zone: zone.home
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.garage_door
{% endexample %}

{% enddetails %}

## Data updates

Teslemetry delivers data by streaming or polling, depending on the product. The **Data** column in the entity tables above shows how each entity is updated:

- **Streaming**: the value arrives over the live stream in real time.
- **Polling**: the value comes from Teslemetry's cached vehicle data.
- **Both**: the value can arrive by streaming or polling, depending on the vehicle and its configuration.
- **Local**: the value is polled directly from your Powerwall over your local network. These entities only exist for energy sites paired for [local Powerwall control](#local-powerwall-control).
- **History**: the value is read from Tesla's Supercharger history when Home Assistant starts, and every 6 hours.
- **—** (em dash): the entity does not report data. Buttons send commands, so they have no data source.

### Vehicle data

Most vehicles stream their data to Home Assistant in real time. Streaming has no per-update cost, and the integration sets it up and manages it for you. These vehicles do not get entities parked as **Polling** in the tables above, as that would incur an ongoing command credit cost.

Legacy vehicles (certain pre-2021 Model S & Model X vehicles) that do not support streaming get all entities except those marked as **Streaming** in the tables above. Teslemetry handles the polling of this data in the cloud as part of your subscription, roughly every 15 minutes, or roughly every 90 seconds if the vehicle qualifies for a polling discount from Tesla.

The integration does not wake a sleeping vehicle to fetch data. Updates pause until the vehicle wakes up on its own or you interact with it.

### Energy site data

Energy site live status, site information, tariffs, and energy history arrive through the Teslemetry data stream. If you've paired a Powerwall for [local control](#local-powerwall-control), Home Assistant also reads its live values directly over your local network every 5 seconds, and its backup reserve and operation mode every 30 seconds. Whenever your Powerwall can't be reached, Home Assistant uses the cloud values instead. Entity availability still follows the Teslemetry data stream.

For an energy site paired for [local Powerwall control](#local-powerwall-control), the local status entities marked **Local**, such as **Grid OK**, are polled from your Powerwall's status every 10 seconds. The solar string entities, such as **PV string A voltage**, and the [Powerwall entities](#powerwall) are polled from your Powerwall every 30 seconds.

The **Energy delivered** sensor of each Wall Connector is the energy it delivered on the current day, in the site's time zone. Teslemetry streams it while a Wall Connector at the site is charging, and once more after charging stops. A charging session counts on the day it started, so a session that continues past midnight adds to the previous day.

## Known limitations

-   **Vehicle Sleep:** The integration will not actively wake a vehicle to fetch data. However, sending commands (such as locking, unlocking, or climate control) will wake the vehicle.
-   **Rate Limits:** While Teslemetry handles upstream rate limiting with Tesla, excessive polling or command usage from aggressive automations may encounter temporary API limits.
-   **Virtual Key:** See [Prerequisites](#prerequisites) for when a virtual key is needed. To set one up, follow the instructions on the [Teslemetry Console](https://teslemetry.com/console).
-   **Charge on solar assumed state:** For a vehicle that isn't paired over Bluetooth, Tesla's API doesn't currently report charge on solar's status back from the vehicle, so the **Charge on solar** switch and its lower limit number show the state of the last command you sent rather than confirmed feedback from the vehicle.

## Troubleshooting

### Invalid tokens

If your Teslemetry authentication token becomes invalid or expires, Home Assistant will prompt you to re-authenticate. This typically involves signing in again via the integration's configuration flow.

### Timeouts

Timeouts can occur due to connection issues between Home Assistant, Teslemetry, Tesla, or the vehicle itself (e.g., the vehicle is in an area with poor cellular reception). These are often temporary. If timeouts persist, please contact `support@teslemetry.com`.

### Insufficient Teslemetry credits

If Teslemetry rejects a command because your account doesn't have enough command credits, the command fails with the message "Your Teslemetry account does not have enough command credits. Purchase more credits to continue controlling your vehicles." Home Assistant also creates a repair issue named **Insufficient Teslemetry credits**, which names your Teslemetry account and links to the credits page in the Teslemetry console. You can find it under {% my repairs title="**Settings** > **System** > **Repairs**" %}.

To fix it, add credits to your account in the Teslemetry console. You do not need to do anything in Home Assistant. The repair is removed automatically when Teslemetry reports that your account has enough credits again. Reloading the integration or restarting Home Assistant does not remove the repair earlier.

### Streaming allowance exceeded

Each Teslemetry plan includes a streaming allowance for each vehicle. If the streaming configuration Home Assistant requests for a vehicle is over that allowance, Teslemetry refuses it, and Home Assistant raises a repair issue that names the vehicle. The streaming values in the refused configuration do not update. To fix it, do at least one of the following, then reload the integration:

- Disable the entities of that vehicle you do not need, so that Home Assistant stops requesting their fields.
- On the **Fields** page for the vehicle in the [Teslemetry Console](https://teslemetry.com/console), remove fields or raise their **Minimum Interval Seconds**. Home Assistant requests a removed field again while its entity is enabled.
- Move the vehicle to a higher Teslemetry plan.
