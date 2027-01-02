---
description: Instructions on how to integrate Grandstream devices with Home Assistant.
ha_release: 2026.11
ha_domain: grandstream_home
---

The **Grandstream Home** {% term integration %} allows you to integrate [Grandstream](https://www.grandstream.com/) devices with Home Assistant for monitoring. This integration supports door access control systems (GDS372x, GDS373x, GSC356X).

## Supported devices

This integration supports the following Grandstream device types:

### GDS/GSC series - door access control systems

Door access control devices with SIP calling capabilities.

- GDS372x series devices
- GDS373x series devices
- GSC356X series devices

## Prerequisites

- Grandstream device connected to your local network
- Device administrator credentials for the `gdsha` account
- Device must be accessible from your Home Assistant instance
- Home Assistant control must be enabled on the device (for GDS/GSC devices):

  1. Log in to the device web interface.
  2. Go to **Access Control Settings** > **Basic Settings**.
  3. Enable the **Home Assistant** option and save.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "The IP address or hostname of your Grandstream device."
    required: true
    type: string
Password:
    description: "The administrator password of your device. The username is fixed to `gdsha`."
    required: true
    type: string
Port:
    description: "The HTTPS port of your device. This is pre-filled with the port from device discovery, or 443 by default."
    required: false
    type: integer
Verify SSL certificate:
    description: "Verify the SSL certificate of your device. This is disabled by default because Grandstream devices use self-signed certificates. Enable it if your device has a valid certificate."
    required: false
    type: boolean
{% endconfiguration_basic %}

## Supported functionality

The Grandstream Home integration provides the following:

- **Sensor** – one `device status` entity reflecting the current SIP/intercom state of the device
- **Event** – four event entities reporting the door access, alarm, key press and digital input notifications of the device (see [Events](#events))

The `device status` sensor is polled every 10 seconds. The event entities are not polled: the device pushes every notification to a webhook on your Home Assistant instance as it happens, so an event entity updates without waiting for the next poll.

### Sensor: device status

The `device status` sensor reflects the current SIP call state of a GDS or GSC device:

- `available` – idle with an available registered account
- `busy` – currently in a call
- `ringing` – incoming call is ringing
- `preview` – call preview state
- `no_available_account` – no SIP account is registered
- `offline` – device is not reachable from Home Assistant

## Events

The Grandstream Home integration provides four event entities that report the notifications of the device. Every event entity has an event type for each notification it can report. The available event types depend on the capabilities of the device, so a device only offers the events it can report.

An event entity holds the time of its last notification as its state, and the type of that notification in the `event_type` state attribute. The details of the notification, such as who opened the door, are state attributes as well.

### Setting up an automation for a notification

Use the **Event received** trigger to react to a notification, and select the event types the automation should react to in that same trigger:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %} and create an automation.
2. In the **When** section, select **Add trigger** and choose **Event received**. Select the event entity, for example `event.gds3732_door_access`, and under **Event type** one or more of the event types of this page.
3. Add the actions of your automation.

The trigger runs once for every notification, even when the device reports the same event type twice in a row. The attributes of the notification are available through `trigger.to_state`.

For examples, see the [Grandstream Home automation examples](#grandstream-home-automation-examples).

### Door access

The `Door access` event entity reports the way a door was opened.

| Event type | Unlock method |
| --- | --- |
| `rfid` | RFID card |
| `pin` | PIN |
| `common_password` | Common password |
| `personal_password` | Personal password |
| `card_password` | Card password |
| `temp_password` | Temporary password |
| `qrcode` | QR code |
| `guest_qrcode` | Guest QR code |
| `ble` | Bluetooth |
| `nfc` | NFC |
| `touch_pass` | Touch password |
| `face` | Facial recognition |
| `password_face` | Password and face |
| `card_face` | Card and face |
| `face_password` | Face and password |
| `face_card` | Face and card |
| `sip` | SIP call |
| `indoor_unit` | Indoor unit |
| `indoor_unit_remote` | Indoor unit remote release |
| `remote` | Remote command from the app |
| `http` | Remote command from the web interface |
| `forced` | Forced opening |
| `third_party` | Third-party release |

The event entity provides the `access_user_name` and `access_user_id` attributes with the name and the id of the user that opened the door.

The RFID, QR code, Bluetooth, NFC, password and facial recognition event types need hardware that only some models have.

### Alarms and security events

The `Alarm` event entity reports the security and status alerts of the device.

| Event type | Alarm |
| --- | --- |
| `personnel_intrusion` | Personnel intrusion |
| `hostage` | Hostage or duress |
| `tamper` | Tamper |
| `keypad_error` | Keypad input error |
| `non_scheduled_access` | Non-scheduled access |
| `unauthorized_rfid` | Unauthorized RFID card |
| `abnormal_sound` | Abnormal sound |
| `high_temperature` | High temperature |
| `power_insufficient` | Insufficient power |
| `sd_card_unavailable` | SD card unavailable |
| `sd_card_formatted` | SD card formatted |
| `remote_unlock_wrong_password` | Remote unlock with a wrong password |
| `safe_room_alarm` | Safe room alarm |
| `door_close_timeout` | Door close timeout |
| `admin_auth_failure` | Admin authentication failure |

The event entity provides the `message` attribute with the message of the alarm.

Not every alarm is available on every model. The RFID, face recognition, password, duress, safe room, and admin authentication alarms need hardware that only some models have, and the power alarm is reported by the GSC cameras.

### Key presses

The `Key press` event entity reports the keys that are pressed on the device. Which keys are present depends on the model.

| Event type | Key |
| --- | --- |
| `doorbell` | Doorbell key |
| `call_key` | Call key |
| `admin_key` | Admin key |
| `quick_key_1` | Quick key 1 |
| `quick_key_2` | Quick key 2 |
| `quick_key_3` | Quick key 3 |
| `quick_key_4` | Quick key 4 |

A GDS door station reports the doorbell key, and a GSC camera reports the call key. The event entity provides the `quick_key_id` attribute with the number of the quick key that was pressed.

### Digital inputs

GDS door controllers expose up to three configurable digital inputs (DI 1–3). Each input can be set to one of four wiring modes, and the event entity has an event type for every input, mode and state.

| Wiring mode | Event type for DI 1 |
| --- | --- |
| Alarm | `di_1_alarm_active`, `di_1_alarm_inactive` |
| Open signal | `di_1_open_signal_active`, `di_1_open_signal_inactive` |
| Door sensor | `di_1_door_sensor_active`, `di_1_door_sensor_inactive` |
| Doorbell | `di_1_doorbell_active`, `di_1_doorbell_inactive` |

The same event types exist for the other inputs, for example `di_2_alarm_active`. The third input is only available on models with three digital inputs.

The event entity provides the `port`, `mode` and `active` attributes with the number of the input, its wiring mode and its state.

## Grandstream Home automation examples

The event entities let you react to what happens at your door. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Announce who opened the door

Send a notification with the name of the user who opened the door with an RFID card. The name comes from the attributes of the notification, through the trigger.

- **Trigger**: Event received
  - **Target**: GDS3732 Door access (`event.gds3732_door_access`)
  - **Event type**: RFID card access
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The name of the user, using the template from the YAML example

{% details "YAML example for announcing who opened the door" %}

Replace the entity IDs with the ones of your door access event entity and your notification entity.

{% example %}
automation: |
  alias: "Announce who opened the door"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.gds3732_door_access
      options:
        event_type:
          - rfid
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% set user = trigger.to_state.attributes.access_user_name %}
          {{ user | default("Someone") }} opened the door
{% endexample %}

{% enddetails %}

### Automation: Flash the porch light when the doorbell is pressed

The keys of a device are reported by the **Key press** event entity. A GDS door station reports the doorbell key.

Pick a light that supports flashing. Home Assistant ignores **Flash** for a light that doesn't, and that light only turns on.

- **Trigger**: Event received
  - **Target**: GDS3732 Key press (`event.gds3732_key_press`)
  - **Event type**: Doorbell pressed
- **Action**: Turn on light
  - **Target**: Porch (`light.porch`)
  - **Flash**: Short

{% details "YAML example for flashing the porch light" %}

Replace the entity IDs with the ones of your key press event entity and your porch light.

{% example %}
automation: |
  alias: "Flash the porch light when the doorbell is pressed"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.gds3732_key_press
      options:
        event_type:
          - doorbell
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
      data:
        flash: short
{% endexample %}

{% enddetails %}

### Automation: Notify when the gate opens

Get a notification when the gate wired to digital input 1 opens. Use **Digital input 1 door sensor cleared** (`di_1_door_sensor_inactive`) for the closing notification, or read the `active` attribute of the notification instead.

- **Trigger**: Event received
  - **Target**: GDS3732 Digital input (`event.gds3732_digital_input`)
  - **Event type**: Digital input 1 door sensor triggered
- **Action**: Create persistent notification
  - **Message**: The digital input and whether it is active, using the template from the YAML example

{% details "YAML example for notifying when the gate opens" %}

Replace the entity ID with the one of your digital input event entity.

{% example %}
automation: |
  alias: "Notify when the gate opens"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.gds3732_digital_input
      options:
        event_type:
          - di_1_door_sensor_active
  actions:
    - action: persistent_notification.create
      data:
        message: >
          {% set a = trigger.to_state.attributes %}
          Digital input {{ a.port }} is
          {{ "active" if a.active else "inactive" }}
{% endexample %}

{% enddetails %}

## Known limitations

- Event notifications are delivered via a local-only webhook; the device must be able to reach the Home Assistant instance on the local network. Home Assistant needs an internal URL for this, otherwise the device never receives the notification URL.
- Device discovery requires mDNS/Zeroconf to be enabled on your network.
- Some older device firmware versions may have limited functionality or not support all event types.
- The offered event types follow the capability profile of the detected model. A model that is not in the profile list is treated as a generic door station, which offers more event types than the model may actually report.

## Troubleshooting

### Cannot connect to device

{% details "Connection error during setup" %}

When you set up the integration, configuration fails with a "Cannot connect" error, or the device shows as unavailable.

To resolve this issue, try the following steps:

1. Verify that the device is powered on and connected to the network.
2. Check that the IP address is correct.
3. Confirm that your Home Assistant instance can reach the device:

   ```bash
   ping <device-ip>
   ```
{% enddetails %}

### Sensors not updating

{% details "Sensor values are stale or not updating" %}

To resolve this issue, try the following steps:

1. Check device is online and accessible.
2. Verify device firmware is up to date.
3. Check Home Assistant logs for errors:
   - Go to **Settings** > **System** > **Logs**.
4. Try reloading the integration:
   - Go to {% my integrations title="**Settings** > **Devices & services**" %}.
   - Find **Grandstream Home**.
   - Select the three dots {% icon "mdi:dots-vertical" %} menu.
   - Select **Reload**.
{% enddetails %}

### Authentication errors

{% details "Invalid authentication error" %}

When you set up the integration or during normal operation, the device becomes unavailable with authentication errors.

To resolve this issue, try the following steps:

1. Verify the password is correct (default username: `gdsha`).
2. Confirm that the account is not locked due to excessive failed login attempts.
3. Reset the device password if necessary.
4. Verify the **Home Assistant** option is enabled in the device web interface under **Access Control Settings** > **Basic Settings**.
{% enddetails %}

### Home Assistant control disabled

{% details "Home Assistant control is disabled error" %}

To resolve this issue, try the following steps:

1. Log in to the device web interface.
2. Go to **Access Control Settings** > **Basic Settings**.
3. Enable the **Home Assistant** option.
4. Save settings and retry the integration setup.
{% enddetails %}

## Security considerations

- The integration stores credentials locally in Home Assistant's configuration storage. Make sure you protect your backups, and limit access to your Home Assistant system.
- Communication with devices uses HTTPS by default (port 443).
- Keep SSL certificate verification enabled whenever possible. If your device uses a self-signed certificate, you can disable verification, but this reduces security and should only be used if you understand the risk.
- Administrator password is required for full functionality.
- Home Assistant control must be explicitly enabled on the device.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
