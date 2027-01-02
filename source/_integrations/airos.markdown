---
description: Ubiquiti UISP airOS integration.
ha_release: 2025.8
ha_domain: airos
---

Ubiquiti <abbr title="Ubiquity Internet Service Provider">UISP</abbr>-range of [wireless](https://techspecs.ui.com/uisp/wireless) products offer a comprehensive suite of devices specifically designed for interconnecting various locations. As long as these airOS devices can 'see' each other without any (or limited) obstructions like buildings or trees, a stable and high-bandwidth "beam" can be established. Even their most cost-effective devices can achieve up to 450 Mbps real TCP/IP throughput and maintain reliable links up 10km range!

A common use-case is establishing wireless <abbr title="Point-to-Point">PtP</abbr> or <abbr title="Point-to-Multi-Point">PtMP</abbr> links between buildings, remote sites, neighbours or even your shed. This is highly advantageous when traditional fiber-optic or copper network cabling is either impractical or the distance is too far for copper cabling. With <abbr title="Line-of-sight">LoS</abbr> between airOS devices, a stable and high-bandwidth "beam" can be established, eliminating any need for additional infrastructure. This can be an improvement over extending your WiFi coverage using meshing of Access Points, as meshing potentially reduces the capacity and performance of your WiFi network.

There is currently support for the following platforms within Home Assistant:

- [Binary sensor](#binary-sensor)
- [Button](#button)
- [Sensor](#sensor)
- [Update](#update)

This integration allows users to pull network metrics and statuses directly into their Home Assistant dashboards, enabling advanced automation, notifications, and comprehensive network oversight within their smart home ecosystem.

{% note %}
Ubiquiti UISP products cannot be managed from their popular [UniFi](/integrations/unifi/) software. They are typically configured using a web browser, the UISP Mobile App, or the UISP platform (either Cloud or [Self-Hosted](https://help.uisp.com/hc/en-us/articles/22591008678039-UISP-First-Time-Setup-Installation).
{% endnote %}

## Prerequisites

This integration supports devices running airOS 6 or 8, airMAX GigaBeam devices running GigaBeam firmware 1.x, and Wave devices. The device must already be set up using your browser or the UISP app.

{% include integrations/config_flow.md %}

## Supported devices

While there is no known limitation to which devices running airOS firmware versions 6 or 8 are supported, success has been reported on the devices listed below.

Do you have a device that works? We’d love to hear [your experience](#feedback_section) so we can add it to this list!

### airOS firmware 6

- NanoStation M5 (NSM5)
- NanoStation M5 loco (LocoM5)

### airOS firmware 8

- LiteAP GPS (LAP-GPS)
- LiteBeam 5AC (LBE-5AC-GEN2)
- NanoBeam 5AC (NBE-5AC-Gen2)
- NanoStation 5AC Loco (Loco5AC)
- PowerBeam 5AC: 620 (PBE-5AC-620) and Gen2 (PBE-5AC-Gen2)

### airMAX GigaBeam

- GigaBeam (GBE) running firmware 1.4 and 1.5

For the extra entities on these devices, see [GigaBeam](#gigabeam).

### UISP Wave

- Wave Nano running firmware 4.1

For the entities on these devices, see [Wave](#wave).

## Operating roles

Depending on the device's placement, it will be configured as either an 'Access Point' (AP) acting as the central device or a 'Station' connecting as a client. An AP can have multiple stations connected to it, whereas a station typically connects to only a single AP.

For stations in particular, they can operate in either a 'Bridge' or 'Router' role:

- In 'Bridge' mode, the default and most common configuration

  - The airOS device simply bridges the wireless and wired connections. In simplistic terms, it functions as a transparent network cable, making it invisible to the devices on both the station and <abbr title="Access Point">AP</abbr> sides.
  - This mode is ideal for extending a network's reach without introducing new subnets or managing additional routing.

- In 'Router' mode, the airOS device

  - Acts as a small router, performing <abbr title="Network Address Translation">NAT</abbr> as well as providing <abbr title="Dynamic Host Configuration Protocol">DHCP</abbr> services for devices connected to its <abbr title="Local Area Network">LAN</abbr> port.
  - Can also be configured as a <abbr title="Point-to-Point Protocol over Ethernet">PPPoE</abbr> client, authenticating with a central <abbr title="Point-to-Point Protocol over Ethernet">PPPoE</abbr> server to receive its IP address, gateway, and other network settings.

The choice between Bridge and Router mode depends on the network architecture and whether the device is intended to extend an existing network (Bridge) or create a new subnet (Router).

## Button

### Reboot

[Disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity), can be enabled to provide a button to reboot the device. Not currently available for Wave devices.

## Sensor

### Network Role

Indicates the role of the device in your network, either 'bridge' or 'router' (see [operating roles](#operating-roles) for more information.

### Wireless Frequency

The base frequency set for this device.

### Wireless SSID

The <abbr title="Service Set Identifier">SSID</abbr> (that is, the wireless network name) used by this device.

### Download capacity & Upload capacity

Indicates the estimated maximum link capacity (bandwidth) for download and upload between devices.

### Throughput receive and throughput transmit.

These sensors show the actual data transfer rate (receive and transmit) for this device.

### Antenna gain

Performance in <abbr title="decibels">dB</abbr> for the device antenna. See [Gain](https://en.wikipedia.org/wiki/Gain_(antenna)) on Wikipedia.

## GigaBeam

The airMAX GigaBeam establishes its link over two radios: a 60 GHz radio providing the main, high-capacity link and a 5 GHz radio acting as a backup. When the 60 GHz link is interrupted, for example by heavy rain, traffic automatically continues over the 5 GHz radio.

The common sensors, such as [Wireless Frequency](#wireless-frequency) and [Download capacity & Upload capacity](#download-capacity--upload-capacity), report on the 60 GHz main radio. In addition, the following entities are provided for GigaBeam devices.

### 60 GHz link and 5 GHz link

Binary sensors showing whether each radio currently has a link with the remote device. Use the 5 GHz link to detect when your backup is unavailable.

### Active band

Shows which radio is currently carrying the traffic, either `60 GHz` or `5 GHz`.

### Link availability, 60 GHz availability, and 5 GHz availability

The percentage of time that the link and each radio were connected, out of the total time the wireless service has been running. The device keeps counting across reboots.

### Additional sensors

The following sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) and can be enabled when needed:

- **60 GHz signal** and **5 GHz signal**: The received signal strength of each radio.
- **60 GHz signal-to-noise ratio**: The signal-to-noise ratio of the 60 GHz radio.
- **60 GHz link uptime** and **5 GHz link uptime**: How long each radio has been connected since its link was last established.
- **60 GHz connected time** and **5 GHz connected time**: The total time each radio was connected, as counted by the device across reboots.
- **5 GHz frequency**: The frequency of the 5 GHz backup radio.
- **5 GHz download capacity** and **5 GHz upload capacity**: The estimated link capacity of the 5 GHz backup radio.
- **Time since NTP sync**: How long ago the device clock was last synchronized with its <abbr title="Network Time Protocol">NTP</abbr> server, according to the device's own clock. A large value means the device hasn't synchronized recently, for example because it can't reach its NTP server. A negative value means the device clock moved backward after the last synchronization, so the clock is wrong. A wrong clock also affects the availability values the device reports.

## Wave

Like the GigaBeam, a Wave device has a 60 GHz radio for the main link and a 5 GHz radio as backup. Only point-to-point links are supported at this time.

Wave devices provide the entities described under [GigaBeam](#gigabeam), except **60 GHz signal-to-noise ratio** and **Time since NTP sync**. They also provide [throughput sensors](#throughput-receive-and-throughput-transmit) and the following entities.

### 60 GHz download link score and 60 GHz upload link score

The quality of the 60 GHz link in each direction, as rated by the device, from 0% to 100%. Download is the direction from the access point to the station, on both devices.

### Additional Wave sensors

The following sensors are [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) and can be enabled when needed:

- **60 GHz remote signal**: The strength of this device's 60 GHz signal, as received by the remote device.
- **60 GHz radiated power**: The effective power (<abbr title="Equivalent Isotropically Radiated Power">EIRP</abbr>) the 60 GHz radio transmits with, including the antenna gain.
- **Temperature**: The temperature of the device's processor.

## Update

Firmware updates are supported for devices running firmware v8. Firmware updates for GigaBeam and Wave devices are not supported at this time. A link to the release notes is provided, and we strongly recommend reviewing them to avoid unforeseen consequences. Starting an update from Home Assistant will download the available firmware and begin installation on the device.

Once a day, Home Assistant asks the device whether new firmware is available. The device then checks Ubiquiti's firmware server. If the device can't reach that server, for example because it has no internet access, the update entity is unavailable. The device's other entities keep working.

{% important %}
Updating firmware will interrupt connectivity. Always review the release notes to confirm compatibility and follow any upgrade order that Ubiquiti recommends for your local and remote devices.
Update the correct side first to avoid losing access to a remote device, especially when it is physically far away or difficult to troubleshoot on-site.
{% endimportant %}

## Ubiquiti airOS automation examples

The sensors let you keep an eye on the quality of your wireless links. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Detect link degradation

As both stations need to maintain <abbr title="Line-of-Sight">LoS</abbr> between each other, the greater their distance, the more likely something will occasionally obstruct the path. A construction site crane might be in the way, or your local window cleaners might have slightly tapped your Access Point, causing its antenna to become misaligned. While the link might still be operational, it will definitely not be providing the capacity it had before. This automation example will notify you of an unexpected change in your link's capacity bandwidth.

This automation notifies you when the download or upload capacity of your NanoStation stays below 360 Mbit/s for 5 minutes.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: NanoStation 5AC access point Download capacity (`sensor.nanostation_5ac_access_point_download_capacity`) and NanoStation 5AC access point Upload capacity (`sensor.nanostation_5ac_access_point_upload_capacity`)
  - **Below**: 360
  - **For at least**: 5 minutes
- **Action**: Send a notification message
  - **Target**: Notifier (`notify.notifier`)
  - **Message**: Point-to-point capacity loss, check your wireless links

{% details "YAML example for detecting link degradation" %}

Replace the entity IDs with the ones of your device and notifier.

{% example %}
automation: |
  alias: "NanoStation link capacity warning"
  triggers:
    - trigger: numeric_state
      entity_id:
        - sensor.nanostation_5ac_access_point_download_capacity
        - sensor.nanostation_5ac_access_point_upload_capacity
      below: 360
      for:
        minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.notifier
      data:
        message: "Point-to-point capacity loss, check your wireless links"
{% endexample %}

{% enddetails %}

The above caters for a 20% degradation of 450 Mbit/s. If you want to consider your actual capacity in a dynamic approach, we suggest looking into the [Statistics](/integrations/statistics/) integration.

### Automation: Detect a GigaBeam running without backup

When the 5 GHz backup link of a GigaBeam is down, an interruption of the 60 GHz link takes your connection down completely. This automation notifies you when the 5 GHz link has been down for 10 minutes.

- **Trigger**: State changed
  - **Entity**: GigaBeam 5 GHz link (`binary_sensor.gigabeam_5_ghz_link`)
  - **To**: Disconnected
  - **For at least**: 10 minutes
- **Action**: Send a notification message
  - **Target**: Notifier (`notify.notifier`)
  - **Message**: The GigaBeam 5 GHz backup link is down

{% details "YAML example for detecting a GigaBeam running without backup" %}

Replace the entity IDs with the ones of your GigaBeam and notifier.

{% example %}
automation: |
  alias: "GigaBeam backup link down"
  triggers:
    - trigger: state
      entity_id: binary_sensor.gigabeam_5_ghz_link
      to: "off"
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.notifier
      data:
        message: "The GigaBeam 5 GHz backup link is down"
{% endexample %}

{% enddetails %}

## Data updates

Device data is polled every 60 seconds. Firmware availability is checked once per day.

## Troubleshooting

### Accessing the local device

If you need to configure the device directly, you can find the link to your device by:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration and device.
2. On the device entry, select the link provided for the configuration URL (usually found next to the {% icon "mdi:dots-vertical" %} icon).
3. Follow the instructions on your device's web interface or consult the [airOS 8 Manual (PDF)](https://dl.ubnt.com/guides/airOS/airOS_UG_V80.pdf).

### Adjusting the update interval

The [default interval](#data-updates) is considered best practice. Updating too frequently may induce considerable load on your bridge(s) resulting in unexpected results or missing data.

{% include common-tasks/define_custom_polling.md %}

### Diagnostic data

If you need to create an issue to report a bug or want to inspect diagnostic data, use the below method to retrieve diagnostics:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select your integration and device.
2. On the integration entry, select the {% icon "mdi:dots-vertical" %}.
   - Then, select **Download diagnostics** and a JSON file will be downloaded.
3. You can inspect the downloaded file or, when requested, upload it to your issue report.

## Removing the integration

This integration follows standard integration removal. No extra steps are required within Home Assistant or on your devices running airOS.

{% include integrations/remove_device_service.md %}
