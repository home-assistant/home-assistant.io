---
description: Allows users to link accounts with integrations that support OAuth2
ha_release: 2022.6
ha_domain: application_credentials
---

The **Application credentials** {% term integration %} is used by integrations that use OAuth2 to link your account to Home Assistant. The most common and preferred approach is using account linking with Home Assistant Link, however, not all cloud providers support that and integrations can use Application Credentials instead. Additionally, users may use Application Credentials if preferred instead of Home Assistant Link Account Linking.

## Automatic setup

Some integrations like [Google Calendar](/integrations/google/) will automatically create application credentials as part of adding an integration.

## To view stored application credentials

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **Integrations** tab, open the three dots {% icon "mdi:dots-vertical" %} menu in the top right corner and select **Application credentials**.

   ![The three dots menu on the Integrations tab showing Application credentials](/images/integrations/application_credentials/integrations-menu.webp)

## Manual setup

Some integrations do not support cloud linking. They will prompt you to set up Application Credentials
when setting up for the first time. You may also manually enter credentials with the following steps:

1. Obtain an OAuth *Client ID* and *Client Secret* from the cloud provider. The integration should have specific instructions for this.
2. In Home Assistant, go to {% my integrations title="**Settings** > **Devices & services**" %}.
3. On the **Integrations** tab, open the three dots {% icon "mdi:dots-vertical" %} menu in the top right corner and select **Application credentials**.
4. Select **Add application credential**.
5. Under **Integration**, select the integration you want to set up.
6. Enter a **Name**, the **OAuth client ID**, and the **OAuth client secret**.

   ![The Add application credentials dialog with example values for Spotify](/images/integrations/application_credentials/add-application-credential.webp)

7. Select **Add**.
8. Return to **Integrations** to set up the integration.

## Deleting application credentials

To delete an application credential, for example because you created a new one, follow these steps:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. On the **Integrations** tab, open the three dots {% icon "mdi:dots-vertical" %} menu in the top right corner and select **Application credentials**.
3. In the row for the credential you want to delete, open the three dots {% icon "mdi:dots-vertical" %} menu and select **Delete**.
4. To confirm, select **Delete** again.
