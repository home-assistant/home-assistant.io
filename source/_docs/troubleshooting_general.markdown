---
title: "General troubleshooting"
description: "General troubleshooting information"
related:
  - docs: /docs/configuration/#editing-configurationyaml
    title: Editing your configuration
  - docs: /integrations/recovery_mode/
    title: Recovery mode integration
  - docs: /docs/locked_out/
    title: Resetting your password
  - docs: /common-tasks/os/#home-assistant-via-the-command-line
    title: Home Assistant via command line
---

This page covers a few common situations where Home Assistant doesn't behave as expected, and how to get back on track: recovery mode, safe mode, and missing updates.

## Home Assistant went into recovery mode

### Symptom

Your dashboard shows a **Recovery mode activated** card instead of your usual cards.

![Screenshot of the Recovery mode activated card on the dashboard](/images/docs/troubleshooting/recovery_mode_active.png)

### Description

Home Assistant starts in recovery mode when an issue prevents it from starting normally. A common cause is an error in a {% term YAML %} file, such as {% term "configuration.yaml" %}.

In recovery mode, Home Assistant ignores your configuration and loads only a minimal set of integrations. Your devices and automations aren't running, but you can still open the user interface, read the logs, edit files with an app, and restore a backup.

### Resolution

1. Go to {% my logs title="**Settings** > **System** > **Logs**" %} and look for the error that explains what went wrong. It usually names the file and line that caused the problem.
2. Fix the error in the configuration file. If you are running {% term "Home Assistant Operating System" %}, you can use an app such as Studio Code Server to [edit your configuration](/docs/configuration/#editing-configurationyaml).
3. Restart Home Assistant.

If you can't find or fix the error, you can also restore a backup from before the problem started, under {% my backup title="**Settings** > **System** > **Backups**" %}.

If you are locked out because you forgot your password, you can't edit the configuration from the user interface. Follow the steps to [reset your password](/docs/locked_out/).

## Restarting Home Assistant in safe mode

If Home Assistant is acting up and you can't find the cause, restart it in safe mode to narrow things down.

Safe mode starts Home Assistant without any custom integrations, custom cards, or themes. If the problem goes away in safe mode, one of those is the likely cause, not Home Assistant itself. Before you report an issue, check whether it still happens in safe mode.

Safe mode only lasts until the next restart. To leave safe mode, restart Home Assistant again.

You can restart in safe mode in several ways:

- From the UI:
  - Go to {% my system_dashboard title="**Settings** > **System**" %}, and in the top-right corner, select the power {% icon "mdi:power" %} icon. Select **More options**, select **Restart Home Assistant in safe mode**, and then select **Restart**.
  - For the other restart options, refer to [Reloading, restarting, rebooting, and shutting down](/common-tasks/general/restarting/).

- From the [command line](/common-tasks/os/#home-assistant-via-the-command-line):
  - Run:
    ```bash
    ha core restart --safe-mode
    ```

- By creating a file in the configuration directory:
  - Create an empty file named `safe-mode` in your Home Assistant configuration directory, then restart Home Assistant. Home Assistant detects the file on startup, starts in safe mode, and removes the file.

## I don't see any updates

### Symptom

An update that you expect, like a new Home Assistant version, doesn't show on the **Settings** page or on the **Updates** page.

### Description

Home Assistant shows updates at the top of the **Settings** page and on the **Updates** page. An update is missing for one of the following reasons:

- The **Visible** option of the update is turned off.
- You skipped the update.
- Home Assistant doesn't know about the update yet. On {% term "Home Assistant Operating System" %}, the Supervisor checks for new versions about once a day.
- Your Home Assistant Operating System installation is unsupported. On an unsupported installation, the Supervisor stops checking for updates, so you receive no updates at all. Examples are a 32-bit system and an outdated Home Assistant Operating System.
- On Home Assistant Operating System, the Supervisor can't reach the server that provides the versions, for example, because of a network or DNS problem.

On Home Assistant Container, Home Assistant itself doesn't show on the **Updates** page. For details, refer to [Updating Home Assistant itself](/common-tasks/general/updating/#updating-home-assistant-itself).

### Resolution

1. On the **Settings** page, in the top-right corner, select the three dots {% icon "mdi:dots-vertical" %} menu and select **Check for updates**.
   - If Home Assistant has no update entities, or their integrations aren't loaded, an alert dialog says so.
2. Go to {% my updates title="**Settings** > **System** > **Updates**" %}.
   - Select the update notification.
   - Select the cogwheel {% icon "mdi:cog-outline" %}, then set **Visible** to active.
3. Check whether you skipped the update. For the steps, refer to [To see skipped updates](/common-tasks/general/updating/#to-see-skipped-updates).
4. On Home Assistant Operating System, go to {% my repairs title="**Settings** > **System** > **Repairs**" %} and check whether an **Unsupported system - …** repair is listed.
   - If it is, update or replace the system as described on the page for the reason. For example, refer to [Home Assistant Operating System version](/more-info/unsupported/os_version/) or [System architecture](/more-info/unsupported/system_architecture/).
5. On Home Assistant Operating System, check the Supervisor log for a message that starts with `Can't fetch versions`.
   - To open the Supervisor log, refer to [Viewing the logs of other parts of the system](/common-tasks/os/logs/#viewing-the-logs-of-other-parts-of-the-system).
   - If the message is there, the Supervisor can't reach the server that provides the versions. Check the network connection and the DNS settings of the system.
