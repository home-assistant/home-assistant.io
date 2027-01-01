---
description: Instructions on how to set up Verisure devices within Home Assistant.
ha_release: pre 0.7
ha_domain: verisure
---

Home Assistant has support to integrate your [Verisure](https://www.verisure.com/) devices.

There is currently support for the following device types within Home Assistant:

- Alarm
- Camera
- Switch (Smartplug)
- Sensor (Thermometers and Hygrometers)
- Lock
- Binary sensor (Door & Window)

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

## Alarm control panel

The Verisure alarm control panel platform allows you to control your [Verisure](https://www.verisure.com/) Alarms.

The requirement is that you have set up your Verisure hub first, with the instruction above.

The `changed_by` attribute enables one to be able to take different actions depending on who armed/disarmed the alarm in [automation](/getting-started/automation/).

For an example, see the [automation that notifies you when the alarm status changes](#automation-notifying-when-the-alarm-status-changes).

{% include integrations/actions.md %}

## Binary sensor

- Ethernet status
- Secure mode: On when Verisure reports secure mode as active for a lock, and off when it is inactive. In secure mode, the door is locked from both the inside and the outside. On a Yale Doorman, it can then only be opened with a code or key tag from the outside, or with a remote control. Only available for locks that support it. Secure mode can't be changed from Home Assistant.

## Sensor

- Arm status: Reports whether arming the alarm requires bypassing a device (for example, an open door or window).
  The state is `ready` when you can arm without bypassing and `bypass_needed` when bypassing is required.
  Use it in an automation to notify you before you leave or to prevent an arm attempt when bypassing would be required.

## Lock

| method state attribute | Description |
| ------- | ----------- |
| thumb | Lock was locked/unlocked by interior thumb switch |
| star | Lock was locked by exterior star button |
| code | Lock was unlocked by exterior code |
| auto | Lock was locked/unlocked automatically by Verisure rule |
| remote | Lock was locked/unlocked automatically by Verisure App |

## Verisure automation examples

Use the Verisure alarm control panel to stay informed about your alarm. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when the alarm status changes

Send a notification when the alarm status changes, with the old and new status and who changed it.

- **Trigger**: State changed
  - **Entity**: Your Verisure alarm (`alarm_control_panel.alarm_1`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The old and new status and the `changed_by` attribute, using the template from the YAML example

{% details "YAML example for a notification when the alarm status changes" %}

Replace the entity IDs with the ones of your Verisure alarm and notification device.

{% example %}
automation: |
  alias: "Alarm status changed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.alarm_1
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Alarm changed from {{ trigger.from_state.state }}
          to {{ trigger.to_state.state }}
          by {{ trigger.to_state.attributes.changed_by }}
{% endexample %}

{% enddetails %}

## Limitations and known issues

Some users have reported that this integration currently doesn't work in the following countries:

- France
- Ireland
- Italy
- Spain

## Troubleshooting

If you get an error message stating something like *"The code for lock.XXX doesn't match pattern `^\d{0}$`."*, make sure the number of digits for your code matches the number defined in the [configuration options](#options).
