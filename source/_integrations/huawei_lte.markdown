---
description: Instructions on how to integrate Huawei LTE router and modem devices with Home Assistant.
ha_release: 0.79
ha_domain: huawei_lte
---

The **Huawei LTE** router and modem {% term integration %} for Home Assistant allows you to observe and control [Huawei LTE devices](https://consumer.huawei.com/en/routers/).

There is currently support for the following platforms within Home Assistant:

- Presence detection - device tracker for connected devices
- Notifications - via SMS
- Sensors - device, network, signal, SMS count, traffic, and battery information
- Switch - mobile data on/off, Wi-Fi guest network on/off
- Binary sensor - mobile and Wi-Fi connection status, SMS storage full/not
- Button - clear traffic statistics, restart
- Select - preferred network mode
- Event - SMS received

## Setup

The integration can be enabled using the frontend, see below for details.
Additionally, if the [SSDP integration](/integrations/ssdp) is
enabled in Home Assistant, automatically discovered Huawei LTE devices
which support and have UPnP enabled are made available for further
optional configuration in the frontend.

The integration requires authentication using router credentials at
initial configure time, but after that, it can be run with or without
authentication. Authenticated mode enables all available integration
features and entities, but may interfere with accessing the device web
interface from another source such as a browser while the integration
is active or vice versa. The exact list of features requiring
authentication to work varies by device and firmware version. The
integration will try to use all configured ones and fail gracefully if
it detects one requiring authentication in unauthenticated mode.

Only a subset of the entities provided by the target device are
enabled by default:

- WAN IP address sensor
- LTE signal sensors RSRQ, RSRP, RSSI, and SINR
- mobile data and Wi-Fi guest network switches
- mobile connection binary sensor
- device tracker entries

The rest are added to the entity registry, but [disabled by default](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

Support for different categories of information and thus available
entities varies by device model and firmware version.

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: Base URL to the API of the router. Typically, something like `http://192.168.X.1` where `X` is, for example, `1`, `8`, or `100`. This is the beginning of the location shown in a browser when accessing the router's web interface.
Verify SSL certificate:
  description: Whether to verify the SSL certificate of the router when accessing it. Applicable only if the router is accessed via HTTPS. In other words, if the configured URL starts with `https://`.
Username:
  description: Username for accessing the router's API. Typically, either `admin`, or left empty (recommended if that works).
Password:
  description: Password for accessing the router's API.
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Notification service name:
  description: Name of the notification service. Used to distinguish between notification services in case there are multiple Huawei LTE devices configured. The name here will be prefixed with `notify.`. For example, specifying `huawei_lte` will yield `notify.huawei_lte` as the complete service name.
Notification recipients:
  description: Comma separated list of default recipient SMS phone numbers for the notification service, used in case the notification sender does not specify any. Accepted formats may vary between device models and subscription types, but international [E.164](https://en.wikipedia.org/wiki/E.164) format including the `+` prefix and country code, numbers only, is a good first bet.
Track wired network clients:
  description: Whether the device tracker entities track also clients attached to the router's wired Ethernet network, in addition to wireless clients.
Unauthenticated mode:
  description: Whether to run in unauthenticated mode. See above for more information between authenticated and unauthenticated modes.
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## SMS received event

The integration can create an **SMS received** {% term event %} {% term entity %} for each router.
It triggers when a new message arrives in the router inbox, so you can react to it in an automation.

The entity is disabled by default, and it's only available in authenticated mode.
Home Assistant reads the router inbox only while the entity is enabled.

To enable the entity:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Select the **Huawei LTE** integration, then select your router.
3. Select the link with the number of disabled entities, for example, **+1 disabled entity**. Then select **SMS received**.
4. Select **Settings** {% icon "mdi:cog-outline" %}, turn on **Enabled**, and select **Update**.

The event has these attributes:

- `event_type`: Always `received`, shown as **Received** in the UI.
- `sms_id`: The ID of the message on the router. For a long message, it's the first ID in `sms_ids`. It's `None` if `sms_ids` is empty.
- `sms_ids`: The IDs of all the parts of the message, to use with the **Delete SMS** and **Mark SMS as read** actions. A short message has one ID. The list only includes parts that are still among the messages read at the latest check, so it can be empty.
- `phone`: The sender of the message.
- `content`: The text of the message.
- `date`: The date and time of the message, as reported by the router.

Home Assistant doesn't store `phone` and `content` in the history.
It does keep the latest event, so the entity can be restored after a restart.

## Huawei LTE automation examples

Use the **SMS received** event entity to act on the text messages your router receives. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Forwarding incoming SMS messages to your phone

Read the messages your router receives, wherever you are.

- **Trigger**: Event received
  - **Target**: SMS received (`event.e3372_sms_received`)
  - **Event type**: Received
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: The sender of the message, using the template from the YAML example
  - **Message**: The text of the message, using the template from the YAML example
- **Mode**: Queued

{% details "YAML example for forwarding incoming SMS messages" %}

Replace `event.e3372_sms_received` with the entity ID of your router's **SMS received** entity, and `notify.my_device` with the one of your notification device.

{% example %}
automation: |
  alias: "Forward incoming SMS"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.e3372_sms_received
      options:
        event_type:
          - received
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: >
          SMS from {{ trigger.to_state.attributes.phone }}
        message: >
          {{ trigger.to_state.attributes.content }}
  mode: queued
{% endexample %}

{% enddetails %}

## Known limitations

- Home Assistant checks for new messages every 30 seconds.
- Messages that arrive while Home Assistant isn't running, or before the first check after a start, don't trigger the event.
- Only the 20 newest messages are read at each check, and each part of a long message counts. If more arrive between two checks, some don't trigger the event.
- A long SMS that the router stores in several parts triggers one event with the full text. Home Assistant waits until a check finds no new parts, which delays the event by about 30 seconds. Other messages aren't delayed.
- The parts of a long SMS are matched by sender and date. A part that arrives after the event triggers another event.
- If you reload the integration or restart Home Assistant while it's waiting for parts, that message doesn't trigger the event.

## Tested devices

It is the intention and highly likely that this integration works with all devices
[reported working with the underlying huawei-lte-api library](https://github.com/Salamek/huawei-lte-api#tested-on).

It will not work on ones noted as not working in that list.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
