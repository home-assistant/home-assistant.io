---
description: Instructions on how to integrate Grandstream devices with Home Assistant.
ha_release: 2026.11
ha_domain: grandstream_home
---

The **Grandstream Home** {% term integration %} allows you to integrate [Grandstream](https://www.grandstream.com/) devices with Home Assistant for monitoring. This integration supports door access control systems (GDS372x, GDS373x, GSC356x).

## Supported devices

This integration supports the following Grandstream device types:

### GDS/GSC series - door access control systems

Door access control devices with SIP calling capabilities.

- GDS372x series devices
- GDS373x series devices
- GSC356x series devices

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
- **Device triggers** – door access events, security alarms, button presses, and digital input state changes for use in automations (see [Triggers](#triggers))

### Sensor: device status

The `device status` sensor reflects the current SIP call state of a GDS or GSC device:

- `available` – idle with an available registered account
- `busy` – currently in a call
- `ringing` – incoming call is ringing
- `preview` – call preview state
- `no_available_account` – no SIP account is registered
- `offline` – device is not reachable from Home Assistant

## Triggers

The Grandstream Home integration provides device triggers for use in automations. The available triggers depend on the device model and its capabilities. The trigger type is the value to use for `type` when writing the automation in YAML.

### Door access

Fires when the door is opened. Each trigger reflects the unlock method reported by the device.

| Trigger type | Unlock method |
| --- | --- |
| `door_opened_any` | Any door opened |
| `door_opened_rfid` | RFID card |
| `door_opened_pin` | PIN |
| `door_opened_common_password` | Common password |
| `door_opened_personal_password` | Personal password |
| `door_opened_card_password` | Card password |
| `door_opened_temp_password` | Temporary password |
| `door_opened_qrcode` | QR code |
| `door_opened_guest_qrcode` | Guest QR code |
| `door_opened_ble` | Bluetooth |
| `door_opened_nfc` | NFC |
| `door_opened_touch_pass` | Touch password |
| `door_opened_face` | Facial recognition |
| `door_opened_face_password` | Face and password |
| `door_opened_face_card` | Face and card |
| `door_opened_password_face` | Password and face |
| `door_opened_card_face` | Card and face |
| `door_opened_sip` | SIP call |
| `door_opened_indoor_unit` | Indoor unit |
| `door_opened_indoor_unit_remote` | Indoor unit remote release |
| `door_opened_remote` | Remote command from the app |
| `door_opened_http` | Remote command from the web interface |
| `door_opened_forced` | Forced opening |
| `door_opened_third_party` | Third-party release |

### Alarms and security events

Fires for security and status alerts reported by the device.

| Trigger type | Alarm |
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

Not every alarm is available on every model. The RFID, face recognition, password, duress, safe room, and admin authentication alarms need hardware that only some models have, and the power alarm is reported by the GSC cameras.

### Buttons and keys

Fires when a physical key on the device is pressed. Which keys are present depends on the model.

| Trigger type | Key | Models |
| --- | --- | --- |
| `doorbell_pressed` | Doorbell key | GDS3725, GDS3726, GDS3727, GDS3730, GDS3732 |
| `call_key_pressed` | Call key | GSC3560, GSC3565 |
| `admin_key_pressed` | Admin key | GDS3725, GDS3730, GDS3732 |
| `quick_key_1_pressed` | Quick key 1 | GDS3726Q |
| `quick_key_2_pressed` | Quick key 2 | GDS3726Q |
| `quick_key_3_pressed` | Quick key 3 | GDS3726Q |
| `quick_key_4_pressed` | Quick key 4 | GDS3726Q |

### Digital inputs

GDS door controllers expose up to three configurable digital inputs (DI 1–3). Each input can be set to one of four wiring modes, and a dedicated trigger is provided for every input and mode combination.

| Wiring mode | Trigger type for DI 1 |
| --- | --- |
| Alarm | `di_1_alarm` |
| Open signal | `di_1_open_signal` |
| Door sensor | `di_1_door_sensor` |
| Doorbell | `di_1_doorbell` |

The same modes apply to the other inputs, for example `di_2_alarm` and `di_3_doorbell`. The third input is only available on models with three digital inputs.

Each DI trigger additionally provides a **state** option to select when the automation should run:

- **Active** – fires when the DI transitions to active
- **Inactive** – fires when the DI returns to inactive
- **Any state change** – fires on either transition

## Known limitations

- Event notifications (triggers) are delivered via a local-only webhook; the device must be able to reach the Home Assistant instance on the local network.
- Device discovery requires mDNS/Zeroconf to be enabled on your network.
- Some older device firmware versions may have limited functionality or not support all trigger types.
- The offered triggers follow the capability profile of the detected model. A model that is not in the profile list is treated as a generic door station, which offers more triggers than the model may actually report.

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
