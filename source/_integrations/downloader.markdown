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

#### Example automation:

```yaml
- alias: "Download Failed Notification"
  triggers:
    - trigger: event
      event_type: downloader_download_failed
  actions:
    - action: persistent_notification.create
      data:
        message: "{{ trigger.event.data.filename }} download failed"
        title: "Download Failed"
 ```

## Sending downloaded images to Android TV or Fire TV

To include an image from a remote server in a [Notifications for Android TV / Fire TV](/integrations/nfandroidtv/) notification, download it to a local [media source](/integrations/media_source/) first.

Prerequisites:

- An administrator account to use the **Download file** action.
- The Notifications for Android TV / Fire TV integration set up for your TV.
- Downloader configured to save files in a local media directory that exists and is writable by Home Assistant. On Home Assistant OS, you can use `/media`.

1. Use the [**Download file**](/actions/downloader.download_file/) action to download the image. Enter the remote image URL in **URL**, set **Filename** to a fixed name such as `tv_notification.jpg`, and turn on **Overwrite** to replace the image on each download. The following steps use `https://example.com/image.jpg` as an example URL; replace it with your image's URL in both the download action and the event filter.
2. After the first successful download, open **Media**, select **Web browser** in the player list, and check that the image appears under **My media**.
3. Create an automation with an [event trigger](/docs/automation/trigger/#event-trigger). Set **Event type** to `downloader_download_completed`. In **Event data**, enter:

   ```yaml
   url: "https://example.com/image.jpg"
   filename: "tv_notification.jpg"
   ```

   Use exactly the same URL and filename as in step 1, including any query parameters in the URL. The filename is the value of **Filename**, not the full file path. Matching both values prevents other downloads from sending a TV notification.
4. Add the [**Notifications for Android TV / Fire TV: Send a notification message**](/actions/nfandroidtv.send_message/) action. Select your TV's notify entity, enter a message, and select the downloaded image from **My media** in the **Image** picker.
5. Save the automation and run the download action again. When the download completes, the notification appears on the TV with the updated image.

Use the completed event to send the notification only after a successful download.
A failed download emits `downloader_download_failed` instead, so it does not trigger this automation or send a previous image.
