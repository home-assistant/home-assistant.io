---
description: How to integrate Speedtest.net within Home Assistant.
ha_release: 0.13
ha_domain: speedtestdotnet
---

The **Speedtest.net** {% term integration %} uses the [Speedtest.net](https://speedtest.net/) web service to measure network bandwidth performance.

{% include integrations/config_flow.md %}

Most Speedtest.net servers require TCP port 8080 outbound to function. Without this port open you may experience significant delays or no results at all. See note on their [help page](https://www.speedtest.net/help).

By default, a speed test will be run every hour. You can disable polling using system options and use the `update_entity` action to automate the speed test frequency.

{% include common-tasks/define_custom_polling.md %}

## Configuration options

After setup, you can choose which server the speed test runs against. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select the **Speedtest.net** integration, and then select the cogwheel {% icon "mdi:cog-outline" %} (**Configure**).

{% configuration_basic %}
Select test server:
  description: "The Speedtest.net server to use for tests. Select `*Auto Detect` to automatically choose a server. Defaults to `*Auto Detect`."
{% endconfiguration_basic %}

## Integration sensors

The following sensors are added by the integration:

sensors:

- Ping sensor: Reaction time in ms of your connection (how fast you get a response after you’ve sent out a request).
- Download sensor: The download speed (Mbit/s).
- Upload sensor: The upload speed (Mbit/s).

This integration uses [speedtest-cli](https://github.com/sivel/speedtest-cli) to gather network performance data from Speedtest.net.
Please be aware of the potential [inconsistencies](https://github.com/sivel/speedtest-cli#inconsistency) that this integration may display.

## Speedtest.net automation examples

Use the Speedtest.net sensors to see the health of your network connection at a glance. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning a light green when the download speed is good

Turn the light green when the download speed rises above 10 megabits per second.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: SpeedTest Download (`sensor.speedtest_download`)
  - **Above**: `10`
- **Action**: Turn on light
  - **Target**: Yeelight bulb (`light.yeelight_bulb`)
  - **Color**: Green (RGB `0, 100, 0`)

{% details "YAML example for turning a light green when the download speed is good" %}

Replace the entity IDs with the ones of your Speedtest.net Download sensor and light.

{% example %}
automation: |
  alias: "Turn on green light when download speed is good"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.speedtest_download
      above: 10
  actions:
    - action: light.turn_on
      target:
        entity_id: light.yeelight_bulb
      data:
        rgb_color:
          - 0
          - 100
          - 0
{% endexample %}

{% enddetails %}

### Automation: Turning a light red when the download speed is poor

Turn the light red when the download speed drops below 10 megabits per second.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: SpeedTest Download (`sensor.speedtest_download`)
  - **Below**: `10`
- **Action**: Turn on light
  - **Target**: Yeelight bulb (`light.yeelight_bulb`)
  - **Color**: Red (RGB `255, 0, 0`)

{% details "YAML example for turning a light red when the download speed is poor" %}

Replace the entity IDs with the ones of your Speedtest.net Download sensor and light.

{% example %}
automation: |
  alias: "Turn on red light when download speed is poor"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.speedtest_download
      below: 10
  actions:
    - action: light.turn_on
      target:
        entity_id: light.yeelight_bulb
      data:
        rgb_color:
          - 255
          - 0
          - 0
{% endexample %}

{% enddetails %}

## Notes

- When running on Raspberry Pi the maximum speed is limited by the LAN adapter. The Raspberry Pi 3+ models come with a Gigabit LAN adapter which supports a [maximum throughput](https://www.raspberrypi.org/products/raspberry-pi-3-model-b-plus/) of 300 Mbit/s.
- Running this integration can have negative effects on the system's performance as it requires a fair amount of memory.
- If run frequently, this integration can use a considerable amount of data. Frequent updates should be avoided on bandwidth-capped connections.
- While the speedtest is running your network capacity is fully utilized. This may have a negative effect on other devices using the network such as gaming consoles or streaming boxes.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
