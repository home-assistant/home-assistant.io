---
description: Instructions on how to integrate a phone call monitor for FRITZ!Box routers into Home Assistant.
ha_release: 0.27
ha_domain: fritzbox_callmonitor
---

The **FRITZ!Box Call Monitor** {% term integration %} monitors the call monitor exposed by [FRITZ!Box](https://en.fritz.com/products/fritzbox/) routers (by FRITZ!, formerly AVM) on TCP port 1012. It will assume the values `idle`, `ringing`, `dialing` or `talking` with the phone numbers involved contained in the state attributes.
It can also access the internal phone book of the router to look up the names corresponding to the phone numbers and store them in the state attributes.

## Prerequisites

To use the FRITZ!Box call monitor in your installation, a user with at least `Voice messages, faxes, FRITZ!App Fon and call list` rights has to be created:

1.  Open the web user interface via `fritz.box` or the IP address of your FRITZ!Box (e.g. `192.168.1.1`).
2.  Log in with your admin user credentials. The default admin user credentials can be found at the bottom of your FRITZ!Box.
3.  Navigate to **System** > **FRITZ!Box User**.
4.  Click the `Add User` button.
5.  Enable the option `User account enabled`.
6.  Enter a username and password.
7.  Check the rights box next to `Voice messages, faxes, FRITZ!App Fon and call list`.
8.  Click the `Apply` button.

You also need network access from Home Assistant to your FRITZ!Box on TCP port `1012` for call monitoring and TCP port `49000` for TR-064 communication. One-time access to TCP port `80` is required when setting up the integration.

## Setup

To activate the call monitor on your FRITZ!Box, dial **#96\*5\*** from any phone connected to it. When using a DECT phone, the phone must not be connected via a DECT-Repeater, it must be directly connected to your FRITZ!Box.

{% include integrations/config_flow.md %}

If you want Home Assistant to resolve numbers to names based on your FRITZ!Box phone book, you have to configure the correct prefixes. Usually, you just need one single prefix, which equals your country calling code, e.g. `+49` for Germany or `+33` for France. Find the right prefix on [Wikipedia](https://en.wikipedia.org/wiki/List_of_country_calling_codes) and add it on the configurations page.

## FRITZ!Box Call Monitor automation examples

Use the call monitor sensor to keep track of your phone calls. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Send notifications on state change

Send a notification whenever the sensor's state changes. You will get notified both when you receive a call and also when a call is placed.

- **Trigger**: State changed
  - **Entity**: Phone (`sensor.phone`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Phone`
  - **Message**: The call details, using the template from the YAML example

{% details "YAML example for call notifications" %}

Replace the entity IDs with the ones of your call monitor sensor and notification device.

{% example %}
automation: |
  alias: "Notify about phone state"
  triggers:
    - trigger: state
      entity_id: sensor.phone
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Phone"
        message: >
          {% set s = 'sensor.phone' %}
          {% set a = states[s].attributes %}
          {% if is_state(s, 'idle') %}
            Phone is idle
          {% elif is_state(s, 'dialing') %}
            Calling {{ a['to_name'] }} ({{ a['to'] }})
          {% elif is_state(s, 'ringing') %}
            Incoming call from {{ a['from_name'] }} ({{ a['from'] }})
          {% else %}
            Talking to {{ a['with_name'] }} ({{ a['with'] }})
          {% endif %}
{% endexample %}

{% enddetails %}
