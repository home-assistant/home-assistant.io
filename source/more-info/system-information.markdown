---
title: "System information"
description: "View detailed information about your Home Assistant installation."
---

The **System information** dialog provides detailed technical information about your Home Assistant instance, including system architecture, operating system and version, installation type, Python version, frontend version, and more.

## Viewing system information

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %}.
2. From the three dots {% icon "mdi:dots-vertical" %} menu (top right), select **System information**.

<img class="no-shadow" src='/images/more-info/system_information.png' alt="Screenshot showing the System information dialog">

### What information is available

The **System information** dialog provides system details, including:

- Home Assistant Core: Version, installation type, and Python version, architecture, operating system (kernel) version, and timezone
- Home Assistant Supervisor: Version and disk usage (if applicable)
- Home Assistant Operating System: Version and board type (if applicable)
- Home Assistant Link: Connection status and certificate information (if configured)
- Recorder: Database engine and estimated database size
- Network: Network configuration details
- Resources: Number of [Dashboards](/dashboards/dashboards/) and [Views](/dashboards/views/)

This information is useful for:

- Troubleshooting issues with your installation
- Checking system resources before [creating backups](/common-tasks/general/backups/)
- Verifying your installation meets [requirements for specific integrations](/integrations/)
- Sharing technical details when [reporting issues on GitHub](#reporting-issues-on-github)

### Reporting issues on GitHub

When reporting issues on GitHub, you're often asked to provide system information.

Follow these steps to copy your system information:

1. In the bottom-right corner of the **System information** dialog, select the copy button.
2. This formats the data and places it on your clipboard.
3. Paste it into your GitHub issue.

<img class="no-shadow" src='/images/more-info/system_information_github.png' alt="Screenshot showing copy button in System information dialog">

## Following the startup of Home Assistant

While Home Assistant starts, it shows the message **Home Assistant is starting** at the bottom of the screen. Until startup is finished, some features may not be available yet, for example, entities of integrations that are still being set up.

If you are an administrator, you can see what Home Assistant is doing during startup, and which integrations are slow or failed to set up.

1. In the **Home Assistant is starting** message, select the {% icon "mdi:information-outline" %} **Startup details** button.
   - Result: The **Startup details** dialog opens. It updates while Home Assistant starts.
2. At the top of the dialog, check the progress:
   - The current phase: **Preparing startup**, **Setting up integrations**, **Finishing integration setup**, or **Running final startup tasks**.
   - How many integrations are set up, for example, **42 of 57 integrations set up**, and for how many seconds Home Assistant has been starting.
   - While integrations are being set up, the progress bar shows how far along this is. In the other phases, the bar keeps moving without showing a percentage.
3. Under **Setting up now**, check which integrations are being set up at this moment, and for how many seconds each.
   - Integrations are set up at the same time, not one after the other. An integration that stays in this list for a long time is often waiting for a device or service that doesn't respond.
4. Under **Failed to set up**, check which integrations could not be set up. They are marked with {% icon "mdi:alert-circle" %}.

When startup is finished, the message changes to **Home Assistant has started!**. If integrations failed to set up, it says how many need attention instead. To open the details again, select **Details** in this message. If the dialog is still open when startup finishes, it shows the result right away.

After startup, the **Startup details** dialog shows:

- How many seconds Home Assistant took to start, and how many integrations need attention, if any.
- The integrations that failed to set up, under **Failed to set up**. To fix them, select **Open integrations**. This opens {% my integrations title="**Settings** > **Devices & services**" %}, where you can check the integrations that need attention.
- The 10 slowest integrations and how many seconds each took to set up, under **Slowest integrations**.

The **Home Assistant has started!** message disappears after a few seconds. To see the setup time of all integrations later, use [integration startup times](#viewing-integration-startup-times).

## Viewing integration startup times

If Home Assistant is taking a long time to start, you can identify which integrations are causing delays and potentially have connectivity issues.

To view integration startup times, follow these steps:

1. Go to {% my repairs title="**Settings** > **System** > **Repairs**" %}.
2. From the three dots {% icon "mdi:dots-vertical" %} menu, select **Integration startup times**.