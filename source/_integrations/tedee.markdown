---
description: Instructions on how to integrate your Tedee lock with Home Assistant.
ha_release: 2024.2
ha_domain: tedee
---

This {% term integration %} interacts with your [Tedee](https://tedee.com) locks by communicating with the Tedee bridge through HTTP. The integration will communicate with your lock locally.

## Prerequisites

- You will need the bridge to add your locks using this integration.
- You need to have the **local API** and **encrypted token** enabled.
- The bridge firmware needs to be at least version `2.2.18086` for push updates to work without errors.

{% tip %}
If you do not own the bridge, you can still add your locks to Home Assistant through other ways, depending on your lock model, with a limited feature set:

- Lock PRO: [HomeKit device integration](/integrations/homekit_controller/). Communication will happen over Bluetooth in that case
- Lock GO and GO 2: [Matter integration](/integrations/matter/). In which case communication will happen over Thread

{% endtip %}

{% note %}
The integration will try to configure webhooks to receive near-real-time push updates from your bridge about your lock state changes. For this to work properly, the bridge must be able to reach your Home Assistant instance. It will prefer the configured `internal_url`, so ensure this address is reachable from your bridge on your network. If communication through the webhooks is not possible, the integration will query for an update every 30 seconds.
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The IP address of your bridge. You can find it in your router or in the Tedee app under **Bridge Settings** > **Local API**."
Local Access Token:
  description: "The local access token for your bridge. You can find it in the Tedee app under **Bridge Settings** > **Local API**."
{% endconfiguration_basic %}

## Supported devices

This integration supports

- Tedee PRO
- Tedee GO

## Binary sensors

- **Charging**: indicates whether the battery is currently charging.
- **Pullspring enabled**: indicates whether the pull spring setting is enabled.
- **Semi locked**: indicates whether the lock is in a "semi-locked" position. "Semi-locked" means the lock has been turned manually and is between its normal end positions. The lock itself will be unavailable in this position.
- **Lock uncalibrated** ([disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)): Shows when the lock is in an "uncalibrated state".
- **Connectivity**: indicates whether the lock is currently connected to the bridge.

{% note %}
The `lock.open` service will only pull the spring if the lock is configured with "**auto pull-spring enabled**" in the tedee app. That is due to a limitation in tedee's API.
{% endnote %}

## Sensors

The integration currently offers two sensors: A **battery** sensor, indicating the charge of your lock, and a **"pull spring duration"** sensor, indicating how long (in seconds) your latch will stay pulled after a pull operation (if supported).

## Possible use-cases

- Auto lock/unlock the door based on presence
- Control your lock from smart home panels
- Get alerts when battery is low

## Tedee automation examples

Use your Tedee lock together with the presence of the people in your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Locking the door when the last person leaves home

Lock the door when nobody is home anymore.

- **Trigger**: State changed
  - **Entity**: Home (`zone.home`)
  - **To**: `0`
- **Action**: Lock lock
  - **Target**: Your lock (`lock.lock_a1b2`)

{% details "YAML example for locking the door when the last person leaves home" %}

Replace the entity ID with the one of your Tedee lock.

{% example %}
automation: |
  alias: "Lock door when last person leaves"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.lock_a1b2
{% endexample %}

{% enddetails %}

## Known Limitations

This integration only supports functionality that is available locally. This means that the following elements are not supported:

- Activity logs
- Updates
- Key pads

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

## Troubleshooting

{% details "Lock state is not updated in real-time" %}

Make sure your bridge can reach your Home Assistant instance. This means that if you use separate VLANs, you need to configure your Firewall appropriately. Additionally, if you have configured an SSL-enabled endpoint for your Internal URL ({% my network title="Settings > System > Network" %}> Home Assistant URL), try setting it back to the IP address of your instance (or a non-HTTPS URL), as HTTPS sometimes leads to problems with the push updates.

{% enddetails %}

{% details "Authentication failures when trying to use the integration" %}

- This integration works with *local* tokens only, tokens from the cloud won't work
- In the [bridge settings](https://docs.tedee.com/bridge-api#tag/Authenticate) **encrypted token** must be enabled
- The token that is used to talk to your lock is time-limited. Sometimes there were issues when the clock of the Home Assistant host was slightly out of sync, so try to sync your host's clock.

{% enddetails %}
