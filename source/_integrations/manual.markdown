---
description: Instructions on how to integrate manual alarms into Home Assistant.
ha_release: 0.7.6
ha_domain: manual
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **Manual Alarm control panel** {% term integration %} enables you to create an alarm system in Home Assistant.

## Configuration

To enable this {% term integration %}, add the following lines to your {% term "`configuration.yaml`" %} file.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual
```

{% configuration %}
name:
  description: The name of the alarm.
  required: false
  type: string
  default: HA Alarm
unique_id:
  description: Create a unique id for the entity.
  required: false
  type: string
code:
  description: >
    If defined, specifies a code to enable or disable the alarm in the frontend.
    Only one of **code** and **code_template** can be specified.
  required: exclusive
  type: string
code_template:
  description: >
    If defined, returns a code to enable or disable the alarm in the frontend; an empty string disables checking the code.
    Inside the template, the variables **from_state** and **to_state** identify the current and desired state.
    Only one of **code** and **code_template** can be specified.
  required: exclusive
  type: string
code_arm_required:
  description: If true, the code is required to arm the alarm.
  required: false
  type: boolean
  default: true
delay_time:
  description: The time in seconds of the 'pending' state before triggering the alarm.
  required: false
  type: integer
  default: 60
arming_time:
  description: The time in seconds of the 'arming' state before effecting a state change.
  required: false
  type: integer
  default: 60
trigger_time:
  description: The time in seconds of the 'triggered' state in which the alarm is firing.
  required: false
  type: integer
  default: 120
disarm_after_trigger:
  description: If true, the alarm will automatically disarm after it has been triggered instead of returning to the previous state.
  required: false
  type: boolean
  default: false
arming_states:
  description: Limit the supported arming states.
  required: false
  type: list
  default: armed_away, armed_home, armed_night, armed_vacation, armed_custom_bypass
armed_custom_bypass/armed_home/armed_away/armed_night/armed_vacation/disarmed/triggered:
  description: State specific settings
  required: false
  type: list
  keys:
    delay_time:
      description: State specific setting for **delay_time** (all states except **triggered**)
      required: false
      type: integer
    arming_time:
      description: State specific setting for **arming_time** (all states except **disarmed** and **triggered**)
      required: false
      type: integer
    trigger_time:
      description: State specific setting for **trigger_time** (all states except **triggered**)
      required: false
      type: integer
{% endconfiguration %}

### Event: Manual alarm bad code attempt

The `manual_alarm_bad_code_attempt` event is fired when an attempt to change the state of a manual alarm control panel (for example, arm or disarm) fails because an invalid code was entered.

#### Event data

- **entity_id** (string): The entity ID of the alarm control panel (for example, `alarm_control_panel.my_alarm`).
- **target_state** (string): The attempted target state (for example, `disarmed`, `armed_away`, `armed_home`).
- **user_id** (string): The user ID who initiated the action (if available).

For an example, see the [automation that notifies on an invalid code attempt](#automation-notifying-on-an-invalid-code-attempt).

## State machine

The state machine of the manual alarm integration is complex but powerful. The
transitions are timed according to three values, **delay_time**, **arming_time**
and **trigger_time**. The values in turn can come from the default configuration
variable or from a state-specific override.

When the alarm is armed, its state first goes to **arming** for a number
of seconds equal to the destination state's **arming_time**, and then
transitions to one of the "armed" states. Note that **code_template**
never receives "arming" in the **to_state** variable; instead,
**to_state** contains the state which the user has requested. However,
**from_state** *can* contain "arming".

When the alarm is triggered, its state goes to **pending** for a number of
seconds equal to the previous state's **delay_time**. Then the alarm transitions to the "triggered"
states. The code is never checked when triggering the alarm, so the
**to_state** variable of **code_template** cannot ever contain "triggered"
either; again, **from_state** *can* contain "triggered".

The alarm remains in the "triggered" state for a number of seconds equal to the
previous state's **trigger_time**. Then, depending on **disarm_after_trigger**,
it goes back to either the previous state or **disarmed**. If the previous
state's **trigger_time** is zero, the transition to "triggered" is entirely
blocked and the alarm remains in the armed state.

Each of the settings is useful in different scenarios. **arming_time** gives
you some time to leave the building (for "armed" states).

**delay_time** can be used to allow some time to disarm the alarm, with
flexibility. For example, you could specify a delay time for the
"armed away" state, to avoid triggering the alarm while the
garage door opens, but not for the "armed home" state.

**trigger_time** is useful to disable the alarm when disarmed, but it can also
be used for example to sound the siren for a shorter time during the night.

## Setting up arming and entry delays

In the configuration example below:

- The only arming states allowed are `armed_away` and `armed_home`.
- The `disarmed` state never triggers the alarm.
- The `armed_home` state will leave no time to leave the building or disarm the alarm.
- The other states will give 30 seconds to leave the building before triggering the alarm, and 20 seconds to disarm the alarm when coming back.

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual
    name: Home Alarm
    unique_id: a_very_unique_id
    code: "1234"
    arming_time: 30
    delay_time: 20
    trigger_time: 4
    arming_states:
      - armed_away
      - armed_home
    disarmed:
      trigger_time: 0
    armed_home:
      arming_time: 0
      delay_time: 0
```

