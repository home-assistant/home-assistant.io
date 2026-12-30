---
description: Notifications for Android TV / Fire TV
ha_release: 0.32
ha_domain: nfandroidtv
---

Notification integration for [Notifications for Android TV](https://play.google.com/store/apps/details?id=de.cyberdream.androidtv.notifications.google) and [Notifications for Fire TV](https://www.amazon.com/Christian-Fees-Notifications-for-Fire/dp/B00OESCXEK). You can use this integration to send notifications to your Android TV device. An overlay with the message content will appear for a configurable amount of seconds and then disappear again. Sending images (e.g., security cam) and custom icons is supported too. Icons are essentially the same as images (any image format supported by Android TV is supported), but are displayed small and to the left of the notification whereas images are large and above the notification.

The notifications are in the global scope of your Android TV device. They will be displayed regardless of which application is running.

When setting this up be aware, that there are two apps: one for your smartphone to send notifications (not required for this platform) and one for your Android TV device to receive the notifications. The app available in the store of your Android TV device is the one that is needed to display notifications sent from Home Assistant. The In-App purchases only apply to the client for Android smartphones, so there isn't any limit when pushing notifications from Home Assistant.

## Prerequisites

Make sure the app on your TV has the following permissions enabled:

- **Notification access**
- **Display over other apps**

On some TVs, opening the app and following its setup wizard will prompt you to grant these permissions. You might need to restart your TV after changing them.

{% include integrations/config_flow.md %}

## Supported functionality

### Sending notifications

The **Notifications for Android TV / Fire TV** {% term integration %} adds a notify {% term entity %} for each configured TV, such as `notify.my_android_tv`. To show a notification on your TV, use the [**Send a notification message**](/actions/notify.send_message/) (`notify.send_message`) {% term action %} and select your TV notify entity as the target.  For more customizable notifications, use the [**Notifications for Android TV / Fire TV: Send a notification message**](/actions/nfandroidtv.send_message/) (`nfandroidtv.send_message`) instead.

You can send a basic message, or add images and icons for camera snapshots, reminders, and status updates.

The **Image** and **Icon** options only accept media from a media source, not a web address. To show an image from a remote server, refer to [Automation: show an image from a remote server](#automation-show-an-image-from-a-remote-server).

To send a notification from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Search for and select **Send a notification message**.
6. Under **Targets**, select the notify entity for your TV.
7. Enter the **Message** and set any other options.
8. Select **Save**.

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_tv
  data:
    title: "Just a reminder"
    message: "You are awesome!"
{% endexample %}

{% include integrations/actions.md %}

## Notifications for Android TV / Fire TV automation examples

Use your TV to show notifications from your home, like a doorbell snapshot. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example. Replace the example entity IDs with the ones from your Home Assistant instance.

{% include docs/paste_yaml_tip.md %}

### Automation: show a doorbell notification

Show a notification with a camera snapshot on the TV when the doorbell rang.

- **Trigger**: Doorbell rang
  - **Target**: Front door doorbell (`event.front_door_doorbell`)
- **Action**: Send a notification message (Notifications for Android TV / Fire TV)
  - **Target**: Living room TV (`notify.living_room_tv`)
  - **Message**: Someone is at the front door.
  - **Image**: Snapshot from `camera.front_door`
  - **Duration**: 4 seconds
  - **Position**: Bottom left

{% details "YAML example for showing a doorbell notification" %}

{% example %}
automation: |
  alias: "Show doorbell notification on the TV"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: nfandroidtv.send_message
      target:
        entity_id: notify.living_room_tv
      data:
        message: "Someone is at the front door."
        image:
          media_content_id: media-source://camera/camera.front_door
          media_content_type: application/vnd.apple.mpegurl
        duration:
          seconds: 4
        position: "bottom-left"
{% endexample %}

{% enddetails %}

### Automation: show an image from a remote server

Show an image from a remote server, such as a weather map, on the TV. The **Image** option only accepts media from a [media source](/integrations/media_source/), not a web address, so use the [Downloader](/integrations/downloader/) integration to save the image locally first.

Prerequisites:

- An administrator account to use the **Download file** action.
- The [Downloader](/integrations/downloader/) integration set up.
- Downloader configured to save files in a local media directory that exists and is writable by Home Assistant. On Home Assistant OS, you can use `/media`.

1. Use the [**Download file**](/actions/downloader.download_file/) action to download the image. Enter the remote image URL in **URL**, set **Filename** to a fixed name such as `tv_notification.jpg`, and turn on **Overwrite** to replace the image on each download. The following steps use `https://example.com/image.jpg` as an example URL; replace it with your image's URL in both the download action and the event filter.
2. After the first successful download, open **Media**, select **Web browser** in the player list, and check that the image appears under **My media**.
3. Create an automation with an [event trigger](/docs/automation/trigger/#event-trigger). Set **Event type** to `downloader_download_completed`. In **Event data**, enter:

   ```yaml
   url: "https://example.com/image.jpg"
   filename: "tv_notification.jpg"
   ```

   Use exactly the same URL and filename as in step 1, including any query parameters in the URL. The filename is the value of **Filename**, not the full file path. Matching both values prevents other downloads from sending a TV notification.
4. Add the **Notifications for Android TV / Fire TV: Send a notification message** action. Select your TV's notify entity, enter a message, and select the downloaded image from **My media** in the **Image** picker.
5. Save the automation and run the download action again. When the download completes, the notification appears on the TV with the updated image.

The automation uses the completed event, so the notification is only sent after a successful download. A failed download fires `downloader_download_failed` instead, so it doesn't send an old image.
