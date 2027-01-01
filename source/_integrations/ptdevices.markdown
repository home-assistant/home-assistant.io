---
description: Instructions on how to integrate your PTLevel into Home Assistant.
ha_release: 2026.6
ha_domain: ptdevices
---

The **PTDevices** {% term integration %} allows you to integrate your [PTLevel](https://paremtech.com/wireless-ptlevel/) into Home Assistant.
Use cases include:

- Send notifications for low level or excessive usage.
- Setup Automations to turn off pumps when running low.
- Setup Automations to run appliances after water has been delivered.

## Supported devices

- PTLevel Long Range Wireless
- PTLevel Long Range Wireless - Septic
- PTLevel Long Range Wireless - Deep Well
- PTLevel Wired Wifi
- PTLevel Wired Wifi - Septic
- PTLevel Wired Wifi - Temperature Probe

## Prerequisites

You will need to create a token for your PTDevices account if you haven't done so already. If you have already generated a Token API token, you don't need to generate another one.

1. Log in to your PTDevices account that contains the devices you wish to integrate.
2. Go to the **My Account** page from the left hand side menu or [https://www.ptdevices.com/profile](https://www.ptdevices.com/profile).
3. Go to the **Settings** page from the top menu.
4. At the bottom of this page, select the **Regenerate API Token** button.
5. Copy the generated API token to a safe location. This API token will be used when setting up the PTDevices integration in Home Assistant.

{% include integrations/config_flow.md %}

## Supported functionality

The PTDevices integration provides the following entities.

{% note %}

Some sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) because they provide information that is only useful for particular use cases. You can manually enable them in {% my entities title="**Settings** > **Devices & services** > **Entities**" %}> the sensor entity you want to enable > **Advanced settings** > **Enabled**.

{% endnote %}

### Binary sensors

- **Battery status**:
  - **Description**: Indicates whether the onboard battery is low.
  - **Available for models**: All battery-powered models

- **External power**:
  - **Description**: Indicates whether external power is present.
  - **Available for models**: All externally-powered models

### Sensors

- **Level depth**:
  - **Description**: The depth of the remaining fluid.
  - **Available for models**: All
  - **Unit**: Meters
- **Level percent**:
  - **Description**: The remaining level in percent.
  - **Available for models**: All
  - **Unit**: %
- **Level volume**:
  - **Description**: The volume of remaining fluid.
  - **Available for models**: All
  - **Unit**: Liters
- **Probe temperature**:
  - **Description**: The current temperature measured by the external temperature probe.
  - **Available for models**: PTLevel Wired Wifi With Temperature Probe
  - **Unit**: °C
- **Status**:
  - **Description**: The current status of the device. For example, **Working** or **Not connected**.
  - **Available for models**: All
- **Battery voltage**:
  - **Description**: The current voltage reading of the onboard batteries.
  - **Available for models**: All battery powered models
  - **Remarks**: Disabled by default.
  - **Unit**: Volts
- **Wi-Fi signal strength**:
  - **Description**: The signal strength of the WiFi at the receiver/WiFI device.
  - **Available for models**: All
  - **Remarks**: Disabled by default.
  - **Unit**: dBm
- **LoRa signal strength**:
  - **Description**: The signal strength between the receiver and transmitter.
  - **Available for models**: PTLevel Long Range Wireless Only
  - **Remarks**: Disabled by default.
  - **Unit**: dBm

## PTDevices automation examples

Use the PTDevices sensors to get notified about the level in your tank. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the water level is low

Send a push notification when the level in your tank drops below 15%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your PTDevice Level percent (`sensor.my_ptdevice_level_percent`)
  - **Below**: `15`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Your PTDevice is below 15%`
  - **Message**: `Your PTDevice has dropped below 15%, it's time to order water.`

{% details "YAML example for a low water level notification" %}

Replace the entity IDs with the ones of your PTDevices level sensor and notification device.

{% example %}
automation: |
  alias: "PTDevice low level notification"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_ptdevice_level_percent
      below: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Your PTDevice is below 15%"
        message: >
          Your PTDevice has dropped below 15%, it's time to order water.
{% endexample %}

{% enddetails %}

## Data updates

The integration {% term polling polls %} data from PTDevices every 60 seconds by default.

## Known limitations

- This integration does not allow you to change the settings of the device. You must go to [PTDevices.com](https://ptdevices.com) to change device settings.

## Removing the integration

This integration follows the standard integration removal. No extra steps required.

{% include integrations/remove_device_service.md %}
