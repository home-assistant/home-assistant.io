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
- [uHoo Caeli Air Monitor](https://getuhoo.com/home/caeli)

## Prerequisites

To use this integration, your uHoo devices must be on one of these uHoo plans:

- uHoo Premium
- uHoo Stacked
- uHoo Command

Home Assistant only shows the devices that are covered by one of these plans.
If none of your devices are covered, you can't add the integration.

Each plan has its own web dashboard, where you create the API key that Home Assistant uses:

- **uHoo Premium**: [premium.getuhoo.com](https://premium.getuhoo.com/login)
- **uHoo Stacked** or **uHoo Command**: [member.getuhoo.com](https://member.getuhoo.com/login)

To get your API key, follow these steps:

1. Download the **uHoo** app from the [App Store](https://apps.apple.com/app/id1084953997) or [Google Play](https://play.google.com/store/apps/details?id=com.uhooair).
2. Sign up for a uHoo account.
3. Register at least one device to your account.
4. Upgrade your account to uHoo Premium, or add your devices to a uHoo Stacked or uHoo Command plan.
5. Sign in to the web dashboard for your plan and select the **Account** icon in the bottom-left corner.
6. Go to the **API Key** section and enter your account password to create an API key.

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

- Only devices on a uHoo Premium, uHoo Stacked, or uHoo Command plan are available in Home Assistant.
  If you use uHoo Stacked or uHoo Command, devices that aren't part of that plan don't appear in Home Assistant, or their sensors show as unavailable.
- When a uHoo device is turned off, its sensors show as unavailable in Home Assistant until the device is turned back on.

## Troubleshooting

{% details "I can't sign in to the uHoo web dashboard" %}

### Symptom: Your uHoo account details aren't accepted

When you try to sign in to the uHoo web dashboard to create an API key, the sign-in fails.

#### Description

uHoo has a separate web dashboard for each plan.
You can only sign in to the dashboard that matches your plan.

#### Resolution

1. Use the web dashboard for your plan:
   - **uHoo Premium**: [premium.getuhoo.com](https://premium.getuhoo.com/login)
   - **uHoo Stacked** or **uHoo Command**: [member.getuhoo.com](https://member.getuhoo.com/login)
2. If you still can't sign in, open the uHoo app and check which plan your account and devices are on.
3. For further help, contact uHoo support at [support@getuhoo.com](mailto:support@getuhoo.com).

{% enddetails %}

{% details "I can't add the integration" %}

### Symptom: Home Assistant doesn't accept your API key

When you enter your API key, Home Assistant can't connect to your uHoo account.

#### Description

This happens when the API key isn't valid, or when none of your devices are on a uHoo Premium, uHoo Stacked, or uHoo Command plan.

#### Resolution

1. In the uHoo app, make sure at least one of your devices is on a uHoo Premium, uHoo Stacked, or uHoo Command plan.
2. Make sure you copied the full API key from the web dashboard for your plan.
3. If the problem continues, create a new API key and try again.

{% enddetails %}

{% details "Some of my devices are missing or show as unavailable" %}

### Symptom: Devices from the uHoo app are missing in Home Assistant

Some devices that you see in the uHoo app don't appear in Home Assistant, or their sensors show as unavailable.

#### Description

Home Assistant only shows devices that are covered by your uHoo plan.
If you use uHoo Stacked or uHoo Command, devices that aren't part of that plan don't appear, or their sensors show as unavailable.
Sensors also show as unavailable while a device is turned off.

#### Resolution

1. Make sure the devices are turned on.
2. In the uHoo app, check that the missing devices are part of your uHoo Stacked or uHoo Command plan.
3. Make sure the devices are visible in the uHoo app.
4. Make sure you created the API key with the same account that the devices are registered to.

{% enddetails %}

{% details "I can't see my data" %}

Check your API key and make sure it is up to date.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. We suggest that you update your API key afterwards for security reasons.

{% include integrations/remove_device_service.md %}
