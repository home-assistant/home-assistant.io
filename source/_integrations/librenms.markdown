---
description: Instructions on how to integrate a LibreNMS instance into Home Assistant.
ha_release: 2026.9
ha_domain: librenms
---

This {% term integration %} allows you to add a [LibreNMS](https://www.librenms.org/) instance to Home Assistant.

## Prerequisites

You need a LibreNMS [API token](https://docs.librenms.org/API/#tokens).
A token has the same permissions as the LibreNMS user it belongs to, so create a dedicated user for Home Assistant with the **Global Read** role.
Global Read can see every device and cannot change anything.

- Don't use the **Normal User** role. It only sees devices that are assigned to it, so the integration finds no devices.
- An **Admin** user works, but Home Assistant never changes anything in LibreNMS, and anyone who obtains an admin token has full control of LibreNMS.

### Create the user

1. Sign in to LibreNMS as an admin.
2. Go to the gear menu > **Manage Users**, or open `/users` on your LibreNMS address.
3. Add a user, for example `homeassistant`, with the **Global Read** role.

### Create the API token

How you create the token depends on your LibreNMS version.
You can find the version on the **About** page, at `/about` on your LibreNMS address.

#### LibreNMS 26.9.0 or later

On the LibreNMS server, run this command as the `librenms` user:

```shell
lnms api:token-create homeassistant
```

If you use the official LibreNMS Docker image, run this from the folder that contains your compose file instead:

```shell
docker compose exec librenms lnms api:token-create homeassistant
```

The command prints the token once. Copy it, because it can't be shown again.

This is also the method to use if LibreNMS signs users in through LDAP or Active Directory.
Choose a username that no directory account uses, because the command looks the user up by name.

Don't use this command on LibreNMS 26.8.x: the token it creates there isn't accepted by the API that Home Assistant uses.

#### LibreNMS 26.4.0 to 26.8.x

Starting with 26.4.0, the token page (`/api-access`) only creates tokens for the user who is signed in, and only users with the **API Access** permission can open it.
Give the `homeassistant` user that permission just long enough to create its token:

1. As an admin, open `/roles` and create a role, for example `api-tokens`, with only the **API Access** permission.
2. Open `/users`, edit `homeassistant`, and add the `api-tokens` role. Keep **Global Read**.
3. Sign out, sign in as `homeassistant`, and open `/api-access`.
4. Select **Create API access token**. If the page also offers **Create v1 API token**, don't use that one.
5. Copy the token. It is shown only once.
6. Sign in as an admin again and remove the `api-tokens` role from `homeassistant`. The token keeps working.

These steps also work on 26.9.0 or later. There, leave **Expires in** empty when you create the token.
They don't work if LibreNMS signs users in through LDAP or Active Directory, because LibreNMS resets a directory user's roles each time they sign in.

#### LibreNMS older than 26.4.0

1. Sign in to LibreNMS as an admin.
2. Go to the gear menu > **API** > **API Settings**, or open `/api-access`.
3. Create a token, and in the **User** list, select `homeassistant`.
4. Copy the token.

{% warning %}
The LibreNMS device API includes the SNMP community string and SNMPv3 passwords of every device the token can see.
Home Assistant doesn't use them, but anyone who has the token can read them.
The token is included in your Home Assistant backups, so keep your backups safe.
Connect to LibreNMS over HTTPS so the token and these credentials aren't sent unencrypted.
{% endwarning %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "The URL of your LibreNMS instance. For example `https://librenms.example.com`."
API key:
  description: "The API token you created for Home Assistant in LibreNMS."
Verify SSL certificate:
  description: "Whether to verify the SSL certificate when SSL encryption is used to connect to your LibreNMS instance."
{% endconfiguration_basic %}

## Data updates

The integration polls data every 60 seconds.

## Binary sensors

The following {% term "binary sensor" %} entities are created.

| Entity | Description | Default enabled |
| --- | --- | --- |
| **Status** | Shows the status if the device is connected or not | ✅ |

## Sensors

The following {% term sensor %} entities are created.

| Entity | Description | Default enabled |
| --- | --- | --- |
| **Database version** | Shows the version of the database used by the LibreNMS instance | ❌ |
| **NetSNMP version** | Shows the version of the NetSNMP client used by the LibreNMS instance | ❌ |
| **PHP version** | Shows the version of the PHP used by the LibreNMS instance | ❌ |
| **RRDTool version** | Shows the version of the RRDTool used by the LibreNMS instance | ❌ |
| **Python version** | Shows the version of the Python used by the LibreNMS instance | ❌ |
| **Total device count** | Shows the total count of by the LibreNMS instance monitored devices | ✅ |

## Troubleshooting

When reporting an issue, enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and once the issue recurs, disable debug logging again (the debug log download starts automatically). If possible, also download the [diagnostics](/integrations/diagnostics/) data, and include both the debug log and diagnostics data with your issue report.

## Known limitations

There are no known limitations.

## Remove the integration

{% include integrations/remove_device_service.md %}

If you no longer use the API key, you can remove it from your LibreNMS instance.
