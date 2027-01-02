---
description: Instructions on how to integrate AnyList shopping lists with Home Assistant.
ha_release: 2026.11
ha_domain: any_list
related:
  - docs: /integrations/todo/
    title: To-do list integration documentation
  - docs: /dashboards/todo-list/
    title: To-do list card
  - url: https://www.anylist.com/
    title: AnyList
---

The **AnyList** {% term integration %} connects your [AnyList](https://www.anylist.com/) shopping lists to Home Assistant. Each AnyList shopping list is represented by a Home Assistant to-do list entity.

You can add, rename, complete, reopen, edit, and remove shopping-list items from Home Assistant. Lists created, renamed, or removed in AnyList are reflected in Home Assistant without reconfiguring the integration.

## How you can use this integration

- Keep your shopping lists on a Home Assistant dashboard while managing the same lists in the AnyList app.
- Automatically add supplies to a shopping list when a device reports that they need replacing.
- Get a reminder when your shopping list has enough incomplete items to plan a shopping trip.

## Prerequisites

You need an AnyList account with an email address and password.

{% include integrations/config_flow.md %}

### Configuration parameters

{% configuration_basic %}
Email:
  description: "The email address associated with your AnyList account."
Password:
  description: "The password used to sign in to your AnyList account."
{% endconfiguration_basic %}

## Supported functionality

### To-do lists

The integration creates one to-do list entity for each AnyList shopping list. The entity state is the number of incomplete items in that list.

The following item properties are synchronized:

- Item name
- Completed or incomplete status
- Description

## AnyList automation examples

These examples use an AnyList shopping list with the entity ID `todo.groceries`. Replace it with your own list's entity ID. You can create the automations under {% my automations title="**Settings** > **Automations & scenes**" %}.

{% include docs/paste_yaml_tip.md %}

### Automation: Add batteries to your shopping list

If a device has a sensor that reports its battery level, you can add replacement batteries to AnyList when the battery drops below 20%. Replace `sensor.front_door_battery` with your battery sensor and change the item name to the type of battery you need.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Front door battery
  - **Below**: `20` 
- **Action**: Add to-do list item
  - **Target**: Your AnyList shopping list
  - **Item name**: `Replacement batteries`

{% details "YAML example for adding replacement batteries" %}

{% example %}
automation: |
  alias: "Add replacement batteries to AnyList"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.front_door_battery
      below: 20
  actions:
    - action: todo.add_item
      target:
        entity_id: todo.groceries
      data:
        item: "Replacement batteries"
{% endexample %}

{% enddetails %}

### Automation: Remind yourself to go shopping

The state of each AnyList to-do list shows the number of incomplete items. This automation creates a notification in Home Assistant when the number of incomplete items increases from fewer than 10 to 10 or more.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Groceries list
  - **Above**: `9`
- **Action**: Create persistent notification
  - **Message**: `There are at least 10 items on the grocery list.`
  - **Title**: `Time to go shopping`

{% details "YAML example for a shopping reminder" %}

{% example %}
automation: |
  alias: "Remind me to go shopping"
  triggers:
    - trigger: numeric_state
      entity_id: todo.groceries
      above: 9
  actions:
    - action: persistent_notification.create
      data:
        title: "Time to go shopping"
        message: "There are at least 10 items on the grocery list."
{% endexample %}

{% enddetails %}

## Data updates

Changes made in Home Assistant are sent to AnyList immediately. Changes made in AnyList are delivered to Home Assistant through AnyList's realtime connection, without periodic polling.

## Known limitations

The integration exposes AnyList shopping lists only. Recipes and meal planning are not included.

### Unofficial API

AnyList does not provide a public API. Changes to the AnyList service may temporarily affect the integration until it is updated.

### Internet connection

An internet connection is required because all data is synchronized through AnyList's cloud service.

## Troubleshooting

{% details "Can't sign in to AnyList" %}

### Symptom: "Invalid authentication" or a request to sign in again

Home Assistant shows "Invalid authentication" while setting up AnyList, or asks you to sign in again after the integration was previously working.

#### Description

The sign-in credentials were not accepted, or the saved authentication is no longer valid.

#### Resolution

1. Check that you can sign in to the [AnyList website](https://www.anylist.com/) using your current email address and password.
2. If setup failed, enter those credentials again in Home Assistant.
3. If Home Assistant asks you to sign in again, enter your AnyList password in the reauthentication prompt. If you changed your email address in AnyList, replace the prefilled email address with the new one. Use the same AnyList account you originally connected.

{% enddetails %}

{% details "Can't connect to AnyList" %}

### Symptom: "Failed to connect" or unavailable shopping lists

Home Assistant shows "Failed to connect" during setup, or your AnyList entities become unavailable.

#### Description

Home Assistant cannot reach the AnyList cloud service, which may be caused by a network problem or a temporary service outage.

#### Resolution

1. Check that Home Assistant has an internet connection.
2. Check whether your shopping lists are accessible in the AnyList app or website. If AnyList is temporarily unavailable, try again when the service is working.
3. If the problem continues after connectivity is restored, check {% my logs title="**Settings** > **System** > **Logs**" %} for errors related to AnyList.

{% enddetails %}

{% details "A shopping list is missing" %}

### Symptom: An AnyList shopping list is missing

A list visible in AnyList does not appear as a to-do list in Home Assistant.

#### Description

Home Assistant only shows shopping lists from the AnyList account used during setup. A list that has not synchronized yet will not appear.

#### Resolution

1. Check that the missing list is a shopping list. Recipes and meal plans are not supported.
2. Confirm that Home Assistant is connected to the AnyList account that contains the list.
3. If the list still does not appear, reload the AnyList integration under {% my integrations title="**Settings** > **Devices & services**" %} to request a fresh synchronization.

{% enddetails %}

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}
