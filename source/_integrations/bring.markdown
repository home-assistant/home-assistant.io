---
description: Instructions on how to integrate the Bring! todo list with Home Assistant.
ha_release: 2024.2
ha_domain: bring
related:
  - docs: /integrations/todo
    title: To-do list integration documentation
  - docs: /integrations/#to-do-list
    title: List of to-do list integrations
  - docs: /dashboards/todo-list/
    title: To-do list card
  - url: https://www.getbring.com/
    title: Bring!
---

The **Bring!** {% term integration %} allows you to sync your [Bring!](https://www.getbring.com/) shopping lists with Home Assistant.

## About Bring!  

**Bring!** is a grocery shopping list app that allows users to create shared lists and organize grocery shopping with family, partners, or roommates.  

Available as a mobile app on [Google Play for Android](https://play.google.com/store/apps/details?id=ch.publisheria.bring) and the [App Store for iOS](https://apps.apple.com/app/id580669177). **Bring!** also offers a web version at [web.getbring.com](https://web.getbring.com).  

## How you can use this integration

- **Automated notifications**: Receive alerts on your phone when essential items are added to your list or when the quantity of items reaches a set value.
- **List updates based on events**: Automatically add items to your shopping list when appliances are low on supplies, like dishwasher salt, or need routine maintenance, such as tub cleaner for the washer.
- **Voice control**: Add items to your **Bring!** shopping list using [Assist](/voice_control/), Home Assistant’s voice assistant.
- **Geofencing**: Receive reminders when you are near a specific store and need to pick up items, based on your location.

## Prerequisites

For authentication, the integration requires the `email` and `password` of your **Bring!** account. If you don’t have an account, you can sign up via the mobile app or the web version.

If you signed up using **Apple ID**, **Google Sign-in**, or **Facebook Login**, you will need to create a password to use the integration.

- On mobile: Open the Bring! app and go to **Profile** > **More settings** > **Change password**.  
- On the web: Visit **Settings** > **Reset password** or go directly to [Reset Password](https://web.getbring.com/app/settings/resetpassword).

You can still log in with your existing authentication method afterward.

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Email:
  description: "The email address associated with your Bring! account."
Password:
  description: "The password to log in to your Bring! account."
{% endconfiguration_basic %}

## Sensors

- **Urgent**: Shows the number of items tagged with the **Urgent** badge on the shopping list. Completed items are excluded.
- **On occasion**: Displays the count of items marked with the **If convenient** badge.
- **Discount only**: Indicates the number of items tagged with the **Offer** badge.
- **Region & Language**: The sensor can be used for diagnostics. If everything is set correctly, it will display the selected region for the shopping list. If it shows **Unknown**, the region has not been set properly in the **Bring!** app.
- **List access**: Indicates whether the shopping list is **personal** (private) or **shared** (accessible to others).

## Events

- **Activities:** The event entity displays the most recent activity on a Bring! shopping list, including the activity type and the profile picture of the user who performed it. There are three types of activities: *Items added* (when a user adds items to the list), *Items removed* (when a user removes items), and *Items changed* (when a user modifies item details or quantity). The event attributes provide additional details, including the list of added, removed, or modified items, the user's name, and the exact time of the activity.
- **Notifications:** The event entity is triggered when a list member sends a notification from the **Bring!** app to the other members of the list. The event types are `going_shopping`, `changed_list`, `shopping_done` and `urgent_message`, matching the notifications offered in the app and by the `bring.send_message` action. The event attributes contain the sender's name and, for urgent messages, the items concerned. Notifications are only received while push updates are active (see [Data updates](#data-updates)).


{% include integrations/actions.md %}

## Bring! automation examples

Use your Bring! shopping lists to know when it is time to go shopping. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example, or import it as a blueprint.

{% include docs/paste_yaml_tip.md %}

### Automation: Grocery shopping reminder

Get notified when it's time to go grocery shopping. A notification is sent when your shopping list reaches a set threshold or when urgent items are added.

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/bring-grocery-shopping-reminder/843123" %}

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Shopping list (`todo.shopping_list`)
  - **Above**: `10`
  - **Trigger ID**: `shopping list too long`
- **Trigger**: Numeric state crossed threshold
  - **Entity**: Shopping list Urgent (`sensor.shopping_list_urgent`)
  - **Above**: `0`
  - **Trigger ID**: `shopping is urgent`
- **Action**: Choose
  - **Option 1**: Triggered by `shopping list too long`, then Send a notification with the title `Shopping needed soon 🛒` and the message from the YAML example
  - **Option 2**: Triggered by `shopping is urgent`, then Send a notification with the title `🚨 Time to go shopping! 🛒` and the message from the YAML example
- **Action**: Wait for time to pass (delay)
  - **Duration**: 1 hour

{% details "YAML example for a grocery shopping reminder" %}

Replace the entity IDs with the ones of your Bring! shopping list and its urgent items sensor.

{% example %}
automation: |
  alias: "Bring!: Grocery shopping reminder"
  description: >
    Get notified when it's time to go grocery shopping. A notification is sent
    when your shopping list reaches a set threshold or when urgent items are
    added.
  triggers:
    - trigger: numeric_state
      entity_id: todo.shopping_list
      above: 10
      id: "shopping list too long"
    - trigger: numeric_state
      entity_id: sensor.shopping_list_urgent
      above: 0
      id: "shopping is urgent"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "shopping list too long"
          sequence:
            - action: notify.notify
              data:
                title: "Shopping needed soon 🛒"
                message: >
                  The list is getting long, plan a trip to the grocery shop in
                  the next days.
        - conditions:
            - condition: trigger
              id: "shopping is urgent"
          sequence:
            - action: notify.notify
              data:
                title: "🚨 Time to go shopping! 🛒"
                message: "Urgent groceries needed! Grab your shopping bag and go!"
    - delay:
        hours: 1
{% endexample %}

{% enddetails %}

## Data updates  

This integration receives changes to your lists as push updates from the **Bring!** service. When an item is added, completed or removed in the **Bring!** app, the affected list is refreshed in Home Assistant within a few seconds. Home Assistant opens a secure outbound connection for this (port 443), so your instance does not need to be reachable from the internet. While push updates are active, the integration additionally polls every 60 minutes as a safety net.

Push updates are being enabled gradually by **Bring!**. Until they are available for your account, or whenever the push connection is interrupted, the integration falls back to {% term polling %} the **Bring!** service every 90 seconds. Changes made in Home Assistant, such as adding an item, are always applied immediately. If you prefer a less frequent update, **custom polling interval** can also be defined — see [Defining a custom polling interval](/common-tasks/general/#defining-a-custom-polling-interval) for details.

## Known limitations

- Changes made in Home Assistant are reflected instantly in the **Bring!** app. Changes in the Bring! app usually arrive within a few seconds through push updates; while push updates are not available, they may be delayed by up to 90 seconds due to the polling interval.
- To receive push notifications in the **Bring!** app when items are added or removed in Home Assistant, or when triggered by the `bring.send_message` action, it is recommended to use a dedicated account (such as `email:name+ha@example.com`) when setting up the integration.

## Troubleshooting

The **Bring!** integration relies on an active internet connection to communicate with Bring!. If you encounter issues, verify that your network connection is stable. Additionally, the Bring! service itself may experience downtime, whether unexpected or due to scheduled maintenance.

- A **502 - Bad Gateway** error (`aiohttp.client_exceptions.ClientResponseError: 502, message='Bad Gateway'`) is known to occur occasionally (1–2 times per day) but is usually temporary. The integration will retry automatically after 90 seconds, so there’s no need to take action.

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue reoccurs, stop the debug logging again (*download of debug log file will start automatically*). Further, if still possible, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}
