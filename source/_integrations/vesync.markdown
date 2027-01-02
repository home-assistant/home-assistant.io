---
description: Instructions on how to set up VeSync devices with Home Assistant.
ha_release: 0.66
ha_domain: vesync
---

The **VeSync** {% term integration %} lets you control Etekcity, Levoit, and Cosori devices that you have added to the VeSync app.
This includes smart bulbs, wall switches, outlets, air purifiers, fans, humidifiers, and air fryers.

The devices must be added to the VeSync app before this {% term integration %} can discover them.

The following platforms are supported:

- **binary sensor**
- **button**
- **fan**
- **humidifier**
- **light**
- **number**
- **select**
- **sensor**
- **switch**
- **update**

## Supported devices

The following devices are known to be supported by the integration.
Many products are sold under several regional model numbers.
The model numbers in parentheses identify specific regional variants of each product.

### Bulbs

- Etekcity Soft White Dimmable Bulb (ESL100)
- Etekcity Cool-to-Warm White Bulb (ESL100CW)
- Etekcity Multicolor Bulb (ESL100MC)
- Valceno WiFi Bulb (XYD0001)

### Wall switches

- Etekcity Light Switch (ESWL01)
- Etekcity 3-Way Light Switch (ESWL03)
- Etekcity Dimmer Switch (ESWD16)

### Outlets

- Etekcity 7A WiFi Outlet (ESW01-USA, round)
- Etekcity 10A WiFi Outlet (ESW01-EU, ESW03-USA, ESW03-EU, ESW10-USA, ESW10-EU)
- Etekcity 15A WiFi Outlet (ESW15-USA, rectangular)
- Etekcity Outdoor Plug (ESO15-TB)
- Other smart plugs that use the VeSync app (BSDOG01, BSDOG02, FY-PLUG, HWPLUG16, HWPLUG16A, JXUK13APLUG, WHOGPLUG, WM-PLUG, WYLDR16A1081, WYSMTOD16A, WYZYOGMINIPLUG)

### Air purifiers

- Levoit Core 200S (LAP-C201S, LAP-C202S)
- Levoit Core 300S (LAP-C301S, LAP-C302S)
- Levoit Core 400S (LAP-C401S)
- Levoit Core 600S (LAP-C601S)
- Levoit Vital 100S (LAP-V102S)
- Levoit Vital 200S (LAP-V201S)
- Levoit EverestAir (LAP-EL551S)
- Levoit Sprout Air (LAP-B851S)
- Levoit LV-PUR131S
- Levoit LV-RH131S

### Fans

- Levoit Classic 42-Inch Tower Fan (LTF-F422S)
- Levoit Pedestal Fan (LPF-R432S)

### Humidifiers

- Levoit Classic 200S
- Levoit Classic 300S (LUH-A601S)
- Levoit Dual 200S (LUH-D301S)
- Levoit LV600S (LUH-A602S, LUH-A603S)
- Levoit OasisMist 4.5L (LUH-O451S, LUH-O601S)
- Levoit OasisMist 1000S (LUH-M101S)
- Levoit Superior 6000S (LEH-S601S, LEH-S602S)
- Levoit Sprout Humidifier (LEH-B381S)

### Air fryers

- Cosori Smart 3.7 and 5.8 Qt. Air Fryer (CS137-AF, CS158-AF)
- Cosori TurboBlaze 6 Qt. Air Fryer (CAF-DC601S)
- Cosori Dual Blaze 6.8 Qt. Air Fryer (CAF-P583S)
- Cosori Twinfry Dual Air Fryer (CAF-TF101S, CAF-TF102S)
- Cosori Turbo Tower Pro Smart Air Fryer (CAF-DC111S)

## Unsupported devices

The following devices are not supported by the integration:

