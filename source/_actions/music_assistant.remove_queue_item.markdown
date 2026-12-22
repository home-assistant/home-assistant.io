---
title: "Remove queue item"
action: music_assistant.remove_queue_item
domain: music_assistant
description: "Removes an item from the active queue of a Music Assistant player."
related_actions:
  - music_assistant.get_queue
  - music_assistant.play_queue_item
---

Use this action to remove an item from the active queue of a Music Assistant player.

{% include actions/ui_header.md %}

To use this action from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the Music Assistant media player whose queue you want to change.
6. From the actions shown for that target, under **Music Assistant**, select **Remove queue item**.
7. Fill in the options you want to use.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Queue item ID:
  description: The ID of the queue item. You can get it from the `queue_items` returned by the [Get queue details](/actions/music_assistant.get_queue/) action when you set its **Limit**.
Username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `music_assistant.remove_queue_item`. A basic example looks like this:

{% example %}
action: |
  action: music_assistant.remove_queue_item
  target:
    entity_id: media_player.kitchen_speaker
  data:
    queue_item_id: "5d95dc5be77e4f7eb4939f62cfef527b"
{% endexample %}

This removes the given item from the kitchen speaker's queue.

### Options in YAML

{% options_yaml %}
queue_item_id:
  description: The ID of the queue item. You can get it from the `queue_items` returned by the [Get queue details](/actions/music_assistant.get_queue/) action when you set its **Limit**.
  required: true
  type: string
username:
  description: Run the action as this Music Assistant user. When omitted, the action runs as the Home Assistant user who started it, if that user is linked to a Music Assistant user. If there is no linked user, the action runs as the default account.
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## Good to know

- An item that was already played, is playing, or is lined up to play next can't be removed. The action then fails.
- Running the action as a specific Music Assistant user requires Music Assistant server version 2.11 or later.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Script: remove the last item of the queue

Remove the item at the end of the queue, for example to undo a track you added from a dashboard by mistake.

- **Action**: Get playerQueue details
  - **Target**: Kitchen speaker
  - **Response variable**: `queue_info`
- **Action**: Get playerQueue details
  - **Target**: Kitchen speaker
  - **Limit**: 1
  - **Offset**: the number of items in the queue minus one
  - **Response variable**: `last_item`
- **Action**: Remove queue item
  - **Target**: Kitchen speaker
  - **Queue item ID**: `{{ last_item['media_player.kitchen_speaker'].queue_items[0].queue_item_id }}`

{% details "YAML example for removing the last item" %}

{% example %}
script: |
  alias: "Remove the last kitchen queue item"
  sequence:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      response_variable: queue_info
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      data:
        limit: 1
        offset: >
          {{ queue_info['media_player.kitchen_speaker']['items'] - 1 }}
      response_variable: last_item
    - action: music_assistant.remove_queue_item
      target:
        entity_id: media_player.kitchen_speaker
      data:
        queue_item_id: >
          {{ last_item['media_player.kitchen_speaker']
             .queue_items[0].queue_item_id }}
{% endexample %}

{% enddetails %}

### Automation: remove a track from the queue by voice

Ask your voice assistant to take a track out of the upcoming items of the queue. The automation stops when the queue has no current item or no upcoming track matches.

- **Trigger**: Sentence
  - **Sentence**: `remove {track} from the queue`
- **Action**: Get playerQueue details
  - **Target**: Kitchen speaker
  - **Response variable**: `queue_info`
- **Condition**: Template
  - **Value template**: the queue has a current item
- **Action**: Get playerQueue details
  - **Target**: Kitchen speaker
  - **Limit**: 100
  - **Offset**: the index of the current item plus one
  - **Response variable**: `upcoming`
- **Action**: Define variables
  - **Variables**: `track_item`, the first item in `upcoming` whose name contains the spoken track
- **Condition**: Template
  - **Value template**: a track matched
- **Action**: Remove queue item
  - **Target**: Kitchen speaker
  - **Queue item ID**: `{{ track_item.queue_item_id }}`

{% details "YAML example for removing a track by voice" %}

{% example %}
automation: |
  alias: "Remove a track from the kitchen queue by voice"
  triggers:
    - trigger: conversation
      command: "remove {track} from the queue"
  actions:
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      response_variable: queue_info
    - condition: template
      value_template: >
        {{ queue_info['media_player.kitchen_speaker'].current_index
           is not none }}
    - action: music_assistant.get_queue
      target:
        entity_id: media_player.kitchen_speaker
      data:
        limit: 100
        offset: >
          {{ queue_info['media_player.kitchen_speaker'].current_index + 1 }}
      response_variable: upcoming
    - variables:
        track_item: >
          {{ upcoming['media_player.kitchen_speaker'].queue_items
             | selectattr('name', 'search', trigger.slots.track,
                          ignorecase=True)
             | first | default(none) }}
    - condition: template
      value_template: "{{ track_item is not none }}"
    - action: music_assistant.remove_queue_item
      target:
        entity_id: media_player.kitchen_speaker
      data:
        queue_item_id: "{{ track_item.queue_item_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
