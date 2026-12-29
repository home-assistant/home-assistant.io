---
description: Instructions on how to set up the Miele integration within Home Assistant.
ha_release: '2025.5'
ha_domain: miele
---

The **Miele** {% term integration %} allows users to integrate their home appliances using the [official 3rd party API](https://developer.miele.com/).

Miele is known as a manufacturer of premium appliances for cooking, laundry care, and floor care.

## Use cases

- Monitor the multiple sensors of the appliance and trigger automations based on these sensors.
- Monitor the program status of the appliances.
- Control settings on the appliances.

{% note %}
Note that the feature availability depends on the appliance model.
{% endnote %}

## Supported devices

You can find general information about supported devices on the [Miele developer portal](https://developer.miele.com/docs/device-capabilities). The integration supports any Miele appliance connected to a Miele user account. Miele WiFiConn@ct appliances can be connected directly via a Wi-Fi router. Miele Zigbee appliances must use the Miele@home Gateway XGW3000.

The appliance must be connected to the Miele CloudService by using the Miele app.

{% note %}
New generation washer/dryers and new generation vacuum cleaners:
Endpoints for the new generations are not yet available and will be released in the fall of 2025.
{% endnote %}

## Prerequisites

Make sure that you have your username, password, and country available for your Miele account.

To choose which appliances to share, use your own [application credentials](/integrations/application_credentials/).
If you use Home Assistant Link, you can skip this step.

{% details "Getting personal application credentials" %}

If you already have a Miele client ID and client secret, reuse them.
Registering the same email address again invalidates your existing credentials, including any you use with other applications.

1. On the [Miele developer site](https://developer.miele.com/get-involved), enter an application name and your email address.
2. Select **Register** and follow the instructions in the email from Miele.
3. Save your client ID and client secret.
4. [Add the application credentials](/integrations/application_credentials/#manual-setup) for **Miele** in Home Assistant.

{% enddetails %}

{% details "I have manually disabled My Home Assistant" %}

If you don't have [My Home Assistant](/integrations/my) on your installation,
you can use `<HOME_ASSISTANT_URL>/auth/external/callback` as the redirect URI
instead.

The `<HOME_ASSISTANT_URL>` must be the same as used during the configuration/
authentication process.

Internal examples: `http://192.168.0.2:8123/auth/external/callback`, `http://homeassistant.local:8123/auth/external/callback`.

{% enddetails %}

{% include integrations/config_flow.md %}

If you select your own application credentials during setup, you can choose which appliances to share.
Home Assistant Link handles sign-in separately and skips this option.

{% configuration_basic %}
Choose which appliances to share:
  description: "This option is on by default for new connections. On the Miele sign-in page, select the appliances you want Home Assistant to monitor and control. If appliance selection is unavailable in your country, turn off this option to use the legacy sign-in."
{% endconfiguration_basic %}

### Changing which appliances you share

Existing connections keep their sign-in method until you change it.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Miele**.
2. Next to your entry, select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Reconfigure**.
3. If prompted, select your personal application credentials.
4. Turn on **Choose which appliances to share** and submit the form.
5. Sign in to Miele and select all the appliances you want to share.

If you cancel, Home Assistant keeps your previous connection.
Appliances you stop sharing can remain in Home Assistant as unavailable devices.

## Supported functionality

{% note %}

- The entities' availability depends on the appliance type and the generation of the product, and the appliance might not support all the entities for its type. Please refer to the product manual for details on implementation of specific functions.
- Products from professional and semi-professional series are generally not supported due to the limitations in the Miele 3rd party API.
- Some appliances don't report data while they are turned off, so corresponding entities will not appear in the Miele integration after loading until the appliances are turned on.
{% endnote %}

### Binary sensor

{% details "List of binary sensors" %}

- **Operation state**:
  - **Door**: Shows if the door on the appliance is open or closed.
  - **Full remote control**: Shows the state of Full remote control feature on appliances that supports it.
  - **Mobile start**: Shows the state of Mobile start feature on appliances that supports it.
  - **Notification active**: Shows if there is a notification message active on the appliance. The API does not supply any information on the details of the notifications.
  - **Problem**: Shows if there is an error message active on the appliance. The API does not supply any information on the details of the error.
  - **Smart grid**: Shows the state of Smart grid feature on appliances that supports it.
{% enddetails %}

### Button

{% details "List of button entities" %}

Button entities are used to control program progress in washing machines, dryers, dishwashers, robot vacuum cleaners, and others. The exact response to pressing a button can vary slightly between product models, but the result is usually intuitive. The API enables and disables the buttons according to the actual state of the appliance. Most appliances require you to manually activate mobile start or remote control mode.

- **Start**: Starts or resumes a program.
- **Pause**: Pauses a program.
- **Stop**: Stops a program.

{% enddetails %}

### Climate

{% details "List of climate entities" %}

Climate entities are used to control target temperatures in refrigerators, freezers, and wine cabinets. One, two, or three zones can be controlled depending on the capabilities of the appliance.

{% enddetails %}

### Fan

{% details "List of fan entities" %}

- **Fan**: The speed of extraction fans can be monitored and controlled in many models of cooker hoods and combined induction hobs with integrated extraction fans.

{% enddetails %}

### Light

{% details "List of light entities" %}

- **Light**: The light can be turned on and off in many models of ovens, cooker hoods, and wine cabinets.
- **Ambient light**: Some models of cooker hoods have ambient light that can be turned on and off.
{% enddetails %}

### Select

{% details "List of select entities" %}

- **Mode**: Select operating mode for freezers and refrigerators. Available modes vary depending on appliance model.
{% enddetails %}

### Sensor

{% details "List of sensors" %}

- **Operation state**:
  - **Status**: Represents the current operation state of the device. The default entity name is just the appliance type. For example, "Dishwasher".
  - **Program**: Shows the currently active program. On coffee machines, the program sensor also provides an extra state attribute `profile` to distinguish which profile is in use on the machine.
  - **Program phase**: Shows the current phase in the running program.
  - **Program type**: Shows the current program type.
  - **Spin speed**: Shows the spin speed selected for the current washing machine program.
  - **Energy consumption**: Shows the energy consumption during the current program cycle. The value will be reset after finishing the program.
  - **Energy forecast**: Shows the forecast percentage of the maximum energy the program will consume for a given cycle.
  - **Water consumption**: Shows the water consumption during the current program cycle. The value will be reset after finishing the program.
  - **Water forecast**: Shows the forecast percentage of the maximum water the program will consume for a given cycle.
  - **Temperature**: Represents the current temperature in refrigerators, freezers, and ovens. Entities are created for up to 3 zones depending on the device capabilities. For zones 2 and 3, the temperature sensor is dynamically created when the appliance is turned on and a valid value is reported.
  - **Target temperature**: Shows the set target temperature for ovens and washing machines.
  - **Core temperature**: Shows the core temperature of the food in ovens with an appropriate temperature probe. This sensor is dynamically created when the appliance is turned on, a program is started and the temperature probe is connected to the appliance.
  - **Target core temperature**: Shows the set core target temperature for the food in ovens with an appropriate temperature probe. This sensor is dynamically created when the appliance is turned on, a program is started and the core target temperature is set on the device.
  - **Drying step**: Shows the selected drying step on tumble dryers.
  - **Elapsed time**: Shows the number of minutes that the current program has been running.
  - **Remaining time**: Shows the estimated number of minutes remaining in the current program cycle. This value can fluctuate during a program cycle based on load dirtiness or water‑heating time.
  - **Start in**: Shows the number of minutes until a delayed program start, if configured.
  - **Start**: Shows the date and time when the program starts. If you've set a delayed start, it shows when the appliance will actually begin the cycle.
  - **Finish**: Shows the estimated date and time when the program will finish. If you've set a delayed start, it shows when the appliance is expected to complete the cycle, including the delay time.
  - **Plate**: Four to six sensors that show the current state of hob heating plates. The status mimics the display on the actual hob. For example, 0 is off, 5 is approximately 50% power, and "B" is power boost. Plates can only be monitored from Home Assistant, not controlled.
  - **TwinDos level**: Two sensors displaying the remaining level in the detergent containers in applicable washing machines. If the device does not support this sensor, the value is shown as `Unknown`.
  - **Descaling, degreasing, milk pipework cleaning cycles counter**: A set of sensors displaying the total number of cycles that the appliance has run. These sensors are available only for devices that support these maintenance programs (such as coffee machines or ovens with steam addition).
  - **PowerDisk level**: A sensor displaying the remaining level in the detergent container in applicable dishwashers. If the device does not support this sensor, the value is shown as `Unknown`.
  - **Rinse aid level**: A sensor displaying the remaining level in the rinse aid container in dishwashers.
  - **Salt level**: A sensor displaying the remaining level in the salt container in dishwashers.
  - **Grease filter saturation, charcoal filter saturation**: Two sensors displaying the saturation of the grease filter and the charcoal filter in cooker hoods.
{% enddetails %}

### Switch

{% details "List of switch entities" %}

- **Power**: The Power switch has slightly different characteristics depending on the appliance model. For some devices, it works more or less as a traditional power switch, while it behaves like a wake-up/sleep toggle on others. The availability of the switch is controlled by the API, depending on the operational state of the appliance.
- **Supercooling**: The switch controls Supercooling mode for refrigerators.
- **Superfreezing**: The switch controls Superfreezing mode for freezers.
{% enddetails %}

### Vacuum

{% details "List of vacuum entities" %}

- **Robot vacuum cleaner**: Miele robot vacuum cleaners can be monitored and controlled to a limited extent. The device can be started, stopped, and paused. The fan speed can also be set.
{% enddetails %}

{% include integrations/actions.md %}

## Miele automation examples

Use the Miele sensors and actions to get notified about your appliances and start them at the right time. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the appliance finishes its program

Send a notification when the washing machine has finished its program.

- **Trigger**: State changed
  - **Entity**: Washing machine (`sensor.washing_machine`)
  - **To**: Program ended
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The appliance has finished the program.`

{% details "YAML example for a notification when the program ends" %}

Replace the entity IDs with the ones of your appliance status sensor and notification device.

{% example %}
automation: |
  alias: "Notify when program ends"
  triggers:
    - trigger: state
      entity_id: sensor.washing_machine
      to: "program_ended"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The appliance has finished the program."
{% endexample %}

{% enddetails %}

### Automation: Starting the washing machine early in the morning

Set the cottons program and start the washing machine at 04:00. Load your washing machine and manually activate mobile start or remote control mode on the machine first.

- **Trigger**: Time
  - **At time**: `04:00`
- **Action**: Set program
  - **Device**: Washing machine
  - **Program ID**: `1`

{% details "YAML example for starting the washing machine early in the morning" %}

Replace `YOUR_WASHING_MACHINE_DEVICE_ID` with the device ID of your washing machine, and `1` with the ID of the program you want (see [Get programs](/actions/miele.get_programs/)). To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select your washing machine: the device ID is the last part of the page address.

{% example %}
automation: |
  alias: "Wash cottons early in the morning"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: miele.set_program
      data:
        device_id: YOUR_WASHING_MACHINE_DEVICE_ID
        program_id: 1
{% endexample %}

{% enddetails %}

## Data updates

This integration uses server-sent events from the Miele API to receive live updates from the appliances.
When the configuration entry is loaded or after a streaming error (for example after disconnection), the integration will request all data (such as appliance info, available commands, programs, settings, and status) for all appliances.

## Known limitations

- The Miele 3rd party API does not fully match the Miele app. Some programs, options, or settings available in the app may not be accessible or usable via the API.
- This integration supports only one integration entry, as the Miele 3rd party API does not allow for the unique identification of an account.

## Troubleshooting

{% details "Home Assistant asks for a client ID and client secret" %}

If Home Assistant asks for application credentials, follow the [instructions for personal application credentials](#prerequisites).
Enter the client ID and client secret you received from Miele.

{% enddetails %}

{% details "Problem: Unavailable entities for a device" %}

After reloading the Miele integration, the entities related to an appliance that used to be available are no longer available.

Unavailable entities can have multiple causes:

- The appliance is turned off. When it is turned off, the appliance is disconnected and the API does not retrieve information about the appliance.
- The appliance is experiencing a network issue.
- The Miele API is experiencing issues.

To try to solve the above issues, follow these steps:

1. Turn on the appliance and reload the Miele integration.
2. If the appliance is turned on and the issue persists, check the network connection of the appliance and perform a soft reset on the appliance.
3. If the issue persists, check the connection of the appliance with the Miele API by checking it in the Miele app.
   1. Open the Miele app.
   2. Go to the appliance that is experiencing the issue.
   3. Press the cog-wheel to view more information.
4. If everything is correct and the issue persists, contact Miele support.
   - [Miele service and contact](https://www.miele.com/)
   - [Miele developer Help & Support](https://developer.miele.com/docs/frequently-asked-questions)

{% enddetails %}

{% details "Problem: Program or program phase is unknown" %}

The most common cause is that the code presented by the API is unknown to the integration. Details of the missing code can be found in the Home Assistant log or in the diagnostic file. Please open an issue on GitHub with the details from the logs. Please also include information on the program or program phase that was active when the message occurred.

Unknown can also be displayed if the state is reported as unknown by the API, usually caused by a temporary malfunction in the cloud service.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
