---
description: Instructions on how to set up IFTTT within Home Assistant.
ha_release: 0.8
ha_domain: ifttt
---

[IFTTT](https://ifttt.com) is a web service that allows users to create chains of simple conditional statements, so-called "Applets". With the IFTTT integration, you can trigger applets through the **"Webhooks"** service (which was previously the **"Maker"** channel). This requires the [Pro plan](https://ifttt.com/plans) or higher.

## Prerequisites

To be able to receive events from IFTTT, your Home Assistant instance needs to be accessible from the web and you need to have the external URL [configured](/integrations/homeassistant/#allowlist_external_urls), or use your Nabu Casa account's webhook URL from the IFTTT integration.

{% include integrations/config_flow.md %}

### Receiving events from IFTTT

Events coming in from IFTTT will be available as events in Home Assistant and are fired as `ifttt_webhook_received`. The data specified in the IFTTT recipe Body section will be available as the event data. You can use this event to trigger automations. Use POST as method.

For example, set the body of the IFTTT webhook to:

```json
{ "action": "call_service", "service": "light.turn_on", "entity_id": "light.living_room" }
```

You then need to consume that incoming information with an automation, like the [automation that performs the action from an IFTTT webhook](#automation-performing-the-action-from-an-ifttt-webhook).

## Sending events to IFTTT

```yaml
# Example configuration.yaml entry
ifttt:
  key: YOUR_API_KEY
```

`key` is your API key which can be obtained by viewing the **Settings** of the [Webhooks applet](https://ifttt.com/maker_webhooks/settings). It's the last part of the URL (e.g., https://maker.ifttt.com/use/MYAPIKEY) you will find under **My Applets** > **Webhooks** > **Settings**.
![Property screen of the Maker Channel.](/images/integrations/ifttt/finding_key.png)

Once you have added your key to your {% term "`configuration.yaml`" %} file, restart your Home Assistant instance. This will load up the IFTTT integration and make an action available to trigger events in IFTTT.

{% important %}
After restarting the server, be sure to watch the console for any logging errors that show up in red, white or yellow.
{% endimportant %}

### Multiple IFTTT keys

If you have multiple IFTTT users you can specify multiple IFTTT keys with:

```yaml
# Example configuration.yaml entry
ifttt:
  key: 
    YOUR_KEY_NAME1: YOUR_API_KEY1
    YOUR_KEY_NAME2: YOUR_API_KEY2
```

### Testing your trigger

You can use **Tools** to test your [Webhooks](https://ifttt.com/maker_webhooks) trigger. To do this, go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}. Select `IFTTT: Trigger` as the action and fill in the following values:

{% configuration_basic %}
event:
  description: The name of the event to send.
value1:
  description: Generic field to send data via the event.
value2:
  description: Generic field to send data via the event.
value3:
  description: Generic field to send data via the event.
{% endconfiguration_basic %}

When your screen looks like this, select the **Perform action** button.

![Testing action.](/images/integrations/ifttt/testing_service.png)

By default, the trigger is sent to all the API keys from {% term "`configuration.yaml`" %}. If you
want to send the trigger to a specific key use the `target` field:

| Field   | Value                                                                         |
| --------| ----------------------------------------------------------------------------- |
| domain  | `ifttt`                                                                       |
| service | `trigger`                                                                     |
| data    | `{"event": "EventName", "value1": "Hello World", "target": "YOUR_KEY_NAME1"}` |

The `target` field can contain a single key name or a list of key names.

### Setting up an applet

Press the *Create* button and *Add* on **If This**. Search for *Webhooks*.
![Create applet.](/images/integrations/ifttt/create_applet.png)

Choose *Webhooks* service.
![Choose "Webhooks" service.](/images/integrations/ifttt/setup_service.png)

Select *Receive a web request*.
![Receive a web request.](/images/integrations/ifttt/choose_webhook_trigger.png)

You need to set up a unique trigger for each event you sent to IFTTT.
![You need to set up a unique trigger for each event you sent to IFTTT.](/images/integrations/ifttt/setup_trigger.png)

Add the *Then That* action. The below example sends a notification to the IFTTT mobile app and adds `value1` to the message:
![Example notification "then that" action.](/images/integrations/ifttt/setup_then_that.png)

To send the event from Home Assistant, use the [automation that tells IFTTT when Home Assistant starts](#automation-telling-ifttt-when-home-assistant-starts), with the event name of your applet.

IFTTT can also be used in scripts and with templates. The following script sends the `TestHA_Trigger` event to IFTTT with the values it gets from the automation or script that runs it. For an example, see the [automation that sends the startup status through a script](#automation-sending-the-startup-status-through-a-script).

```yaml
# Example script to send TestHA_Trigger to IFTTT with other data
ifttt_notify:
  sequence:
    - action: ifttt.trigger
      data:
        event: "TestHA_Trigger"
        value1: "{{ value1 }}"
        value2: "{{ value2 }}"
        value3: "{{ value3 }}"
```

{% include integrations/actions.md %}

## IFTTT automation examples

With the IFTTT **Trigger** action, anything that happens in Home Assistant can start an IFTTT applet. With the webhook event, an IFTTT applet can start an action in Home Assistant. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Performing the action from an IFTTT webhook

Perform the action that an IFTTT applet sends in its webhook body, on the entity from that body. The `action` value in the event data must match the `action` you set in the body of the IFTTT webhook (see [Receiving events from IFTTT](#receiving-events-from-ifttt)). Because templates choose the action and the entity, the automation editor cannot show these as separate steps. Paste the YAML example to create this automation.

{% details "YAML example for performing the action from an IFTTT webhook" %}

Replace `call_service` with the `action` value from the body of your IFTTT webhook.

{% example %}
automation: |
  alias: "Perform the action from an IFTTT webhook"
  triggers:
    - trigger: event
      event_type: ifttt_webhook_received
      event_data:
        action: call_service
  actions:
    - action: "{{ trigger.event.data.service }}"
      target:
        entity_id: "{{ trigger.event.data.entity_id }}"
{% endexample %}

{% enddetails %}

### Automation: Telling IFTTT when Home Assistant starts

Send an event to IFTTT every time Home Assistant starts. In IFTTT, an applet with the **Webhooks** trigger for the `home_assistant_started` event can then send you a notification.

- **Trigger**: Home Assistant
  - **Event**: Start
- **Action**: Trigger
  - **Event**: `home_assistant_started`
  - **Value 1**: `Home Assistant is up and running`

{% details "YAML example for telling IFTTT when Home Assistant starts" %}

{% example %}
automation: |
  alias: "Tell IFTTT when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: ifttt.trigger
      data:
        event: home_assistant_started
        value1: "Home Assistant is up and running"
{% endexample %}

{% enddetails %}

### Automation: Telling IFTTT when the front door opens

Send an event to IFTTT when the front door opens, for example to log it in a spreadsheet with an IFTTT applet.

- **Trigger**: State changed
  - **Entity**: Front door (`binary_sensor.front_door`)
  - **To**: Open
- **Action**: Trigger
  - **Event**: `front_door_opened`
  - **Value 1**: `Front door`

{% details "YAML example for telling IFTTT when the front door opens" %}

Replace the entity ID with the one of your door sensor.

{% example %}
automation: |
  alias: "Tell IFTTT when the front door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  actions:
    - action: ifttt.trigger
      data:
        event: front_door_opened
        value1: "Front door"
{% endexample %}

{% enddetails %}

### Automation: Sending the startup status through a script

Run the `ifttt_notify` script from [Setting up an applet](#setting-up-an-applet) when Home Assistant starts, and pass it the text to send to IFTTT. Because the script gets these values as variables, the automation editor cannot show them as separate steps. Paste the YAML example to create this automation.

{% details "YAML example for sending the startup status through a script" %}

Replace the values of `value1`, `value2`, and `value3` with the text you want to send to IFTTT.

{% example %}
automation: |
  alias: "Send the startup status to IFTTT"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: script.ifttt_notify
      data:
        value1: "Home Assistant status:"
        value2: "Home Assistant is"
        value3: "up"
{% endexample %}

{% enddetails %}
