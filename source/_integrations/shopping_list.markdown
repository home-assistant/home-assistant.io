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
For example, it can send a notification when someone adds an item to the list.
When you select the notification in the [Home Assistant Companion app](https://companion.home-assistant.io/), it opens the list.

The event has the following data:

- `action`: What happened to the item. The possible values are listed below.
- `item`: The details of the item that changed:
  - `item.id`: The unique ID of the item.
  - `item.name`: The text of the item, for example `Milk`.
  - `item.complete`: `true` if the item is marked as complete, otherwise `false`.

The possible values for `action` here are as follows.

- `add`: A new item being added.
- `update`: An item being updated (unless using the `shopping_list.complete_item` action, or one of the whole list actions).
- `complete`: An item being completed (via the `shopping_list.complete_item` action only).
- `remove`: An item being removed.

```yaml
alias: "Notify on new shopping list item"
triggers:
  - trigger: event
    event_type: shopping_list_updated
    event_data:
      action: "add"
actions:
  - action: notify.notify
    data:
      message: "{{ trigger.event.data.item.name }} has been added to the shopping list"
      data:
        clickAction: "/todo?entity_id=todo.shopping_list"
        url: "/todo?entity_id=todo.shopping_list"
```

An automation can also react to a `shopping_list_updated` event with one of the following actions:

- `clear`: A completed item was cleared from the list.
- `sorted`: The items in the list were sorted by name.
- `reorder`: An item has been reordered in the list.
- `update_list`: All items have been updated, such as via the `shopping_list.complete_all` or `shopping_list.incomplete_all` actions.

In these cases, the event does not return a list item.
