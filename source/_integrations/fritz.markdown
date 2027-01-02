---
description: Instructions on how to integrate FRITZ!Box routers into Home Assistant.
ha_release: '0.10'
ha_domain: fritz
related:
  - docs: /docs/configuration/customizing-entities/#disabling-or-enabling-an-entity
    title: Enabling or disabling entities
---

The **FRITZ!Box Tools** {% term integration %} allows you to control your [FRITZ!Box](https://en.fritz.com/products/fritzbox/) router (by FRITZ!, formerly AVM) and have presence detection for connected network devices.

## Supported devices

There is support for the following device families within Home Assistant:

- **FRITZ!Box routers** (4xx0, 5xx0, 6xx0, 7xx0)
- **FRITZ!Repeater** (600, 1200/AX, 2400, 3000/AX)

## Prerequisites

{% important %}
Both the TR-064 (_Permit access for apps_) and UPnP (_Transmit status information over UPnP_) protocol needs to be enabled in the FRITZ!Box under **Home Network** > **Network** > **Network settings** > **Access Settings in the Home Network** for Home Assistant to log in and read device info.

To use the [dial](/actions/fritz.dial/) action, the click to dial service of the FRITZ!Box must also be enabled under **Telephony** > **Calls** > **Click to Dial**.
{% endimportant %}

### Credentials

#### FRITZ!Box

It is recommended to create a separate user to connect Home Assistant to your FRITZ!Box. To create a user, in the FRITZ!Box go to **System** > **FRITZ!Box Users** > **Users** > **Add User**. Make sure the user has the **FRITZ!Box Settings** permission.

{% note %}
If you still want to use the predefined user, as of FRITZ!OS 7.24, the FRITZ!Box creates a random username for the admin user if you didn't set one yourself. This can be found after logging into the FRITZ!Box and visiting **System** > **FRITZ!Box Users** > **Users**. The username starts with `fritz` followed by four random numbers. Under properties on the right it says `created automatically`. Before FRITZ!OS 7.24, the default username was `admin`.

FRITZ!Powerline devices do not validate the **Username** value. Only the **Password** value is checked, so you can enter any value in **Username**.
{% endnote %}

#### FRITZ!Repeater

It is recommended to set a password for the FRITZ!Repeater. Go to **System** > **Password**, select **Login with the FRITZ!Repeater password**, and set a password. The FRITZ!Repeater does not use a username with this setting, so you can enter any value in **Username**.

{% note %}
Before FRITZ!OS 8.50, the FRITZ!Repeater accepted any credentials for API calls when **Login without password (not recommended, unprotected)** was selected under **System** > **Password**. This was true even when the FRITZ!Repeater's web interface was protected by the mesh master's credentials. Starting with FRITZ!OS 8.50, the FRITZ!Repeater blocks API access when this option is selected. We recommend using **Login with the FRITZ!Repeater password** instead.
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: The hostname or IP address of your FRITZ!Box router.
Port:
    description: The port used to connect to your FRITZ!Box router. Leave it empty to use the default port.
Username:
    description: Username Home Assistant uses to connect to the FRITZ!Box (_see [credentials](#credentials)_)
Password:
    description: Password for the user to connect Home Assistant to your FRITZ!Box (_see [credentials](#credentials)_)
Uses an SSL certificate:
    description: Whether to use SSL encryption for connecting to your FRITZ!Box router.
Enable network device tracking:
    description: Whether to enable or disable the network device tracking feature. When disabled, all network device related entities (_Parental control switches, Internet profile selects, Device tracker and WoL buttons_) will also be removed or not created.
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Consider home:
    description: Number of seconds that must elapse before considering a disconnected device "not at home".
Enable old discovery method:
    description: Required in scenarios such as networks without mesh support (_FritzOS <= 6.x_) or mixed brands network devices or LAN switches.
Enable network device tracking:
    description: Whether to enable or disable the network device tracking feature. When disabled, all network device related entities (_Parental control switches, Internet profile selects, Device tracker and WoL buttons_) will also be removed or not created.
Allow non-admin users to get mesh info:
    description: Whether non-admin users can use the [get mesh info](/actions/fritz.get_mesh_info/) action. Administrators can always use it. The mesh info lists all devices on your network, including their IP and MAC addresses, so only turn this on if you trust all users of your Home Assistant.
{% endconfiguration_basic %}

## Supported functionality

The FRITZ!Box Tools integration provides the following main features:

- **{% term "Device tracker" %}** - presence detection by looking at connected devices.
- **{% term "Binary sensor" %}** - connectivity status.
- **{% term Image %}** - QR code for Guest Wi-Fi.
- **{% term Button %}** - reboot, reconnect, firmware update.
- **Select** - per-device internet access profiles.
- **{% term Sensor %}** - external IP address, uptime, CPU temperature, network monitors, and link sensors.
- **{% term Switch %}** - call deflection, port forward, parental control and Wi-Fi networks.
- **{% term Update %}** - firmware status of the device.

## Data updates

This integration fetches the data every 30 seconds from the FRITZ!Box router.

{% include integrations/actions.md %}

## Additional information

{% note %}
Network devices removed from the FRITZ!Box's list of known devices are also removed from Home Assistant, including their [device tracker](#device-tracker), [parental control switch](#parental-control-switches), and [internet profile select](#internet-profile-selects) entities. In the home network, this only happens when you remove a device manually in the FRITZ!Box. In the guest network, the FRITZ!Box removes devices as soon as they disconnect. To keep a guest device, customize it in the FRITZ!Box under **Home Network** > **Network** > **Network Connections**, for example, by giving it a custom name.
{% endnote %}

### Parental control switches

Parental control {% term switches %} can be used to enable and disable internet access of individual devices. You can also find the current blocking state of the individual devices in the UI of the FRITZ!Box under **Internet** > **Filters** > **Parental Controls** > **Device Block**.

### Internet profile selects

Internet profile select entities can be used to view and change the FRITZ!Box parental-control access profile assigned to each tracked network device (such as **Standard**, **Guest**, **Unrestricted**, or custom profiles configured in the FRITZ!Box under **Internet** > **Filters** > **Access Profiles**).

### Device tracker

**Note**: If you don't want to automatically track newly detected devices, disable the {% term integration %} system option `Enable new added entities`.

### Link sensors

For each connected device, the integration can create {% term sensors %} that show how the device is connected to your network:

- **Signal strength**: The Wi-Fi signal strength of the device in dBm, as received by the FRITZ!Box or mesh repeater it's connected to. Wi-Fi devices only.
- **Download link rate** and **Upload link rate**: The current link speed between the device and the FRITZ!Box, in Mbit/s by default. Wi-Fi devices only.
- **Max download link rate** and **Max upload link rate**: The highest link speed the connection supports, in Mbit/s by default. Wi-Fi and LAN devices.

These are diagnostic sensors and are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity). They are only created when your FRITZ!Box provides mesh information. If your FRITZ!Box doesn't support mesh, or if you use the [old discovery method](#enable-old-discovery-method), these sensors are not created. When a device is disconnected, its link sensors show as unknown.

### Port forward switches

Due to security reasons, FRITZ! implemented the ability to enable/disable a port forward rule only from the host involved in the rule. As a result, this integration will create entities only for rules that have your Home Assistant host as a destination.

**Note 1**: On your FRITZ!Box under **Internet** > **Permit Access**, enable the setting `Permit independent port sharing for this device` for the device which runs HA.

**Note 2**: Only works if you have a dedicated IPv4 address (_it won't work with DS-Lite_)

### WiFi switches

WiFi {% term switches %} are created for each SSID the FRITZ!Box is serving. With these switches, one can activate and deactivate each single SSID.

**Note 1**: In a mesh setup, the WiFi settings are adopted by each mesh repeater (_**Home Network > Mesh > Mesh Settings > Automatically Adopting Settings from the Mesh**_)

**Note 2**: For mesh repeaters, these switches are disabled by default, but can be enabled. When your mesh is based on a WiFi connection between the mesh master and the mesh repeater, the WiFi switches won't be created for the mesh repeater either.

## Use cases

You can use the FRITZ!Box Tools integration for a variety of smart home scenarios, such as:

- _Automatically reconnect your internet connection at night_: Schedule a reconnect or reboot of your FRITZ!Box to refresh your external IP address or resolve connectivity issues.
- _Send Wi-Fi credentials to your phone when guest Wi-Fi is enabled_: Automate notifications with the guest Wi-Fi password when you turn on the guest network.
- _Control internet access for your kids' devices_: Use parental control switches to enable or disable internet access for specific devices at set times.
- _Monitor who is home_: Track presence based on connected devices, and trigger automations when people arrive or leave.
- _Monitor your network health_: Get alerts if your FRITZ!Box goes offline, or monitor network statistics and device status.
- _Automate port forwarding_: Enable or disable port forwarding rules for your Home Assistant host as needed for remote access or security.

## Reconnecting to get a new IP address

The following {% term script %} can be used to easily add a reconnect button to your UI. If you want to reboot your FRITZ!Box, you can use `fritz.reboot` instead.

```yaml
fritz_box_reconnect:
  alias: "Reconnect FRITZ!Box"
  sequence:
    - action: button.press
      target:
        entity_id: button.fritzbox_7530_reconnect

```

## FRITZ!Box Tools automation examples

Use the FRITZ!Box Tools buttons and switches to manage your network from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Reconnect / get new IP every night

Reconnect your FRITZ!Box every night at 05:00 to get a new external IP address.

- **Trigger**: Time
  - **At time**: `05:00`
- **Action**: Press button
  - **Target**: FRITZ!Box 7530 Reconnect (`button.fritzbox_7530_reconnect`)

{% details "YAML example for reconnecting every night" %}

Replace the entity ID with the one of your FRITZ!Box reconnect button.

{% example %}
automation: |
  alias: "Reconnect FRITZ!Box"
  triggers:
    - trigger: time
      at: "05:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.fritzbox_7530_reconnect
{% endexample %}

{% enddetails %}

### Automation: Phone notification with Wi-Fi credentials when guest Wi-Fi is created

Send the guest Wi-Fi password to your phone when you turn on the guest Wi-Fi.

- **Trigger**: State changed
  - **Entity**: FRITZ!Box 7530 Wi-Fi myssid (`switch.fritzbox_7530_wifi_myssid`)
  - **To**: On
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Guest Wi-Fi is enabled`
  - **Message**: `Password: ...`

{% details "YAML example for sending the guest Wi-Fi password" %}

Replace the entity IDs with the ones of your guest Wi-Fi switch and notification device, and `...` with the password of your guest Wi-Fi.

{% example %}
automation: |
  alias: "Guest Wi-Fi turned on, send password to phone"
  triggers:
    - trigger: state
      entity_id: switch.fritzbox_7530_wifi_myssid
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Guest Wi-Fi is enabled"
        message: "Password: ..."
{% endexample %}

{% enddetails %}

## Known limitations

- **Internet profile selection requires FRITZ!OS with REST API support**: Reading and changing per-device access profiles uses the FRITZ!Box web interface REST API (available on FRITZ!OS 8.0 and newer). On older FRITZ!OS versions, Mesh Repeaters, or when network device tracking is disabled, the **Internet profile** select entity is not created.
- **Profile options for regular vs. guest Wi-Fi devices**: Regular network devices cannot be assigned the **Guest** profile, and guest Wi-Fi devices cannot be assigned the **Standard** profile. Both can switch to **Unrestricted** and custom profiles.
- **Internet blocking is separate from access profiles**: Blocking or unblocking a device's internet access is controlled by the separate [parental control switch](#parental-control-switches) entity rather than the **Internet profile** select entity.

## Troubleshooting

In any case, when reporting an issue, please enable [debug logging](/docs/configuration/troubleshooting/#enabling-debug-logging), restart the integration, and as soon as the issue re-occurs stop the debug logging again (_download of debug log file will start automatically_). Further _if still possible_, please also download the [diagnostics data](/docs/configuration/troubleshooting/#download-diagnostics). If you have collected the debug log and the diagnostics data, provide them with the issue report.

### Authentication fails for a FRITZ!Repeater

Some FRITZ!Repeater models with newer FRITZ!OS versions use their own users for app access. If Home Assistant reports an authentication error after a repeater firmware update, sign in to the repeater web interface and go to **System** > **FRITZ!Box Users** > **Users**.

Create a dedicated user for Home Assistant on the repeater, or use an existing local repeater user in the integration (_see [credentials](#credentials) section above for details_). In a mesh setup, do not assume that a user from the main FRITZ!Box is also available on the repeater.

### Device presence detection is not working as expected

Check if one of the following cases applies:

- You see a device as still present, even if it is offline or disconnected for more than the configured [consider home](#consider-home) seconds.
- You're using additional network equipment like a network switch or Wi-Fi access point other than a Fritz!Repeater or other FRITZ! components, but not configured as a [mesh](https://en.fritz.com/service/knowledge-base/dok/FRITZ-Box-7590/3329_Mesh-with-FRITZ/) in your home network.

If one of the above cases applies to your setup, try [enabling the old discovery method](#enable-old-discovery-method) in the [integration options](#integration-options). This might resolve the issue.

## Removing the integration

{% include integrations/remove_device_service.md %}

If you don't use the separately created FRITZ!Box user anymore, then remove it from the FRITZ!Box under **System** > **FRITZ!Box Users** > **Users**.
