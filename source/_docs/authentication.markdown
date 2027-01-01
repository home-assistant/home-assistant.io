---
title: "Authentication"
description: "Overview of Home Assistant user accounts, Nabu Casa accounts, login screens, and password management."

related:
  - docs: /docs/configuration/user-configuration/
    title: People and user configuration
  - docs: /docs/authentication/multi-factor-auth/
    title: Multi-factor authentication
  - docs: /docs/authentication/providers/
    title: Authentication providers
  - docs: /docs/locked_out/
    title: I'm locked out!
---

The authentication system secures access to Home Assistant.

## Home Assistant account and Nabu Casa account

Home Assistant uses two separate accounts, each with its own password:

- Your Home Assistant user account signs you in to Home Assistant itself. You get it during [onboarding](/getting-started/onboarding/), or an administrator adds you under [People](/docs/configuration/user-configuration/). It has a username, not an email address. You use it on the Home Assistant login screen, whether you connect at home, through a remote URL (including your Home Assistant Link URL), or in the [Home Assistant Companion app](https://companion.home-assistant.io/docs/getting_started/).
- Your Nabu Casa account is optional. You only need it for [Home Assistant Link](/link/), and you create it when you start a free trial. It uses an email address. You use it to sign in under {% my link title="**Settings** > **Home Assistant Link**" %}, to restore a Home Assistant Link backup during onboarding, and on the Nabu Casa account page. You never use it on the Home Assistant login screen.

If you use a password manager, save the two accounts as separate entries.

## Login screen

When you open Home Assistant, the login screen usually asks for your **Username** and **Password**.
This is your Home Assistant user account, not your Nabu Casa account.
If you forgot your username or password, select **Forgot password?** on the login screen, or refer to [I'm locked out!](/docs/locked_out/#forgot-username).

<img src='/images/docs/authentication/login-outside-local-network.png' alt='Screenshot of the login screen, when logging in from outside the local network' style='border: 0;box-shadow: none;'>

For information about user accounts, such as adding people, managing users, and changing display names or usernames, refer to [user configuration](/docs/configuration/user-configuration/).

## Managing account access

Your password is the key to your home, so choose a strong, unique one. This matters even more once you access Home Assistant from outside your local network, where others could try to sign in, too. For extra protection, you can also turn on [multi-factor authentication](/docs/authentication/multi-factor-auth/).

You can manage how you sign in from your own account profile.

To open it, go to {% my profile_security title="**User profile** > **Security**" %}. These settings only affect your own account.

On the **Security** page, you can:

- [Change your password](#changing-your-account-password).
- Turn [multi-factor authentication](/docs/authentication/multi-factor-auth/) on or off for an extra level of security.
- Manage your **Refresh tokens**. A refresh token is created each time you sign in from a device. Delete one to force that device to sign out.
  - Unused refresh tokens are automatically removed. A refresh token is considered unused if it has not been used to sign in within 90 days. If you need a permanent token, we recommend using a [long-lived access token](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens) instead.
  - A refresh token listed as **Viewed by**, followed by a name, means that an administrator [viewed Home Assistant as you](/docs/configuration/user-configuration/#viewing-home-assistant-as-another-user).
- Create [long-lived access tokens](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens) so scripts and apps can securely interact with Home Assistant.
  Each token shows when it was created and, if available, when and from which IP address it was last used.
  This helps you find tokens you no longer need, so you can delete them.

In addition to the settings above, Administrators can enable IP banning to prevent brute force attacks by going to {% my network title="**Settings** > **System** > **Network** > **HTTP server** > **IP banning**" %}.


## Changing your account password

To change the password of your own account:

1. Go to {% my profile_security title="**User profile** > **Security**" %}.
2. In the **Change password** card, enter your **Current password**.
3. Enter your **New password**, then enter it again under **Confirm new password**.
4. Select **Submit**.
5. Home Assistant asks whether you want to sign out of all other sessions. Select **Yes** to force every other device to sign in again with the new password, or **No** to keep them signed in.

## Other authentication techniques

Home Assistant provides several ways to authenticate. See the [Auth providers](/docs/authentication/providers/) section.

## Troubleshooting

### Forgot username or password

If you can no longer sign in, or you forgot your username or password, refer to [Help, I'm locked out!](/docs/locked_out/).

### Authentication failures from `127.0.0.1`

If you're seeing authentication failures from `127.0.0.1` and you're using the `nmap` device tracker, you should [exclude the Home Assistant IP](/integrations/nmap_tracker#exclude) from being scanned.

### Bearer token warnings

Under the new authentication system you'll see the following warning logged when the [legacy API password](/docs/authentication/providers/#legacy-api-password) is supplied, but not configured in Home Assistant:

```txt
WARNING (MainThread) [homeassistant.components.http.auth] You need to use a bearer token to access /blah/blah from 192.0.2.4
```

If you see this, you need to add an [`api_password`](/integrations/http/#api_password) to your `http:` configuration.

### Bearer token informational messages

If you see the following, then this is a message for integration developers, to tell them they need to update how they authenticate to Home Assistant. As an end user you don't need to do anything:

```txt
INFO (MainThread) [homeassistant.components.http.auth] You need to use a bearer token to access /blah/blah from 192.0.2.4
```

### Lost owner password

If you lose the password associated with the owner account, you need to [start a new onboarding process](/docs/locked_out/#to-prepare-the-system-to-start-a-new-onboarding-process).

### Error: invalid client id or redirect URL

<img src='/images/docs/authentication/error-invalid-client-id.png' alt='Screenshot of Error: invalid client id or redirect url'>

You have to use a domain name, not IP address, to remote access Home Assistant otherwise you will get `Error: invalid client id or redirect url` error on the login form. However, you can use the IP address to access Home Assistant in your home network.

This is because we only allow an IP address as a client ID when your IP address is an internal network address (such as `192.168.0.1`) or loopback address (such as `127.0.0.1`).

If you don't have a valid domain name for your Home Assistant instance, you can modify the `hosts` file on your computer to fake one.
On Linux edit the `/etc/hosts` file, and add following entry:

```text
12.34.56.78 homeassistant.home
```

Replace `12.34.56.78` with your Home Assistant's public IP address.

This lets you open Home Assistant at `http://homeassistant.home:YOUR_PORT/`. Replace `YOUR_PORT` with the port you use to reach Home Assistant at its public IP address. If that port is `80`, you can leave it out and use `http://homeassistant.home/`. To find out which port Home Assistant uses, refer to [Port forwarding](/docs/configuration/remote/#port-forwarding).

### Stuck on loading data

Some ad blocking software, such as Wipr, also blocks WebSockets. If you're stuck on the Loading data screen, try disabling your ad blocker.
