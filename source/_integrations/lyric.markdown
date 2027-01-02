---
description: How to integrate the Honeywell Lyric integration into Home Assistant.
ha_release: 2021.3
ha_domain: lyric
---

The **Honeywell Lyric** {% term integration %} connects your [Honeywell Home](https://www.honeywellhome.com/) smart thermostats to Home Assistant.

It works with the thermostats you control with the Resideo app (formerly the Honeywell Home app): the Round and the T-Series, such as the T5, T6, T9, and T10.
Resideo makes these thermostats and sells them under the Honeywell Home name. Lyric is the name it uses for the online service they connect to.

With this integration, you can change the temperature and mode of your thermostat from Home Assistant, follow its temperature and humidity readings, and use it in automations.
For example, you can keep the current temperature for a few more hours when you stay up late.

## Setup

To set up this integration, you first **must** set up a developer account with Honeywell using the same email address as your Resideo account:

1. Go to the [developer site](https://developer.honeywellhome.com) and register with an account.
2. Next, create a [new app](https://developer.honeywellhome.com/user/me/apps/add) via the `My Apps` section.
   1. App Name: You can use any name here, but it must not contain special characters.
   2. Callback URL: `https://my.home-assistant.io/redirect/oauth`
   3. The app will be approved automatically. To view the **Consumer Key** and **Consumer Secret** values, select the name of the app. Copy the values, you will need them later.

{% details "I have manually disabled My Home Assistant" %}

If you don't have [My Home Assistant](/integrations/my) on your installation,
you can use `<HOME_ASSISTANT_URL>/auth/external/callback` as the redirect URI
instead.

The `<HOME_ASSISTANT_URL>` must be the same as used during the configuration/
authentication process.

Internal examples: `http://192.168.0.2:8123/auth/external/callback`, `http://homeassistant.local:8123/auth/external/callback`." 

{% enddetails %}

You can then add the integration in Home Assistant.

{% include integrations/config_flow.md %}

The integration setup will ask for the **Client ID** and **Client Secret**. These correspond to the **Consumer Key** and **Consumer Secret** values from the app you created on the Honeywell developer site. See [Application Credentials](/integrations/application_credentials) for more details.

{% important %}
During setup, you will be redirected to Honeywell to sign in. Use your regular Resideo/Honeywell Home account here, not the developer account you created on the developer site. These are two separate accounts, even if they share the same email address.
{% endimportant %}

To add a second Resideo account, add the **Honeywell Lyric** integration again and sign in with the other account. You can reuse your existing [Application Credentials](/integrations/application_credentials), or add another set if you use a separate developer app. Adding two accounts that share access to the same thermostat is not supported.

## Binary sensors

This integration provides the following binary sensor:

- **Device pairing enabled**
  - **Description**: Indicates whether the thermostat is in pairing mode and can accept new room sensor accessories.

## Selects

- **Room priority**
  - **Description**: Controls which room sensor the thermostat uses for its temperature reading.
  - **Options**: **Follow me**, and the name of each paired room sensor (such as "Bedroom" or "Office").
  - **Available for**: T9 and T10 thermostats with at least one paired room sensor.

## Sensors

This integration provides the following sensors:

- **Indoor temperature**
  - **Description**: The temperature reported by the thermostat.

- **Indoor humidity**
  - **Description**: The humidity reported by the thermostat.

- **Outdoor temperature**
  - **Description**: The outdoor temperature reported by Lyric.

- **Outdoor humidity**
  - **Description**: The outdoor humidity reported by Lyric.

- **Next period time**
  - **Description**: The next time the thermostat switches to another setpoint.

- **Setpoint status**
  - **Description**: A description of the thermostat's current setpoint, such as _Following Schedule_, _Held Permanently_, or _Held until_ a given time.

- **Schedule status**
  - **Description**: The thermostat's current schedule status, such as _Resume_.

An extra set of sensors is created for each room sensor accessory paired with a thermostat:

- **Room temperature**
  - **Description**: The temperature reported by the room sensor accessory.

- **Room humidity**
  - **Description**: The humidity reported by the room sensor accessory.

- **Room average temperature**
  - **Description**: The average temperature measured in that room.

## Switches

- **Emergency heat**
  - **Description**: Turns emergency heat on or off. While it's on, the thermostat's climate entity shows its mode as **Heat**. Turning it off sets the thermostat back to **Heat**.
  - **Available for**: Thermostats that offer emergency heat as a mode, usually ones controlling a heat pump with backup heat.

## Times

- **Hold until**
  - **Description**: The time when the thermostat goes back to its schedule. Set a time to keep the current target temperature until then. If that time has already passed today, the hold lasts until the same time tomorrow. While the thermostat isn't holding until a set time, the state is unknown.
  - **Available for**: T-Series thermostats, such as the T6 and T9. The Lyric Round doesn't support holds.
  - **Remarks**: The time has to match the steps your thermostat works in, usually 10 or 15 minutes. Home Assistant sends the hour as soon as you move on to the minutes, so make sure you enter the full time. To end the hold early, set the preset of the thermostat to **NoHold**.

{% include integrations/actions.md %}

## Honeywell Lyric automation examples

Use a hold time to keep your home comfortable when your day doesn't match the thermostat's schedule.
Here is an idea to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Keep the living room warm during a movie

If you start a movie in the evening, keep the current temperature for 3 hours, so the schedule doesn't lower it halfway through.
This example is for T-Series thermostats, such as the T5, T6, T9, and T10.

- **Trigger**: Media player started playing
  - **Target**: Living room TV
- **Condition**: Time is after 20:00
- **Action**: Set hold time
  - **Target**: Living room thermostat
  - **Time period**: `03:00:00`

{% details "YAML example for keeping the living room warm during a movie" %}

{% example %}
automation: |
  alias: "Keep the living room warm during a movie"
  triggers:
    - trigger: media_player.started_playing
      target:
        entity_id: media_player.living_room_tv
  conditions:
    - condition: time
      after: "20:00:00"
  actions:
    - action: lyric.set_hold_time
      target:
        entity_id: climate.living_room
      data:
        time_period: "03:00:00"
{% endexample %}

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

Removing the integration doesn't remove the app you created on the Honeywell developer site.
It stays in your developer account, under **My Apps** on the [developer site](https://developer.honeywellhome.com). You can leave it there, and use its **Consumer Key** and **Consumer Secret** again if you set up the integration later.
