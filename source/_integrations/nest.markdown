---
description: Instructions on how to integrate Nest into Home Assistant.
ha_release: 0.7
ha_domain: nest
---

The **Google Nest** {% term integration %} allows you to integrate a few [supported](https://developers.google.com/nest/device-access/supported-devices) Google [Nest](https://store.google.com/us/category/connected_home?) devices in Home Assistant. This integration uses the [Smart Device Management](https://developers.google.com/nest/device-access/api) API and Google's Cloud Pubsub to efficiently listen for changes in device state or other events. See [Supported Devices](https://developers.google.com/nest/device-access/supported-devices) for all devices supported by the SDM API.

There is currently support for the following device types within Home Assistant:

- [Climate](#climate)
- [Sensor](#sensor)
- [Camera](#camera)
- [Event](#event)

Cameras and doorbells use [Automation and device triggers](#automation-and-device-triggers) for events and a [media source](#media-source) for capturing media images on supported devices. Other device types like Smoke and CO Alarms or Security systems are not currently supported by the SDM API.

You are in control of the information and capabilities exposed to Home Assistant. You can authorize a single device, multiple devices, or different levels of functionality such as motion events, live streams, for any particular device. The integration is flexible enough to adapt based on what you allow.

# Prerequisites

- The Nest Device Access Console Pub/Sub setup process has changed as of January 23rd 2025. **Please make sure you are using the latest version of Home Assistant.**

- The Nest Smart Device Management (SDM) API **requires a US$5 fee**. Before buying, make sure your device is [supported](https://developers.google.com/nest/device-access/supported-devices).
- The SDM API is also incompatible with some Google Account types or Security settings, including Google Workspace and the Advanced Protection Program. See [Known limitations](#known-limitations) below.

## Configuration

{% details "Important: Remove existing Google credentials first" %}

If you have previously set up the Google integration or a Nest integration, you should remove any existing Google integration credentials before proceeding.

To remove existing credentials:
1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the three dots (⋮) menu in the upper right corner.
3. Review the list for any previous Google or Nest integrations.
4. Remove any existing Google/Nest integration by selecting it and choosing "Delete".

This ensures that Home Assistant will use your latest Google integration configuration and prevents authentication conflicts.
{% enddetails %}

To add the **Nest** integration to your Home Assistant, use this My Button:
{% my config_flow_start badge domain=page.ha_domain %}

  ![Screenshot of Setup prompt](/images/integrations/nest/setup_prompt.png)

{% details "Manual configuration steps" %}

1. Browse to your Home Assistant instance.
2. Go to **{% my integrations title="Settings > Devices & services" %}**.
3. In the bottom right corner, select the
  **{% my config_flow_start icon domain=page.ha_domain %}** button.
4. From the list, select **Nest** and follow the instructions on screen.

{% enddetails %}

The integration setup steps will walk you through the process of configuring a Google Cloud Project, Device Access Project, and finally link your account to Home Assistant. Make sure you are running the most recent version of Home Assistant.

{% details "Create and configure Cloud Project [Cloud Console]" %}

By the end of this section you will have a Cloud Project with the necessary APIs enabled

1. Go to the [Google Cloud Console](https://console.developers.google.com/apis/credentials).

2. If this is your first time here, you likely need to create a new Google Cloud project. Click **Create Project** then **New
Project**.
    ![Screenshot of APIs and Services Cloud Console with no existing project](/images/integrations/nest/api_project_needed.png)

3. Give your Cloud Project a name then click **Create**.

4. You will need to hold on to your *Cloud Project ID* to enable a subscription to receive updates from devices. Visit the [Cloud Console](https://console.cloud.google.com/home/dashboard) and copy the *Project ID* needed by Home Assistant.

    ![Screenshot of success](/images/integrations/nest/console_project_id.png)

5. Go to [APIs & Services > Library](https://console.cloud.google.com/apis/library) where you can enable APIs.

6. From the API Library search for [Smart Device management](https://console.cloud.google.com/apis/library/smartdevicemanagement.googleapis.com) and click **Enable**.

    ![Screenshot of Search for SDM API](/images/integrations/nest/enable_sdm_api.png)

7. From the API Library search for [Cloud Pub/Sub API](https://console.developers.google.com/apis/library/pubsub.googleapis.com) in the Cloud Console and click **Enable**.

You now have a cloud project ready for the next section to configure authentication with OAuth.

{% enddetails %}

{% details "Configure OAuth Consent screen [Cloud Console]" %}

By the end of this section you will have configured the OAuth consent screen, needed to give Home Assistant access to your cloud project.

1. Go to the [Branding page](https://console.cloud.google.com/auth/branding) in the Google Auth Platform Console.

2. If prompted to configure OAuth, click **Get started** and follow the setup wizard. When the wizard asks for user type, select **External**, and only continue once the OAuth consent configuration has been created.

3. Click **Branding** in the left sidebar. Fill in the required fields:
   - **App name**: Enter a name (e.g. Home Assistant). This is shown during the OAuth login flow.
   - **User support email**: Select your Google account email.
   - **Application home page**: Enter a placeholder URL, such as `https://www.home-assistant.io`.
   - **Application privacy policy link**: Enter a placeholder URL, such as `https://www.home-assistant.io/privacy`.
   - **Authorized domains**: Select **Add Domain** then include the domain(s) for the URLs in the previous two points, such as: `home-assistant.io`.
   - **Developer contact email**: Enter your email address under Developer contact information.
   
   Leave all other fields (App logo, Application terms of service) empty to avoid triggering Google's verification process. Select **Save**.

4. Click **Audience** in the left sidebar.
   - Under **User type**, confirm it shows **External**.
   - Under **Test users**, click **+ Add users** and add your Google account email (e.g. your @gmail.com address). Click **Save**.

5. Still on the **Audience** page, under **Publishing status**, click **Publish app** and select **Confirm** to set the status to **In production**.

   Make sure the status is not **Testing**, or you will get logged out every 7 days.

   The warning says your app will be available to any user with a Google Account. This refers to the fields you entered on the Branding page if someone finds the URL. This does not expose your Google Account or Nest data.

{% enddetails %}

{% details "Configure OAuth Application Credentials [Cloud Console]" %}

By the end of this section you will have the OAuth *Client ID* and *Client Secret* needed for Application Credentials setup.

The steps below use *Web Application Auth* with *My Home Assistant* to handle Google's strict URL validation rules like requiring SSL and a publicly resolvable redirect URL.

1. Navigate to the [Credentials](https://console.cloud.google.com/apis/credentials) page and click **Create Credentials**.
    ![Screenshot of APIs and Services Cloud Console](/images/integrations/nest/create_credentials.png)

2. From the drop-down list select *OAuth client ID*.
    ![Screenshot of OAuth client ID selection](/images/integrations/nest/oauth_client_id.png)

3. Enter *Web Application* for the Application type.

4. Pick a name for your credential.

5. Add **Authorized redirect URIs** end enter `https://my.home-assistant.io/redirect/oauth`

6. Click *Create* to create the credential.
    ![Screenshot of creating OAuth credentials](/images/integrations/nest/oauth_redirect_uri.png)

7. You should now be presented with an *OAuth client created* message.

    ![Screenshot of OAuth Client ID and Client Secret](/images/integrations/nest/oauth_created.png)

8. Copy the *OAuth Client ID* and *OAuth Client Secret* and store them securely before closing this window. Google only displays the full client secret when it is created, so you cannot retrieve it later. If you lose the secret, you will need to generate a new one. Follow the [instructions for Application Credentials](/integrations/application_credentials) to add the credentials in Home Assistant.

{% enddetails %}

{% details "Create a Device Access Project [Device Access Console]" %}

Now that you have authentication configured, you will create a Nest Device Access Project which *requires a US$5 fee*. Once completed, you will have a *Device Access Project ID*.

1. Go to the [Device Access Registration](https://developers.google.com/nest/device-access/registration) page. 

{% note %}
Read the warnings on the page before proceeding, including Google Account type limitations.
{% endnote %}

2. Select the button **[Go to the Device Access Console](https://console.nest.google.com/device-access/)**.
    ![Screenshot of Device Access Registration](/images/integrations/nest/device_access.png)

3. Check the box to "Accept the Terms of Service" and select **Continue to Payment** where you need to pay a fee (currently US$5).
    ![Screenshot of accepting terms](/images/integrations/nest/accept_terms.png)

4. Now the [Device Access Console](https://console.nest.google.com/device-access/project-list) should be visible. Select  **Create project**.

5. Give your Device Access project a name and select **Next**.
    ![Screenshot of naming a project](/images/integrations/nest/project_name.png)

6. Next you will be asked for an **OAuth client ID**  which you created in the previous step and select **Next**.
    ![Screenshot of Device Access Console OAuth client ID](/images/integrations/nest/device_access_oauth_client_id.png)

7. Leave **Enable Events** unchecked for now and **Create project**. You need a Pub/Sub topic
  (created in the next section) to enable events. This requires additional setup in the
  Google Cloud Pub/Sub console so we will skip that step for now then come back to it in
  the next section.

8. You now have a *Device Access Project ID* needed by Home Assistant.

{% enddetails %}

{% details "Enable events and Pub/Sub topic [Device Access & Cloud Console]" %}

The Nest Device Access Console Pub/Sub setup process has changed as of January 23rd 2025. **Please make sure you are using the latest version of Home Assistant.**.

This section describes how to configure your Device Access Project with a Pub/Sub topic
to publish events for devices in your home. Home Assistant and the Device Access Project must be configured to use the *Topic Name* otherwise you will not receive events.

Home Assistant can automatically create a Pub/Sub topic in your Google Cloud project and configure permissions for you during the **Link Google Account** or **Reconfigure** steps. Alternatively, if you prefer to create and configure the topic manually in the Google Cloud Console before linking your account, follow the instructions below.

1. Go to the [Pub/Sub Google Cloud Console](https://console.cloud.google.com/cloudpubsub/topic/list).

2. Select **Create Topic**.

3. Enter a **Topic ID** such as `home-assistant-nest`. You may leave the default settings.

  ![Screenshot of OAuth confirmation](/images/integrations/nest/cloud_pubsub_create_topic.png)

4. Select **Create** to create the topic.

5. You now have a **Topic Name** needed by the Device Access Console and Home Assistant. The full **Topic Name** that contains your Cloud Project ID and the **Topic ID** such as `projects/<cloud console id>/topics/home-assistant-nest`.

6. Next, you need to give the Device Access Console permission to publish to your topic. From the [Pub/Sub topic list](https://console.cloud.google.com/cloudpubsub/topic/list), select the topic you just created to open it, then open the **Permissions** tab and select **Add principal**.

  ![Screenshot of adding a principal to a Pub/Sub topic](/images/integrations/nest/cloud_pubsub_add_principal.png)

7. In **New principals**, enter `sdm-publisher@googlegroups.com`.

8. In the **Assign roles** section, select the **Role** dropdown. Under **Pub/Sub**, select **Pub/Sub Publisher** (or type `Pub/Sub Publisher` in the search box to find it). Select **Save**.

  ![Screenshot of selecting the Pub/Sub Publisher role](/images/integrations/nest/cloud_pubsub_add_principal_role.png)

  {% tip %}
  Grant the role on the **topic** itself (using the topic's **Permissions** tab), not on the project's **IAM & Admin** page.
  {% endtip %}

9. Next you can configure the Device Access Console to use this topic. Visit the [Device Access Console](https://console.nest.google.com/device-access/).

10. Select the Device Access Project you previously created. It should show the Pub/Sub topic
   as disabled. If there is an existing topic shown, then you may delete it and use
   the one you just created to avoid getting them mixed up.

  ![Screenshot of OAuth confirmation](/images/integrations/nest/device_access_topic_disabled.png)

11. Select *...* next to **Pub/Sub topic**, then **Enable events with PubSub topic**.

12. Enter the full Pub/Sub **Topic Name** and select **Add & Validate**. If you see an error, then
   review the previous steps again and configure the topic and permissions.

  ![Screenshot of OAuth confirmation](/images/integrations/nest/device_access_validate_pubsub.png)

13. You have successfully configured events and the Pub/Sub topic used by Home Assistant.

  ![Screenshot of OAuth confirmation](/images/integrations/nest/device_access_complete.png)

{% enddetails %}

{% details "Link Google Account" %}

In this section you will authorize Home Assistant to access your account by generating an *Authentication Token*.

See [Troubleshooting](#troubleshooting) below for steps to resolve the common misconfigurations that result in errors such as *Can't link...* or *Error 400* from Google.

1.  In Home Assistant, you should already be going through the setup flow. If not, go back and click the *My: Add Integration* button above to start the setup. The integration will ask you for all of the necessary integration configuration.

2.  Once all configuration information is entered in Home Assistant, a new tab opens, allowing you to choose a Google account. This should be the same developer account you configured above.

3. The *Google Nest permissions* screen will allow you to choose which devices to configure and lets you select devices from multiple homes. You likely want to enable everything, however, you can leave out any feature you do not wish to use with Home Assistant.

    ![Screenshot of Nest permissions authorization](/images/integrations/nest/oauth_approve.png)

4. You will get redirected to another account selection page.

5. You may see a warning screen that says *Google hasn't verified this app* since you set up an unverified developer project. Select **Advanced**, then select **Go to home-assistant.io (unsafe)** to proceed.

    ![Screenshot of OAuth warning](/images/integrations/nest/oauth_app_verification.png)

6. Review the access Home Assistant is requesting, then select **Continue** to allow it to access your Google Account.

    ![Screenshot of granting access to your Google Account](/images/integrations/nest/oauth_grant1.png)

7. You will now see a page hosted by *My Home Assistant* asking if you would like to *Link account to Home Assistant?* Select **Link Account** to continue.

8. If all went well, you will next configure events and a Pub/Sub topic. Select an existing Pub/Sub topic from your Google Cloud project, or select **Create new topic** to have Home Assistant automatically create one and grant `sdm-publisher@googlegroups.com` permission to publish to it.

     ![Screenshot of the Pub/Sub topic selection](/images/integrations/nest/config_flow_with_topic.png)

9. Confirm that the Device Access Console is configured with the selected Pub/Sub **Topic Name** (follow steps 9–13 in **Enable events and Pub/Sub topic** above to enable events with this topic name in the Device Access Console if you have not already done so), then select **Submit** to continue.

10. Home Assistant uses a *Subscription* to subscribe to device events published on the topic. Select **Create new subscription** for Home Assistant to create one automatically, or select an existing subscription for the topic.
     ![Screenshot of the Pub/Sub subscription selection](/images/integrations/nest/config_flow_subscription.png)


11.  If all went well, you are ready to go!

{% enddetails %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Camera snapshots over WebRTC:
  description: For cameras that only support WebRTC, get snapshots through go2rtc instead of a placeholder. Off by default. See [WebRTC camera snapshots](#webrtc-camera-snapshots).
{% endconfiguration_basic %}

## Climate

All Google Nest Thermostat models are exposed as a `climate` entity that use the [Thermostat Traits](https://developers.google.com/nest/device-access/traits/device/thermostat-hvac) in the SDM API. State changes to the thermostat are reported to Home Assistant through the Cloud Pubsub subscriber.

Given a thermostat named `Upstairs` then the climate entity is created with a name such as `climate.upstairs`

{% note %}

This feature is enabled by the following permissions:

- *Allow Home Assistant to access and control your thermostat*

{% endnote %}

## Sensor

All Google Nest Thermostat models have traits exposed from the SDM API. The initial values of the sensors are fetched on startup, then updated regularly using the Cloud Pubsub subscriber. The following traits are supported with sensors:

- [Temperature](https://developers.google.com/nest/device-access/traits/device/temperature)
- [Humidity](https://developers.google.com/nest/device-access/traits/device/humidity)
- [Fan](https://developers.google.com/nest/device-access/traits/device/fan)

If your thermostat supports a fan timer, Home Assistant adds a timestamp sensor based on the Fan trait that shows when the fan will turn off. This value represents a specific date and time rather than a countdown or remaining duration. The sensor state is `unknown` when the fan timer is inactive.

Given a thermostat named `Upstairs`, sensors are created with names such as `sensor.upstairs_temperature`, `sensor.upstairs_humidity`, or `sensor.upstairs_fan_timer_timeout` (if supported).

{% note %}

This feature is enabled by the following permissions:

- *Allow Home Assistant to access and control your thermostat*

{% endnote %}

## Camera

Home Assistant supports all SDM API features. However, every Camera or Doorbell device has a different set of built-in capabilities. A Camera device has one of the following live stream types:

- **RTSP**: These devices have an HLS stream served by the Home Assistant Core. These cameras support server-side `camera` actions like stream recording or image preview. See [Low Latency HLS](/integrations/stream#ll-hls) as a great option to enable to reduce stream latency.
- **WebRTC**: These devices support direct browser to camera communication and a super low latency stream. A [Picture Glance Card](/dashboards/picture-glance/) can show the live stream in the grid with the *Camera View* set to `live` (not recommended for battery-powered cameras). `camera` actions like stream recording are *not supported*. Their snapshots are a placeholder image, unless [WebRTC camera snapshots](#webrtc-camera-snapshots) are enabled.

Given a camera named `Front Yard`, then the camera is created with a name such as `camera.front_yard`.

{% note %}

This feature is enabled by the following permissions:

- *Allow Home Assistant to see and display your camera’s livestream*
- *Other permissions in the Nest or Google Home apps*.

{% endnote %}

All cameras also expose event entities for automation. Some camera models also
support capturing media (snapshots or clips) through device triggers. The table below summarizes the [supported SDM API features](https://developers.google.com/nest/device-access/supported-devices) for each device.

| Device                                                                           |    Live stream    |         Event entities / triggers          | Media source<br> for triggers |
| -------------------------------------------------------------------------------- | :---------------: | :--------------------------------: | :------------------------------------: |
| Nest Cam (indoor, wired)<br>Nest Cam (outdoor, battery)                          |      WebRTC       |          Motion<br>Person          |                  N/A                   |
| Nest Cam Indoor<br>Nest Cam IQ Indoor<br>Nest Cam IQ Outdoor<br>Nest Cam Outdoor | RTSP<br>Recording |     Motion<br>Person<br>Sound      |             Snapshot (jpg)             |
| Nest Cam with floodlight                                                         |      WebRTC       |          Motion<br>Person          |                  N/A                   |
| Nest Doorbell (battery)                                                          |      WebRTC       |     Motion<br>Person<br>Chime      |        Clip Preview (mp4, gif)         |
| Nest Doorbell (wired, 1st gen)                                                   | RTSP<br>Recording | Motion<br>Person<br>Sound<br>Chime |             Snapshot (jpg)             |
| Nest Doorbell (wired, 2nd gen)                                                   |      WebRTC       |     Motion<br>Person<br>Chime      |        Clip Preview (mp4, gif)         |
| Nest Hub Max                                                                     | RTSP<br>Recording |   Motion<br>Person<br>Sound<br>    |             Snapshot (jpg)             |

### WebRTC camera snapshots

The SDM API has no snapshots for WebRTC cameras. To get real snapshots, enable **Camera snapshots over WebRTC** in the [integration options](#options).

This uses the [go2rtc](/integrations/go2rtc/) integration. Home Assistant runs go2rtc itself on {% term "Home Assistant Operating System" %} and {% term "Home Assistant Container" %} installations. On other installations, configure go2rtc with a `url` to a go2rtc server that has the `nest` module. Your Nest OAuth client ID, client secret, and refresh token are passed to go2rtc.

An external go2rtc server receives these credentials in the request URL and keeps them in its configuration, also after you turn the option off. Use an `https://` URL for it, so they aren't sent unencrypted, and keep its configuration private.

A snapshot is reused for two minutes, so it can be up to two minutes old. Each new one opens a short WebRTC session to the camera, which may wake a battery camera, and counts toward Google's [command limits](https://developers.google.com/nest/device-access/project/limits) for the camera: 30 a minute and 100 an hour for Sandbox projects. Those limits are shared with any other app that uses the camera through Google's Device Access API.

## Event

All doorbells and cameras support event entities. See the [Event](/integrations/event/) integration documentation for more about how to use event entities in automations.

There are two classes of event entities that are available based on the above camera features:

- `motion` for cameras that support any of the event types `camera_motion`, `camera_person`, or `camera_sound`
- `doorbell` for all cameras that are doorbells and support `ring` events. In the camera feature table above, this capability is listed as “Chime”.

Nest event entities are updated immediately when an event message is received
without waiting for any media to be fetched. See Device Triggers for media support.

{% include integrations/actions.md %}

## Device Triggers

The Nest integration works with the [device trigger](/triggers/device/) to enable automation in Home Assistant. You should review the [Tutorial: Create your first automation](/getting-started/automation/) or the [Automation](/docs/automation/) documentation for full details.

Device triggers will wait to fire after any media associated with the event is downloaded. Use an
event entity for immediate notifications without media.

{% my automations badge %}

![Screenshot Device Triggers](/images/integrations/nest/device_triggers.png)

{% details "Example Device Trigger / Event payload" %}

This is an example of what the `nest_event` payload looks like for a Device Trigger that you can use to power automations.

Doorbell device trigger payloads use the `doorbell_chime` event, not `ring`.

```json
{
    "event_type": "nest_event",
    "data": {
        "device_id": "EXAMPLE_DEVICE_ID",
        "type": "doorbell_chime",
        "timestamp": "2022-01-26T04:56:54.031000+00:00",
        "nest_event_id": "EXAMPLE_EVENT_ID",
        "attachment": {
          "image": "/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail",
          "video": "/api/nest/event_media/DEVICE_ID/EVENT_ID",
        }
        "zones": ["Zone 1"],
    },
}
```

- `device_id`: The Home Assistant device identifier for the camera
- `nest_event_id`: is an opaque identifier that identifies the event.
- `attachment`: May be present if the device supports snapshots or clips and depends on the device's capabilities. This is a URL where media can be fetched from the media source.
- `zones`: Zones triggering the event if available. Zones are configured in the Google Home App, though not supported by all cameras. Events in the area outside of a named zone will be an empty zone name.

{% enddetails %}

Continue reading below to *Media Source Attachments* to see how to use media with notification actions.

{% note %}

This feature is enabled by the following permissions:

- *Allow Home Assistant to know when there's a camera event*
- *Allow Home Assistant to know when there's a doorbell event*
- *Other permissions and notification settings in the Nest or Google Home apps*.
{% endnote %}

## Google Home App Notification Settings

The Google Home App Notifications settings control not only which notifications are sent to your phone,
but also what gets published to the Pub/Sub feed.

For example, if you enable *Away-only notifications*, Home Assistant will only receive events when your phone is away from home.

Another thing that may not be intuitive, is that seeing the event in your device history does not mean it was published to the feed.
However, if you are getting push notifications, the settings are likely working.

Note: The exact settings and effect they have on the feed may vary by camera model or app version.


If you are still not getting notifications, you can read this [troubleshooting guide from Google]<!-- textlint-disable -->
(https://support.google.com/googlenest/answer/9230439#zippy=%2Cyour-camera-detected-something-but-you-didnt-get-a-camera-alert)
<!-- textlint-enable -->

{% details "Google Home App Notification Settings" %}

| Google Home App Setting  |                                  Notes                                  |
| ------------------------ | :---------------------------------------------------------------------: |
| Notifications: Push      |            Required for any detection event to be published             |
| Notifications: Away-Only | Events will only be published when a user is detected as away from home |
| Seen: Motion             |              Required for `Motion` events to be published               |
| Seen: Person             |              Required for `Person` events to be published               |

![Screenshot of Google Home App Notification Settings](/images/integrations/nest/google_home_notification_settings.png)

{% enddetails %}

## Media source

The Nest [media source](/integrations/media_source) platform allows you to browse clips for recent camera events. Home Assistant is not intended to be a Network Video Recorder (NVR) platform, however, basic support for capturing recent events is supported.

The table above describes which devices support image snapshots or 10-frame mp4 video clips.

### Media Attachments

The Media Source APIs can be used in [Companion App Attachments](https://companion.home-assistant.io/docs/notifications/notification-attachments) for Notifications as actions for Device Triggers above like *Doorbell Pressed*. You will need to be familiar with both the Media Sources supported for your camera, as well as the media capabilities of the companion apps.

- `/api/nest/event_media/DEVICE_ID/EVENT_ID`: Media for the event, which supports image snapshots (jpg) or clip previews (mp4) depending on the camera type.

- `/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail`: A thumbnail preview of the media, which supports image snapshots (jpg) or clip previews (gif) depending on the camera type.

You can use the Nest Device Trigger payload fields `attachment.image` or `attachment.video`in an [automation](/getting-started/automation/) to send a notification from an [actions](/getting-started/automation-action/) as shown in the examples below.

{% details "Example Action: Clip Preview (mp4) attachment for Android or iOS" %}

Example for cameras that support Clip Previews used with iOS which can render video in notifications.

```yaml
action: notify.mobile_app_iphone
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
    video: "{{ trigger.event.data.attachment.video }}"
```

{% enddetails %}

{% details "Example Action: Clip Preview thumbnail (gif) for Android or iOS" %}

Example for cameras that support Clip Previews, but transcoded to an animated gif (Android does not render video notifications).

```yaml
action: notify.mobile_app_android
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
```

{% enddetails %}

{% details "Example Action: Snapshot (jpg) attachment for Android or iOS" %}

Example for cameras that support Snapshot (jpg) on either Android or iOS.

```yaml
action: notify.mobile_app
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
```

{% enddetails %}

{% note %}

This feature is enabled by the following permissions:

- *Based on the events you've selected to share from this device, allow Home Assistant to access camera video clips*
- *Based on the events you've selected to share from this device, allow Home Assistant to access camera snapshots*
- *Other permissions in the Nest or Google Home apps*.

{% endnote %}

## Known limitations

### Google account types

There are limitations to which Google accounts can use the SDM API. See the [Device Access Registration](https://developers.google.com/nest/device-access/registration) documentation for details.

The primary limitations are the following:

- Google Workspace accounts are not supported. Only consumer accounts (for example, gmail.com) can be used.
- Once a Google Account is associated with your Device Access Project, it cannot be changed. Be sure you are signed in to the correct Google Account before continuing.

Keep in mind, the US$5 registration fee is non-refundable.

### Google Advanced Protection Program

The "Restricted" API scopes required for device control are automatically blocked for [Google Advanced Protection Program](https://landing.google.com/intl/en_in/advancedprotection/) users.

{% important %}
Workaround: If you have enabled AP, create and use a secondary, standard Google Account (non-AP) to host the devices:

1. Create a new Google Account *without* Advanced Protection (if you don't have one already).

2. Create a new **Home** in the Google Home app using this new account.

3. Remove your Nest devices from your main account and re-add them to this new **Home**. Note that this may delete saved video history or settings for some devices.

4. Invite your main account (the one with AP) as a **Family Member** to the new **Home**. This allows you to retain control in the Google Home app on your phone.

5. Connect Home Assistant using the new standard account credentials.
{% endimportant %}

*[AP]: Advanced Protection Program

### Google Home App migration and cameras

Migrating your cameras to the Google Home App converts cameras from RTSP to WebRTC. The SDM API has no snapshots for WebRTC cameras. See [WebRTC camera snapshots](#webrtc-camera-snapshots). Additionally, there is a known issue where media is not currently published for events from these cameras; this has been reported to the Nest SDM team and is an unexpected side effect of their migration.

### Temperature sensors partially supported

Additional Nest temperature sensors are not supported by the SDM API. The temperature reported by the API will be pulled from whichever device is currently configured as the Active Sensor, which can be adjusted via manual selection or the schedule offered in the Nest App. If multiple sensors are available, only the temperature from the active sensor will be displayed.

## Troubleshooting

### Can't link Google account

#### Symptom: Can’t link to [Project Name]: Please contact [Project Name] if the issue persists

##### Description

The error *Can’t link to [Project Name]* typically means that the *OAuth Client ID* used is
mismatched in Home Assistant [Application Credentials](/integrations/application_credentials/).

##### Resolution

The simplest approach is to remove Application Credentials from Home Assistant and then verify
that the *OAuth Client ID* used must be consistent across these three places:

- [Google Cloud Console](https://console.cloud.google.com/apis/credentials) - See instructions above to create new Web Auth OAuth Credentials if needed.
- [Device Access Project](https://console.nest.google.com/device-access/project-list) - The OAuth Client ID for your Device Access Project must refer to the Web Auth OAuth Client ID in the Google Cloud Console.
- Make sure you are using the same Google Account in the Device Access Console and Google Cloud Console. For example, double-check the photo and account name in the top right of the screen.
- [Application Credentials](/integrations/application_credentials/) - Home Assistant needs to be configured with the same credentials. Delete any existing entries if they do not match, then either manually enter or re-enter as part of the setup.

  ![Screenshot of success](/images/integrations/nest/application_credentials.png)

#### Symptom: No access to partner information or Information could not be retrieved

##### Description

The error *No access to partner information* or *Information could not be retrieved* shown
during the account linking process means that the Google Account used cannot access the Google Home.

##### Resolution

- You can organize your homes and devices in the Google Home App and [share homes and devices](https://support.google.com/googlenest/answer/9155535) across accounts. Ensure the account being used has access to the Home.
- If you formerly had a Nest account, ensure that it is migrated successfully to a Google Account. If your Google Home has multiple members, the individual who initially set up the home must complete the migration of their Nest Account to a Google Account before you can establish a connection with Home Assistant.

#### Symptom: Error 400: redirect_uri_mismatch 

##### Description

This error *Error 400: redirect_uri_mismatch* means that your OAuth Client ID is not configured to match the *My Home Assistant* callback URL. Home Assistant's redirect URL behavior may have changed since you initially set this up!

##### Resolution

For users with a default configuration:

- This should show the redirect URI `https://my.home-assistant.io/redirect/oauth` in the error message. If the error message has a different URL, then you are running an older version of Home Assistant need to upgrade or manually disabled My Home Assistant (see below).

  ![Screenshot of success](/images/integrations/nest/redirect_uri_mismatch.png)

- Go back to the [API Console](https://console.developers.google.com/apis/credentials) and select your *OAuth 2.0 Client ID*.
- Add the URL `https://my.home-assistant.io/redirect/oauth` to the list of *Authorized redirect URIs* and click **Save** and start the flow over.

  ![Screenshot of success](/images/integrations/nest/redirect_uris_fix.png)

For users who have manually disabled *My Home Assistant*:

- Google applies strict [Redirect URI validation rules](https://developers.google.com/identity/protocols/oauth2/web-server#uri-validation) to keep your login credentials secure. In practice, this means that you must access Home Assistant *over SSL* and a *public top-level domain*. See the documentation on [Securing](/docs/configuration/securing/) and note that you don't actually need to enable remote access.

- If you don't have [My Home Assistant](/integrations/my) on your installation,
you can use `<HOME_ASSISTANT_URL>/auth/external/callback` as the redirect URI
instead.

- The `<HOME_ASSISTANT_URL>` must be the same as used during the configuration/
authentication process.

#### Symptom: Something went wrong: Please contact the developer of this app if the issue persists

##### Description

This typically means you are using the wrong type of credential or have credentials
mixed up between accounts.

##### Resolution

Make sure the credential in the [Google Cloud Console](https://console.developers.google.com/apis/credentials) is a *Web Application* credential following the instructions above. If you have multiple Google accounts logged into the current browser session, Google may default to the first logged in account while switching between pages. To avoid this, log out of other accounts or use a private/incognito browser window with only the desired Google account logged in.

#### Symptom: Something went wrong, please try again in a few minutes

##### Description

According to Google's [Partner Connections Manager Error Reference](https://developers.google.com/nest/device-access/reference/errors/pcm), this error covers all other undocumented internal errors within Partner Connections. One of the issues that cause this error is synchronization problems between the Nest and Google Home apps. 

##### Resolution

Confirm that your Nest device is visible within the Google Home App and Nest App under the same Home. If it is missing within Google Home, create a new dummy home on the Nest app, which triggers the synchronization process. (This is the workaround recommended by the Google support team). The dummy entry can be deleted once the Nest device is visible within the Google Home app.

#### Symptom: Error 403: access_denied or Access blocked: home-assistant.io has not completed Google's verification process

##### Description

The error *Error 403: access_denied* means that the OAuth Consent screen may be misconfigured,
either because it does not allow access to your Google Account or because you have entered
extra information that triggered Google's verification process. Google will require
verification when you add extra information to the branding page.

#### Resolution

Visit the OAuth [Verification Center](https://console.cloud.google.com/auth/verification) and
confirm the *Verification Status* is *Verification not required*. If verification
is required:

1. Navigate to the [Branding](https://console.cloud.google.com/auth/branding) page.
2. Remove additional fields that are not required and Save. See the set up instruction above and
make sure not to enter extra fields.
3. Remove the app logo and any fields not listed in the setup instructions above, then select **Save**. Keep the application home page, privacy policy link, and authorized domain, as Google requires them to publish the app.
4. In the left sidebar, select **Branding**.  Fill in the required fields:
   - **App name**: Enter a name (for example, Home Assistant). This is shown during the OAuth login flow.
   - **User support email**: Select your Google account email.
   - Under **App domain**, enter `https://home-assistant.io` for **Application home page** and `https://home-assistant.io/privacy` for **Application privacy policy link**. Google requires both before you can publish the app.
   - Under **Authorized domains**, select **Add domain** and enter `home-assistant.io`.
   - **Developer contact email**: Enter your email address under Developer contact information.

   Leave **App logo** empty, because uploading a logo triggers Google's verification process. **Application terms of service** is optional. Select **Save**.

Additionally you need to make sure the Audience configuration is correct by following these steps:

1. Visit the OAuth [Audience](https://console.cloud.google.com/auth/audience) page.
2. Make sure the account is set to *In production*.

You may now repeat the integration setup and account linking steps.

#### Symptom: Error: invalid_client no application name

##### Description

The error *Error: invalid_client no application name* means the OAuth Consent screen has not been
fully configured for the project and needs additional information.

#### Resolution

Visit the [OAuth Consent Screen](https://console.developers.google.com/apis/credentials/consent) and
enter the required fields (App Name, Support Email, Application home page, Application privacy policy link, Authorized domains, Developer Email) and leave everything else as default.

### Can't find devices

#### Symptom: Devices do not appear in Home Assistant

##### Description

This typically means that Home Assistant does not have access to the device because it was not returned
from the SDM API.

##### Resolution

You can manage the devices and permissions shared with Home Assistant in the Nest [Partner Connections Manager](https://nestservices.google.com/partnerconnections). Home Assistant automatically updates to reflect any changes you make. For more details, refer to the [SDM API Troubleshooting](https://developers.google.com/nest/device-access/authorize#modify_account_permissions) documentation.

#### Symptom: Thermostats do not appear in Home Assistant or are unavailable

There have been reports that Thermostats may not appear or are unavailable due to a bug in the SDM API. A common fix to get the API to work again is to try these steps:

- Restart the Thermostat device. See [How to restart or reset a Nest thermostat](https://support.google.com/googlenest/answer/9247296) for more details.
- In the official Nest app or on https://home.nest.com: Move the Thermostat to a different or fake/temporary room.
- Home Assistant automatically updates to reflect any changes you make and will discover new devices that appear in the API.

#### Symptom: Devices do not appear when the API is disabled

##### Description

The SDM API may not return devices for the authorized account when the SDM API is disabled.

##### Resolution

Double-check that GCP is configured correctly and [Enable the API](https://developers.google.com/nest/device-access/get-started#set_up_google_cloud_platform) and authorize at least one device in the OAuth setup flow. If you have trouble here, then you may want to walk through the Google instructions and issue commands directly against the API until you successfully get back the devices.

### Authentication problems

#### Symptom: Re-authentication required often

##### Description

You may be asked to reauthenticate more often than you expect, such as every 7 days. This means an OAuth Consent Screen is misconfigured, or your authentication token was revoked by Google for some other reason.

##### Resolution

- This most likely reason is the *OAuth Consent Screen* is set to *Testing* by default which expires the token after 7 days.
- Follow the steps above to set it to *Production* to resolve this and reauthorize your integration one more time to get a new token.
- You may also see this as the error message *invalid_grant: Token has been expired or revoked*.
- See [Google Identity: Refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration) for more reasons on why your token may have expired.

### Integration set up failure

#### Symptom: Configuration error: Failed to create subscriber `subscription/name` was not found

##### Description

The integration fails to start because it attempts to create a subscriber with a subscription
name that is not found in your Google Account. By default, Google pub/sub subscriptions will be deleted after 31 days of inactivity ([reference](https://cloud.google.com/knowledge/kb/pub-sub-subscriptions-disappeared-without-any-deletion-logs-000004170)). If this happens, then the integration will fail, and you will see the preceding log line in your Home Assistant logs.

##### Resolution.

To repair the subscriber:

  1. Go to the [Device Access Console](https://console.nest.google.com/device-access/project-list) and verify the Pub/Sub topic is enabled.
  2. In Home Assistant, go to **{% my integrations title="Settings > Devices & services" %} > Nest**, open the integration entry menu, and select **Reconfigure** to select or create a Pub/Sub topic and subscription.
  3. (Optional) To prevent future expirations, go to your [Google Cloud Console Pub/Sub subscription page](https://console.cloud.google.com/cloudpubsub/subscription/list) and edit the Pub/Sub subscription created by Nest to not expire by default.

{% details "Reconfigure fails with a 401 error when creating a Pub/Sub subscription" %}

### Symptom: Reconfigure fails with a 401 error when creating a Pub/Sub subscription

#### Description

When you run **Reconfigure** and select a new Pub/Sub topic, Home Assistant attempts to create a new Pub/Sub subscription automatically if you do not select an existing one. If your account lacks permission for automatic subscription creation, the step fails with a `401` error.

#### Resolution

Create a **Pull** subscription on the new topic in Google Cloud Console first, then select it during reconfiguration:

  1. Go to the [Google Cloud Console Pub/Sub subscription page](https://console.cloud.google.com/cloudpubsub/subscription/list) in your Google Cloud project.
  2. Select **Create subscription**, enter a **Subscription ID**, choose your new Pub/Sub topic, keep **Delivery type** set to **Pull**, and select **Create**.
  3. Return to Home Assistant, go to **{% my integrations title="Settings > Devices & services" %} > Nest**, open the integration entry menu, and select **Reconfigure**.
  4. Select the new Pub/Sub topic, then select the **Pull** subscription you just created when prompted to choose a subscription.

{% enddetails %}

### Nest integration data issues

#### Symptom: Not receiving camera motion and person events

The Nest integration subscribes a Google Pub/sub subscription to listen for camera motion
or person events. The settings in the Google Home app also control which events
are published, so if they are not set properly you may not receive events.

#### Resolution

- Verify that you have allowed Home Assistant to access camera streams, and permissions are correctly set in [Partner Connections Manager](https://nestservices.google.com/partnerconnections).
- If you are then still not seeing events, it's possible you need to adjust the Google Home App settings. Refer to the [Google Home App Notification Settings](#google-home-app-notification-settings) for details.

#### Symptom: Devices not receiving updated information

##### Description

You may see changes in Google Home that are unexpectedly not reflected in Home Assistant. The Nest integration subscribes to updates from a Google Pub/sub subscription and problems with stale information
usually indicate a problem with subscriber configuration.

Changes for things like sensors or thermostat temperature set points should be instantly published to a topic and received by the Home Assistant subscriber when everything is configured correctly.

##### Resolution

- To learn more about how Google Pub/Sub works see the [Pull subscription workflow documentation](https://cloud.google.com/pubsub/docs/pull#pull-workflow). The steps in the following section will:

  1. Verify the Nest Device Access Console is configured with a Pub/Sub topic for publishing messages
  2. (Optional) Verify topic message publishing. These steps are available for some topic configurations.
  3. Verify Pub/Sub subscription message routing
  4. Verify Home Assistant is receiving messages on the Pub/Sub subscription

- **Verify the Nest Device Access Console configuration**

  1. Visit the [Device Access Console](https://console.nest.google.com/device-access/project-list)
  2. Click the Home Assistant device access project
  3. Verify the *Pub/Sub topic* is *Enabled*. If not, follow the integration configuration instructions.
  4. If the Pub/Sub topic starts with `projects/<your cloud project>/topics/home-assistant-` then you are using a topic created by Home Assistant. You may follow the steps in the next section to verify the topic.
  5. If the Pub/Sub topic starts with `projects/sdm-prod/topics`, you are using a legacy Google-hosted topic. Google will stop publishing events to these topics on November 30, 2026. To migrate, go to **{% my integrations title="Settings > Devices & services" %} > Nest**, open the integration entry menu, and select **Reconfigure**. Select **Create new topic** (or choose an existing topic in your Google Cloud project), then follow the on-screen instructions to disable the legacy topic and enable events with the new topic in the Device Access Console before creating a new subscription. If **Reconfigure** fails with a `401` error when creating the subscription, create a **Pull** subscription on the new topic first in the [Google Cloud Console Pub/Sub subscription page](https://console.cloud.google.com/cloudpubsub/subscription/list), then run **Reconfigure** again and select that existing subscription. For more information, refer to Google's [event migration instructions](https://developers.google.com/nest/device-access/subscribe-to-events#enable_events).

- **(Optional) Verify topic message publishing.**

  1. Visit the Pub/Sub Topics [Cloud Console](https://console.cloud.google.com/cloudpubsub/topic/list)
  2. Click the Home Assistant Topic ID matching the Device Access Console configuration.
  3. View the *Subscriptions* tab and confirm there is a Subscription ID. This will be verified in the next section.
  4. Click the *Metrics* tab and set the zoom to *6 hours* or *1 day*.
  5. View the *Published message count*. This counts messages published by the device to the topic. If the number of messages is not what you expect then it indicates:
      - A problem with the device connecting to Google: Verify the device works in the Google Home App.
      - An issue with the SDM API: This requires [Device Access Support](https://developers.google.com/nest/device-access/support) to diagnose or address.

- **Verify Pub/Sub subscription message routing**

  1. Visit the Pub/Sub Subscriptions [Cloud Console](https://console.cloud.google.com/cloudpubsub/subscription/list)
  2. Click the Home Assistant Subscription ID
  3. Confirm the *Topic name* is the same as in the Nest Device Access Console above.
  4. View the *Metrics* tab in the bottom panel, which includes:

    - *Delivery metrics*: The *Publish message count* shows messages are published on the topic that are routed to the subscription. You may need to scroll down to see this.
    - *Oldest unacked message age* shows messages not being fully received by the Home Assistant nest integration. See the next section for diagnosing this.

  5. Click the *Messages* tab
  6. Click *Pull* to see a sample of received messages published on the topic. These correspond to messages optionally verified by the *Published message count* in the previous section. If there are no messages published then it indicates either:

    - A Subscription misconfiguration: Confirm the *Topic ID* matches the Device Access Console. If they do not match, then follow the integration configuration instructions to resolve this.
    - A problem with the device connecting to Google: Verify the device works in the Google Home App.
    - An issue with the SDM API: This requires [Device Access Support](https://developers.google.com/nest/device-access/support) to diagnose or address.

  7. Click the arrow for a received message to *View all row content* to make it easier to see the full contents of the received messages. You may confirm the message contains the information you expect to see and corresponds with messages received by Home Assistant in the next section.

- **Verify Home Assistant is receiving messages**

  1. Enable debug logs for the Nest integration. See [Debug logs and diagnostics](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics) for instructions.
  2. View the raw logs
  3. Successfully received event messages will appear in debug logs similar to the following:

  {% details "Example debug log: Received 1 message" %}
  {% raw %}
  ```text
  2025-11-08 09:15:57.620 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Received 1 messages
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.event] EventMessage raw_data={'eventId': 'xxxxxx-yyyy-zzzz-aaaa', 'timestamp': '2025-11-08T17:15:56.470930Z', 'resourceUpdate': {'name': 'enterprises/...'}}
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Processing update xxxxxx-yyyy-zzzz-aaaa @ 2025-11-08 17:15:56.470930+00:00
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Trait update {'sdm.devices.traits.ThermostatMode': {'mode': 'COOL', 'availableModes': ['HEAT', 'COOL', 'HEATCOOL', 'OFF']}, 'sdm.devices.traits.ThermostatEco': {'availableModes': ['OFF', 'MANUAL_ECO'], 'mode': 'OFF', 'heatCelsius': 4.4444427, 'coolCelsius': 24.444443}, 'sdm.devices.traits.ThermostatTemperatureSetpoint': {'coolCelsius': 25.997345}, 'name': 'enterprises/<project id>/devices/<device_id>'}
  2025-11-08 09:17:14.406 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request (acking 1 messages)
  ```
  {% endraw %}
  {% enddetails %}

  4. Subscription pull requests are long running, and reconnect every few minutes. This is normal and you will see debug messages like `API error in streaming pull` and then `Event stream connection established`. The [Pull subscription workflow documentation](https://cloud.google.com/pubsub/docs/pull#pull-workflow) describes how this works in more detail. The following debug logs indicate the Subscription connection is working properly.

  {% details "Example debug log: Event stream connection established" %}
  {% raw %}
  ```text
  2025-11-08 09:19:50.827 DEBUG (MainThread) [google_nest_sdm.subscriber_client] API error in streaming pull: 503 The service was unable to fulfill your request. Please try again. [code=8a75]
  2025-11-08 09:19:50.828 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Disconnected from event stream: API error when streaming iterator: 503 The service was unable to fulfill your request. Please try again. [code=8a75]
  2025-11-08 09:19:50.830 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Reconnecting stream in 10.0 seconds
  ...
  2025-11-08 09:20:00.837 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request for projects/<your cloud project>/subscriptions/home-assistant-prod
  ...
  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Event stream connection established
  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Starting streaming iterator
  ```
  {% endraw %}
  {% enddetails %}

  5. Confirm the Subscription ID from the `Sending streaming pull request` message in the debug logs match the Subscription ID verified above in the cloud console. If they do not match, then follow the integration configuration instructions to resolve this.

- When reporting issues for the Nest integration please include details such as messages published by the device and details from the debug log.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

After deleting the integration, you may also want to remove any unused information in
your Google Account that was added during the set up process. See the integration
configuration instructions for how to find where OAuth credentials and Device Access projects
are configured.
