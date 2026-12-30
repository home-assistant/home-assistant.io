---
description: Instructions on how to integrate uHoo with Home Assistant
ha_release: 2026.2
ha_domain: uhoo
---

The **uHoo** {% term integration %} lets you integrate [uHoo](https://getuhoo.com) devices into Home Assistant.

## About uHoo

uHoo delivers advanced, real-time indoor air quality monitoring designed to help you understand, manage, and improve the air in your home. By measuring 9 key environmental factors, uHoo provides accurate and science-backed insights that support healthier living and smarter home automation.

What sets uHoo apart is its suite of proprietary health and safety indices that go beyond raw data to show you exactly how your environment affects your well-being, helping you act before problems even start.

- Virus index
- Mold index
- Influenza index

Connecting uHoo with Home Assistant unlocks even more possibilities: create air-quality-based routines, receive instant alerts, track long-term trends, and maintain a safer, more energy-efficient home environment.

With uHoo, you can confidently make better decisions about your indoor air and stay on top of your game every day.

## Supported devices

- [uHoo Smart Air Monitor](https://getuhoo.com/home/smart-air-monitor)
- [uHoo Caeli](https://getuhoo.com/home/caeli)

## Prerequisites

To add the integration, your uHoo device must be on a supported plan.

For owners of uHoo Smart Air Monitor:

- Your account should be on uHoo Premium, otherwise upgrade it via in-app purchase.
- You should create the API key using the [uHoo Premium web dashboard](https://premium.getuhoo.com/login)

For owners of uHoo Caeli:

- Your Caeli should be on either the Stacked or Command plan.
- You should create the API key using the [uHoo Member web dashboard](https://member.getuhoo.com/login)

To sign up for a uHoo account, follow these steps:

1. Download and install the **uHoo** app from the [App Store](https://apps.apple.com/app/id1084953997) or [Google Play](https://play.google.com/store/apps/details?id=com.uhooair).
2. Tap **Sign up** in the top left corner of the login screen and complete the details, then you will receive an email from no-reply@getuhoo.com to activate your account.
3. Tap the link inside the email to activate your account.

To register your uHoo Smart Air Monitor or uHoo Caeli, follow these steps:

1. Log in to the **uHoo** app.
2. If this is your first uHoo device, tap **Setup My First uHoo**. Otherwise, open the side menu and tap **Add New uHoo** or **⨁** next to **Devices & Homes**. 
3. Follow the on-screen instructions to register your device.

To create your API key, follow these steps:

1. Log in to the web dashboard for your device:
   - uHoo Smart Air Monitor: [uHoo Premium web dashboard](https://premium.getuhoo.com/login)
   - uHoo Caeli: [uHoo Member web dashboard](https://member.getuhoo.com/login)
2. Select the **Account** icon in the bottom-left corner.
3. Scroll down to the **API Key** section and enter your account password to create the API key.

{% include integrations/config_flow.md %}

## Supported functionality

### Sensors

- Temperature
- Relative humidity
- PM2.5 (Particulate Matter)
- Total volatile organic compounds (TVOC)
- Carbon dioxide (CO2)
- Carbon monoxide (CO)
- Air pressure
- Ozone
- Nitrogen dioxide (NO2)

### Indices

- Virus index
- Mold index
- Influenza index

### Data frequency

- This integration {% term polling polls %} data from the devices every 5 minutes.

## Known limitations

- Only uHoo Smart Air Monitors on uHoo Premium are supported.
- Only uHoo Caeli devices on the Stacked or Command plan are supported.
- All other devices will not appear in Home Assistant, or their sensors will be shown as unavailable.
- When a uHoo device is turned off, its sensors will be shown as unavailable in Home Assistant until the device is turned back on.

## Troubleshooting

{% details "I can't add the integration" %}

### Symptom: Home Assistant doesn't accept your API key

When you enter your API key, Home Assistant can't connect to your uHoo account.

#### Description

This happens when the API key is invalid, when your uHoo Smart Air Monitor is not on uHoo Premium, or when your uHoo Caeli is not on the Stacked or Command plan.

#### Resolution

1. If you own a uHoo Smart Air Monitor, make sure your account is on uHoo Premium.
2. If you own a uHoo Caeli, make sure it is on the Stacked or Command plan.
3. Make sure you copied the full API key from the web dashboard.
4. If the problem continues, create a new API key and try again.

{% enddetails %}

{% details "Some of my devices are missing or show as unavailable" %}

### Symptom: Devices from the uHoo app are missing in Home Assistant

Some devices that you see in the uHoo app don't appear in Home Assistant, or their sensors show as unavailable.

#### Description

Home Assistant only shows devices that are covered by your uHoo plan. For the supported plans, see [Prerequisites](#prerequisites).

Sensors also show as unavailable while a device is turned off.

#### Resolution

1. Make sure the devices are turned on.
2. Make sure your account or devices are on a supported plan.
3. Make sure the devices are visible in the uHoo app.
4. Make sure you created the API key with the same account that the devices are registered to.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. For security, create a new API key after you remove the integration.

{% include integrations/remove_device_service.md %}
