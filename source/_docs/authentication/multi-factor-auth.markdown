---
title: "Multi-factor authentication"
description: "Guide on configuring different multi-factor authentication modules."
---

The Multi-factor Authentication (MFA) modules require you to solve a second challenge after you provide your password.

A password can be compromised in a number of ways, for example, it can be guessed if it is a simple password. MFA provides a second level of defense by requiring:

- something you know, like your username and password, and
- something you have, like a one-time password sent to your phone.

You can use MFA with any of the other authentication providers. If more than one MFA module is enabled, you can choose one when you log in.

You can turn MFA on and off for your user account on the {% my profile_security title="**User profile** > **Security**" %} page. For more information, refer to [Managing account access](/docs/authentication/#managing-account-access).

## Available MFA modules

### Time-based One-Time Password MFA module

[Time-based One-Time Password](https://en.wikipedia.org/wiki/Time-based_One-time_Password_algorithm) (TOTP) is widely adopted in modern authentication systems.

Home Assistant generates a secret key which is synchronized with an app on your phone. Every thirty seconds or so the phone app generates a random six digit number. Because Home Assistant knows the secret key, it knows which number will be generated. If you enter the correct digits, then you're in.

#### Setting up TOTP

Enable TOTP in your {% term "`configuration.yaml`" %} like this:

```yaml
homeassistant:
  auth_mfa_modules:
    - type: totp
```

If no `auth_mfa_modules` configuration section is defined in `configuration.yaml` a TOTP module named **Authenticator app** will be autoloaded.

You will need an authenticator app on your phone. We recommend either [Google Authenticator](https://support.google.com/accounts/answer/1066447) or [Authy](https://authy.com/). Both are available for iOS or Android.

1. Restart Home Assistant.
2. Go to your {% my profile_security title="**User profile** > **Security**" %}.
3. In the **Multi-factor authentication modules** section, select **Enable** and a new secret key will be generated.
4. Go to your phone app and enter the key, either by scanning the QR code or typing in the key below the QR code manually.

    <img src='/images/docs/authentication/mfa.png' alt='Screenshot of setting up multi-factor authentication' style='border: 0;box-shadow: none;'>

    {% caution %}
    Please treat the secret key like a password - never expose it to others.
    {% endcaution %}

5. Your phone app will now start generating a different six-digit code every thirty seconds or so. Enter one of these into Home Assistant under the QR code where it asks for a **Code**.
   - Result: Home Assistant and your phone app are now in sync and you can now use the code displayed in the app to log in.

#### Using TOTP

Once TOTP is enabled, Home Assistant requires the latest code from your phone app before you can log in.

{% note %}
TOTP is _time based_ so it relies on your Home Assistant clock being accurate. If the verification keeps failing, make sure the clock on Home Assistant is correct.
{% endnote %}

### Notify multi-factor authentication module

The Notify MFA module uses the [notify integration](/integrations/notify/) to send you an [HMAC-based One-Time Password](https://en.wikipedia.org/wiki/HMAC-based_One-time_Password_algorithm). It is typically sent to your phone, but can be sent to any notify {% term entity %}, or to any destination supported by a legacy `notify` action. You can select more than one notify entity. You use this password to log in.

#### Setting up MFA notify

Add Notify MFA to your {% term "`configuration.yaml`" %} file like this:

```yaml
homeassistant:
  auth_mfa_modules:
    - type: notify
      include:
        - my_phone
```

{% configuration %}
exclude:
  description: The list of notify entities and legacy `notify` actions that can't be selected. An entry here also applies when the same name is in `include`. Use the name without `notify.`, for example, `my_phone` for `notify.my_phone`.
  required: false
  type: list
include:
  description: The list of notify entities and legacy `notify` actions that can be selected. Use the name without `notify.`, for example, `my_phone` for `notify.my_phone`. If you don't set this option, all of them can be selected, except the ones in `exclude`.
  required: false
  type: list
message:
  description: The message template.
  required: false
  type: template
{% endconfiguration %}

```yaml
# Example configuration, with a message template.
homeassistant:
  auth_mfa_modules:
    - type: totp
      name: "Authenticator app"
    - type: notify
      message: "I almost forget, to get into my clubhouse, you need to say {}"
```

After restarting Home Assistant, go to {% my profile_security title="**User profile** > **Security**" %}. In the **Multi-factor authentication modules** section, under **Notify one-time password**, select **Enable**.

Select one or more notify entities under **Notify entities**, a legacy `notify` action under **Notification service**, or both. Home Assistant sends a one-time password to everything you selected, and the next screen lists where it was sent. Only the destinations in that list are saved, so check that nothing is missing. Then, enter the password to finish the setup.

If a notify entity is missing from **Notify entities**, or you don't see that field, check the `include` and `exclude` options. The {% term "entity ID" %} can be different from the name of the legacy action it replaces. If you use `include`, add the part of the entity ID after `notify.` to it.

Try logging out, then logging in again. You will be asked for the six-digit one-time password that was sent to the destinations saved during setup. Enter the password to log in.

If the validation failed, a new one-time password will be sent again.

{% note %}
The Notify MFA module can't tell if the one-time password was delivered successfully. If you don't get the notification, you won't be able to log in. To lower that risk, select more than one destination.
{% endnote %}

#### Disabling MFA notify

Disabling MFA notify only affects your Home Assistant user account. Other users on the same Home Assistant instance are unaffected.

1. Make sure you can still sign in with your password and any other MFA method that will remain enabled for your account.
2. Go to {% my profile_security title="**User profile** > **Security**" %} and, under **Notify one-time password**, select **Disable**.

#### Removing MFA notify

Removing MFA notify makes this MFA option unavailable to all users on the Home Assistant instance.

1. Make sure all affected users can still sign in with their password and any other MFA method that will remain enabled for their account.
2. Remove the Notify MFA entry from `auth_mfa_modules` in `configuration.yaml`, then restart Home Assistant.

## Video tutorial

This video tutorial explains how to set up Multi-Factor Authentication in Home Assistant step by step.

<lite-youtube videoid="FW0iO5YKF6I" videotitle="How To Set Up Multi-Factor Authentication in Home Assistant" posterquality="maxresdefault"></lite-youtube>
