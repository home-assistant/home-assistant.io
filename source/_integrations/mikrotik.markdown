---
description: Instructions on how to integrate MikroTik/RouterOS-based devices into Home Assistant.
ha_release: 0.44
ha_domain: mikrotik
---

The **MikroTik** {% term integration %} offers presence detection and device management for [MikroTik](https://mikrotik.com) routers, switches, and Cloud Hosted Routers (CHR) running RouterOS.

Common use cases include:

- Track connected devices for presence detection to trigger automations when family members arrive home or leave.
- Monitor router health, such as CPU, memory, and disk usage, or device temperature and power voltage.
- Create system backups manually or as part of an automation.
- Get notified about RouterOS and RouterBOARD firmware updates and install them from Home Assistant.
- Enable or disable specific Ethernet or Wi-Fi interfaces, or <abbr title="Power over Ethernet">PoE</abbr> output on interfaces that support it.
- Restart or shut down the router as part of an automation.

## Supported devices

This integration works with any device running MikroTik RouterOS, including physical routers and switches as well as the Cloud Hosted Router (CHR) virtual appliance, on RouterOS versions 6 and 7.

Some entities depend on hardware and firmware capabilities and are only created when the router reports the corresponding data:

- The **RouterBOARD** update entity is only available on physical devices that have a RouterBOARD. It doesn't appear on the Cloud Hosted Router (CHR) or other RouterOS installations without one.
- Wireless-related entities depend on which wireless system the router uses: `CAPsMAN`, or the `wireless`, `wifiwave2`, or `wifi` package.

## Prerequisites

To use this integration, enable the RouterOS API on your device.

RouterOS uses a ping test to determine client presence, make sure you are not blocking this on the client (Windows firewall default behavior), as this will result in the provided `device_tracker` having the state `not_home`.

Terminal:

```bash
/ip service
set api disabled=no port=8728
```

Web Frontend:

Go to **IP** > **Services** > **API** and enable it.

Make sure that port 8728 or the port you choose is accessible from your network.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your MikroTik router."
Username:
  description: "The username used to authenticate with the RouterOS API."
Password:
  description: "The password for the username above."
Port:
  description: "The port the RouterOS API listens on. The default is `8728`. If you use SSL, the default `api-ssl` port is `8729`."
Uses an SSL certificate:
  description: "When enabled, Home Assistant connects over SSL. This requires [a certificate on your router](#use-a-certificate), which can be self-signed, because Home Assistant doesn't verify it. When disabled, the connection isn't encrypted, and your password is sent unencrypted."
{% endconfiguration_basic %}

## Configuration options

The integration provides the following configuration options:

{% configuration_basic %}
Force scanning using DHCP:
  description: "When disabled (default), the integration detects devices from the wireless registration table (CAPsMAN, wireless, wifiwave2, or wifi). When enabled, it uses the DHCP lease table instead. Enable this if you also want to detect wired (non-wireless) devices connected to your router."
Enable ARP ping:
  description: "When enabled, the integration sends an ARP ping to each non-wireless device that has an active DHCP address to verify that the device is actually reachable on the network. This prevents stale DHCP leases from keeping a device marked as home after it has left."
Consider home interval:
  description: "The time in seconds a device must be unseen before it is considered away. The default is 300 seconds (5 minutes)."
{% endconfiguration_basic %}

## Use a certificate

To use SSL to connect to the API (via `api-ssl` instead of `api` service) further configuration is required at RouterOS side. You have to upload or generate a certificate and configure `api-ssl` service to use it. Here is an example of a self-signed certificate:

```bash
/certificate add common-name="Self signed demo certificate for API" days-valid=3650 name="Self signed demo certificate for API" key-usage=digital-signature,key-encipherment,tls-server,key-cert-sign,crl-sign
/certificate sign "Self signed demo certificate for API"
/ip service set api-ssl certificate="Self signed demo certificate for API"
/ip service enable api-ssl
```

Once the SSL connection is working, you can disable the unencrypted `api` service.

```bash
/ip service disable api
```

## The user privileges in RouterOS

For presence detection and monitoring, the integration only needs limited privileges. To enhance the security of your MikroTik device, create a read-only group with the `read`, `api`, and `test` privileges and add a user to that group:

```bash
/user
group add name=homeassistant policy=read,api,test
add group=homeassistant name=homeassistant
```

You will be prompted to set a password for the newly created user. Depending on your RouterOS version and configuration, you might need to set a password yourself:

```bash
/user set [find name=homeassistant] password=PASSWORD
```

The read-only group is enough for monitoring. The management features of this integration need additional privileges:

- Controlling interfaces and PoE output requires the `write` privilege.
- The **Restart** and **Shutdown** buttons require the `reboot` privilege.
- The **Backup** button requires the `policy` privilege.
- Installing RouterOS and RouterBOARD firmware updates requires the `write`, `policy`, and `reboot` privileges.

To use all management features of this integration, add these privileges to the group you created:

```bash
/user group set [find name=homeassistant] policy=read,api,test,write,policy,reboot
```

Only grant the additional privileges that the features you use need. The `write` and `policy` privileges can also change the configuration and manage users.

If an action fails with `not enough permissions`, check the policies assigned to the user's group. For more information about individual privileges, refer to the [MikroTik user documentation](https://manual.mikrotik.com/docs/authentication-authorization-accounting/user/).

## Supported functionality

The **MikroTik** {% term integration %} provides the following entities.

### Binary sensor

The integration creates binary sensor entities when the connected device exposes that information. Not every device supports every binary sensor.

- **Interface**: Ethernet, Wi-Fi, and bridge connectivity.

### Sensors

The integration creates sensor entities when the connected device exposes that information. Not every device supports every sensor.

- Uptime
- Memory usage
- Disk usage
- CPU usage
- Device temperature
- Device power voltage
- Fan 1 speed (<abbr title="revolutions per minute">RPM</abbr>)

### Buttons

The integration creates the following button entities:

- **Backup**: Creates a binary system backup of the MikroTik device. The backup file is stored on the device itself and is not downloaded to Home Assistant.
- **Restart**: Reboots the MikroTik device.
- **Shutdown**: Powers off the MikroTik device. After a shutdown, the device is no longer reachable over the network and cannot be powered back on remotely from Home Assistant.

### Select

The integration creates select entities when the connected device exposes that information. Not every device supports every select entity.

- **PoE (out)**: Set PoE out behavior for specific interface: `off`, `auto-on`, `forced-on`

### Switches

The integration creates switch entities when the connected device exposes that information. Not every device supports every switch.

- Ethernet
- WLAN

### Update

The integration provides the following update entities:

- **RouterOS**: Installs RouterOS updates and automatically restarts the device. You can optionally create a system backup before installing the update.
- **RouterBOARD**: Installs RouterBOARD firmware updates. Unlike with RouterOS updates, Home Assistant does not automatically restart the device after installing a RouterBOARD firmware update.

{% note %}
The new RouterBOARD firmware is only active after the device restarts. Home Assistant doesn't restart the device for you. To restart it, use the **Restart** button. Until the device restarts, the RouterBOARD update entity can still show that an update is available.
{% endnote %}

## MikroTik automation examples

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when a family member arrives home

- **Trigger**: State changed
  - **Entity**: John's phone
  - **To**: Home
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for a presence detection notification" %}

{% example %}
automation: |
  alias: "Notify when a family member arrives home"
  triggers:
    - trigger: state
      entity_id: device_tracker.johns_phone
      to: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "John is home."
{% endexample %}

{% enddetails %}

### Automation: Turn off the guest Wi-Fi at bedtime

- **Trigger**: Time
  - **At time**: `22:00:00`
- **Action**: Turn off switch
  - **Target**: Guest Wi-Fi (`switch.guest_wifi`)

{% details "YAML example for turning off the guest Wi-Fi at bedtime" %}

{% example %}
automation: |
  alias: "Turn off the guest Wi-Fi at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.guest_wifi
{% endexample %}

{% enddetails %}

## Data updates

The **MikroTik** {% term integration %} {% term polling polls %} the router's RouterOS API every 10 seconds for device, interface, and system information.

When automatic polling is enabled, the integration checks for available RouterOS firmware updates during setup and approximately every six hours thereafter. These checks do not automatically install firmware updates or restart the device.

## Known limitations

### Presence detection across multiple devices

Presence detection only tracks clients connected to the router configured in the {% term integration %}. If your network has multiple MikroTik devices, such as a separate wireless access point or a CAPsMAN cluster, add each device as its own integration entry to track the clients connected to it.

### Client tracking

Tracking isn't limited to MikroTik-branded devices, but not every connected client is tracked.

Wireless clients are tracked through the router's wireless registration table, even without a DHCP lease. Wired clients are tracked from the DHCP lease table, which the integration uses when the wireless registration table returns no devices or when **Force scanning using DHCP** is enabled.

A wired device without a DHCP lease, such as one with a manually configured static IP address, isn't tracked.

### RouterOS update detection

The integration only shows the update information that the MikroTik device has. It doesn't check for RouterOS updates itself, so if the device hasn't checked recently, Home Assistant may not show an available update.

To keep the update information up to date, set up a daily update check with the [RouterOS scheduler](https://manual.mikrotik.com/docs/system-information-and-utilities/scheduler/). The following example checks for updates every day at 06:00:

```bash
/system scheduler add name=check-for-updates \
    interval=1d start-time=06:00:00 \
    on-event="/system package update check-for-updates" \
    policy=read,write,policy
```
This only checks for updates. It doesn't install them or restart the device. Home Assistant shows the new information after its next update from the router.

### RouterBOARD update availability

The RouterBOARD update entity is only created on devices that report RouterBOARD information. It is not available on the Cloud Hosted Router (CHR) or other installations without a RouterBOARD.

## Troubleshooting

{% details "A wired device shows as not home while it's connected" %}

### Symptom: A wired device shows as not home

A wired device shows as `not_home` even though it is connected to the network.

#### Description

The integration tracks wired devices through the DHCP lease table of the router. It uses this table when the wireless registration table returns no devices, and always when **Force scanning using DHCP** is turned on.

A wired device without a DHCP lease, such as one with a manually configured static IP address, can't be tracked.

#### Resolution

If the wired device has a DHCP lease, enable the **Force scanning using DHCP** [configuration option](#configuration-options) so the lease table is always scanned.

Optionally, enable **Enable ARP ping** so the integration verifies that the device is still reachable instead of trusting the DHCP lease.

{% enddetails %}

{% details "Setup fails with a connection or authentication error" %}

### Symptom: Setup fails with a connection or authentication error

Home Assistant can't set up the integration and shows a connection or authentication error.

#### Resolution

1. Make sure the RouterOS API service is enabled and reachable on the configured port, as described under [Prerequisites](#prerequisites).
2. Make sure the username and password are correct and that the user has at least the `read`, `api`, and `test` [privileges](#the-user-privileges-in-routeros).
3. If you use the `api-ssl` service, make sure **Uses an SSL certificate** is turned on and [a certificate is set up on your router](#use-a-certificate).

{% enddetails %}

{% details "Management actions fail after changing user privileges" %}

### Symptom: Management actions fail after changing user privileges

You changed the privileges of the RouterOS user that Home Assistant uses, but actions such as creating backups, installing updates, or restarting the device still fail with `not enough permissions`.

#### Description

The integration keeps using its existing connection to the router, so the new privileges don't apply until it connects again.

#### Resolution

Reload the integration so it connects again with the new privileges:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **MikroTik**.
2. Next to the integration entry, select the three-dot {% icon "mdi:dots-vertical" %} menu, and then select **Reload**.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
