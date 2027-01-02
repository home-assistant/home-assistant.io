---
description: Instructions on how to integrate Google Health within Home Assistant.
ha_release: 2026.8
ha_domain: google_health
api: Google Health API
api_link: https://console.cloud.google.com/apis/library/health.googleapis.com
related:
  - url: https://developers.google.com/health
    title: Google Health API
  - url: https://console.cloud.google.com/apis/library/health.googleapis.com
    title: Google Cloud console
---

The **Google Health** {% term integration %} allows you to expose health and fitness data from Google Health (including Fitbit, Pixel Watch, and other devices connected to your Google Account) to Home Assistant.

## Prerequisites

{% important %}
If your Google Account is enrolled in the [Advanced Protection Program](https://support.google.com/accounts/answer/7539956), you cannot use the setup described below. Advanced Protection blocks unverified apps from accessing sensitive account data, including your Google Health data. Publishing your OAuth app does not verify it.
{% endimportant %}

You need to configure developer credentials to allow Home Assistant to access your Google Account. These credentials are the same as the ones for [Google Photos](/integrations/google_photos), [Nest](/integrations/nest), [Google Tasks](/integrations/google_tasks), and [Google Mail](/integrations/google_mail).

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

The integration setup will next give you instructions to enter the [Application Credentials](/integrations/application_credentials/) (OAuth Client ID and Client Secret) and authorize Home Assistant to access your Google Health data.

{% details "OAuth and authorization steps" %}

1. Continue through the steps of selecting the Google Account you want to authorize.
2. You will be asked to grant access to specific data in your Google Health account. The integration will dynamically adjust based on the permissions you grant:
    - **Profile** (required): Allows Home Assistant to verify your account identity.
    - **Activity and fitness** (optional): Granting this scope creates sensors for steps, distance, elevation, active calories, total calories, floors, active minutes by intensity, active zone minutes, and sedentary time.
    - **Health metrics and measurements** (optional): Granting this scope creates sensors for weight, height, body mass index, body fat, heart rate (latest, daily average, minimum, and maximum), resting heart rate, heart rate variability, oxygen saturation, respiratory rate, and <abbr title="maximal oxygen consumption">VO2 max</abbr>.
    - **Sleep data** (optional): Granting this scope creates sensors for sleep start and end times, sleep stage durations (<abbr title="rapid eye movement">REM</abbr>, deep, and light sleep), time asleep, time awake, time in bed, time to fall asleep, time after wake-up, and sleep skin temperature (nightly, variation, and baseline).
    - **Nutrition and hydration** (optional): Granting this scope creates sensors for hydration, calories consumed, macronutrients (total fat, total carbohydrates, and protein), dietary fiber, sugar, sodium, and calories from fat.
    - **Paired devices** (optional): Granting this scope creates diagnostic sensors for battery level and last sync time for your paired wearables or devices.
3. You may get a message telling you that the app has not been verified. Acknowledge this to proceed.
4. You can now see the details of what you are authorizing Home Assistant to access with options at the bottom. Select **Continue**.
5. The page will now display **Link account to Home Assistant?**, noting **Your instance URL**. If this is not correct, refer to [My Home Assistant](/integrations/my). If everything looks good, select **Link Account**.
6. You may close the window and return to Home Assistant, where you should see a **Success!** message.

{% enddetails %}

## Supported functionality

The **Google Health** integration provides the following entities:

### Sensors

**Activity sensors**

*Available for accounts that grant the Activity and fitness scope.*

- **Active calories**: Daily active energy burned.
- **Active zone minutes**: Total daily active zone minutes across all heart rate zones.
- **Cardio active zone minutes** ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)): Daily active zone minutes earned in the cardio heart rate zone.
- **Distance**: Daily distance.
- **Elevation**: Daily net elevation change.
- **Fat burn active zone minutes** (disabled by default): Daily active zone minutes earned in the fat burn heart rate zone.
- **Floors**: Daily floors climbed.
- **Light activity**: Daily duration spent in light activity.
- **Moderate activity**: Daily duration spent in moderate activity.
- **Peak active zone minutes** (disabled by default): Daily active zone minutes earned in the peak heart rate zone.
- **Sedentary time** (disabled by default): Daily duration spent sedentary.
- **Steps**: Daily step count.
- **Total calories**: Daily total calories burned.
- **Vigorous activity**: Daily duration spent in vigorous activity.

**Body sensors**

*Available for accounts that grant the Health metrics and measurements scope.*

