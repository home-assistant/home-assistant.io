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

1. Go to the [Airthings API dashboard](https://consumer-api-doc.airthings.com/dashboard).
2. Select **Login with Airthings** and log in with your Airthings account.
3. Select **Create new application**.
4. Enter a name, for example, `Home Assistant`, and a description.
5. Turn on **Enabled**.
6. Select **Create**.
7. In the list of applications, select the pencil icon next to your new application.
8. Copy the **Client ID** and **Client Secret**.

When you set up the integration in Home Assistant, enter the client ID as the **ID** and the client secret as the **Secret**.

{% include integrations/config_flow.md %}

## Troubleshooting


### The radon sensor does not show up
 
Initially, the radon sensor may not be published by the Airthings API (at device startup, the value is considered "unknown"), and so you may have to wait for the radon sensor to appear for a new device.
