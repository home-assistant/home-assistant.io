---
description: Instructions on how to integrate Belkin WeMo devices into Home Assistant.
ha_release: pre 0.7
ha_domain: wemo
---

The **Belkin WeMo** {% term integration %} is the main {% term integration %} to integrate various [Belkin WeMo](https://www.belkin.com/products/wemo-smart-home/) devices with Home Assistant.

There is currently support for the following device types within Home Assistant:

- Binary sensor (Belkin WeMo Motion Sensor)
- Fan (Belkin WeMo (Holmes) Smart Humidifier)
- Light (Belkin WeMo LED lights and Smart Dimmer Switch)
- Switch ([Belkin WeMo Switches](https://www.belkin.com/products/wemo-smart-home/) and includes support for WeMo enabled [Mr. Coffee](https://www.mrcoffee.com/) smart coffee makers.)

## Configuration

{% configuration %}
  discovery:
    description: Setting this value to false will prevent the automatic discovery of WeMo devices by the WeMo platform and the discovery platform (static devices will still be discovered)
    required: false
    type: boolean
    default: true
  static:
    description: One or more static IP addresses for WeMo to use
    required: false
    type: list
{% endconfiguration %}

Supported devices will be automatically discovered if the optional `discovery` configuration item is omitted or set to true or if the `discovery` integration is enabled. If the `discovery` configuration item is set to false, then automatic discovery of WeMo devices is disabled both for the `wemo` integration and for the `discovery` integration. Loading the `wemo` integration with the `discovery` configuration item omitted or set to true will scan the local network for WeMo devices, even if you are not using the `discovery` integration.

```yaml
# Example configuration.yaml entry with automatic discovery enabled (by omitting the discovery configuration item)
wemo:

# Example configuration.yaml entry with automatic discovery enabled (by explicitly setting the discovery configuration item)
wemo:
  discovery: true
```

Alternately, WeMo devices that are not discoverable can be statically configured. If you have WeMo devices on subnets other than where Home Assistant is running, or devices in a remote location reachable over a VPN, you will need to configure them manually. Statically configured devices may be used with or without automatic discovery enabled. Example static configuration:

```yaml
# Example configuration.yaml entry with automatic discovery disabled, and 2 statically configured devices
wemo:
  discovery: false
  static:
    - 192.168.1.23
    - 192.168.52.172
```

Note that if you use static device entries, you may want to set up your router (or whatever runs your DHCP server) to force your WeMo devices to use a static IP address. Check the DHCP section of your router configuration for this ability.

If the device doesn't seem to work and all you see is the state "unavailable" on your dashboard, check that your firewall doesn't block incoming requests on port 8989, since this is the port to which the WeMo devices send their updates.

### Device options

Selecting the **Configure** button on the WeMo {% term integration %} will bring up some additional options that can be configured for WeMo devices.

![Device Options](/images/integrations/wemo/device_options.png)

**Subscribe to device local push updates**: WeMo devices support both the *Local Push* and *Local Polling* [IoT classes](/docs/configuration/iot-class/). Home Assistant will subscribe to event notifications from WeMo devices by default and use the Local Push IoT class. If the Local Push doesn't work, Home Assistant will use Local Polling as a fallback. Some devices are known not to work well with Local Push. WeMo devices expect to be on the same subnet as Home Assistant and will not work with Local Push otherwise. For devices known not to work with Local Push, the **Subscribe to local push updates** option can be disabled to force only Local Polling to be used.

There are some downsides of disabling **Subscribe to device local push updates**:

- The WeMo Motion detector will not work in Home Assistant when **Subscribe to device local push updates** is disabled. The same will be for the sensor on the WeMo Maker device. Without a push subscription, Home Assistant will be unaware of motion events.

- Long press events, when the button on a wall switch/dimmer is pressed, will not work if **Subscribe to device local push updates** is disabled.

- Automations based on the device being locally switched on or off will be delayed by at least the polling interval (below).

**Register for device long-press events**: WeMo wall switches and dimmers will notify Home Assistant when the button on the device is held for more than 2 seconds. This feature is enabled by default in Home Assistant (see [below](#long-press-events-and-triggers)). If this feature causes issues for your device, it can be disabled by deselecting the **Register for device long-press events** option.

## Emulated devices

Various software that emulate WeMo devices often use alternative ports. Static configuration should include the port value:

```yaml
# Example configuration.yaml entry with static device entries that include non-standard port numbers
wemo:
  static:
    - 192.168.1.23:52001
    - 192.168.52.172:52002
```

## Fan

The `wemo` platform allows you to control your Belkin WeMo humidifiers from within Home Assistant. This includes support for the Holmes Smart Humidifier.

WeMo devices are automatically discovered if the `discovery` {% term integration %} is enabled.

### Attributes

There are several attributes which can be used for automations and templates:

| Attribute | Description |
| --------- | ----------- |
| `current_humidity` | An integer that indicates the current relative humidity percentage of the room, as determined by the device's onboard humidity sensor.
| `fan_mode` | String that indicates the current fan speed setting, as reported by the WeMo humidifier.
| `filter_expired` | A boolean that indicates whether the filter has expired and needs to be replaced.
| `filter_life` | The used lifetime of the filter (as a percentage).
| `target_humidity` | An integer that indicates the desired relative humidity percentage (this is constrained to the humidity settings of the device, which are 45, 50, 55, 60, and 100).
| `water level` | String that indicates whether the water level is Good, Low, or Empty.

You can control the humidifier with the standard fan actions, such as turning it on or off and setting its speed. When you set the fan speed, the speed `low` maps to the WeMo humidifier speed of minimum, and `high` maps to maximum. The WeMo humidifier speeds of low and high are unused, because of the fan speeds that Home Assistant supports.

{% include integrations/actions.md %}

## Long press events and triggers

For WeMo Light Switches and Dimmers, pressing the button on the device for two seconds will activate a long press event. The long-press can trigger an automation
either by using an `event` trigger or a `device` trigger. For an `event` trigger the `event_type` will be `wemo_subscription_event`. The event data will have a `type` parameter
set to the value `LongPress` and a `name` parameter indicating the dimmer or light switch that was triggered.

A `device` automation can also be used through the automation editor. Look for the `Wemo button was pressed for 2 seconds` trigger for the dimmer or light switch device.

{% note %}
Due to the way that long press events are received by Home Assistant, modifying any of the rules through the WeMo app can cause long press events to stop working until Home Assistant is restarted.
Home Assistant modifies the local device's rules database to enable long press event support.
This local modification is not synchronized with the cloud service.
Any rule changes from the cloud service (through the app) will likely overwrite the local changes made by Home Assistant.
{% endnote %}

## Belkin WeMo automation examples

Use the long press of your WeMo light switches and dimmers to control other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Toggling an amplifier with a long press

Toggle the amplifier when you press the button of the **Living Room** light switch for two seconds.

- **Trigger**: Manual event received
  - **Event type**: `wemo_subscription_event`
  - **Event data**: `type: LongPress` and `name: Living Room`
- **Action**: Toggle media player
  - **Target**: Amplifier (`media_player.amplifier`)

{% details "YAML example for toggling an amplifier with a long press" %}

Replace `Living Room` with the name of your WeMo dimmer or light switch, and the entity ID with the one of your media player.

{% example %}
automation: |
  alias: "Toggle amplifier power"
  triggers:
    - trigger: event
      event_type: wemo_subscription_event
      event_data:
        type: "LongPress"
        name: "Living Room"
  actions:
    - action: media_player.toggle
      target:
        entity_id: media_player.amplifier
{% endexample %}

{% enddetails %}

## Troubleshooting

{% details "Long press events do not fire" %}

### Symptom: Holding the button does not trigger anything in Home Assistant

The device is set up and its on/off state updates in Home Assistant, but holding the button for two seconds does not produce a `wemo_subscription_event` or a device trigger. Nothing appears in the logs.

#### Description

A long press reaches Home Assistant in two steps. Home Assistant adds a rule to the device that targets a virtual WeMo device. When the button is held, the device finds that virtual device on the network and sends it a request. Both steps can fail silently:

- The device finds the virtual device with an SSDP search, a multicast message on UDP port 1900, which Home Assistant answers. If Home Assistant runs in a container with bridge networking (the Docker default), multicast traffic from the network does not reach it, and the device never finds the virtual device.
- A device whose clock is not set may not run the rules in its rules database, including the long press rule and any schedules. Devices can set their clock on their own after losing power, but the clock can also stay at the year 2000. On/off control and state updates keep working.

#### Resolution

1. If Home Assistant runs in a container, use host networking for it.
2. Make sure the device can reach the Home Assistant callback port (8989 by default, see above). This is the same port that is used for local push updates.
3. Check the clock of the device. The device reports it in the `Date` header of its HTTP responses:

   ```bash
   curl -sI http://IP_ADDRESS:49153/setup.xml | grep -i '^date'
   ```

   Some devices use port 49152 or 49154 instead of 49153.
4. If the date is wrong, set the clock with the `TimeSync` action of the device. Replace `IP_ADDRESS`, and set `TimeZone` to your offset from UTC in hours, daylight saving time included (for example, `-5` for Eastern Standard Time or `-4` for Eastern Daylight Time). Set `dst` to `1` while daylight saving time is in effect, and to `0` otherwise.

   ```bash
   curl -s http://IP_ADDRESS:49153/upnp/control/timesync1 \
     -H 'Content-Type: text/xml; charset="utf-8"' \
     -H 'SOAPACTION: "urn:Belkin:service:timesync:1#TimeSync"' \
     --data "<?xml version=\"1.0\" encoding=\"utf-8\"?><s:Envelope xmlns:s=\"http://schemas.xmlsoap.org/soap/envelope/\" s:encodingStyle=\"http://schemas.xmlsoap.org/soap/encoding/\"><s:Body><u:TimeSync xmlns:u=\"urn:Belkin:service:timesync:1\"><UTC>$(date +%s)</UTC><TimeZone>-5</TimeZone><dst>0</dst><DstSupported>1</DstSupported></u:TimeSync></s:Body></s:Envelope>"
   ```

   The device answers `<status>success</status>` when it changed its clock, and `<status>failure</status>` when its clock and time zone already matched the values sent, which is not an error.
5. Hold the button again for two seconds. The device may need a few minutes to find the virtual device after Home Assistant restarts.

If long press events stop again later, check the clock again.

{% enddetails %}
