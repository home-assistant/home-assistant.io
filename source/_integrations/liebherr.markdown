---
description: Instructions on how to integrate Liebherr SmartDevice appliances into Home Assistant.
ha_release: 2026.3
ha_domain: liebherr
related:
  - url: https://home.liebherr.com/
    title: Liebherr
  - url: https://www.liebherr.com/en-us/refrigerators-freezers/smartdevice-3033395
    title: Liebherr SmartDevice appliances
  - url: https://developer.liebherr.com/apis/smartdevice-homeapi/
    title: Liebherr SmartDevice HomeAPI
---

The **Liebherr** {% term integration %} allows you to control and monitor [Liebherr](https://home.liebherr.com/) SmartDevice refrigerators and freezers via the cloud-based [SmartDevice HomeAPI](https://developer.liebherr.com/apis/smartdevice-homeapi/). With this integration, you can monitor temperatures, adjust cooling settings, and create automations to alert you when temperatures exceed safe food storage thresholds.

Use case: Monitor food storage temperatures, send alerts when thresholds are exceeded, optimize energy consumption, and automatically adjust cooling settings when you're away from home.

## Supported devices

The following appliances are supported by the integration:

- Liebherr SmartDevice refrigerators and freezers with Wi-Fi connectivity

## Prerequisites

Before setting up the integration, you need to obtain an API key from the Liebherr SmartDevice app:

1. Connect your appliance: Download the [SmartDevice app](https://smartdevice.onelink.me/OrY5/8neax8lp) and connect your Liebherr appliance to your home WiFi network. Follow the [setup instructions](https://go.liebherr.com/cb2ct1) to complete the initial configuration.

2. Get your API key:
   - Open the SmartDevice app.
   - Go to **Settings**.
   - Select **Become a beta tester**.
   - Activate the **Beta testing HomeAPI**.
   - Select **Generate new key**.
   - Copy the API key. The API key can only be copied once from the app.

3. Verify connectivity: Only appliances that are connected to the internet via the SmartDevice app can be accessed through the HomeAPI. Appliances that are only registered but not actively connected will not appear in Home Assistant.

{% include integrations/config_flow.md %}

The integration can be automatically discovered when your appliances are on the same network. If automatic discovery does not work, you can manually add the integration.

{% configuration_basic %}
API key:
    description: "The API key from the Liebherr SmartDevice app (**Settings** > **Become a beta tester**). Note: The API key can only be copied once from the app."
{% endconfiguration_basic %}

{% details "Changing the temperature unit" %}

The temperature unit displayed in Home Assistant is controlled by your Home Assistant system settings, not by the integration or the appliance settings.

To change between Celsius and Fahrenheit:

1. Go to {% my general title="**Settings** > **System** > **General**" %}.
2. Under **Unit system**, select either:
   - **Metric** for Celsius (°C)
   - **Imperial** for Fahrenheit (°F)
3. The temperature entities will automatically update to display in your chosen unit.

The Liebherr appliances operate based on the temperature unit selected on the device itself. Home Assistant displays temperatures in the unit system you configure in your Home Assistant settings, automatically converting between Celsius and Fahrenheit as needed.

{% enddetails %}

## Supported functionality

The **Liebherr** integration provides temperature monitoring, setpoint control, door control (AutoDoor), presentation lighting, and special feature management for refrigerator and freezer zones in your SmartDevice appliances.

### Covers

The integration creates cover entities for appliances equipped with an AutoDoor feature. The AutoDoor allows you to open and close the appliance door remotely.

- **AutoDoor**: Controls the automatic door. Supports opening and closing the door.

For appliances with multiple cooling zones, a separate cover entity is created for each zone that has an AutoDoor:

- **Top zone AutoDoor**: Controls the automatic door for the uppermost compartment.
- **Middle zone AutoDoor**: Controls the automatic door for the middle compartment (if present).
- **Bottom zone AutoDoor**: Controls the automatic door for the lowermost compartment (if present).

### Lights

The integration creates light entities for controlling the interior lighting of your appliance.

- **Presentation light**: Controls the presentation light inside the appliance with 5 brightness levels. The light can be turned on, off, or dimmed to any of the available intensity levels.

### Numbers

The integration creates number entities for controlling the setpoint temperature of each cooling zone.

- **Setpoint**: The target temperature for the cooling zone. Adjust this value to change the desired temperature.

The temperature range and unit depend on your appliance's capabilities and settings.

For appliances with multiple cooling zones (like a fridge-freezer combination), a separate number entity is created for each zone:

- **Top zone setpoint**: Target temperature for the uppermost compartment
- **Middle zone setpoint**: Target temperature for the middle compartment (if present)
- **Bottom zone setpoint**: Target temperature for the lowermost compartment (if present)

### Sensors

The integration creates temperature sensors for each cooling zone in your appliance.

- **Zone temperature**: The current temperature measured inside the cooling zone.

For appliances with multiple cooling zones (like a fridge-freezer combination), a separate sensor is created for each zone:

- **Top zone**: The uppermost cooling compartment
- **Middle zone**: The middle compartment (if present)
- **Bottom zone**: The lowermost cooling compartment (if present)

### Selects

The integration creates select entities for special features available on your appliance. Not all selects may be available depending on your appliance model and its capabilities. For appliances with multiple cooling zones, a separate select entity is created for each zone.

- **IceMaker**: Controls the automatic ice maker. Options are Off, On, and MaxIce (if supported by the appliance). MaxIce temporarily increases ice production for occasions when you need more ice.
- **HydroBreeze**: Controls the HydroBreeze misting system that keeps fruits and vegetables fresh by periodically spraying a fine mist. Options are Off, Low, Medium, and High.
- **BioFresh-Plus**: Controls the BioFresh-Plus compartment temperature setting. Options represent temperature combinations for the two BioFresh-Plus drawers (for example 0|0, 0|-2, -2|-2, -2|0), allowing you to optimize storage conditions for different types of fresh food.

### Switches

The integration creates switch entities for special operating modes available on your appliance. Not all switches may be available depending on your appliance model and its capabilities.

#### Zone-based switches

These switches apply to individual cooling zones. For appliances with multiple zones, a separate switch is created for each zone:

- **SuperCool**: Rapidly lowers the refrigerator compartment temperature to +2°C for up to 12 hours. Designed to quickly cool large amounts of newly stored food or drinks, preventing the interior temperature from rising and ensuring optimal food preservation.
- **SuperFrost**: Quickly lowers the freezer temperature to -32°C (-26°F), creating cold reserves for vitamin-preserving freezing. The function automatically returns to normal mode once the freezing process is complete, after 65 hours at the most, helping to save electricity.

#### Device-wide switches

These switches apply to the entire appliance:

- **PartyMode**: A 24-hour convenience setting that prepares the appliance for entertaining by maximizing cooling performance. It automatically activates SuperCool for rapid chilling of drinks and SuperFrost for freezing food, while boosting ice production if available.
- **NightMode**: Optimizes kitchen tranquility by silencing all appliance sounds, halting the IceMaker, and dimming interior LED lighting to a soft glow.

## Liebherr automation examples

Use the Liebherr switches to change the settings of your appliance on a schedule. You can import this example as a blueprint, or create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Night mode schedule

Turn on night mode at bedtime and turn it off in the morning for quieter overnight operation.

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/liebherr-night-mode-schedule/997705" %}
<!-- markdownlint-enable MD034 -->

- **Trigger**: Time
  - **At time**: `22:00`
  - **Trigger ID**: `night_mode_on`
- **Trigger**: Time
  - **At time**: `07:00`
  - **Trigger ID**: `night_mode_off`
- **Action**: Choose
  - **Option 1**: Triggered by `night_mode_on`, then Turn on switch, with the target My fridge NightMode (`switch.my_fridge_night_mode`)
  - **Option 2**: Triggered by `night_mode_off`, then Turn off switch, with the target My fridge NightMode (`switch.my_fridge_night_mode`)

{% details "YAML example for a night mode schedule" %}

Replace the entity ID with the one of your appliance.

{% example %}
automation: |
  alias: "Liebherr night mode schedule"
  triggers:
    - trigger: time
      at: "22:00:00"
      id: night_mode_on
    - trigger: time
      at: "07:00:00"
      id: night_mode_off
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: night_mode_on
          sequence:
            - action: switch.turn_on
              target:
                entity_id: switch.my_fridge_night_mode
        - conditions:
            - condition: trigger
              id: night_mode_off
          sequence:
            - action: switch.turn_off
              target:
                entity_id: switch.my_fridge_night_mode
{% endexample %}

{% enddetails %}

## Data updates

The **Liebherr** integration refreshes the appliance list every 5 minutes to discover added or removed appliances. Appliance state updates, such as temperatures and operating modes, arrive independently in real time from the SmartDevice HomeAPI cloud service.

## Known limitations

- Cloud dependency: The integration requires internet connectivity to communicate with the Liebherr SmartDevice HomeAPI cloud service. If your internet connection is down, you won't be able to control your appliances through Home Assistant.
- Beta API: The SmartDevice HomeAPI is currently in beta. Features and functionality may change as Liebherr continues to develop the API.
- API key limitations: The API key can only be copied once from the SmartDevice app. If you lose it, you'll need to generate a new one.
- Connected devices only: Only appliances that are actively connected to the internet via Wi-Fi appear in Home Assistant. Registered but disconnected appliances are not accessible.

## Troubleshooting

{% details "Connection error during setup" %}

**Symptom:** Configuration flow shows a connection error

When trying to set up the integration, Home Assistant cannot establish a connection to the Liebherr SmartDevice HomeAPI cloud service.

To resolve this issue, try the following steps:

1. Check internet connectivity:
   - Ensure your Home Assistant instance has an active internet connection.
   - Verify that you can access `https://home-api.smartdevice.liebherr.com` from your network.

2. Verify the API key:
   - Double-check that you copied the complete API key from the SmartDevice app.
   - Ensure there are no extra spaces or characters.

3. Check the API status:
   - The SmartDevice HomeAPI is a beta service and may occasionally be unavailable.
   - Wait a few minutes and try again.

4. Regenerate the API key (if needed):
   - If you suspect the API key is invalid, generate a new one in the SmartDevice app (**Settings** > **Become a beta tester** > **Generate new key**).

{% enddetails %}

{% details "Invalid or expired API key" %}

**Symptom:** "Invalid authentication" error during setup, or integration shows "Requires reconfiguration" status

The API key is incorrect, expired, or was regenerated in the SmartDevice app. This can also happen if there was a service-side change that invalidated your credentials.

To resolve this issue, generate a new API key and update the integration:

1. In the SmartDevice app, go to **Settings** > **Become a beta tester** > **Generate new key**.
2. Copy the new API key immediately (you can only copy it once).
3. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
4. Find the **Liebherr** integration and select **Reconfigure**.
5. Enter the new API key and select **Submit**.

{% note %}
Generating a new API key in the SmartDevice app will invalidate your previous key. Make sure to update Home Assistant immediately after generating a new key.
{% endnote %}

{% enddetails %}

{% details "No devices found after setup" %}

**Symptom:** Setup completes but no devices appear

The API key is valid, but no appliances are currently connected to the Liebherr SmartDevice cloud service.

1. Check appliance connectivity:
   - Open the SmartDevice app and verify your appliances are shown as connected (not just registered).
   - Ensure your appliances have an active WiFi connection.

2. Reconnect appliances:
   - If your appliances show as disconnected in the app, reconnect them to your WiFi network.
   - Follow the [setup instructions](https://go.liebherr.com/cb2ct1) to reconnect.

3. Wait for synchronization:
   - After reconnecting appliances, wait a few minutes for them to synchronize with the cloud service.
   - Try setting up the integration again.

{% enddetails %}

{% details "Appliances become unavailable" %}

**Symptom:** Entities show as unavailable

The integration loses connection to the Liebherr cloud service. This can happen due to internet connectivity issues, API service interruptions, or appliance offline status.

1. Check for API rate limiting:
   - If you performed many actions in quick succession, the API may temporarily rate limit your requests.
   - Wait a few minutes for the rate limit to reset, and the appliances should become available again.

2. Check internet connectivity:
   - Ensure your Home Assistant instance has a stable internet connection.
   - Verify your appliances are connected to Wi-Fi and online in the SmartDevice app.

3. Check the API service status:
   - The SmartDevice HomeAPI is a beta service and may occasionally be unavailable.
   - Wait a few minutes for the service to recover.

4. Restart the integration:
   - Go to {% my integrations title="**Settings** > **Devices & services**" %}.
   - Select the **Liebherr** integration.
   - Select the three-dot menu {% icon "mdi:dots-vertical" %} and choose **Reload**.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

After removing the integration, your API key remains active in the SmartDevice app. To revoke access, generate a new API key in the app, which will invalidate the old one.
