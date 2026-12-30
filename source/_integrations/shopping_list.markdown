---
description: Keep a shopping list in Home Assistant, and add items from a dashboard, with your voice, or from an automation.
ha_release: '0.50'
ha_domain: shopping_list
---

The **Shopping list** {% term integration %} keeps a shopping list in Home Assistant.
During onboarding, Home Assistant sets it up for you.
The list is a to-do {% term entity %} called **Shopping list**.

You find the list on the **To-do lists** dashboard in the sidebar.
To show it on another dashboard, add a [To-do list card](/dashboards/todo-list/).
With [Assist](/voice_control/), you can add items with your voice.
For example, say "Add eggs to my shopping list."

The Shopping list integration has one list, and you can set it up only once.
For more lists, add the [Local to-do](/integrations/local_todo/) integration, once for each list.

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

## Using in automations

Home Assistant fires a `shopping_list_updated` event when the list or an item on it changes.
An automation can react to this event.
For example, the [automation that notifies you about new items](#automation-notifying-when-an-item-is-added) sends a notification when someone adds an item to the list.

The event has the following data:

- `action`: What changed. It has one of the following values:
  - `add`: A new item is added.
  - `update`: An item is updated (unless using the `shopping_list.complete_item` action, or one of the whole list actions).
  - `complete`: An item is completed (using the `shopping_list.complete_item` action only).
  - `remove`: An item is removed.
  - `clear`: The completed items are removed from the list.
  - `sorted`: The items are sorted by name.
  - `reorder`: An item is moved to another place in the list.
  - `update_list`: All items are updated, for example with the `shopping_list.complete_all` or `shopping_list.incomplete_all` actions.
- `item`: The item that changed. For the `clear`, `sorted`, `reorder`, and `update_list` actions, the event has no item. The item has the following data:
  - `item.id`: The unique ID of the item.
  - `item.name`: The text of the item, for example `Milk`.
  - `item.complete`: `true` if the item is marked as complete, otherwise `false`.

## Shopping list automation examples

Use the `shopping_list_updated` event to react to changes to your shopping list. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying when an item is added

Send a notification to your phone when someone adds an item to the shopping list. When you select the notification in the [Home Assistant Companion app](https://companion.home-assistant.io/), it opens the list.

- **Trigger**: Manual event received
  - **Event type**: `shopping_list_updated`
  - **Event data**: `action: add`
- **Action**: Send a notification via mobile_app_your_phone
  - **Message**: The name of the item, using the template from the YAML example
  - **Data**: `clickAction` and `url`, which open the shopping list

{% details "YAML example for a notification when an item is added" %}

Replace `notify.mobile_app_your_phone` with the notification action of your phone.

{% example %}
automation: |
  alias: "Notify on new shopping list item"
  triggers:
    - trigger: event
      event_type: shopping_list_updated
      event_data:
        action: "add"
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: >
          {{ trigger.event.data.item.name }} has been added to the shopping
          list.
        data:
          clickAction: "/todo?entity_id=todo.shopping_list"
          url: "/todo?entity_id=todo.shopping_list"
{% endexample %}

{% enddetails %}
