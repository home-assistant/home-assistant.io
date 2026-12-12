---
title: Solyx Energy Cloud
description: Instructions on how to monitor and control your Solyx Energy Nymo devices in Home Assistant.
ha_release: 2026.11
ha_categories:
  - energy.meters_monitoring
  - energy.solar_batteries
ha_platforms:
  - select
  - sensor
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@MartinaeyNL'
ha_domain: solyx_energy_cloud
ha_integration_type: hub
related:
  - url: https://www.solyxenergy.nl
    title: Solyx Energy website
  - url: https://www.solyxenergy.nl/faq/
    title: Frequently asked questions
  - url: https://www.solyxenergy.nl/contact/
    title: Ask a question or report device issues
  - url: https://github.com/home-assistant/core/issues?q=label%3A%22integration%3A+solyx_energy_cloud%22
    title: Issues list for the Solyx Energy Cloud integration
---

The **Solyx Energy Cloud** {% term integration %} is used to integrate with Nymo Connect devices from [Solyx Energy](https://www.solyxenergy.nl).
The Nymo controls an electric boiler with exactly the amount of solar energy that would otherwise be fed back into the grid.
It allows households to store their surplus solar power and minimize feed-in, without huge investments.

## Supported devices

The following devices are known to be supported by the integration:

- Nymo Connect

## Unsupported devices

The following devices are not supported by the integration:

- Nymo models without internet capabilities.
- Any Nymo device distributed before September 2026.

## Prerequisites

1. Open the app store on your Android or iOS device, and install the **Solyx Energy** app.
2. Create an account, and log into the app.
3. Press **Add new device**, and follow the instructions to set up your Nymo if you have not done so yet.
4. Go to the home screen and select the Nymo you have added. Go to the **Settings** tab.
5. Scroll down to the **External control** section, and flip the switch to enable it.
6. Make sure **Cloud control** is selected, as this integration needs an internet connection to work.
7. Copy the Client ID and Client Secret, and use them when adding the integration in Home Assistant.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Client ID:
    description: "The Client ID of your Solyx Energy account. You can find it under the **Settings tab** of a device in the Solyx Energy app."
Client Secret:
    description: "The Client Secret of your Solyx Energy account. You can find it under the **Settings tab** of a device in the Solyx Energy app."
{% endconfiguration_basic %}

## Supported functionality

The **Solyx Energy Cloud** integration provides the following entities.

### Sensors

- **Boiler current**
  - **Description**: Measures the electrical current drawn by the boiler in amperes (A).

- **Boiler power**
  - **Description**: Measures the boiler's electrical power consumption in watts (W).

- **Boiler voltage**
  - **Description**: Measures the electrical voltage supplied to the boiler in volts (V).

- **Days since maximum temperature**
  - **Description**: Shows how many days have passed since the boiler last reached its maximum temperature.

- **Grid power**
  - **Description**: Measures the power exchanged with the electrical grid in watts (W). This can be a positive or negative value.

- **Days since last legionella prevention**
  - **Description**: Number of days since the boiler last ran its legionella prevention cycle, in days (d).

- **Saved today**
  - **Description**: Shows the amount of energy saved during the current day, in watt-hours (Wh).

- **Saved this week**
  - **Description**: Shows the amount of energy saved during the current week, in kilowatt-hours (kWh).

- **Saved this month**
  - **Description**: Shows the amount of energy saved during the current month, in kilowatt-hours (kWh).

### Selects

- **Operating mode**
  - **Description**: Controls how the Nymo heats the boiler.
  - **Options**:
    - **Normal**: Uses surplus solar energy and pauses heating when there is none.
    - **Direct**: Always heats the boiler.
    - **Muted**: Pauses heating.

## Data updates

The **Solyx Energy Cloud** integration polls data from the device every minute. Since it uses a cloud connection, an internet connection is required for the integration to work.

## Known limitations

The integration uses a cloud connection; therefore, full local control is not possible.

## Troubleshooting

{% details "Invalid authentication" %}

### Symptom: "Invalid authentication"

When you add the integration, the setup form shows the message "Invalid authentication".

#### Description

The **Client ID** or **Client Secret** does not match the credentials shown in the Solyx Energy app.

#### Resolution

1. In the **Solyx Energy** app, select your Nymo and go to the **Settings** tab.
2. Make sure **External control** is enabled using the switch.
3. Make sure **Cloud control** is selected, as this integration needs an internet connection to work.
4. Copy the cloud credentials again one-by-one. Make sure you've copied the full text.
5. Retry the setup in Home Assistant.

{% enddetails %}

{% details "Failed to connect" %}

### Symptom: "Failed to connect"

When you add the integration, the setup form shows the message "Failed to connect".

#### Description

Home Assistant could not retrieve data from the Solyx Energy cloud. A Nymo that was installed recently may not have sent any data yet.

#### Resolution

1. Make sure Home Assistant is connected to the internet.
2. If you added the Nymo to the Solyx Energy app less than 30 minutes ago, wait and try again.

{% enddetails %}

{% details "The integration stopped working" %}

### Symptom: Home Assistant shows a re-authentication prompt

The entities become unavailable and the **Solyx Energy Cloud** integration asks you to re-authenticate.

#### Description

The Client Secret stored in Home Assistant no longer matches the one in the
Solyx Energy app, for example because the connection was reset or a new secret
was generated.

#### Resolution

1. In the **Solyx Energy** app, select your Nymo and go to the **Settings** tab.
2. Make sure **External control** is enabled, and **Cloud control** is selected.
3. Copy the current **Client Secret**. Make sure you've copied the full text.
4. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **Solyx Energy Cloud**.
5. Follow the re-authentication steps and enter the new **Client Secret**.

{% enddetails %}

{% details "The data is not updating" %}

### Symptom: Home Assistant shows different values than the Solyx Energy app

#### Description

The integration retrieves new values from the Solyx Energy cloud once per minute. The app can show slightly more recent values.

#### Resolution

1. Wait a minute and check again.
2. Make sure Home Assistant is connected to the internet.
3. If the values stay the same for a longer period, the credentials may have been rejected. Follow the steps under "the integration stopped working" above.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After deleting the integration, go to the **Solyx Energy** app, and disable **External control** if you no longer need it.
