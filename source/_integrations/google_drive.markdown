---
description: Instructions on how to use Google Drive in Home Assistant.
ha_release: '2025.2'
ha_domain: google_drive
api: Google Drive API
api_link: https://console.cloud.google.com/apis/library/drive.googleapis.com
related:
  - docs: /common-tasks/general/backups/
    title: Creating backups in Home Assistant
  - url: https://drive.google.com
    title: Google Drive
  - url: https://console.cloud.google.com/apis/library/drive.googleapis.com
    title: Google Cloud console
---

This {% term integration %} allows you to connect your [Google Drive](https://drive.google.com) with [Home Assistant Backups](/common-tasks/general/backups/).

When you set up this integration, your Google Drive will have a new folder called `Home Assistant` where all the backups will be stored. A separate folder is created for each of your Home Assistant instances. You can rename this folder to whatever you like in Google Drive at any point in time. If you delete the folder, it will automatically be re-created as long as you have the {% term integration %} enabled.

To open the backup folder, go to **Settings** > **Devices & services** > **Google Drive**, and select **Visit**.

For a video walkthrough of the setup instructions, see this video from 13:50 to 19:20
<lite-youtube videoid="pZlYu9bN72U" videoStartAt="830" videotitle="Automate Your Home Assistant Backups Like A Pro!" posterquality="maxresdefault"></lite-youtube>

## Prerequisites

You need to configure developer credentials to allow Home Assistant to access your Google Account.
These credentials are the same as the ones for [Google Sheets](/integrations/google_sheets), [Nest](/integrations/nest), [YouTube](/integrations/youtube), and [Google Mail](/integrations/google_mail).
These are not the same as *Device Auth* credentials previously recommended for [Google Calendar](/integrations/google).

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

## Sensors
The integration provides the following sensors, which are updated every 6 hours:

- **Total available storage**: The storage limit, if applicable. This will be unknown if the user has unlimited storage.
- **Used storage**: The total storage usage across all Google services.
- **Used storage in Drive**: The usage by all files in Google Drive. This entity is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).
- **Used storage in Drive Trash**: The usage by trashed files in Google Drive. This entity is disabled by default.
- **Total size of backups**: The sum of the size of all backups for the current Home Assistant's installation.

For users that are part of an organization with pooled storage, information about the available storage and used storage across all services is for the organization, rather than the individual user.

## Google Drive automation examples

Use the Google Drive storage sensors to know when your drive is filling up. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send alert when drive is near storage limit

Send an alert when the drive usage is close to the storage limit and needs clean up.

- **Trigger**: Template
  - **Value template**: The template from the YAML example, which is true when more than 90% of the storage is used
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Google Account is almost full!`
  - **Message**: The used and total storage, using the template from the YAML example

{% details "YAML example for a storage limit alert" %}

Replace `your_email_gmail_com` with the ID of your sensors (found in {% my entities title="**Settings** > **Devices & services** > **Entities**" %}), and the notify entity ID with the one of your notification device.

{% example %}
automation: |
  alias: "Alert when Google Account is close to storage limit"
  description: "Send notification to phone when drive needs clean up."
  triggers:
    - trigger: template
      value_template: >
        {% set used = states('sensor.your_email_gmail_com_used_storage')
           | float(0) %}
        {% set total =
           states('sensor.your_email_gmail_com_total_available_storage')
           | float(0) %}
        {{ used > (total * 0.9) }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Google Account is almost full!"
        message: >
          {% set used = states('sensor.your_email_gmail_com_used_storage') %}
          {% set total =
             states('sensor.your_email_gmail_com_total_available_storage')
             | float %}
          Google Account has used up {{ used }}GB of {{ total }}GB.
{% endexample %}

{% enddetails %}

## Removing the integration

{% include integrations/remove_device_service.md %}

- If you remove the integration, the backup folder in Google Drive is not automatically deleted. You have to manually delete it in Google Drive.

## Known limitations

- The integration can only access files that it creates in the backup folder. It cannot access or modify any other files in your Google Drive.

## Troubleshooting

If you have an error with your credentials, you can delete them in the [Application Credentials](/integrations/application_credentials/) user interface.