- **Body fat**: Body fat percentage.
- **Body mass index** ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)): Body mass index calculated from weight and height.
- **Heart rate variability**: Daily average heart rate variability.
- **Height** (disabled by default): Body height.
- **Oxygen saturation**: Daily average blood oxygen saturation percentage.
- **Respiratory rate**: Daily respiratory rate in breaths per minute.
- **Resting heart rate**: Daily resting heart rate.
- **VO2 max** (disabled by default): Daily <abbr title="maximal oxygen consumption">VO2 max</abbr>.
- **Weight**: Body weight.

**Heart rate sensors**

*Available for accounts that grant the Health metrics and measurements scope.*

- **Average heart rate**: Daily average heart rate.
- **Heart rate**: Most recent heart rate reading.
- **Maximum heart rate** (disabled by default): Daily maximum heart rate.
- **Minimum heart rate** (disabled by default): Daily minimum heart rate.

**Sleep sensors**

*Available for accounts that grant the Sleep data scope.*

- **Baseline sleep skin temperature** (disabled by default): Personal baseline overnight skin temperature.
- **Deep sleep**: Duration spent in deep sleep during the sleep period.
- **Light sleep**: Duration spent in light sleep during the sleep period.
- **REM sleep**: Duration spent in <abbr title="rapid eye movement">REM</abbr> sleep during the sleep period.
- **Sleep end time**: Timestamp when the sleep period ended.
- **Sleep skin temperature**: Overnight skin temperature from the most recent sleep period.
- **Sleep skin temperature variation**: Difference between overnight skin temperature and your personal baseline.
- **Sleep start time**: Timestamp when the sleep period started.
- **Time asleep**: Duration spent asleep during the sleep period.
- **Time awake**: Duration spent awake during the sleep period.
- **Time in bed**: Total duration spent in bed during the sleep period.
- **Time to fall asleep**: Duration taken to fall asleep.
- **Time after wake-up**: Duration spent in bed after waking up.

**Nutrition sensors**

*Available for accounts that grant the Nutrition and hydration scope.*

- **Calories consumed**: Daily energy consumed.
- **Calories from fat** ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)): Daily energy consumed from fat.
- **Dietary fiber** (disabled by default): Daily dietary fiber consumed.
- **Hydration**: Daily volume of liquids consumed.
- **Protein**: Daily protein consumed.
- **Sodium** (disabled by default): Daily sodium consumed.
- **Sugar** (disabled by default): Daily sugar consumed.
- **Total carbohydrates**: Daily total carbohydrates consumed.
- **Total fat**: Daily total fat consumed.

**Paired device sensors**

*Available for accounts that grant the Paired devices scope.*

- **Battery level** *(Diagnostic)*: Battery percentage of paired fitness trackers or smartwatches.
- **Last sync time** *(Diagnostic)*: Timestamp when the paired fitness tracker or smartwatch last synced data to Google Health.

## Google Health automation examples

The real power of this integration is automating your home environment or notifications based on your health metrics. Here are a few ideas to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Step goal reminder

Send a notification in the evening if you have not met your daily step goal.

- **Trigger**: Time
  - **At time**: 20:00
- **Condition**: Numeric state
  - **Entity**: Google Health Steps (`sensor.google_health_steps`)
  - **Below**: 10000
- **Action**: Send a notification via mobile_app_your_phone
  - **Message**: The template from the YAML example, which includes your step count

{% details "YAML example for step goal reminder" %}

{% example %}
automation: |
  alias: "Reminder to meet daily step goal"
  triggers:
    - trigger: time
      at: "20:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.google_health_steps
      below: 10000
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: >
          You have only completed
          {{ states('sensor.google_health_steps') }} steps today.
          Time for a short walk!
{% endexample %}

{% enddetails %}

### Automation: Resting heart rate alert

Notify you if your daily resting heart rate goes above a certain threshold (for example, 80 bpm), which could indicate fatigue or stress.

- **Trigger**: State changed
  - **Entity**: Google Health Resting heart rate (`sensor.google_health_resting_heart_rate`)
- **Condition**: Numeric state
  - **Entity**: Google Health Resting heart rate (`sensor.google_health_resting_heart_rate`)
  - **Above**: 80
- **Action**: Send a notification via mobile_app_your_phone
  - **Message**: The template from the YAML example, which includes your resting heart rate

{% details "YAML example for resting heart rate alert" %}

{% example %}
automation: |
  alias: "Alert on high resting heart rate"
  triggers:
    - trigger: state
      entity_id: sensor.google_health_resting_heart_rate
  conditions:
    - condition: numeric_state
      entity_id: sensor.google_health_resting_heart_rate
      above: 80
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: >
          Your resting heart rate is higher than usual at
          {{ states('sensor.google_health_resting_heart_rate') }}
          bpm. Make sure to rest!
{% endexample %}

{% enddetails %}

## Data updates

The integration updates sensors on different intervals based on the data type:

