---
description: Instructions for integrating bluetooth low-energy tracking within Home Assistant.
ha_release: 0.27
ha_domain: bluetooth_le_tracker

---

The **Bluetooth LE Tracker** {% term integration %} tracks the presence of Bluetooth low energy (BLE) devices using advertisements received by Home Assistant. You do not need to pair the devices with Home Assistant.

Each configured device provides a device tracker entity and an optional battery sensor entity. Home Assistant sets the tracker to home while the device is advertising and away after its advertisement becomes stale.


This {% term integration %} requires the [Bluetooth](/integrations/bluetooth) integration to be enabled and functional.

{% include integrations/config_flow.md %}

{% configuration_basic %} Track new devices: description: "Automatically add new BLE devices to Home Assistant. A device is only added after Home Assistant has seen it in five discovery checks. This reduces accidental additions and can still produce multiple entities when a device changes its Bluetooth address." {% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %} Track battery: description: "Battery tracking is configured separately for each device. When enabled, the integration creates a battery sensor entity, which reads the standard Bluetooth Battery Level characteristic (`0x2A19`).
If the device advertises the Bluetooth Battery Service, Home Assistant offers you to enable the **Track battery** option during setup. This option is skipped if the Battery Service is not advertised, but can be enabled manually in the device's options.
If the device does not provide a valid Battery Level characteristic, the sensor becomes unavailable." {% endconfiguration_basic %}

## Limitations

- Some BLE devices, such as fitness trackers, only advertise while paired with another device. The tracker cannot discover these devices.
- Devices that randomize their Bluetooth address may appear as new devices.
- Presence depends on the Bluetooth adapters and proxies that Home Assistant can receive advertisements from.

## Migrating from YAML

The `bluetooth_le_tracker` device tracker platform in {% term "`configuration.yaml`" %} is deprecated and will be removed in Home Assistant 2027.5. Existing devices and settings are not migrated automatically.

Before migrating, record the Bluetooth addresses and entity IDs from `known_devices.yaml`, as well as the `track_new_devices`, `interval_seconds`, `track_battery`, and `track_battery_interval` settings from your configuration.

1. Remove the `bluetooth_le_tracker` platform from the `device_tracker` section of `configuration.yaml`. While it remains configured, it continues adding devices to `known_devices.yaml`.
2. Remove the migrated device entries from `known_devices.yaml`, then restart Home Assistant. The legacy entity IDs remain in use until the restart.
3. Set up Bluetooth LE Tracker from the UI, configure the scanner options, and add each device.
4. If needed, change the new device tracker entity IDs to the IDs from `known_devices.yaml`.

When migrating battery tracking, configure it on each device. Battery level is now provided by a separate sensor instead of as an attribute of the device tracker.