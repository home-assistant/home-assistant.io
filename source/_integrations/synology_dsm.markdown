---
description: Instructions on how to integrate the Synology DSM sensor within Home Assistant.
ha_release: 0.32
ha_domain: synology_dsm
---

The **Synology DSM** {% term integration %} provides access to various statistics from your [Synology NAS](https://www.synology.com) (_DSM 5.x and higher_), as well as cameras from the [Surveillance Station](https://www.synology.com/surveillance) and will allow you to use the [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) as a {% term backup %} location.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Synology NAS. For example: `192.168.1.100` or `diskstation`."
Port:
  description: "The port of the DSM web interface. Leave empty to use the default port (`5000`, or `5001` when using SSL)."
Username:
  description: "The DSM user Home Assistant uses to connect. The user must be a member of the administrators group."
Password:
  description: "The password of the DSM user."
Uses an SSL certificate:
  description: Connect to DSM over HTTPS.
Verify SSL certificate:
  description: "Verify the SSL certificate of the NAS. Disable this when the NAS uses a self-signed certificate."
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Path:
    description: "Define the path in the selected shared folder. It will be created automatically if it does not exist."
Shared folder:
    description: "Select the shared folder where Home Assistant backups should be stored."
Monitor external USB drives:
    description: "Create sensors for external USB drives connected to the NAS. Turn this off to let external USB drives hibernate, as querying them wakes them up."
Quality level of camera snapshots:
    description: "The quality of the snapshots taken from Surveillance Station cameras (0: high, 1: medium, 2: low)."
{% endconfiguration_basic %}

{% warning %}
This integration will wake up your Synology NAS if it's in hibernation mode.

The default polling interval is 15 minutes. You can also [define a custom polling interval](/common-tasks/general/#defining-a-custom-polling-interval) if needed.

Having cameras or the Home mode toggle from [Surveillance Station](https://www.synology.com/en-us/surveillance) will fetch every 30 seconds. Disable those entities if you don't want your NAS to be fetched as frequently.
{% endwarning %}

{% important %}
When SSDP is activated on a NAS with two or more NICs with different IP addresses on the same subnet an adoption loop will occur. The NAS will be detected several times with different IP addresses and the integration will adopt the "newly" detected IP causing a reload. To resolve this either <a href="https://kb.synology.com/en-id/DSM/help/DSM/AdminCenter/file_service_advanced_introduction?version=7" target="_blank">deactivate SSDP on the NAS</a> or use NIC bonding so that only one IP address is present.
{% endimportant %}

## Separate User Configuration

{% note %}
You must grant the user administrator rights, as the basic functions of this integration require them due to the structure of the Synology DSM API.
{% endnote %}

When creating the user, it is possible to deny access to all locations and applications. By doing this, the user will not be able to log in to the web interface or view any of the files on the Synology NAS. It is still able to read the utilization and storage information using the API.

If you want to add cameras from [Surveillance Station](https://www.synology.com/surveillance), the user needs application permission for [Surveillance Station](https://www.synology.com/surveillance).

If you want to use a shared folder from the [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) as {% term backup %} location, the user needs application permission for [File Station](https://www.synology.com/en-us/dsm/feature/file_sharing) and read/write permissions on the specific [shared folder](https://kb.synology.com/en-us/DSM/help/DSM/AdminCenter/file_share_desc).

### Two-step verification or two-factor authentication

If you have the "Enforce 2-step verification for the following users" option checked under **Control Panel > Security > Account > 2-Factor Authentication**, you'll need to configure the 2-step verification/one-time password (OTP) for the user you just created before the credentials for this user will work with Home Assistant.

Make sure to log out of your "normal" user's account and then log in with the separate user you created specifically for Home Assistant. DSM will walk you through the process of setting up the one-time password for this user which you'll then be able to use in Home Assistant's frontend configuration screen.

{% note %}
If you denied access to all locations and applications it is normal to receive a message indicating you do not have access to DSM when trying to log in with this separate user. As noted above, you do not need access to the DSM and Home Assistant will still be able to read statistics from your NAS.
{% endnote %}

## Backup location

The NAS can also be used as a {% term backup %} location, without the need to add the NAS as a network drive to Home Assistant (_this requires DSM 6.0 and higher_). For this you need to set up the correct permissions for the user (_see [Separate User Configuration](#separate-user-configuration) above_), afterwards, you will be able to select the shared folder and define a relative path to be used as a backup location in the integration options ({% my integrations title="**Settings** > **Devices & services**" %} > **Synology DSM** > _select the instance_ > **Configure**)

After configuring the backup location, [enable it as a location for automatic backups](/common-tasks/general/backups/#to-define-the-backup-location-for-automatic-backups) if you want automatic backups to be stored on the NAS.

{% important %}

Don't manually delete or rename the files in the backup path on the NAS. This could result in the backups no longer being able to be read or restored.

{% endimportant %}

### Example

Assume there is a shared folder called `HA Backup`, with two directories in it: `production_instance` and `test_instance`.

#### Use an existing path

1. Select `HA Backup` as shared folder.
2. Define `production_instance` as backup path (_without trailing slash_).
    - **Result**: The existing `production_instance` will be used as backup location.

#### Use a non-existing path

1. Select `HA Backup` as a shared folder.
2. Define `cottage_instance` as backup path (_without trailing slash_).
    - **Result**: A new directory `cottage_instance` will be created on the shared folder `HA Backup` during the first backup.

{% important %}

Sub-directories in the backup path need to be separated by the regular slash `/`. For example: `home-assistant/prod_instance`.

{% endimportant %}

## Sensors

### CPU utilization sensors

Entities reporting the current and combined CPU utilization of the NAS. There are sensors that report the current CPU load separated by User, System, and others. By default only the User sensor is enabled.

There are also combined CPU load sensors. These report the total CPU load for the entire NAS. Available as current, 1min, 5min and 15min load sensors. By default the 1min load sensor is disabled.

### Memory utilization sensors

Entities reporting the current and combined memory and swap utilization of the NAS. These sensors include the total installed amount, the currently free amount, and the % of memory used.

### Network sensors

Entities reporting the current network transfer rates of the NAS. Both upload and download sensors are available.

### General sensors

Entities reporting the internal temperature and the uptime of the NAS. The uptime sensor is [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

### Disk sensors

Entities reporting the internal temperature, status (as shown in Synology DSM) and SMART status for each drive inside the NAS. The SMART status sensor is disabled by default.

### Volume sensors

Entities reporting status, total size (TB), used size (TB), % of volume used, average disk temperature and maximum disk temperature for each volume inside the NAS. By default the total size and maximum disk temperature sensors are disabled.

## Binary sensors

### General sensors

Entity reporting the security status of the NAS.

{% note %}
The security status corresponds with the analysis of the DSM Security Advisor. For example, an `outOfDate` state for the `Update` attribute not only reflects the update status of the installed DSM version but also the status of the installed DSM packages.
{% endnote %}

### Disk sensors

Similar to the [normal disk sensors](#disk-sensors), there are binary sensors reporting each drive's status. These sensors report if a drive has exceeded the maximum threshold for detected bad sectors and if a drive has dropped below the threshold for its remaining life.

## Switch

A switch is available to enable/disable the [Surveillance Station](https://www.synology.com/surveillance) Home mode.

## Cameras

For each camera added in [Surveillance Station](https://www.synology.com/surveillance) a camera will be created in Home Assistant.

## Buttons

### Restart

Restarts the NAS.

### Shut down

Shuts down the NAS.

To restart or shut down the NAS from an automation or a script, target the button entity with the [**Press button**](/actions/button.press/) action.

## Selects

### Fan speed mode

- **Fan speed mode**
  - **Description**: The mode of the system fan speed, if your NAS supports it.
  - **Options**: Low-Power mode (_only supported on some devices_), Quiet mode, Cool mode, Full-speed mode.

## Updates

### DSM update

Entity showing the installed DSM version and the latest version available for your NAS, with a link to the release notes.

### Package updates

An entity is created for each package installed on the NAS and named after the package, like **Audio Station update**. It shows the installed version and the latest version available in Package Center. Where available, it includes the release notes and a link to the full release notes on the Synology website. Packages that Package Center doesn't list are not included. Entities are added automatically for packages you install later, and the entity of a package you uninstall becomes unavailable.

The latest version is unknown if the NAS can't load the Package Center catalog, for example without internet access, or if the package isn't in it, such as packages from other sources.

{% note %}
The update entities are read-only. Installing updates from Home Assistant isn't supported, so they don't appear under **Settings** > **Updates**. You can still see them on the device page and use them in automations.
{% endnote %}

## Media source

A media source is provided for your [Synology Photos](https://www.synology.com/en-global/dsm/feature/photos).

The media source URIs will look like `media-source://synology_dsm/<unique_id>/<album_id>/<image>`.

This media browser supports multiple Synology Photos instances. `<unique_id>` is the Home Assistant ID for the NAS (_usually the serial number of the NAS_). You can find this id when using the media browser by hovering over the NAS name. It will show the simple name followed by the unique id ex: `192.168.0.100:5001 - 18C0PEN253705`.

To find the `<album_id>` you need to go to the album in your photos instance, and the id will be in the URL ex: `https://192.168.0.100:5001/#/album/19`, where 19 is the album id. An `<album_id>` of 0 will contain all images.

For performance reasons, a maximum of 1000 images will be shown in the Media Browser.

## UPS support

This integration does not directly support the UPS systems connected to the NAS, but it can be achieved with the [Network UPS Tools (NUT)](/integrations/nut) integration. You need to enable UPS support in your NAS settings, as described in the official Synology [UPS](https://kb.synology.com/en-me/DSM/help/DSM/AdminCenter/system_hardware_ups) documentation, and then integrate the NAS as a UPS server via the NUT integration. Here is a rough step-by-step guide:

1. Activate **Enable UPS support** in the NAS settings under **Control Panel** > **Hardware & Power** > **UPS**.
2. Activate **Enable network UPS server**.
3. Select **Permitted Synology NAS Devices** and add the IP address of your Home Assistant instance.
4. Set up the [Network UPS Tools (NUT)](/integrations/nut) integration.
   - **Host**: the IP address or hostname of your NAS.
   - **Port**: keep the default (_3493_).
   - **Username** and **Password**: keep empty as the NAS doesn't support credentials for the NUT server.

## Troubleshooting

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics), restart the integration, and as soon as the issue re-occurs stop the debug logging again (_download of debug log file will start automatically_). Further _if still possible_, please also download the [diagnostics](/integrations/diagnostics) data. If you have collected the debug log and the diagnostics data, provide them with the issue report.

### "Transmission failed" error

Unforeseen conditions may occur on the NAS, resulting in a "Transmission failed" error. In most cases, this error can be resolved by restarting the NAS.

## Removing the integration

{% include integrations/remove_device_service.md %}

If you don't use the separate created user anymore (_see [Separate User Configuration](#separate-user-configuration) above_), then remove it from the NAS under **Control Panel** > **User & Group** > **User**. Don't forget to back up any data from the user's home directory, if you want to keep it (_for example, Home Assistant backups_).