- Activity sensors (Active calories, Active zone minutes, Cardio active zone minutes, Distance, Elevation, Fat burn active zone minutes, Floors, Light activity, Moderate activity, Peak active zone minutes, Sedentary time, Steps, Total calories, Vigorous activity) are updated every 15 minutes.
- Heart rate sensors (Average heart rate, Heart rate, Maximum heart rate, Minimum heart rate) are updated every 15 minutes.
- Nutrition sensors (Calories consumed, Calories from fat, Dietary fiber, Hydration, Protein, Sodium, Sugar, Total carbohydrates, Total fat) are updated every 15 minutes.
- Sleep sensors (Baseline sleep skin temperature, Deep sleep, Light sleep, REM sleep, Sleep end time, Sleep skin temperature, Sleep skin temperature variation, Sleep start time, Time asleep, Time awake, Time in bed, Time to fall asleep, Time after wake-up) are updated every hour.
- Body sensors (Body fat, Body mass index, Heart rate variability, Height, Oxygen saturation, Respiratory rate, Resting heart rate, VO2 max, Weight) are updated every hour.
- Paired device sensors (Battery level, Last sync time) are updated every hour.

## Known limitations

- **Polling frequency**: Data is fetched from the Google Health API periodically (every 15 minutes for activity, heart rate, and nutrition data; every hour for sleep data, body measurements, and paired devices). Real-time event streaming is not supported.
- **Device sync latency**: Data displayed in Home Assistant depends on when your fitness tracker, smartwatch, or mobile app syncs its data to Google Health cloud servers.
- **Scope-dependent entities**: Entities are created dynamically based on the permission scopes granted during the initial OAuth authorization. If a specific scope is unselected, entities for that category will not be created.
- **Daily rollups**: Activity and sleep sensors reflect cumulative daily totals or aggregate summary metrics for the current calendar day.

## Troubleshooting

{% details "Configuration is broken or incorrect" %}

### Symptom: Integration doesn't work as expected

The Google Health integration was set up with incorrect settings, for example, the wrong client ID or client secret, and does not work as expected.

#### Description

Home Assistant stores the credentials you entered during the initial setup as application credentials. Setting up the integration again reuses these stored credentials, so the incorrect configuration persists until you remove them.

#### Resolution

1. Delete the credentials in the [Application Credentials](/integrations/application_credentials/) user interface.
2. Set up the integration again.

{% enddetails %}

{% details "Connection failed after authorization" %}

### Symptom: Home Assistant returns an error

The authorization appears to succeed, but Home Assistant returns a connection error.

#### Description

After you authorize access, Home Assistant uses your Google Account profile to verify your identity and checks that the account is linked to Google Health. If either of these steps fails, the setup cannot be completed.

#### Resolution

- Verify that you granted the required **Profile** permission. Home Assistant requires the profile scope to verify your account identity and set up the integration.
- Verify that you selected the correct Google Account and that this account is set up in Google Health. If the account is not linked to Google Health, the Home Assistant logs show the message `The account is not linked to Google Health`.

{% enddetails %}

{% details "Re-authentication required often" %}

### Symptom: Integration asks to reauthenticate every few days

You may be asked to reauthenticate more often than you expect, such as every 7 days.

#### Description

This means the OAuth Consent Screen is misconfigured, or your authentication token was revoked by Google for some other reason. You may also see the error message `invalid_grant: Token has been expired or revoked` in the logs.

#### Resolution

- The most likely reason is that the **OAuth Consent Screen** is set to **Testing** by default, which expires the token after 7 days.
- Visit the Google Cloud OAuth [Audience](https://console.cloud.google.com/auth/audience) page, set **Publishing status** to **In production**, and reauthorize the integration in Home Assistant one more time to get a new token.
- Leave **App logo** empty on the OAuth **Branding** page, because uploading a logo triggers Google's verification process.
- See [Google Identity: Refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration) for other reasons why your token may have expired.

{% enddetails %}

{% details "Step count is lower than in the Google Health app" %}

### Symptom: Step totals do not match

Your step count in Home Assistant is lower than the total in the Google Health app, even after your device has synced and the integration has updated.

#### Description

Home Assistant displays the daily step total returned by the Google Health API. Google [acknowledged reports of differences between the API and app in July 2026](https://support.google.com/googlehealth/thread/450893169/?hl=en&msgid=451074221). In a [November 2026 update](https://support.google.com/googlehealth/thread/476210586/?hl=en&msgid=476625119), Google confirmed that it was working to resolve these inconsistencies.

As of November 10, 2026, no fix or Home Assistant workaround has been confirmed for this issue. Refreshing Home Assistant more often cannot recover steps omitted from Google's API response. Follow the linked Google discussion for updates.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
