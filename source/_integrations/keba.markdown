---
description: Instructions on how to set up your Keba charging station with Home Assistant.
ha_release: 0.98
ha_domain: keba
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **Keba Charging Station** {% term integration %} integrates your Keba P30/P20 charging station/BMW Wallbox into your Home Assistant instance using the UDP Smart Home Interface ([manual](https://www.ifix-solar.shop/wp-content/uploads/shop/Dokumente/KEBA/KeContact_P20_P30_UDP_ProgrGuide_en.pdf)). Keba P40 charging stations are not yet supported as they use a different protocol. To use the integration, enable the UDP Smart Home Interface by adjusting the DIP switches within the charging station according to the [installation manual](https://www.keba.com/file/downloads/e-mobility/KeContact_KCP20_30_ih_en.pdf).

This {% term integration %} provides the following platforms:

- Binary sensors: Online state, plug state, charging state and failsafe mode state.
- Lock: Authorization (like with the RFID card).
- Sensors: current set by the user, target energy set by the user, charging power, charged energy of the current session and total energy charged.
- Actions: authorize, deauthorize, set energy target, set the maximum allowed current and manually update the states. More details can be found in the [actions](#list-of-actions) section.
- Notify: Show a text on chargers with a built-in LED display.

{% include integrations/config_flow.md %}

The setup dialog asks for the following information:

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the charging station. Give the charging station a static IP address or a DHCP reservation in your router."
{% endconfiguration_basic %}

Home Assistant talks to the charging station from UDP port 7090, so one charging station can be set up, and no other program on the same machine can use that port.

{% include integrations/option_flow.md %}

{% configuration_basic %}
RFID tag:
  description: "The RFID tag that the **Authorize** and **Deauthorize** actions and the lock send to the charging station. It has 1 to 16 hexadecimal characters. The default is `00845500`."
Enable failsafe mode:
  description: "Sets the failsafe mode each time the charging station is set up. While this is off (the default), the failsafe mode of the charging station is switched off at each setup."
Failsafe timeout:
  description: "The time in seconds without a **Set current** action after which the charging station falls back to the fallback current. Between 10 and 600 seconds. The default is 30 seconds. Make sure to call the **Set current** action regularly within this time."
Failsafe fallback current:
  description: "The current in A the charging station falls back to after the timeout. A whole number between 6 and 63, or 0 to stop charging. The default is 6 A."
Keep failsafe mode after the charging station restarts:
  description: "Stores the failsafe settings in the charging station, so they survive a restart of it. This is off by default."
{% endconfiguration_basic %}

Saving the options reloads the integration, which applies the failsafe settings.

## Migrating from YAML configuration

If you previously set up this integration with a `keba:` entry in {% term "`configuration.yaml`" %}, that entry is imported automatically the first time Home Assistant starts after the update, with its RFID tag and failsafe settings. The `refresh_interval` setting is no longer used. See [Data updates](#data-updates). The entities keep their entity IDs, history and statistics. A repair issue is created to remind you that the `keba:` YAML configuration is deprecated.

After the import, remove the `keba:` entry from {% term "`configuration.yaml`" %} and restart Home Assistant.

Only the `keba:` entry is deprecated. A notifier for the display is still set up in {% term "`configuration.yaml`" %}, under `notify:`, as described in [Notifications](#notifications). Keep that entry.

If the charging station could not be reached during that start, nothing is imported and a repair issue tells you so. The import is tried again each time Home Assistant restarts.

{% include integrations/actions.md %}

{% caution %}
Using these actions changes the state of your charging station. Use them with care.
{% endcaution %}

## Notifications

Some Keba chargers are equipped with an LED text display. The notification platform may be used to display text on this display. To enable this, add the following to your {% term "`configuration.yaml`" %} file:

### Configuration

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: keba
```

{% configuration %}
name:
  description: Setting the optional parameter `name` allows multiple notifiers to be created. The notifier will bind to the `notify.NOTIFIER_NAME` action.
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

Give the notifier a name, and use the `notify.NOTIFIER_NAME` action to show text on the charging station. A notifier without a name can only be reached through `notify.notify`, which is a shorthand for the first notify action Home Assistant can find. If you have another notifier, for example the mobile app, the text might be sent there and not to the charging station.

### Usage

The use of the notify action is [described here](/integrations/notify/).

The `message` part of the event payload is shown on the display. Scrolling is performed if needed. A maximum of 23 characters can be shown.

The optional `data` part may contain specifications of the message duration. `min_time` is the minimum time in seconds the text will be shown if another message is requested. `max_time` is the maximum time to display the message when nothing else is requested. By default, the message is shown a minimum of 2 seconds and a maximum of 10 seconds.

```yaml
message: "Welcome home"
data:
  min_time: 4
  max_time: 10
```

## Data updates

The integration {% term polling polls %} the charging station every 5 seconds.
After an action that changes the charging station, like **Authorize** or **Set energy**, it polls every 2 seconds for a short time, so the new state shows up sooner.

## Known limitations

- While the charging station is switched off or cannot be reached, Home Assistant keeps trying to set it up, and each attempt writes the error `Connection lost.` from `keba_kecontact` to the log. Reloading the integration writes that line once as well. It can be ignored.
- One charging station can be set up.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

If your {% term "`configuration.yaml`" %} still has a `keba:` entry, the charging station is imported again at the next restart. Remove that entry as well.

## Disclaimer

This software is not affiliated with or endorsed by Keba.
