---
description: Instructions on how to add Mastodon posts and account statistics to Home Assistant.
ha_release: 0.67
ha_domain: mastodon
---

The **Mastodon** {% term integration %} uses [Mastodon](https://joinmastodon.org/) to post status updates, get account statistics, and mute accounts.

## Use cases

- Posting your local weather station details to your Mastodon account.
- Displaying a count of your followers on your Home Assistant dashboard.
- Receiving a notification when an account you follow publishes a new status.
- Muting accounts when you are busy or away to reduce your timeline.

## Setup

Go to **Preferences** in the Mastodon web interface, then to **Development** and create a new application.

Select at a minimum the following scopes: **read:accounts**, **write:accounts**, **write:statuses**, **write:media**, and **write:mutes**.

Select **Submit** to create the application and generate the key, secret, and token required for the integration.

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: The URL of your Mastodon instance, for example `https://mastodon.social`.
Client key:
  description: The client key for the application created within your Mastodon account web interface.
Client secret:
  description: The client secret for the application created within your Mastodon account web interface.
Access token:
  description: The access token for the application created within your Mastodon account web interface.
{% endconfiguration_basic %}

## Sensors

The integration will create the following sensors for the Mastodon account:

- **Followers**: The total number of accounts that follow this account.
- **Following**: The total number of accounts this account follows.
- **Posts**: The total number of posts published by the account.
- **Last post**: When the last post was published
- **Username**: Displays the account username and avatar, plus attributes like display name, bio, and creation date.

Sensors are updated once an hour.

## Binary sensors

- **Bot**: Indicates whether the account performs automated actions, is not actively monitored, or identifies as a bot.
- **Discoverable**: Indicates whether the account is discoverable. Public posts and the profile may be featured or recommended across Mastodon.
- **Indexable**: Indicates whether public posts may appear in search results on Mastodon.
- **Limited**: Indicates whether the account has been [limited](https://docs.joinmastodon.org/admin/moderation/#limit-user) by moderators. Limited accounts are hidden from users on the instance, and their content is not publicly visible.
- **Moved**: Indicates that the account is inactive because the user has moved to a new account.
- **Suspended**: Indicates whether the account has been suspended.
- **Memorial**: Indicates whether the account is marked as a memorial.

{% include integrations/actions.md %}

## Posting to Mastodon

{% details "Example status post action" %}

Example post action that will post a status using your account's default visibility:

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A toot from Home Assistant"
```

{% enddetails %}

{% details "Example private post action" %}

This will post a status to Mastodon, but visibility is marked as `private` so only followers will see it.

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A private toot from Home Assistant"
    visibility: private
```

{% enddetails %}

{% details "Example status post action avoiding recent duplication" %}

Example post action that will post a status, but ensure that the same status is not posted more than once within one hour. This check is performed by your Mastodon instance.

```yaml
actions:
  - variables:
      toot: A toot from Home Assistant
  - action: mastodon.post
    data:
      config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
      status: "{{ toot }}"
      idempotency_key: "{{ toot | md5 }}"
```

{% enddetails %}

{% details "Example media post action" %}

This will post a status to Mastodon that includes an image.

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A media toot from Home Assistant"
    media: /config/www/funny_meme.png
```

{% enddetails %}

{% details "Example post with media and a content warning that will not be visible in the public timeline" %}

This will post a status to Mastodon that includes an image, with a description, a content warning, and a visibility of `unlisted`, so it doesn't show in the public timeline.

```yaml
- action: mastodon.post
  data:
    config_entry_id: YOUR_MASTODON_CONFIG_ENTITY_ID
    status: "A media toot from Home Assistant"
    visibility: unlisted
    media: /config/www/funny_meme.png
    media_description: "A funny meme"
    content_warning: "This might not be funny enough"
```

{% enddetails %}

## Mastodon automation examples

Use the Mastodon actions to post, mute, and unmute from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Muting an account while you are on holiday

Mute an account you follow while an event in your calendar is active, and unmute it when the event ends.

- **Trigger**: Calendar event started
  - **Target**: Holidays (`calendar.holidays`)
  - **Trigger ID**: `start`
- **Trigger**: Calendar event ended
  - **Target**: Holidays (`calendar.holidays`)
  - **Trigger ID**: `end`
- **Action**: Choose
  - **Option 1**: Triggered by `start`, then Mute account
    - **Mastodon instance**: Your Mastodon account
    - **Account name**: `@commute-news@mytown.online`
  - **Option 2**: Triggered by `end`, then Unmute account
    - **Mastodon instance**: Your Mastodon account
    - **Account name**: `@commute-news@mytown.online`

{% details "YAML example for muting an account while you are on holiday" %}

Replace the entity ID with the one of your calendar, `YOUR_CONFIG_ENTRY_ID` with the config entry ID of your Mastodon account (in the UI, select it in **Mastodon instance**), and the account name with the account you want to mute.

{% example %}
automation: |
  alias: "Mute a Mastodon account during holidays"
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.holidays
      id: start
    - trigger: calendar.event_ended
      target:
        entity_id: calendar.holidays
      id: end
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: start
          sequence:
            - action: mastodon.mute_account
              data:
                config_entry_id: YOUR_CONFIG_ENTRY_ID
                account_name: "@commute-news@mytown.online"
        - conditions:
            - condition: trigger
              id: end
          sequence:
            - action: mastodon.unmute_account
              data:
                config_entry_id: YOUR_CONFIG_ENTRY_ID
                account_name: "@commute-news@mytown.online"
{% endexample %}

{% enddetails %}

## Known limitations

The integration does not provide functionality to get the stream, favorite, bookmark, or boost posts of that account.

Mastodon account details only show the date of the last status you posted, not the time. If you use the `mastodon.get_account` action to monitor new posts, you should instead watch the `statuses_count` field in the action response for changes.

## Troubleshooting

### Unable to use actions

#### Symptom: “Errors appear in the log when using an action”

When using actions errors relating to permissions are shown in the logs.

#### Description

Actions require specific permissions within your Mastodon account to read or write data.

#### Resolution

Ensure that you have set these appropriately within your Mastodon account, please see the [setup instructions](#setup).

## Removing the integration

This integration follows standard integration removal, once the integration is removed you can remove the application registration (assuming it was only used by this integration) from your Mastodon account by going to **Preferences** in the Mastodon web interface, then to **Development** and deleting the application you created for Home Assistant.

{% include integrations/remove_device_service.md %}
