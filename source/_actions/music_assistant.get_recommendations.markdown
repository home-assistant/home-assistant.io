---
title: "Get recommendations"
action: music_assistant.get_recommendations
domain: music_assistant
response: required
description: "Retrieves the recommendation rows of Music Assistant."
related_actions:
  - music_assistant.get_recommendation_items
  - music_assistant.play_media
---

Use this action to retrieve the recommendation rows of Music Assistant, such as recently played items or forgotten tracks. The rows come without their items. To get the items of a row, use the [Get recommendation items](/actions/music_assistant.get_recommendation_items/) action.

This action does not change anything on a player.

{% include actions/ui_header.md %}

To use this action from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Music Assistant: Get recommendations**.
6. Fill in the options you want to use.
7. In the **Response variable** field, enter a name to store the data in.
8. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label. You select the Music Assistant instance through the **Music Assistant instance** option instead.

### Options in the UI

{% options_ui %}
Music Assistant instance:
  description: The Music Assistant instance to use.
Username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `music_assistant.get_recommendations`. A basic example looks like this:

{% example %}
action: |
  action: music_assistant.get_recommendations
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
  response_variable: result
{% endexample %}

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The ID of the Music Assistant instance to use. Select the instance from the dropdown in the visual editor, then switch to YAML to read the value.
  required: true
  type: string
username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
  required: false
  type: string
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The action returns a `recommendations` list with all rows. Each row has a `name`, a `provider`, and an `item_id`. Pass the `provider` and the `item_id` to the [Get recommendation items](/actions/music_assistant.get_recommendation_items/) action to retrieve the items in the row.

## Good to know

- Recommendations depend on the user: each Music Assistant user gets their own.
- The action returns every row, including rows that are hidden in Music Assistant.
- Running the action as a specific Music Assistant user requires Music Assistant server version 2.11 or later.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Script: list the available rows

Find out which rows you can use. This script shows the name, provider, and item ID of every row in a notification.

- **Action**: Get recommendations
  - **Music Assistant instance**: your Music Assistant instance
  - **Response variable**: `result`
- **Action**: Create persistent notification
  - **Message**: one line for each row, with its name, provider, and item ID

{% details "YAML example for listing the available rows" %}

{% example %}
script: |
  alias: "List the recommendation rows"
  sequence:
    - action: music_assistant.get_recommendations
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
      response_variable: result
    - action: persistent_notification.create
      data:
        title: "Recommendation rows"
        message: >
          {% for row in result.recommendations %}

          - {{ row.name }}: {{ row.provider }}, {{ row.item_id }}

          {% endfor %}
{% endexample %}

{% enddetails %}

### Script: play a surprise row

Can't decide what to listen to? This script picks a random row and plays its items on the living room speaker.

- **Action**: Get recommendations
  - **Music Assistant instance**: your Music Assistant instance
  - **Response variable**: `result`
- **Action**: Define variables
  - **row**: `{{ result.recommendations | random }}`
- **Action**: Get recommendation items
  - **Music Assistant instance**: your Music Assistant instance
  - **Provider**: `{{ row.provider }}`
  - **Item ID**: `{{ row.item_id }}`
  - **Response variable**: `content`
- **Condition**: Template
  - **Value template**: the row has at least one item
- **Action**: Play media
  - **Target**: Living room speaker
  - **Media ID(s)**: the URIs of the items in the row

{% details "YAML example for playing a surprise row" %}

{% example %}
script: |
  alias: "Play a surprise row"
  sequence:
    - action: music_assistant.get_recommendations
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
      response_variable: result
    - variables:
        row: "{{ result.recommendations | random }}"
    - action: music_assistant.get_recommendation_items
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
        provider: "{{ row.provider }}"
        item_id: "{{ row.item_id }}"
      response_variable: content
    - condition: template
      value_template: "{{ content['items'] | count > 0 }}"
    - action: music_assistant.play_media
      target:
        entity_id: media_player.living_room_speaker
      data:
        media_id: "{{ content['items'] | map(attribute='uri') | list }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
