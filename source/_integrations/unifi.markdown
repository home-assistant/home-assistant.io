---
description: Instructions on how to configure UniFi Network integration with UniFi Network application by Ubiquiti.
ha_release: 0.81
ha_domain: unifi
---

[UniFi Network](https://www.ui.com/download-software/) by [Ubiquiti Networks, inc.](https://www.ui.com/) is a software that binds gateways, switches and wireless access points together with one graphical front end.

With this {% term integration %}, you can bring your UniFi Network into Home Assistant to automate and monitor your network. Common use cases include:

- Use connected clients as presence detection to trigger automations when family members arrive home or leave.
- Control Wi-Fi availability on a schedule, for example to disable guest networks overnight or pause kids' Wi-Fi during homework time.
- Monitor bandwidth usage and uptime of clients and network devices.
- Control PoE power on individual switch ports to remotely restart connected devices like cameras or access points.
- Toggle firewall rules, port forwarding, or traffic rules as part of broader home automations.
- Get notified about firmware updates and install them from Home Assistant.
- See when your gateway's intrusion prevention system (IPS) engine has an upgrade waiting.

## Prerequisites

### Hardware support

This integration supports all UniFi OS Consoles that run UniFi Network. It also supports self hosted versions of UniFi Network.

### Software support

It is recommended to run latest stable versions of UniFi Network and UniFi OS.

{% important %}
**Early Access and Release Candidate versions are not supported by Home Assistant.**

Using Early Access or Release Candidate versions of UniFi Network or UniFi OS can bring unexpected changes. If you choose to opt into either the Early Access or the Release Candidate release channel and anything breaks in Home Assistant, you will need to wait until that version goes to the official Stable Release channel before it is expected to work.
{% endimportant %}

### Connection method

You can connect Home Assistant to UniFi Network in one of two ways:

- **Local user**: Signs in with a local UniFi OS user and offers every feature described on this page. This is the recommended method.
- **API key only**: Connects with an API key through the official UniFi Network Integration API. This method doesn't need a user account, but it offers fewer features. For details, see [API key](#api-key).

You can switch between the two methods at any time by reconfiguring the integration. Home Assistant keeps the credentials of the method you're not using, so you can switch back without entering them again.

### Local user

You need a local user created in your UniFi OS Console. Ubiquiti SSO cloud users will **not** work. Using an administrator or a user with full read/write access is recommended to get the most out of the integration, but it is not required. The entities that are created automatically adjust based on the permissions of the user you use.

1. Sign in to your UniFi OS device.
2. Go to **People** from the left-hand side menu.
3. Select **Add New Person** (or **Create New** on older UniFi OS versions).
4. Fill in the user details:
    - Add a **Name**.
    - Select **Admin**.
    - Set a username and password.
    - Select **Local Account Only** (or **Restrict to local access only** on older UniFi OS versions).
    - Select **Admin Custom** (or clear **Use a pre-defined role**).
    - Set the **Network** privilege level to **Full Admin** (or **Full Management**).
    - Set the **Control Plane** (or **OS Settings**) privilege level to **None**.
5. In the bottom right, select **Save** (or **Create**).

### API key

An API key connects through the UniFi Network Integration API. Only an administrator can create an API key.

1. Sign in to your UniFi OS device and open UniFi Network.
2. Go to **Settings** > **Control Plane** > **Integrations**.
3. Select **Create API Key**, enter a name, such as Home Assistant, and confirm.
4. Copy the key. UniFi Network shows the key only once.

With an API key, the integration provides:

- [Presence detection](#presence-detection) for network clients and UniFi Network devices.
- The **Device state**, [Uptime](#uptime-sensor), [Device CPU](#device-cpu), and [Device memory](#device-memory) sensors for UniFi Network devices.
- The [Restart UniFi device](#restart-unifi-device) and [Power cycle PoE](#power-cycle-poe) buttons.

All other features on this page need a [local user](#local-user). For example, the Integration API can power cycle a PoE port, but it can't turn PoE on or off. If you need these features, connect with a local user instead.

There is currently support for the following device types within Home Assistant:

- [Button](#button)
- [Image](#image)
- [Light](#light)
- [Presence detection](#presence-detection)
- [Actions](#list-of-actions)
- [Switch](#switch)
- [Sensor](#sensor)
- [Firewall policy schedules](#firewall-policy-schedules)
- [Firmware updates](#firmware-updates)
- [IPS engine updates](#ips-engine-updates)

{% include integrations/config_flow.md %}

When you add the integration, choose **Local user** or **API key only**.

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your UniFi Network application."
Username:
  description: "The username of the local UniFi Network user. Only asked when you connect with a local user."
Password:
  description: "The password of the local UniFi Network user. Only asked when you connect with a local user."
API key:
  description: "The API key you created in UniFi Network under **Integrations**. Only asked when you connect with an API key. For details, see [API key](#api-key)."
Port:
  description: "The port your UniFi Network application is running on. Defaults to `443`."
Verify SSL:
  description: "Whether to verify the SSL certificate of the UniFi Network application. Keep this enabled unless you are using a self-signed certificate in a trusted environment and understand the security risk of disabling certificate verification."
Site ID:
  description: "The site ID of the UniFi Network site to manage. Only shown if your UniFi Network application has more than one site."
{% endconfiguration_basic %}

{% note %}
**Permissions**: The below sections on the features available to your Home Assistant instance assume you have full
write access to each device. If the user you are using has limited access to some devices, you will get fewer entities
and in many cases, get a read-only sensor instead of an editable switch {% term entity %}.
{% endnote %}

## Configuration options

All configuration options are offered from the front end. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select the **UniFi Network** integration, and select **Configure** {% icon "mdi:cog-outline" %}.

{% configuration_basic %}
Track network clients:
  description: "Create device tracker entities for network clients for presence detection."
Include wired network clients:
  description: "Also track wired clients, not just wireless clients."
Track network devices:
  description: "Create device tracker entities for Ubiquiti network devices such as access points and switches."
Select SSIDs to track wireless clients on:
  description: "Only track wireless clients connected to the selected SSIDs. Leave empty to track clients on all SSIDs."
Time in seconds from last seen until considered away:
  description: "Number of seconds since last seen before a client is considered away. Defaults to `300` seconds. When you connect with an API key, the minimum is `60` seconds, because clients are polled instead of pushed."
Disable UniFi Network wired bug logic:
  description: "Disable the workaround for a UniFi Network bug that sometimes reports wired clients as wireless."
Ignore Wi-Fi clients with private (randomized) MAC addresses:
  description: "Skip Wi-Fi clients that connect with a locally administered MAC address (like private or randomized Wi-Fi addresses), so no entities are created for them. Wired clients are not affected, and clients you select under **Create entities from network clients** are still included. Disabled by default."
Network access controlled clients:
  description: "Select clients whose network access you want to control via switches by adding their MAC addresses."
Allow control of DPI restriction groups:
  description: "Enable switches to control DPI (Deep Packet Inspection) restriction groups."
Bandwidth usage sensors for network clients:
  description: "Create bandwidth usage sensors for network clients. Disabled by default."
Uptime sensors for network clients:
  description: "Create uptime sensors for network clients. Disabled by default."
Create entities from network clients:
  description: "Select which network clients to create entities from."
{% endconfiguration_basic %}

## Child devices for switch ports and power outlets

Each switch port with entities in Home Assistant has its own [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) under the UniFi switch it belongs to.
Depending on the port, its child device can include port and PoE controls, a PoE power cycle button, and sensors for bandwidth, link speed, and PoE power.

Each outlet with entities in Home Assistant has its own child device under the UniFi device it belongs to, such as a power distribution unit or smart plug.
The child device groups the outlet's switch and power sensor when those features are available.

You can give each child device its own name and {% term area %}.
By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.

## Button

The Button entities will only be available and usable if the integration has a UniFi Network account with administrator privileges.

### Power cycle PoE

Use the **Power cycle PoE** button entity to power cycle one specific PoE port to cause the connected device to restart.

### Restart UniFi device

Use the **Restart UniFi device** button entity to restart the entire UniFi device. In case the device is a PoE switch, the PoE supply is not affected.

### WLAN regenerate password
Use the **WLAN regenerate password** button entity to generate and apply a new password to the specified WLAN (Wireless Local Area Network). **It will be randomly generated with 20 characters, consisting of lowercase letters, uppercase letters, and digits.**

## Image

Provides QR Code images that can be scanned to easily join a specific WLAN. Entities are disabled by default. This feature requires admin privileges.

## Presence detection

This platform allows you to detect presence by looking at devices connected to a [Ubiquiti](https://ui.com/) [UniFi Network](https://ui.com/cloud-gateways) application. By default devices are marked as away 300 seconds after they were last seen.

### Troubleshooting and Time Synchronization

If tracked devices continue to show "Home" when not connected/present and show connected in the UniFi Controller, disable 802.11r Fast Roaming. When enabled, various UniFi Controller versions have been observed to fail to declare clients disconnected.

Presence detection is not compatible with Client MAC Address Randomization, enabled by default on most modern SmartPhones. This feature will need to be disabled within the client device settings, usually under the settings for the specific network. If you would rather not track these devices at all, turn on **Ignore Wi-Fi clients with private (randomized) MAC addresses** in the integration options. Home Assistant then skips these clients instead of creating device trackers that never come back.

Presence detection depends on accurate time configuration between Home Assistant and the UniFi Network application.

If Home Assistant and the UniFi Network application are running on separate machines or VMs ensure that all clocks are synchronized. Failing to have synchronized clocks will lead to Home Assistant failing to mark a device as home.

[Related Issue](https://github.com/home-assistant/home-assistant/issues/10507)

{% include integrations/actions.md %}

## Switch

### Block network access for clients

Allow control of network access to clients configured in the {% term integration %} options by adding MAC addresses. Items in this list will have a Home Assistant switch created, using the UniFi Device name, allowing for blocking and unblocking.

### PoE port control

Provides per-port PoE control. Entities are disabled by default. This feature requires admin privileges.

### Port control

Provides individual control to enable or disable switch ports.
Entities are disabled by default.
This feature requires admin privileges.
These controls appear on the [port's child device](#child-devices-for-switch-ports-and-power-outlets).

### Control DPI Traffic Restrictions

Entities appear automatically for each restriction group. If there are no restrictions in a group, no {% term entity %} will be visible. Toggling the switch in Home Assistant will enable or disable all restrictions inside a group.

### Control WLAN availability

Entities appear for each WLAN. Changing the state of WLAN will trigger a reconfiguration of affected access points, limiting access to all WLANs exposed by the access point.

### Control Port Forwarding Rules

Entities appear for each port Forwarding Rule. The switches can be identified from icon {% icon "mdi:upload-network" %}.

### Control Traffic Rules

Entities appear for each Traffic Rule. The switches can be identified from icon {% icon "mdi:security-network" %}.

### Control Policy Engine rules

Entities appear automatically for Policy Engine rules that block internet access. Turning a switch on enables the corresponding rule in the UniFi Network application. Turning it off disables the rule. Policy Engine configurations that only define routing or Quality of Service do not appear as switches.

### Control Policy-Based Routing Rules

Entities appear for each Policy-Based Routing Rule. The switches can be identified from icon {% icon "mdi:routes" %}.

### Control Zone-Based Firewall Policies

Entities appear for each Zone-Based Firewall Policy. The switches can be identified from icon {% icon "mdi:security-network" %}. Each policy gets its own [child device](/docs/configuration/customizing-entities/#parent-and-child-devices), named after the policy, under the **UniFi Network** device.

## Sensor

### Bandwidth sensor

Get entities reporting receiving and transmitting bandwidth per network client. These sensors are disabled by default. To enable them, refer to the steps in the [configuration options](#configuration-options), expand **More options**, and enable **Bandwidth usage sensors for network clients**.

### Wired client link speed sensor

Get entities reporting the link speed for wired network clients. This sensor shows the connection speed in megabits per second (Mbit/s) between the wired client and the network switch or gateway. These sensors are disabled by default and are only available for wired clients with an active connection.

### Wlan clients sensor

Entities reporting connected clients to a WLAN.

### Uptime sensor

Get entities reporting uptime per network client or UniFi Network device.

### Power Outlet sensor

Get entities reporting the power utilization for outlets that support metrics (such as the AC outlets on the USP-PDU-Pro).
The sensor appears on the [outlet's child device](#child-devices-for-switch-ports-and-power-outlets).

### UPS sensors

Compatible UniFi UPS devices provide sensors for battery level, remaining battery runtime, output power, output current, output voltage, and output power factor.

Home Assistant also provides an additional voltage sensor that depends on your UPS model:

- **UniFi UPS 2U**: a bypass voltage sensor.
- **UniFi UPS 2U Pro**: an input voltage sensor.

### Device temperature sensor

Get entities reporting the general temperature of a UniFi Network device.

### Device state

Get entities reporting the current state of a UniFi Network device.

### Device CPU

Get entities reporting the current CPU utilization of a UniFi Network device.

### Device memory

Get entities reporting the current memory utilization of a UniFi Network device.

### Port Bandwidth sensor

Get entities reporting receiving and transmitting bandwidth per port. These sensors are disabled by default. To enable them, refer to the steps in the [configuration options](#configuration-options), expand **More options**, and enable **Bandwidth usage sensors for network clients**.

### Port link speed sensor

Get entities reporting the link negotiation speed for network device ports. These sensors show the connection speed in megabits per second (Mbit/s) at which each port negotiated its link. Entities are disabled by default.

### Wireless uplink sensors

Get entities reporting the Wi-Fi uplink of devices that connect to the network wirelessly, such as mesh access points and Device Bridges. These sensors are only created for devices that report this data.

- **Uplink RX rate** and **Uplink TX rate**: The link rate of the wireless uplink in megabits per second (Mbit/s). Entities are disabled by default.
- **Uplink MLO links**: The number of active Wi-Fi 7 Multi-Link Operation (MLO) links, for example, 2 for a 5 GHz and a 6 GHz link. This sensor is only created for devices that report MLO links.

If the number of MLO links goes down, for example, from 2 to 1, the device has lost one of its bands and its uplink is slower. You can use this sensor in an automation to send a notification, or to press the [**Restart UniFi device**](#restart-unifi-device) button of the device.

### Speedtest sensors

Get entities reporting the result of the latest speed test that your UniFi gateway ran. The gateway device gets three sensors:

- **Speedtest download**: The download speed in megabits per second (Mbit/s).
- **Speedtest upload**: The upload speed in megabits per second (Mbit/s).
- **Speedtest ping**: The latency in milliseconds (ms).

The sensors show the same result as UniFi Network. Home Assistant doesn't start a speed test itself. The values change when the gateway completes a new test, for example, one you start in UniFi Network. While a test is running, the sensors keep the last completed result, or show `unknown` until the first completed result is available.

The sensors report one result for the gateway. If your gateway has more than one WAN, the results are not shown per WAN. These sensors are disabled by default. To use them, [enable](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) the ones you need.

### Firewall policy schedule status sensor

Get entities reporting whether a Zone-Based Firewall Policy is in effect right now. A sensor appears for each policy you created; predefined policies are skipped. The sensor has one of these states:

- **Disabled**: The policy is turned off.
- **Inactive**: The policy is turned on, but the current time is outside its schedule.
- **Active**: The policy is turned on and applies now.

The schedule is evaluated in the time zone of the UniFi Network application. If the application doesn't report a time zone that Home Assistant can use, Home Assistant's time zone is used instead. A turned-on policy with no schedule, or with a schedule Home Assistant doesn't recognize, reports an unknown state. These sensors are disabled by default.

## Firewall policy schedules

You can change the schedule of each Zone-Based Firewall Policy you created, for example to block a network from now until the next morning. Each policy's entities belong to its own [child device](/docs/configuration/customizing-entities/#parent-and-child-devices) under the **UniFi Network** device, named after the policy. The entities are disabled by default and require admin privileges, so first [enable](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) the ones you need. Changes are sent to the UniFi Network application right away.

- **Schedule** (select): The schedule mode: **Always**, **Every day**, **Every week**, **One time**, or **Custom**.
- **Schedule start** and **Schedule end** (time): The time window the policy applies in each day.
- **Schedule all day** (switch): Whether an **Every week** or **Custom** schedule covers whole days instead of a time window.
- **Schedule Monday** to **Schedule Sunday** (switches): The days of the week on which an **Every week** or **Custom** schedule applies. At least one day must stay selected, so to move a schedule to another day, turn the new day on before turning the old one off.
- **Schedule start date** (date): The day a **One time** schedule applies on, or the first day of a **Custom** schedule.
- **Schedule end date** (date): The last day of a **Custom** schedule. It must be after the start date.

Each mode uses only some of these settings:

- **Always**: none.
- **Every day**: the start and end times.
- **Every week**: the days, all day, and the start and end times. The times aren't used when it runs all day.
- **One time**: the start date and the start and end times.
- **Custom**: the start and end dates, the days, all day, and the start and end times. The times aren't used when it runs all day.

Settings the current mode doesn't use show an unknown state, and can't be changed until you choose a mode that uses them. Changing a setting never changes the mode.

When you change the mode, the policy keeps its time window. If it didn't have one, it gets 09:00 to 12:00, like in the UniFi Network application. Choosing **One time** dates the schedule today, even when it's already selected. A **Custom** schedule chosen from another mode starts today and ends tomorrow. Choosing **Every week** or **Custom** from **Always**, **Every day**, or **One time** selects all seven days. Changing between **Every week** and **Custom** keeps the days and the all-day setting. Turning **Schedule all day** off gives the schedule a 09:00 to 12:00 time window, like in the UniFi Network application. Today's date is taken from the UniFi Network application's time zone. If a schedule's end time is earlier than its start time, the window runs past midnight into the next day.

## Light

The Light entities will only be available for UniFi access points that support LED ring customization. Not all access points have this capability.

### LED control

Provides control over the LED ring on compatible UniFi access points. Entities appear automatically for devices that support LED customization. The LED state, brightness, and color can be controlled. This feature requires admin privileges.

{% note %}
Changes may take over 5 seconds to apply as the device must adopt a new configuration. The UI updates optimistically.
{% endnote %}

## Firmware updates

This will show if there are firmware updates available for the UniFi network devices connected to the controller. If the configured user has admin privileges, the firmware upgrades can also be installed directly from Home Assistant.

## IPS engine updates

UniFi gateways that report their Suricata intrusion prevention system (IPS) engine get a diagnostic **IPS engine** update entity. This entity is disabled by default. It shows the running engine version and, when the gateway has an engine upgrade queued, the version it will upgrade to. It shows an update as available when a queued engine upgrade has not been applied yet.

This entity is informational only: the engine upgrade cannot be installed from Home Assistant. The entity is still useful in automations, for example to get notified when an engine upgrade is waiting.

## Examples

### Block a network until morning

This script turns on a Zone-Based Firewall Policy from now until the next 08:00: the same morning when you run it between midnight and 08:00, or the next morning when you run it later in the day. The policy stops applying on its own at 08:00. The example assumes a policy named **Block kids' Wi-Fi** with its schedule entities enabled, and that Home Assistant and the UniFi Network application use the same time zone, because the start time is taken from Home Assistant's clock.

- **Action**: Select an option, **One time**, on the policy's **Schedule** entity. Choose the mode first: the time entities can't be changed while the mode has no time window.
- **Action**: Set the **Schedule start** time to now.
- **Action**: Set the **Schedule end** time to 08:00.
- **Action**: Turn on the policy's switch.

{% details "YAML example for blocking a network until morning" %}

{% example %}
script: |
  alias: "Block kids' Wi-Fi until morning"
  sequence:
    - action: select.select_option
      target:
        entity_id: select.unifi_network_block_kids_wi_fi_schedule
      data:
        option: one_time
    - action: time.set_value
      target:
        entity_id: time.unifi_network_block_kids_wi_fi_schedule_start
      data:
        time: "{{ now().strftime('%H:%M:00') }}"
    - action: time.set_value
      target:
        entity_id: time.unifi_network_block_kids_wi_fi_schedule_end
      data:
        time: "08:00:00"
    - action: switch.turn_on
      target:
        entity_id: switch.unifi_network_block_kids_wi_fi
{% endexample %}

{% enddetails %}

### Community blueprints

The Home Assistant community has created blueprints that use the UniFi Network integration for common use cases like presence-based automations or Wi-Fi scheduling. You can browse them in the [blueprints exchange on the community forum](https://community.home-assistant.io/c/blueprints-exchange/53?tags=unifi).

## Data updates

The UniFi Network {% term integration %} uses a local push connection (WebSocket) to the UniFi Network application. This means state changes for clients, devices, and network configuration are received in near-real-time as they happen on the controller, without the need for {% term polling %}. Data that the UniFi Network application doesn't push, such as Zone-Based Firewall Policies, is polled every 10 seconds. While a type of data has no items, for example when no firewall policies exist, it is polled every 10 minutes instead, so the first new item can take up to 10 minutes to appear.

When you connect with an API key, the Integration API doesn't push updates, so the integration polls instead. Clients and devices are polled every 10 seconds. PoE port details are polled every 30 seconds. Device statistics, such as uptime, CPU, and memory, are polled every 60 seconds. The **power cycle** button of a port is unavailable while PoE is turned off on that port.

If the WebSocket connection is lost, the integration automatically tries to reconnect. While disconnected, entities are marked as unavailable until the connection is restored.

## Known limitations

- **Ubiquiti SSO cloud users are not supported.** You must create a local user in your UniFi OS Console. See the [Local user](#local-user) section for instructions.
- **Connecting with an API key offers fewer features.** Switches, lights, images, firmware updates, client bandwidth sensors, and network access control need a [local user](#local-user). With an API key, the integration options only include client and device tracking, the away time (at least 60 seconds), and ignoring clients with private MAC addresses. Clients you selected under **Create entities from network clients** while connected with a local user stay tracked after you switch to an API key.
- **The Integration API only lists connected clients.** When you connect with an API key, a client that is away when Home Assistant starts keeps its device tracker, but a client that was never seen while connected doesn't get one.
- **Your UniFi Network application must offer the Integration API to connect with an API key.** If it doesn't, Home Assistant asks you to update UniFi Network or to connect with a local user.
- **Early Access and Release Candidate versions of UniFi Network and UniFi OS are not supported.** Only the official Stable Release channel is expected to work with this integration.
- **Presence detection is not compatible with MAC Address Randomization**, which is enabled by default on most modern smartphones. This feature must be disabled per network on the client device.
- **The IPS engine entity needs a gateway that reports its engine version.** For example, a UniFi Cloud Gateway Fiber running UniFi Network 11 reports it.
- **Changes to LED control** on access points may take over 5 seconds to apply because the device must adopt a new configuration first.
- **Firewall policy schedule status can lag** a schedule's start or end by up to 10 seconds, because firewall policies are polled.
- **The UniFi Network application's time zone is read only when the integration starts.** If you change it, reload the integration so firewall policy schedules are evaluated correctly.
- **Lingering entities**: In some edge cases, clients or devices removed from UniFi Network may remain in the Home Assistant device registry and need to be [removed manually](#removing-a-device-in-home-assistant).

## Removing a device in Home Assistant

Integration populates both UniFi devices as well as network clients into Home Assistant. In certain edge cases entities are left lingering even if they are not present in UniFi network anymore. This can lead to an accumulation of entries in the device registry.

To manually remove a device entry, go to the Device Info page and select "Delete" from the Device Info menu.

Only clients/devices which are no longer known by UniFi since the startup or reload of the UniFi integration can be removed.

![4d4ca937-17bb-4902-9949-2ea83e3c2c0c](https://github.com/home-assistant/home-assistant.io/assets/21991867/c926f5c7-18af-47b5-b888-30cc8511d76a)


## Debugging integration

If you have problems with the UniFi Network application or {% term integration %} you can add debug prints to the log.

```yaml
logger:
  default: info
  logs:
    aiounifi: debug
    homeassistant.components.unifi: debug
```

## Troubleshooting

{% details "Home Assistant can't connect to UniFi Network with Verify SSL enabled" %}

### Symptom: Home Assistant can't connect to UniFi Network

The Home Assistant logs show a certificate verification error.

#### Description

Home Assistant needs to trust the certificate that UniFi Network presents.
The certificate must also cover the address you enter in **Host**.
For example, a certificate issued only for `unifi.example.com` won't work if you enter the console's IP address.

#### Resolution

1. Check which hostname the certificate covers.
   If your console uses a self-signed certificate that Home Assistant doesn't trust, install and activate a trusted certificate on the console.
2. Make sure the hostname resolves to the console's local IP address from Home Assistant.
   If needed, add a record to your local DNS server.
3. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **UniFi Network**.
4. Open the three dots {% icon "mdi:dots-vertical" %} menu next to the affected entry and select **Reconfigure**.
5. Enter the hostname in **Host**, enable **Verify SSL**, and submit the form.
6. Check that the integration connects and that your UniFi Network entities update.

{% enddetails %}
