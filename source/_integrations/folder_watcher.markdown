---
description: Integration for monitoring changes within the filesystem.
ha_release: 0.67
ha_domain: folder_watcher
---

The **Folder watcher** {% term integration %} adds [Watchdog](https://pythonhosted.org/watchdog/) file system monitoring.

It creates event entities for these monitored event types:

- `closed`
- `created`
- `deleted`
- `modified`
- `moved`

Configured folders must be added to [allowlist_external_dirs](/integrations/homeassistant/#allowlist_external_dirs). Note that by default folder monitoring is recursive, meaning that the contents of sub-folders are also monitored.

{% include integrations/config_flow.md %}

## Patterns

Pattern matching using [fnmatch](https://docs.python.org/3.6/library/fnmatch.html) can be used to limit filesystem monitoring to only files which match the configured patterns.
As example to monitor specific file, as example YAML and text-files add `*.yaml` and `*.txt`.

## Event entity attributes

The attributes the event entities contain are:
- `event_type`: matching the `event_type` of the filter (one of `created`, `moved`, `modified`, `deleted`, `closed`)
- `path`: The full path to the file (e.g. "/hello/world.txt")
- `file`: The name of the file (e.g. "world.txt")
- `folder`: The folder path (e.g. "/hello")

When the `event_type` is `moved`, the file details are for the source file and destination details are included:
- `dest_path`: The full path to the moved file (e.g. "/hello/world.txt")
- `dest_file`: The name of the moved file (e.g. "world.txt")
- `dest_folder`: The folder moved path (e.g. "/hello")

## Folder watcher automation examples

Use the folder watcher event entities to act on changes in your folders. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send a notification for a new file

Send a notification with the name and folder of new files added to the folder, including the file itself.

- **Trigger**: State changed
  - **Entity**: Your folder watcher event entity (`event.created`)
- **Action**: Send a notification via mobile_app_your_phone
  - **Title**: `New image captured!`
  - **Message** and **Data**: The templates from the YAML example

{% details "YAML example for a new file notification" %}

Replace the entity ID with the one of your folder watcher event entity, and `mobile_app_your_phone` with the name of your phone's notify action.

{% example %}
automation: |
  alias: "New file alert"
  triggers:
    - trigger: state
      entity_id: event.created
  actions:
    - action: notify.mobile_app_your_phone
      data:
        title: "New image captured!"
        message: >
          Created {{ trigger.to_state.attributes.file }}
          in {{ trigger.to_state.attributes.folder }}
        data:
          file: "{{ trigger.to_state.attributes.file }}"
{% endexample %}

{% enddetails %}
