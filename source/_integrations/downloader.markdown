---
description: Instructions on how to set up the downloader integration with Home Assistant.
ha_release: pre 0.7
ha_domain: downloader
---

The **Downloader** {% term integration %} provides an action to download files. It will raise an error and not continue to set itself up when the download directory does not exist. The directory needs to be writable for the user who is running Home Assistant.

{% include integrations/config_flow.md %}

If the path is not absolute, it’s assumed to be relative to the Home Assistant configuration directory (for example, `/config/downloads`). So if you have a folder called `/config/my_download_folder`, when prompted to **Select a location to get to store downloads**, enter `my_download_folder`. Home Assistant checks if the directory exists.

{% include integrations/actions.md %}

### Download status events

When a download finished successfully, Home Assistant will emit a `downloader_download_completed` event to the event bus which you can use to write automations against.
In case download failed another event `downloader_download_failed` is emitted to indicate that the download did not complete successfully.

Along with the event the following payload parameters are available:

| Parameter | Description                                                                                                                                                                                                                                                    |
|-----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `url`  | The `url` that was requested.|                                                                                                                                      
| `filename`    | The `name` of the file that was being downloaded.|

## Downloader automation examples

Use the download status events to know when a download did not work. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when a download fails

Create a notification with the file name when a download fails.

- **Trigger**: Manual event received
  - **Event type**: `downloader_download_failed`
- **Action**: Create persistent notification
  - **Title**: Download failed
  - **Message**: The file name, using the template from the YAML example

{% details "YAML example for a failed download notification" %}

{% example %}
automation: |
  alias: "Download failed notification"
  triggers:
    - trigger: event
      event_type: downloader_download_failed
  actions:
    - action: persistent_notification.create
      data:
        title: "Download failed"
        message: "{{ trigger.event.data.filename }} download failed"
{% endexample %}

{% enddetails %}

To show a downloaded image in a notification on your TV, refer to [Automation: show an image from a remote server](/integrations/nfandroidtv/#automation-show-an-image-from-a-remote-server).
