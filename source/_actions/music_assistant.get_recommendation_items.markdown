---
title: "Get recommendation items"
action: music_assistant.get_recommendation_items
domain: music_assistant
response: required
description: "Retrieves the items of a recommendation row of Music Assistant."
related_actions:
  - music_assistant.get_recommendations
  - music_assistant.play_media
---

Use this action to retrieve the items of one of the recommendation rows of Music Assistant, such as the recently played items. You can use them, for example, to build a dashboard of suggestions or to play them.

This action does not change anything on a player.

{% include actions/ui_header.md %}

To use this action from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Music Assistant: Get recommendation items**.
6. Fill in the options you want to use.
7. In the **Response variable** field, enter a name to store the data in.
8. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label. You select the Music Assistant instance through the **Music Assistant instance** option instead.

### Options in the UI

{% options_ui %}
Music Assistant instance:
  description: The Music Assistant instance to use.
Provider:
  description: The provider of the row, from the [Get recommendations](/actions/music_assistant.get_recommendations/) action.
Item ID:
  description: The item ID of the row, from the [Get recommendations](/actions/music_assistant.get_recommendations/) action.
Username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `music_assistant.get_recommendation_items`. A basic example looks like this:

{% example %}
action: |
  action: music_assistant.get_recommendation_items
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
    provider: recommendations
    item_id: recently_played
  response_variable: content
{% endexample %}

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The ID of the Music Assistant instance to use. Select the instance from the dropdown in the visual editor, then switch to YAML to read the value.
  required: true
  type: string
provider:
  description: The `provider` of the row, from the [Get recommendations](/actions/music_assistant.get_recommendations/) action. The rows Music Assistant builds from your own library have the provider `recommendations`.
  required: true
  type: string
item_id:
  description: The `item_id` of the row, from the [Get recommendations](/actions/music_assistant.get_recommendations/) action.
  required: true
  type: string
username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
  required: false
  type: string
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The action returns an `items` list with the media items in the row, each with its `name`, `uri`, and `media_type`. You can pass the `uri` to other actions, such as [Play media](/actions/music_assistant.play_media/).

In templates, use `content['items']` instead of `content.items` to read the list.

## Good to know

- Recommendations depend on the user: each Music Assistant user gets their own.
- The list is empty when the row doesn't exist or has no items.
- Folders in a row are left out, as they can't be played.
- This action requires Music Assistant server version 2.11 or later.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Script: play the last thing you listened to

Pick up where you left off. This script plays the first item of the recently played row on the kitchen speaker.

- **Action**: Get recommendation items
  - **Music Assistant instance**: your Music Assistant instance
  - **Provider**: `recommendations`
  - **Item ID**: `recently_played`
  - **Response variable**: `content`
- **Condition**: Template
  - **Value template**: the row has at least one item
- **Action**: Play media
  - **Target**: Kitchen speaker
  - **Media ID(s)**: `{{ content['items'][0].uri }}`

{% details "YAML example for playing the last thing you listened to" %}

{% example %}
script: |
  alias: "Play the last thing I listened to"
  sequence:
    - action: music_assistant.get_recommendation_items
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
        provider: recommendations
        item_id: recently_played
      response_variable: content
    - condition: template
      value_template: "{{ content['items'] | count > 0 }}"
    - action: music_assistant.play_media
      target:
        entity_id: media_player.kitchen_speaker
      data:
        media_id: "{{ content['items'][0].uri }}"
{% endexample %}

{% enddetails %}

### Automation: rediscover forgotten tracks by voice

Ask your voice assistant to play tracks from your library that you haven't listened to in a while.

- **Trigger**: Sentence
  - **Sentence**: `play something I forgot`
- **Action**: Get recommendation items
  - **Music Assistant instance**: your Music Assistant instance
  - **Provider**: `recommendations`
  - **Item ID**: `forgotten_tracks`
  - **Response variable**: `content`
- **Condition**: Template
  - **Value template**: the row has at least one item
- **Action**: Play media
  - **Target**: Living room speaker
  - **Media ID(s)**: the URIs of the items in the row

{% details "YAML example for rediscovering forgotten tracks by voice" %}

{% example %}
automation: |
  alias: "Play forgotten tracks by voice"
  triggers:
    - trigger: conversation
      command: "play something I forgot"
  actions:
    - action: music_assistant.get_recommendation_items
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
        provider: recommendations
        item_id: forgotten_tracks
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
