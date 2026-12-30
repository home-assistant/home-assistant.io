---
description: Instructions on setting up Škoda within Home Assistant.
ha_release: '2026.11'
ha_domain: skoda
related:
  - url: https://public.api.connect.skoda-auto.cz/docs
    title: Škoda public API documentation
---

The **Škoda** {% term integration %} lets you monitor your [Škoda](https://www.skoda-auto.com) vehicle and control some of its functions in Home Assistant. It retrieves vehicle information from Škoda Connect through the official Škoda B2C public API.

## Use cases

### Monitor vehicle status

Keep an eye on the mileage, fuel or battery level, and estimated driving range. Use this information in dashboards and automations, or track how the car is used over time.

### Monitor and control charging

Track the battery's state of charge, electric range, charging power, charging state, and estimated time until fully charged. Get notified when charging starts, finishes, is unexpectedly interrupted, or fails with an error.

Start or stop charging from Home Assistant, for example to charge only when electricity is cheap. You can also change the charge limit, for example to charge to 100 % only before a long trip, or limit the AC charging current. The integration cannot schedule charging.

### Control climate and monitor auxiliary heating

See the target cabin temperature and, while climate control is active, the estimated time when the target temperature will be reached. For supported vehicles, you can also monitor the auxiliary heating mode and its estimated completion time.

Start or stop the air conditioning and change the target temperature, for example to heat or cool the car before you leave. For supported vehicles, you can also start or stop active ventilation. The integration cannot start or stop auxiliary heating. The target temperature is not available for some combustion vehicles.

## Supported vehicles

- Vehicles available through **Škoda Connect** and the [Škoda public API](https://public.api.connect.skoda-auto.cz/docs).

{% important %}
The available entities depend on the vehicle's model, powertrain, equipment, and active Škoda Connect services. For example, fuel sensors are available only for combustion-engine and hybrid vehicles, while charging sensors are available only for vehicles that support charging.

Activate Škoda Connect in the [MyŠkoda app](https://go.skoda.eu/myskoda) before setting up the integration. When a Škoda Connect service expires, entities associated with that service are no longer available. You can renew services in the [Škoda Connect Shop](https://shop.skoda-connect.com/).
{% endimportant %}

## Prerequisites

1. Make sure Škoda Connect is active and at least one vehicle is registered in your account.
2. In the [MyŠkoda app](https://go.skoda.eu/api-keys), go to **Profile** > **Smart Home** and generate an API key for the vehicle you want to add. Copy the key when it is displayed because you cannot view it again later.
3. Find the vehicle's 17-character **Vehicle Identification Number (VIN)**. It is available in the MyŠkoda app, in the vehicle registration documents, and on the vehicle itself.

{% note %}
API keys are issued per vehicle. If you want to add more than one vehicle, generate a separate API key for each one.
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Vehicle VIN (17 characters):
  description: "The 17-character Vehicle Identification Number (VIN) of your vehicle."
API key:
  description: "The API key generated in the MyŠkoda app under **Profile** > **Smart Home**."
{% endconfiguration_basic %}

## Supported functionality

The **Škoda** integration provides the following entities. The available entities depend on the vehicle's equipment and powertrain.

### Binary sensors

- **Lock**: Whether the vehicle is unlocked.
- **Doors**: Whether any door is open.
- **Windows**: Whether any window is open.
- **Sunroof**: Whether the sunroof is open, for vehicles with a sunroof.
- **Trunk**: Whether the trunk is open.
- **Hood**: Whether the hood is open.
- **Lights**: Whether the lights are on.
- **Charging cable**: Whether the charging cable is plugged in, for vehicles that support charging.
- **Charging cable lock**: Whether the charging cable is unlocked, for vehicles that support charging. It can also show as unlocked when no cable is plugged in. Disabled by default.
- **Air conditioning**: Whether the air conditioning is running.
- **Auxiliary heating**: Whether the auxiliary heating is running, for equipped vehicles.
- **Moving**: Whether the vehicle is moving, for vehicles that report their parking position.
- **Front window heating** and **Rear window heating**: Whether the electric window heating is running. Not created if the vehicle reports that it doesn't have it.
- **Battery care mode**: Whether battery care is turned on, for vehicles that support charging. Not created if the vehicle reports its charging settings without it.

### Climate

- **Air conditioning**: Starts or stops the air conditioning and sets the target cabin temperature, from 16 to 30 °C in steps of 0.5 °C, for vehicles that support remote climate control. Shows whether the vehicle is heating, cooling, or ventilating.

The air conditioning is allowed to run on the vehicle's battery when the vehicle is not plugged in. If you change the target temperature while the air conditioning is off, the new temperature is used the next time you start it. If no target temperature is known, the vehicle uses its own setting.

### Device tracker

- **Parking position**: Where the vehicle is parked. The device tracker is named after the vehicle and uses the render image of the vehicle as its picture. While the vehicle is driving, the location is unknown. To see whether the vehicle is moving, use the **Moving** binary sensor.

### Numbers

Numbers are only created for settings the vehicle supports changing remotely.

- **Charge limit**: The battery level at which charging stops, from 50 to 100 % in steps of 10 %, for vehicles that support charging.

The vehicle applies a new value with a short delay. After you change it, the number shows the requested value until the next data update reports the actual value.

### Selects

Selects are only created for settings the vehicle supports changing remotely.

- **Maximum charging current**: The maximum AC charging current: 5, 10, 13, or 32 A, for vehicles that support charging and accept a maximum charging current in amperes. Vehicles that accept this setting don't get the **Reduced charging current** switch.

The vehicle applies a new value with a short delay. After you change it, the select shows the requested value until the next data update reports the actual value.

### Sensors

- **Mileage**: Total distance driven, from the odometer.
- **Fuel level**: Current fuel level in %, for vehicles with a combustion or hybrid engine.
- **Battery state of charge**: Current battery charge level in %, for vehicles with a battery (BEV or PHEV).
- **Total range**: Combined estimated range across all engines.
- **Electric range**: Estimated electric-only range, for vehicles with a battery (BEV or PHEV).
- **Air conditioning remaining time**: Estimated time when the target cabin temperature will be reached, while climate control is active.
- **Charging power**: Current charging power, while the vehicle is actively charging.
- **Charging state**: `charging`, `connect_cable`, `ready_for_charging`, `conserving`, `discharging`, `charging_interrupted`, or `charging_error`. `charging_error` means the vehicle reports a charging error while the cable is still connected, for example when a phase of the charging station is switched off.
- **Time to full charge**: Estimated time when the battery will reach the charge limit, while charging.
- **Charge type**: `ac`, `dc`, `off`, or `not_charging`.
- **Auxiliary heating mode**: The mode the auxiliary heating starts in (heating or ventilation), for equipped vehicles. It doesn't show whether the auxiliary heating is running.
- **Auxiliary heating remaining duration**: Estimated time when auxiliary heating will finish, while active.
- **Target cabin temperature**: The cabin temperature configured on the vehicle/MyŠkoda app for Climate Control/Auxiliary Air Conditioning (where supported).

### Diagnostic sensors

- **Registration plate**: The vehicle's registration plate, if set in MyŠkoda.
- **Last vehicle status report**: When the vehicle captured its reported status, such as the state of its lock, doors, windows, and trunk.
- **Last charging report**: When the vehicle captured the reported charging data, for vehicles that support charging. Disabled by default.
- **Last air conditioning report**: When the vehicle captured the reported air conditioning data, for vehicles that support remote climate control. Disabled by default.

### Switches

Switches are only created for commands the vehicle supports remotely.

- **Charging**: Starts or stops charging. On while the vehicle is charging. Charging can only start while the charging cable is connected.
- **Active ventilation**: Starts or stops active ventilation, for supported vehicles. On while the vehicle reports ventilation or preheating.
- **Reduced charging current**: Sets the AC charging current to reduced when on, or to maximum when off, for vehicles that support charging and accept a reduced or maximum charging current. Vehicles that accept this setting don't get the **Maximum charging current** select.

Each vehicle accepts only one of the two ways to set the charging current, and reports which one in its supported operations. Home Assistant creates the matching entity. If the vehicle doesn't report which one it accepts, neither entity is created. Both are configuration entities, so they are listed under **Configuration** on the device page.

The vehicle applies a command with a short delay. After you switch it, the switch shows the requested state until the next data update reports the actual state.

{% include integrations/actions.md %}

## Showing the vehicle render on a dashboard

The device tracker uses the render image of the vehicle as its picture, for example on the map. To show the full render image on a dashboard:

1. Add a [picture entity card](/dashboards/picture-entity/) to your dashboard.
2. For **Entity**, select the device tracker of your vehicle.
3. Turn on **Show entity picture**.

## Škoda automation examples

Use the Škoda sensors to keep an eye on your vehicle. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when charging is interrupted

Send a notification if charging unexpectedly stops before the vehicle is fully charged.

- **Trigger**: State changed
  - **Entity**: Your vehicle Charging state (`sensor.your_vehicle_charging_state`)
  - **To**: Charging interrupted
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `🚘 Škoda`
  - **Message**: `Charging was interrupted.`

{% details "YAML example for a notification when charging is interrupted" %}

Replace the entity IDs with the ones of your vehicle's Charging state sensor and notification device.

{% example %}
automation: |
  alias: "Notify me if charging is interrupted"
  triggers:
    - trigger: state
      entity_id: sensor.your_vehicle_charging_state
      to: "charging_interrupted"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "🚘 Škoda"
        message: "Charging was interrupted."
{% endexample %}

{% enddetails %}

## Data updates

The **Škoda** integration {% term polling polls %} the current vehicle status every 5 minutes.

The data can be older than the last update, because it is the data the vehicle last reported. The **Last vehicle status report**, **Last charging report**, and **Last air conditioning report** sensors show when the vehicle captured it. If the vehicle does not report a valid time, the sensor shows as unknown. These sensors do not reflect commands: after you send one, an entity can show the requested value before the vehicle reports it.

The Škoda public API enforces a rate limit per Vehicle Identification Number (VIN). If the limit is reached, the integration waits before attempting to retrieve data again.

## Known limitations

- The integration can start and stop charging, active ventilation, and the air conditioning, and change the charge limit, the AC charging current, and the target cabin temperature. It cannot schedule charging, lock or unlock the vehicle, or control auxiliary heating, window heating, or battery care.
- Available sensors depend on the vehicle's model, powertrain, equipment, and the validity of Škoda Connect licenses.

## Troubleshooting

### Entities become unavailable, or setup fails with a rate-limit error

The Škoda public API enforces a rate limit per Vehicle Identification Number (VIN). If you reach it, wait until the rate-limit window resets. An existing integration entry retries automatically. If the error occurs while adding the integration, submit the configuration form again after the limit resets.

### Re-authentication

If the API key expires or is revoked, the integration can no longer retrieve data from the vehicle, and Home Assistant asks you to reauthenticate:

1. Generate a new API key in the MyŠkoda app under **Profile** > **Smart Home**, or through the [Škoda API key portal](https://go.skoda.eu/api-keys).
2. Go to {% my integrations title="**Settings** > **Devices & services**" %} and open the Škoda entry that asks you to reauthenticate.
3. Enter the new API key.

Home Assistant checks the new key against the vehicle and reloads the integration. You do not need to remove and re-add the vehicle.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After removing the integration, you can optionally revoke the associated API key in the MyŠkoda app or via the [web portal](https://go.skoda.eu/api-keys) if you no longer need it.
