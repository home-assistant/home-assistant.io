---
title: "Clear up storage"
description: "More information on how to clear up storage in Home Assistant."
related:
  - docs: /integrations/recorder/#action-purge
    title: purge the contents of the database
  - docs: /common-tasks/os/#network-storage
    title: Add network storage
  - docs: /common-tasks/os/#using-external-data-disk
    title: Using an external data disk
  - URL: https://support.nabucasa.com/hc/articles/25549332241949
    title: Adding an SSD to Home Assistant Yellow
---

Reaching your storage limit, this page will help you when that happens.

There are several things you can do to free up some space:

- [Clean the database](#cleaning-the-database)
- [Reduce space used for backups](#reducing-space-used-for-backups)
- [Uninstall unused apps](#uninstalling-unused-apps)
- [Expand storage](#expanding-storage)

## Viewing the available disk space

If you use {% term "Home Assistant Container" %}, check the free disk space with your operating system's tools. Before Home Assistant 2026.12, the **Storage** page was unavailable on installations without the Supervisor. From 2026.12 onward, it shows only the **Database** card on those installations.

If you use {% term "Home Assistant Operating System" %} or another installation with the Supervisor, follow these steps to check the available disk space.

1. Go to {% my storage title="**Settings** > **System** > **Storage**" %}.
2. Under **Disk metrics**, hover over the status bar to view the details.
   - {% icon "mdi:information-outline" %} [Network storage](/common-tasks/os/#network-storage) and [local disks](/common-tasks/os/#local-disk-storage) that you have added are listed under **Additional storage**.

   ![Screenshot of the "Move datadisk" feature](/images/screenshots/storage_view_free-diskspace.png)

## Cleaning the database

The Home Assistant database can become very large. Follow these steps to reduce the size of the database.

The **Database** card is available on all installation types starting with Home Assistant 2026.12. If you use an earlier version, go directly to step 2.

1. To see what uses the most space in the database, go to {% my storage title="**Settings** > **System** > **Storage**" %}.
   - On the **Database** card, select **Calculate**. This can take a while on a large database.
   - The card shows the size of the database, its tables, and which entities and statistics use the most space. Sizes are estimates, especially on MariaDB and MySQL.
   - To find a specific entity, use **Search entities**. To change the settings of an entity, select it in the list.
   - The card shows when the numbers were calculated. To update them, select **Recalculate**.
2. [Purge the contents of the database](/integrations/recorder/#service-purge).
3. To slow down the growth of the database, [filter](/integrations/recorder/#configure-filter) what you send to
the database.
4. Change how long it stores the data, using the [`purge_keep_days` setting](/integrations/recorder/#purge_keep_days).

## Reducing space used for backups

### Deleting obsolete backups

Previous backups are not included when you create a new one. But they do take up space.

1. To delete old backups, follow the steps on [deleting obsolete backups](/common-tasks/general/backups/#deleting-obsolete-backups).
2. Ideally, backups don't pile up on the system to begin with.
   - To define how long automatic backups should be kept on the system, follow the steps on [setting up an automatic backup process](/common-tasks/general/backups/#setting-up-an-automatic-backup-process).

### Storing backups outside of Home Assistant

Storing backups outside of Home Assistant makes sure they don't use space on Home Assistant to begin with. It also makes sure you can [restore Home Assistant from backup](/common-tasks/general/backups/#restoring-a-backup) in case you have an issue with your current installation. Follow the steps on [defining backup locations](/common-tasks/general/backups/#defining-backup-locations).

## Uninstalling unused apps

Apps can take a lot of space, not just the app itself but also their data.

1. Go to {% my supervisor title="**Settings** > **Apps**" %}.
2. Look at your installed apps and identify the ones you no longer use.
3. To remove the app, select the app and select **Uninstall**.

## Expanding storage

If the above steps to free up space did not help, you need to expand your storage.

### Expanding storage: Home Assistant Operating System

When you are running {% term "Home Assistant Operating System" %}, you can use the following options to expand your storage:

- Replace your current storage medium, for example, the SD card, with a bigger one. Use a backup to [restore Home Assistant from backup](/common-tasks/general/backups/#restoring-a-backup) on the new SD card.
- [Use an external data disk](/common-tasks/os/#using-external-data-disk)

### Expanding storage on VM

If you are running Home Assistant as a VM, look at the
documentation for your hypervisor on how to expand disks for virtual machines.
Home Assistant will auto-expand to use the newly added space.
