---
description: Instructions on how to integrate SimpliSafe into Home Assistant.
ha_release: 0.81
ha_domain: simplisafe
---

The **SimpliSafe** {% term integration %} integrates [SimpliSafe home security](https://simplisafe.com) (V2 and V3) systems into Home Assistant. Multiple SimpliSafe accounts can be accommodated.

There is currently support for the following device types within Home Assistant:

- **Alarm control panel**: reports on the current alarm status and can be used to arm and disarm the system.
- **CO detector**: reports on the carbon monoxide sensor status*.
- **Camera**: reports motion.
- **Doorbell**: reports detection.
- **Entry sensor**: reports on the current entry sensor status*.
- **Freeze sensor**: reports on the freeze sensor temperature*.
- **Glass Break Sensor**: reports on the glass breakage sensor status*.
- **Lock**: reports on `Door Locks` and can be used to lock and unlock a lock.
- **Motion Sensor**: reports on motion detected*.
- **Siren**: reports on the siren status*.
- **Smoke Detector**: reports on the smoke sensor status*.
- **Smoke+CO Detector**: reports on the smoke and carbon monoxide sensor status*.
- **Water Sensor**: reports on water sensor status*.

\* Sensor status is only available for SimpliSafe V3 systems and is updated once every 30 seconds, so information displayed in Home Assistant may be delayed. For cases where the default {% term polling %} interval of 30 seconds is too long for automations, enabling a secret alert in the SimpliSafe app will let Home Assistant automatically set the status to triggered for binary sensor devices that have secret alerts. However, due to the way SimpliSafe implements secret alerts, you can only receive push notifications when devices are triggered, not when they are cleared.

## SimpliSafe Plans

SimpliSafe offers several [monitoring plans](https://support.simplisafe.com/articles/alarm-events-monitoring/what-are-the-service-plan-options/6344794a013ba90af0bce6a4). All plans (including the free plan) should work with this integration.  

{% include integrations/config_flow.md %}

## Getting an Authorization Code

{% important %}
You must have multi-factor authentication (MFA) enabled on your SimpliSafe account for the below instructions to work. Without MFA enabled, you will never receive the correct authorization code!
{% endimportant %}

SimpliSafe authenticates users via its web app. Due to technical limitations, there is a manual step when adding the integration. For in-depth guidance, refer to step 6 of [the `simplisafe-python` documentation on authentication](https://simplisafe-python.readthedocs.io/en/latest/usage.html#authentication).

{% include integrations/actions.md %}

## System events

Each SimpliSafe system provides a system event {% term entity %} that captures events from your security system with the following attributes:

- `event_type`, always one of the following:
  - **Automatic test** (`automatic_test`)
  - **Device test** (`device_test`)
  - **Secret alert triggered** (`secret_alert_triggered`)
  - **Sensor paired and named** (`sensor_paired_and_named`)
  - **User initiated test** (`user_initiated_test`).
- `changed_by`: The PIN that triggered the event (if applicable).
- `info`: A human-friendly string describing the event in more detail.
- `sensor_name`: The sensor that triggered the event (if applicable).
- `sensor_serial`: The serial number of the sensor that triggered the event (if applicable).
- `sensor_type`: The type of sensor that triggered the event (if applicable).

### Detecting secret alert events

Home Assistant already uses SimpliSafe secret alerts as triggers to turn on binary sensors. However, if you want to manually listen for them or adapt this example to listen for another type of system event, you can do the following:

1. Enable the secret alert for the device in the SimpliSafe App.
2. Make a note of the serial number of the device.
    - You can see it in the top-left corner of the page where you set the alert.
3. Use the **Event received** trigger on your system event entity, with a condition to match the sensor serial:

  ```yaml
  triggers:
    - trigger: event.received
      target:
        entity_id: event.YOUR_SYSTEM_EVENTS_ENTITY
      options:
        event_type:
          - secret_alert_triggered
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.sensor_serial == 'abc123xyz' }}"
  ```


## Camera events

Each supported SimpliSafe camera also provides its own event {% term entities %}:

- **Motion** (`camera_motion_detected`): on every camera, including the doorbell.
- **Ring** (`ring`): on the doorbell.

For example, use the event entity of your doorbell in the [automation that notifies you when the doorbell rings](#automation-notifying-you-when-the-doorbell-rings).

## `SIMPLISAFE_NOTIFICATION` events

`SIMPLISAFE_NOTIFICATION` events represent system notifications that would appear in the
messages section of the SimpliSafe web and mobile apps. When received, they come with
event data that contains the following keys:

- `category`: The notification category (e.g., `error`)
- `code`: The SimpliSafe code for the notification
- `message`: The actual text of the notification
- `timestamp`: The UTC timestamp of the notification

Note that when Home Assistant restarts, `SIMPLISAFE_NOTIFICATION` events will fire once
again for any notifications still active in the SimpliSafe web and mobile apps. To
prevent this, either (a) clear them in the web/mobile app or (b) use the
`clear_notifications` button provided by the alarm control panel.

## SimpliSafe automation examples

Use the event entities of your cameras and doorbells to react to what happens at your door. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying you when the doorbell rings

Send a notification to your phone when someone rings your SimpliSafe doorbell.

- **Trigger**: Event received
  - **Target**: Front door doorbell (`event.front_door_doorbell`)
  - **Event type**: Ring
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Someone is at the front door.`

{% details "YAML example for notifying you when the doorbell rings" %}

Replace the entity IDs with the ones of your doorbell and notification device.

{% example %}
automation: |
  alias: "Notify me when the doorbell rings"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.front_door_doorbell
      options:
        event_type:
          - ring
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Someone is at the front door."
{% endexample %}

{% enddetails %}

## Removing the integration

The SimpliSafe integration follows the standard integration removal process - no additional steps are required.

{% include integrations/remove_device_service.md %}