- Levoit Aura Thermostat (LTM-A401S)
- VeSync devices that are not listed under [Supported devices](#supported-devices), such as scales and other health products

## Prerequisites

Before you can use this {% term integration %}, all devices must be registered with the VeSync app.
Once registration is complete, continue with the steps described in the configuration section below.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "The email address of your VeSync account."
Password:
  description: "The password of your VeSync account."
{% endconfiguration_basic %}

## Supported functionality

The **VeSync** integration provides the following entities.
Which entities you get depends on the device type and on the features your model reports to the VeSync cloud.
The main entity of each device, such as the fan, humidifier, light, or outlet switch, uses the name of the device.

### Air fryers

Each air fryer is added as a device with the following entities.
On air fryers with two baskets, the button, number, select, and sensor entities are created once per basket, and their names start with **Basket 1** or **Basket 2**. The exceptions are **Send with basket sync**, **Send with basket match**, and **End basket sync**, which act on both baskets, and **Active basket**, which covers the whole air fryer.

#### Binary sensors

- **Sync baskets**
  - **Description**: Shows whether both baskets are synced to finish at the same time.
  - **Available for**: Air fryers with two baskets.

#### Buttons

- **Stop cooking**
  - **Description**: Stops cooking or preheating.
  - **Available for**: All air fryers.
- **Pause cooking** and **Resume cooking**
  - **Description**: Pauses cooking, or resumes paused cooking with the remaining time.
  - **Available for**: Smart 3.7 and 5.8 Qt. Air Fryer and Turbo Tower Pro Smart Air Fryer.
- **End basket sync**
  - **Description**: Stops syncing the baskets. When both baskets are set to finish at the same time, the basket with the shorter cooking time waits before it starts. After you press this button, the waiting basket starts cooking right away with its full time.
  - **Available for**: Turbo Tower Pro Smart Air Fryer.
- **Send to fryer**
  - **Description**: Sends the selected cooking mode, temperature, and time to the air fryer. The air fryer shows the cook and starts when you press its start button.
  - **Remarks**: You can only send a cook while the basket is idle or has finished its cook. If the basket is cooking, paused, pulled out, or already waiting for the start button, stop the cook or put the basket back in first.
- **Send with basket sync**
  - **Description**: Sends the selected settings of each basket to the air fryer, so that both baskets finish at the same time. The basket with the shorter cooking time waits before it starts. The cook starts when you press the start button on the air fryer.
  - **Available for**: Turbo Tower Pro Smart Air Fryer.
  - **Remarks**: Both baskets must be idle or have finished their cook.
- **Send with basket match**
  - **Description**: Sends the selected settings of basket 1 to both baskets. The cook starts when you press the start button on the air fryer.
  - **Available for**: Turbo Tower Pro Smart Air Fryer.
  - **Remarks**: Both baskets must be idle or have finished their cook. The settings of basket 2 are ignored and stay as they are in Home Assistant.

#### Numbers

- **Cooking temperature**
  - **Description**: The temperature for the next cook, within the limits of the selected cooking mode.
- **Cooking time**
  - **Description**: The time for the next cook in minutes, within the limits of the selected cooking mode.

#### Selects

- **Cooking mode**
  - **Description**: The mode for the next cook, such as Air fry, Bake, or Roast. The list depends on the air fryer.
  - **Remarks**: Choosing a cooking mode sets the temperature and time to the defaults of that mode, as in the VeSync app. The values are kept in Home Assistant until you send them. Changing them does not change the running cook.

#### Sensors

- **Active basket**
  - **Description**: The basket that is in use. The value is unknown when the air fryer is idle.
  - **Values**: Basket 1, Basket 2, Both baskets, GrandZone
  - **Available for**: Air fryers with two baskets.
  - **Remarks**: GrandZone is the single large basket you get on the Twinfry when you remove the divider. While GrandZone is cooking, the **Basket 1** sensors show its status, temperature, and time.
- **Cooking status**
  - **Description**: The current state of the air fryer.
  - **Values**: Appointing, Cooking, Cooking finished, Cooking stopped, Drawer pulled out, Hold, Preheating, Preheating finished, Preheating stopped, Ready, Standby
- **Current temperature**
  - **Description**: The current temperature inside the air fryer. The value is unknown when the air fryer is off.
  - **Remarks**: The Dual Blaze TwinFry 10-liter air fryer does not report its current temperature. Its **Current temperature** sensors remain unknown, even while cooking. Use **Cooking set temperature** to see the target temperature.
- **Cooking set temperature**
  - **Description**: The target cooking temperature.
- **Cooking set time**
  - **Description**: The cooking time that is set for the current program.
- **Cooking end**
  - **Description**: The time when the current program finishes, preheating included. The value is unknown while cooking is paused or stopped.
- **Preheating set time**
  - **Description**: The preheating time that is set for the current program.
  - **Available for**: Smart 3.7 and 5.8 Qt. Air Fryer and TurboBlaze 6 Qt. Air Fryer.

### Air purifiers

Each air purifier is added as a device with the following entities.

#### Fan

- **Fan**
  - **Description**: Turns the air purifier on or off, and sets the fan speed and preset mode. When you set a speed, the air purifier switches to manual mode.
  - **Preset modes**: Depending on the model, Auto, Pet, Sleep, and Turbo.
  - **Remarks**: The fan entity also has the following attributes, if the device reports them: `mode`, `active_time`, `display_status`, `child_lock`, and `night_light`.

#### Binary sensors

- **Ambient light**
  - **Description**: Shows whether the room is lit or dark. The value is unknown while light detection is off or when the reading is not recognized.
  - **Available for**: Vital 200S and EverestAir.

#### Buttons

- **Reset filter**
  - **Description**: Resets the filter lifetime to 100%. Press it after you replace the filter.
  - **Available for**: Core 200S.

#### Selects

- **Auto mode preference**
  - **Description**: Sets how the air purifier behaves in auto mode.
  - **Options**: Default, Efficient, Quiet
  - **Available for**: Core series, Vital series, EverestAir, and Sprout Air.
- **Night light level**
  - **Description**: Sets the brightness of the night light.
  - **Options**: Off, Dim, On
  - **Available for**: Core 200S and Sprout Air.

#### Sensors

- **Filter lifetime**
  - **Description**: The remaining filter lifetime, as a percentage.
  - **Available for**: Air purifiers that report this value.
- **Air quality**
  - **Description**: The current air quality level.
  - **Values**: Excellent, Good, Moderate, Poor
  - **Available for**: Air purifiers with an air quality sensor.
- **PM1**, **PM2.5**, and **PM10**
  - **Description**: The current particulate matter concentration in µg/m³.
  - **Available for**: Air purifiers that measure these values. PM1 and PM10 are available on models such as the EverestAir and Sprout Air.
- **Carbon dioxide**
  - **Description**: The current carbon dioxide level in ppm.
  - **Available for**: Sprout Air.
- **Volatile organic compounds**
  - **Description**: The current volatile organic compounds level.
  - **Available for**: Sprout Air.

#### Switches

- **Display**
  - **Description**: Turns the display on or off.
  - **Available for**: Air purifiers that report their display status.
- **Child lock**
  - **Description**: Locks or unlocks the buttons on the device.
  - **Available for**: Air purifiers that report their child lock status.
- **Light detection**
  - **Description**: When turned on, the air purifier responds to the light level in the room.
  - **Available for**: Vital 200S and EverestAir.

### Fans

Each fan is added as a device with the following entities.

#### Fan

- **Fan**
  - **Description**: Turns the fan on or off, and sets the fan speed, preset mode, and oscillation. When you set a speed, the fan switches to normal mode.
  - **Preset modes**: Depending on the model, Auto, Eco, Normal, Sleep, and Turbo.
  - **Remarks**: On the Pedestal Fan, turning oscillation on or off controls both horizontal and vertical oscillation.

#### Sensors

- **Temperature**
  - **Description**: The current room temperature.
  - **Available for**: Pedestal Fan.

#### Switches

- **Display**
  - **Description**: Turns the display on or off.
  - **Available for**: Fans that report their display status.
- **Child lock**
  - **Description**: Locks or unlocks the buttons on the device.
  - **Available for**: Fans that report their child lock status.
- **Mute**
  - **Description**: Mutes the sounds the device makes.
  - **Available for**: Classic 42-Inch Tower Fan.

### Humidifiers

Each humidifier is added as a device with the following entities.

#### Humidifier

- **Humidifier**
  - **Description**: Turns the humidifier on or off, and sets the target humidity and mode. When you select the sleep mode, the display also turns off.
  - **Modes**: Depending on the model, Auto, Humidity, Normal, and Sleep.

#### Binary sensors

- **Low water**
  - **Description**: Shows whether the water tank needs to be refilled.
- **Water tank lifted**
  - **Description**: Shows whether the water tank is removed from the base.
  - **Available for**: Humidifiers that report this value.
- **Drying**
  - **Description**: Shows whether the humidifier is drying its wick.
  - **Available for**: Humidifiers that support drying mode.

#### Lights

- **Night light**
  - **Description**: Turns the color night light on or off, and sets its brightness and color. You can control the night light while mist output is off.
  - **Available for**: OasisMist 4.5L (LUH-O451S-WEU).

#### Numbers

- **Mist level**
  - **Description**: Sets the mist level. The range depends on the model.
  - **Remarks**: The device only uses this value in manual mode.
- **Warm mist level**
  - **Description**: Sets the warm mist level. Set it to 0 to turn warm mist off.
  - **Available for**: LV600S and OasisMist 4.5L.

#### Selects

- **Night light level**
  - **Description**: Sets the brightness of the night light.
  - **Options**: Off, Dim, Bright
  - **Available for**: Classic 300S, OasisMist 1000S (LUH-M101S-WEUR), and Sprout Humidifier.

#### Sensors

- **Humidity**
  - **Description**: The current humidity, as a percentage.
- **Temperature**
  - **Description**: The current room temperature.
  - **Available for**: Humidifiers that measure this value, such as the Superior 6000S.
- **Filter lifetime**
  - **Description**: The remaining filter lifetime, as a percentage.
  - **Available for**: Humidifiers that report this value.
- **HEPA filter lifetime**
  - **Description**: The remaining HEPA filter lifetime, as a percentage.
  - **Available for**: Humidifiers with a HEPA filter that report this value.
- **Drying end time**
  - **Description**: The time when the current wick drying cycle finishes. The value is unknown when the humidifier isn't drying.
  - **Available for**: Humidifiers that support drying mode.

#### Switches

- **Display**
  - **Description**: Turns the display on or off.
  - **Available for**: Humidifiers that report their display status.
- **Child lock**
  - **Description**: Locks or unlocks the buttons on the device.
  - **Available for**: Humidifiers that report their child lock status.
- **Auto Off**
  - **Description**: When turned on, the humidifier stops when it reaches the target humidity and starts again when the humidity drops below the target.
  - **Available for**: Humidifiers that report this setting.
- **Enable drying mode while power is off**
  - **Description**: When turned on, the humidifier runs its drying mode after you turn it off, to dry the inside of the device.
  - **Available for**: Humidifiers that support drying mode.

### Lights and wall switches

- **Light**
  - **Description**: Turns the light on or off and sets the brightness. On the Cool-to-Warm White Bulb and the Valceno WiFi Bulb, you can also set the color temperature.
  - **Available for**: All bulbs and the Dimmer Switch.
- **Switch**
  - **Description**: Turns the connected light on or off.
  - **Available for**: Light Switch and 3-Way Light Switch.

### Outlets

Each outlet is added as a device with the following entities.

#### Selects

- **Night light level**
  - **Description**: Sets the night light mode.
  - **Options**: Off, On, Auto
  - **Available for**: 15A WiFi Outlet.

#### Sensors

The power and energy sensors are created for all outlets.
They only show values on outlets with energy monitoring.
You can use the energy sensors in the [energy dashboard](/docs/energy/).

- **Current power**
  - **Description**: The current power use in W.
- **Current voltage**
  - **Description**: The current voltage in V.
- **Energy use today**
  - **Description**: The energy used today in kWh.
- **Energy use weekly**
  - **Description**: The energy used this week in kWh, starting on Monday.
- **Energy use monthly**
  - **Description**: The energy used this month in kWh, starting on the first day of the month.
- **Energy use yearly**
  - **Description**: The energy used this year in kWh, starting on January 1.

#### Switches

- **Switch**
  - **Description**: Turns the outlet on or off.

### Firmware updates

- **Firmware**
  - **Description**: Shows the installed firmware version and whether a newer version is available. To install an update, use the VeSync app.
  - **Available for**: All devices.

{% include integrations/actions.md %}

## Data updates

The integration {% term polling polls %} the VeSync cloud every 60 seconds.
Weekly, monthly, and yearly outlet energy use is fetched every 6 hours, and firmware information is checked when the integration starts and then every 24 hours.
New devices added to your VeSync account are picked up once an hour and added to Home Assistant automatically.
Devices removed from your account are removed from Home Assistant during the same hourly check. If the VeSync cloud returns an empty device list, no devices are removed.

## Known limitations

- Two-factor authentication isn't supported. Turn it off for your VeSync account before you set up the integration.
- The Multicolor Bulb (ESL100MC) only supports brightness, and the Valceno WiFi Bulb (XYD0001) only supports brightness and color temperature. Color control isn't available for either.
- The 10A WiFi Outlet (ESW10) has no energy monitoring.
- The WYLDR Smart Plug (WYLDR16A1081) has no energy history, so its weekly, monthly, and yearly energy sensors don't show values.
- The night light of the OasisMist 4.5L can't be dimmed below 40% brightness.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
