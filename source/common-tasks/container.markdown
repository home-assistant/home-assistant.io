---
title: "Common tasks - Home Assistant Container"
description: "Tasks specific to Home Assistant Container installations, including updating the container image and managing the underlying Docker environment."
installation: container
---

## Backup

To learn how to back up the system or how to restore a system from a backup, refer to the backup documentation under [common tasks](/common-tasks/general/backups/).

## Update

To update integrations and devices, to install several updates at once, or to skip an update, refer to [Updating Home Assistant, apps, and devices](/common-tasks/general/updating/).

Home Assistant Container shows available Home Assistant Core updates under {% my updates title="**Settings** > **System** > **Updates**" %}. You can view the installed and available versions, read the release notes, or skip an update. You cannot install Core updates from Home Assistant Container; update the container image and recreate the container using one of the methods below.

{% include common-tasks/update.md %}
{% include common-tasks/beta_version.md %}
{% include common-tasks/development_version.md %}
{% include common-tasks/specific_version.md %}
{% include common-tasks/lost_password.md %}
{% include common-tasks/configuration_check.md %}
