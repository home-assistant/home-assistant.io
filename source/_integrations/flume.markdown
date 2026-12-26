---
description: Documentation about the flume sensor.
ha_release: 0.103
ha_domain: flume
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **Flume** {% term integration %} will show you the current [Flume](https://flumewater.com/) status for the given Device ID.

Flume monitors the real-time status of your home water meter. Allowing the end-user to detect small leaks, gain real-time information on household water consumption, set water goals and budgets, and receive push notifications when suspicious water activities occur. 

{% include integrations/config_flow.md %}

You can find your Client ID and Client Secret under "API Access" on the [settings page](https://portal.flumewater.com/#settings).

To add `Flume` to your installation, go to {% my integrations title="**Settings** > **Devices & services**" %} in the UI, click the button with `+` sign and from the list of integrations select **Flume**.

## Notifications

Flume notifications are fetched every 5 minutes and are available via the `flume.list_notifications` action. Some notifications are available via the following binary sensors:

- High flow
- Leak detected

To clear these notifications, use your Flume app or the [Flume notifications portal](https://portal.flumewater.com/notifications). The **High flow** and **Leak detected** sensors stay on until you do.

The **Battery** and **Connectivity** sensors do not use notifications. They report what your Flume device reports directly and are checked every hour. After you replace the batteries, the battery status updates on its own, with nothing for you to clear. The **Low battery** notification stays in your Flume app, and in the `flume.list_notifications` response, until you clear it.

For an automation that uses this action, see the [Flume automation examples](#flume-automation-examples).

## Configuration for binary sensor

The following YAML creates a binary sensor. This requires the default sensor to be configured successfully.

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
    - name: "Flume Flow Status"
      state: >-
        {{ states('sensor.flume_sensor') != "0" }}
```

## Flume automation examples

Use the `flume.list_notifications` action to get your Flume alerts in Home Assistant. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send a notification of the most recent usage alert

Every 5 minutes, get the Flume notifications and send the most recent usage alert as a Home Assistant notification.

- **Trigger**: Time pattern
  - **Minutes**: `/5`
- **Action**: List notifications
  - **Flume**: Your Flume account
  - **Response variable**: `notifications`
- **Action**: If-then
  - **If**: Template, which checks if there is a usage alert
  - **Then**: Send a notification message
    - **Target**: My Device (`notify.my_device`)
    - **Message** and **Title**: The message and title of the most recent usage alert, using the templates from the YAML example

{% details "YAML example for a usage alert notification" %}

Replace `YOUR_CONFIG_ENTRY_ID` with the config entry ID of your Flume integration, and `notify.my_device` with your notification device.

{% example %}
automation: |
  alias: "Notify: flume"
  triggers:
    - trigger: time_pattern
      minutes: /5
  actions:
    - action: flume.list_notifications
      data:
        config_entry: YOUR_CONFIG_ENTRY_ID
      response_variable: notifications
    - if:
        - >
          {{ notifications.notifications
             | selectattr('type', 'equalto', 1) | list | length > 0 }}
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: >
              {%- set usage_alert = notifications.notifications
                | selectattr('type', 'equalto', 1)
                | sort(attribute='created_datetime', reverse=true)
                | first %}
              {{ usage_alert.message }}
            title: >
              {%- set usage_alert = notifications.notifications
                | selectattr('type', 'equalto', 1)
                | sort(attribute='created_datetime', reverse=true)
                | first %}
              {{ usage_alert.title }}
{% endexample %}

{% enddetails %}
