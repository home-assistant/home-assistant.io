---
description: Instructions on how to integrate SensorPush devices into Home Assistant.
ha_release: 2022.8
ha_domain: sensorpush
---

Integrates [SensorPush](https://www.sensorpush.com/) devices into Home Assistant.

## Activation is required

Sensor entities (temperature, humidity, barometric pressure) will not be available to Home Assistant until you have activated the device with the SensorPush app on iOS or Android.

## Supported devices

- [HT1 Temperature and Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht1)
- [HT.w Water-Resistant Temperature / Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht-w)
- [HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor](https://www.sensorpush.com/products/p/htp-xw)

The SensorPush integration will automatically discover devices once the [Bluetooth](/integrations/bluetooth) integration is enabled and functional.

{% include integrations/config_flow.md %}

## Troubleshooting

### Entities become unavailable after a battery change

Changing a sensor's battery, or a battery running low, can reset an HT1's clock. Until its clock is set again, the sensor keeps broadcasting but stops sending readings. When a sensor is still in range but none of its readings have changed for 3 hours, Home Assistant marks its entities as unavailable rather than keep showing the last values.

To get readings again, open the SensorPush app near the sensor. The app sets the sensor's clock when it connects, and readings resume within a few seconds.
