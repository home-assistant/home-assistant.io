---
description: Instructions on how to integrate Withings health products within Home Assistant.
ha_release: 0.99
ha_domain: withings
---

The **Withings** {% term integration %} consumes data from various health products produced by [Withings](https://www.withings.com).

## Prerequisites

- Withings account
  - A [Withings+](https://www.withings.com/en-us/pages/withings-plus) subscription is required for accounts created after October 11, 2026.
- Withings app installed
- Withings device setup in the app
- [Withings developer account](#creating-a-withings-developer-account) to get a *ClientID* and *Secret* to connect to be able to get the data from the Withings cloud API

### Creating a Withings developer account

You must have a developer account to distribute the data.

{% note %}
  You only need one developer account. The same account and credentials are used for each Withings configuration.
{% endnote %}

1. [Create a free developer account](https://account.withings.com/partner/add_oauth2).
2. Make sure to select **Withings public cloud** (and not Withings US medical cloud or similar).
3. Select **Create an application**.
4. Under **Application creation**, select **Public API integration**.
   - Read and accept the terms and select **Next**.
5. Under **Information**:
   - **Target environment**: *Development*
   - **Application name**: [any name]
   - **Application description**: [any description]
   - **Registered URLs**: `https://my.home-assistant.io/redirect/oauth`
     - Keep this URL when My Home Assistant is enabled, even if you access Home Assistant through a local IP address.
     - Do not test this URL. It won't work at this stage. It will be set up once you install the integration in Home Assistant.
   - **Change logo**: Optional
6. **Save** your changes.
   - Once saved, the *ClientID* and *Secret* fields will be populated.
   - Copy and store them in a save place. You will need these in the next step.

{% details "I have manually disabled My Home Assistant" %}

If you don't have [My Home Assistant](/integrations/my) on your installation,
you can use `<HOME_ASSISTANT_URL>/auth/external/callback` as the redirect URI
instead.

Before starting setup or reauthentication, open Home Assistant using `<HOME_ASSISTANT_URL>` in your browser. The address must match the one registered with Withings, including `https://`, the hostname, and any port number.

For example, if you registered `https://home.example.com/auth/external/callback`, start setup from `https://home.example.com`.

Home Assistant uses your browser address to generate this callback. Opening Home Assistant through a local IP address generates an IP-based callback instead. Changing the **Internet** or **Local network** URL under {% my network title="**Settings** > **System** > **Network**" %} does not change this sign-in callback. The [webhook URL](#how-the-webhook-url-is-determined) used for data updates is separate.

Withings will validate (with HTTP HEAD) these requirements each time you save your Withings developer account. When these checks fail, the Withings UI is not always clear about why.

- Home Assistant (For create/update of Withings developer account):
  - Publicly accessible.
  - Running on a fully qualified domain name.
  - Running over HTTPS signed by a globally recognized Certificate Authority. Let's Encrypt will work.

{% enddetails %}

{% include integrations/config_flow.md %}

## Available data

The {% term integration %} provides several entities, some of which are dynamically enabled if data is available.

During setup, Home Assistant looks for measurements from the last 14 days to discover new sensors, such as weight and temperature.
If you take a new measurement or add one in the Withings app, the corresponding sensor appears when the data syncs.

Once you have a weight sensor, you can use [Backfill weight statistics](/actions/withings.backfill_weight_statistics/) to import weigh-ins older than 14 days into its long-term statistics.

Sleep sensors are only created if the {% term integration %} can find sleep data for you within the last day.

Workout {% term calendar %} and the workout and activity sensors show if the latest available data point is no older than 14 days.

### Basal metabolic rate

The **Basal metabolic rate** sensor shows your estimated daily energy requirement at rest in kilocalories per day (kcal/day). It is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) and is created only when Withings returns this measurement.

Withings lists basal metabolic rate as requiring its Advanced Biomarkers API plan. See [Withings' available health data](https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/) for supported devices and API availability.

### Metabolic age

The **Metabolic age** sensor shows the metabolic age that Withings estimates for you, in years. It is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) and is created only when Withings returns this measurement. To find out which devices measure it, see [Withings' available health data](https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/).

### Sleep sensors that are disabled by default

The following sleep sensors show data from your last night's sleep. They are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). Like all sleep sensors, they are only created if there is sleep data from the last day.

- **Total sleep time**: How long you slept, in hours.
- **Time in bed**: How long you were in bed, in hours.
- **Awake after sleep onset**: How long you were awake after you first fell asleep, in hours.
- **Sleep efficiency**: How much of your time in bed you slept, in percent.
- **REM sleep phases**: How many REM sleep phases you had.
- **Out of bed count**: How many times you got out of bed.
- **Heart rate variability at sleep start** and **Heart rate variability at sleep end**: Your average heart rate variability at the start and at the end of the night, in milliseconds.
- **Apnea-hypopnea index**: How many times per hour your breathing stopped or became very shallow while you slept, in events per hour. Withings only provides this value in some regions and for some devices. If Withings has no value for the night, the sensor shows **Unknown**.

{% include integrations/actions.md %}

## Data updates

The {% term integration %} automatically detects if you can use webhooks. This enables the {% term integration %} only to update when there is new data.
The binary sensor for sleep will only work if the {% term integration %} can establish webhooks with Withings.

### Webhook requirements

For webhooks to work, your Home Assistant instance must be reachable by the Withings cloud service. The following requirements must be met:

- **Publicly accessible**: Your Home Assistant instance must be reachable from the internet.
- **HTTPS on port 443**: Withings requires HTTPS specifically on port 443. Using HTTPS on a non-standard port (such as 8443) will not work.
- **Valid SSL certificate**: The certificate must be signed by a globally recognized Certificate Authority, for example, Let's Encrypt. Self-signed certificates will not work.

{% important %}
If webhooks cannot be established, some sensors will not be available. In particular, the sleep binary sensor has no polling fallback and requires working webhooks to function.
{% endimportant %}

#### How the webhook URL is determined

You do not enter the webhook URL anywhere in the integration. Home Assistant builds it automatically from the URLs configured under {% my network title="**Settings** > **System** > **Network**" %}, followed by an internal webhook path.

Home Assistant prefers the **Internet** URL and falls back to the **Local Network** URL. For Withings webhooks to register successfully, the URL that Home Assistant selects must be a public HTTPS URL on port 443 with a valid certificate.

If you use Home Assistant Link from [Nabu Casa](https://www.nabucasa.com/), a cloudhook is registered instead. Cloudhooks meet all requirements above automatically and do not need any network configuration.

#### Changing the webhook URL

If you see a warning like `Webhook not registered - HTTPS is required` or `Webhook not registered - port 443 is required` in your logs, the URL that Home Assistant selected is not a valid public HTTPS URL. This often happens when the **Internet** URL is empty and the **Local Network** URL points to a local HTTP address.

To resolve this:

1. Go to {% my network title="**Settings** > **System** > **Network**" %}.
2. Under **Internet**, enter the public HTTPS URL that Withings should use to reach your instance, for example, `https://home.example.com`.
3. Select **Save**.

You can keep the **Local Network** URL set to your internal HTTP address. Home Assistant uses the **Internet** URL for webhooks, while integrations that prefer local communication continue to use the **Local Network** URL.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