## Manual alarm control panel automation examples

Use your sensors to trigger the alarm, and get notified about what the alarm does. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying on an invalid code attempt

Send a notification when someone enters an invalid code to arm or disarm the alarm.

- **Trigger**: Manual event received
  - **Event type**: `manual_alarm_bad_code_attempt`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The alarm, user, and state, using the template from the YAML example

{% details "YAML example for a notification on an invalid code attempt" %}

Replace the entity ID with the one of your notification device.

{% example %}
automation: |
  alias: "Notify on invalid manual alarm code attempt"
  triggers:
    - trigger: event
      event_type: manual_alarm_bad_code_attempt
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Invalid alarm code attempt for {{ trigger.event.data.entity_id }}
          by user ID {{ trigger.event.data.user_id }}
          while attempting to set state {{ trigger.event.data.target_state }}.
{% endexample %}

{% enddetails %}

### Automation: Triggering the alarm while armed away

Trigger the alarm when motion is detected or a door or window opens while the alarm is armed away.

- **Trigger**: State changed
  - **Entity**: Your motion sensors (`sensor.pir1` and `sensor.pir2`)
  - **To**: `active`
- **Trigger**: State changed
  - **Entity**: Your door and window sensors (`sensor.door` and `sensor.window`)
  - **To**: `open`
- **Condition**: State
  - **Entity**: Home Alarm (`alarm_control_panel.home_alarm`)
  - **State**: Armed away
- **Action**: Trigger alarm
  - **Target**: Home Alarm (`alarm_control_panel.home_alarm`)

{% details "YAML example for triggering the alarm while armed away" %}

Replace the entity IDs with the ones of your sensors and alarm control panel, and the states with the ones your sensors report.

{% example %}
automation: |
  alias: "Trigger alarm while armed away"
  triggers:
    - trigger: state
      entity_id:
        - sensor.pir1
        - sensor.pir2
      to: "active"
    - trigger: state
      entity_id:
        - sensor.door
        - sensor.window
      to: "open"
  conditions:
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: armed_away
  actions:
    - action: alarm_control_panel.alarm_trigger
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### Automation: Notifying when the alarm is triggered

Send a notification when the alarm goes off.

- **Trigger**: State changed
  - **Entity**: Home Alarm (`alarm_control_panel.home_alarm`)
  - **To**: Triggered
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `ALARM! The alarm has been triggered`

{% details "YAML example for a notification when the alarm is triggered" %}

Replace the entity IDs with the ones of your alarm control panel and notification device.

{% example %}
automation: |
  alias: "Send notification when alarm triggered"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "triggered"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "ALARM! The alarm has been triggered"
{% endexample %}

{% enddetails %}

### Automation: Disarming the alarm when the door is unlocked by keypad

Disarm the alarm when the front door is unlocked with its keypad. Many Z-Wave locks report alarm type `19` when they are unlocked by keypad. The action uses the code from the [configuration example](#setting-up-arming-and-entry-delays).

- **Trigger**: State changed
  - **Entity**: Your front door lock alarm type sensor (`sensor.front_door_lock_alarm_type`)
  - **To**: `19`
- **Action**: Disarm alarm
  - **Target**: Home Alarm (`alarm_control_panel.home_alarm`)
  - **Code**: `1234`

{% details "YAML example for disarming the alarm when the door is unlocked by keypad" %}

Replace the entity IDs with the ones of your lock sensor and alarm control panel, and `1234` with your alarm code.

{% example %}
automation: |
  alias: "Disarm alarm when door unlocked by keypad"
  triggers:
    - trigger: state
      entity_id: sensor.front_door_lock_alarm_type
      to: "19"
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### Automation: Notifying when the alarm is armed, disarmed, or pending

Send a notification with the new state and the time when the alarm is armed away or home, disarmed, or pending.

- **Trigger**: State changed
  - **Entity**: Home Alarm (`alarm_control_panel.home_alarm`)
  - **To**: Disarmed, Pending, Armed away, and Armed home
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The new state and the time, using the template from the YAML example

{% details "YAML example for notifications when the alarm state changes" %}

Replace the entity IDs with the ones of your alarm control panel and notification device.

{% example %}
automation: |
  alias: "Send notification when alarm state changes"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to:
        - "disarmed"
        - "pending"
        - "armed_away"
        - "armed_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          ALARM! The alarm is {{ trigger.to_state.state }}
          at {{ now().strftime('%H:%M') }}
{% endexample %}

{% enddetails %}
