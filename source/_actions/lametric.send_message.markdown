---
title: "Send a message"
action: lametric.send_message
domain: lametric
description: "Shows a message on a LaMetric device through its notify entity, with an icon, a sound, and notification options."
since: "2027.1"
related_actions:
  - notify.send_message
  - lametric.message
---

The **Send a message** action shows a message on a LaMetric device, through the notify entity of the device. You can choose the icon or animation, play a sound, and set how the notification is shown.

{% include actions/ui_header.md %}

To send a message from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the LaMetric notify entity.
6. From the actions shown for that target, under **LaMetric**, select **Send a message**.
7. In **Message**, enter the text to show.
8. _Optional_: set an icon, a sound, how many times the sound repeats, the number of cycles, an icon type, and a priority.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Message:
  description: The message to display.
  required: true
Icon ID:
  description: "The ID number of the icon or animation to display. The full list of icons and their IDs is at [developer.lametric.com/icons](https://developer.lametric.com/icons). Defaults to `a7956`."
  required: false
Sound:
  description: "The notification sound to play. See [Notification sounds](/integrations/lametric/#notification-sounds) for the full list."
  required: false
Custom sound:
  description: "An MP3 file to play instead of a built-in sound: pick one from your media, or enter its URL. When a sound is selected as well, it plays when the file cannot be fetched."
  required: false
Cycles:
  description: "How many times to display the message. Set to 0 to keep it on screen until it is dismissed. Defaults to 1."
  required: false
Icon type:
  description: "The type of icon to display, indicating the nature of the notification. One of none, info, or alert. Defaults to none."
  required: false
Priority:
  description: "The priority of the notification. When the device is running in screensaver or kiosk mode, only critical notifications are accepted. One of info, warning, or critical. Defaults to info."
  required: false
Repeat:
  description: "How many times to play the sound with the message. Set to 0 to keep playing it until the notification is dismissed. Does not apply to sounds fetched from a URL. Defaults to 1."
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `lametric.send_message`. A basic example looks like this:

{% example %}
action: |
  action: lametric.send_message
  target:
    entity_id: notify.my_lametric_message
  data:
    message: "Hello there!"
{% endexample %}

This shows the text "Hello there!" with the default icon on the LaMetric device of the notify entity.

### Options in YAML

{% options_yaml %}
message:
  description: >
    The message to display.
  required: true
  type: string
icon:
  description: >
    The ID number of the icon or animation to display. The full list of icons and their IDs is at [developer.lametric.com/icons](https://developer.lametric.com/icons).
  required: false
  type: string
  default: a7956
sound:
  description: >
    The notification sound to play. See [Notification sounds](/integrations/lametric/#notification-sounds) for the full list.
  required: false
  type: string
sound_url:
  description: >
    An MP3 file to play instead of a built-in sound: a media source ID of a file in Home Assistant, or the URL of the file. When `sound` is set as well, that sound plays when the file cannot be fetched. The device fetches the file itself, so it must be able to reach Home Assistant, or the URL, on the network.
  required: false
  type: string
cycles:
  description: >
    How many times to display the message. Set to `0` to keep it on screen until it is dismissed.
  required: false
  type: integer
  default: 1
icon_type:
  description: >
    The type of icon to display, indicating the nature of the notification. One of `none`, `info`, or `alert`.
  required: false
  type: string
  default: none
priority:
  description: >
    The priority of the notification. When the device is running in screensaver or kiosk mode, only `critical` notifications are accepted. One of `info`, `warning`, or `critical`.
  required: false
  type: string
  default: info
repeat:
  description: >
    How many times to play the sound with the message. Set to `0` to keep playing it until the notification is dismissed. Does not apply to sounds fetched from a URL.
  required: false
  type: integer
  default: 1
{% endoptions_yaml %}

{% include actions/targets.md domain="notify" entity_type="LaMetric notify entity" example="notify.my_lametric_message" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: show a critical alert when the washing machine is done

When the washing machine finishes, show a message with a sound that stays on screen until you dismiss it. The `critical` priority makes sure it also shows when the device is in screensaver or kiosk mode.

- **Trigger**: State changed
  - **Entity**: Washing machine (`binary_sensor.washing_machine_running`)
  - **From**: On
  - **To**: Off
- **Action**: Send a message
  - **Target**: My LaMetric Message (`notify.my_lametric_message`)
  - **Message**: The laundry is done.
  - **Sound**: Positive 1
  - **Cycles**: 0
  - **Priority**: Critical

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "LaMetric: laundry done"
  triggers:
    - trigger: state
      entity_id: binary_sensor.washing_machine_running
      from: "on"
      to: "off"
  actions:
    - action: lametric.send_message
      target:
        entity_id: notify.my_lametric_message
      data:
        message: "The laundry is done."
        sound: positive1
        cycles: 0
        priority: critical
{% endexample %}

{% enddetails %}

### Automation: show an alert when the doorbell rings

When someone presses the doorbell, play a knock sound and show a message with a doorbell icon. The `alert` icon type marks it as an alert, and the `critical` priority makes sure it also shows when the device is in screensaver or kiosk mode.

- **Trigger**: State changed
  - **Entity**: Doorbell (`binary_sensor.doorbell`)
  - **From**: Off
  - **To**: On
- **Action**: Send a message
  - **Target**: My LaMetric Message (`notify.my_lametric_message`)
  - **Message**: Ding dong!
  - **Icon ID**: a13710
  - **Sound**: Knock knock
  - **Icon type**: Alert
  - **Priority**: Critical

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "LaMetric: doorbell alert"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      from: "off"
      to: "on"
  actions:
    - action: lametric.send_message
      target:
        entity_id: notify.my_lametric_message
      data:
        message: "Ding dong!"
        icon: "a13710"
        sound: knock-knock
        icon_type: alert
        priority: critical
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
