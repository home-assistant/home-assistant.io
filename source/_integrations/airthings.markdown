---
description: Instructions on how to integrate Airthings into Home Assistant.
ha_release: '2021.10'
ha_domain: airthings
---

Integrates Airthings sensors into Home Assistant.

[Airthings](https://www.airthings.com/) provide different sensors for measuring the air quality. The focus specially on Radon sensors.

While this integration works without an Airthings SmartLink hub, using one will provide live updates to your sensor data. Without a hub, you'll need to rely on the Airthings mobile app to sync data over Bluetooth and upload it to the cloud.

Requires Airthings hardware and a valid Airthings Dashboard login.

## Prerequisites

Airthings API setup (needed to acquire the required ID and Secret for the Home Assistant Airthings Integration).

1. Visit the [Airthings API Documentation Dashboard](https://consumer-api-doc.airthings.com/dashboard)
2. Click on "Login with Airthings".
3. Click on "Create new application".
4. Name your API connection (e.g. "Home Assistant").
5. Give the connection an accurate description.
6. Set Enabled to "on".
7. Click on "Create".

Upon saving, your new application will appear. Edit it again (clicking on the pencil icon) and copy the generated "Client ID" and "Client Secret".

Visit your Home Assistant. The Airthings integration can now be activated using the generated ID and secret that you have just created.

{% include integrations/config_flow.md %}

## Troubleshooting


### The radon sensor does not show up
 
Initially, the radon sensor may not be published by the Airthings API (at device startup, the value is considered "unknown"), and so you may have to wait for the radon sensor to appear for a new device.
