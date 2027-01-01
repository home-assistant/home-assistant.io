---
description: Instructions for integrating bluetooth low-energy tracking within Home Assistant.
ha_release: 0.27
ha_domain: bluetooth_le_tracker

---


The **Bluetooth LE Tracker** {% term integration %} tracks the presence of Bluetooth low-energy (BLE) devices using Bluetooth advertisements received by Home Assistant. You do not need to pair the devices with Home Assistant.

Each configured device provides a device_tracker entity, and an optional battery attribute. Home Assistant sets the tracker to home while the device is advertising, and away after its advertisement becomes stale.


This {% term integration %} requires the [Bluetooth](/integrations/bluetooth) integration to be enabled and functional.

{% include integrations/config_flow.md %}
{% configuration %}
track_new_devices:
  description: If new discovered devices are tracked by default.
  required: false
  default: false
  type: boolean
track_battery:
  description: Whether the integration should try to read the battery status for tracked devices.
  required: false
  default: false
  type: boolean
{% endconfiguration %}

As some BT LE devices change their MAC address regularly, a new device is only discovered when it has been seen 5 times.
Some BTLE devices, such as fitness trackers, are only visible to the devices that they are paired with. In this case, the BTLE tracker won't see this device.

Enabling the battery tracking might slightly decrease the duration of the battery, but since this is only done at most once a day, this shouldn't be noticeable. Not all devices offer battery status information; if the information is not available, the integration will only try once at startup.

For additional configuration variables check the [Device tracker page](/integrations/device_tracker/).

## Migrating from YAML

The `bluetooth_le_tracker` device tracker platform in {% term "`configuration.yaml`" %} is deprecated and will be removed in Home Assistant 2027.5. Existing devices and settings are not migrated automatically.

Before migrating, record the Bluetooth addresses and entity IDs from `known_devices.yaml`, as well as the `track_new_devices` and `track_battery` settings from your configuration. The legacy `interval_seconds` and `track_battery_interval` settings are no longer configurable.

1. Remove the `bluetooth_le_tracker` platform from the `device_tracker` section of `configuration.yaml`. While it remains configured, it continues adding devices to `known_devices.yaml`.
2. Remove the migrated device entries from `known_devices.yaml`, then restart Home Assistant. The legacy entity IDs remain in use until the restart.
3. Set up Bluetooth LE Tracker from the UI, configure the scanner options, and add each device.
4. If needed, change the new device tracker entity IDs to the IDs from `known_devices.yaml`.

When migrating battery tracking, configure it on each device. Battery level is provided as an attibute on the device_tracker entity.