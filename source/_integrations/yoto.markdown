---
description: Instructions on how to integrate Yoto players with Home Assistant.
ha_release: 2026.6
ha_domain: yoto
---

The **Yoto** {% term integration %} lets you control your [Yoto](https://yotoplay.com) audio players from Home Assistant. You can play and pause cards, change the volume, skip tracks, seek within a track, see what is currently playing, and browse your card library to start a specific card, chapter, or track. You can also monitor each player's battery level, what content source it is playing from, and its current day or night mode.

The integration talks to the official Yoto cloud over OAuth2 and receives playback updates over MQTT, so changes that happen on a player, including when it goes online or offline, show up in Home Assistant almost immediately.

With your players connected, you can fold them into your everyday routines. For example, you can start a calming card at bedtime or pause playback automatically when everyone leaves the house. You can also get a notification when a player's battery is running low.

## Supported devices

The following Yoto players are known to be supported:

- Yoto Player (2nd gen)
- Yoto Player (3rd gen)
- Yoto Player (4th gen)
- Yoto Mini
- Yoto Mini (4th gen)

## Prerequisites

To use the integration, you need a Yoto account with at least one player linked in the Yoto app.

{% include integrations/config_flow.md %}

During setup, Home Assistant opens the Yoto authorization page so you can grant access. After you approve, Home Assistant creates one {% term device %} for every Yoto player in your family, each with its media player, sensors, and other {% term entity entities %}.

## Supported functionality

### Media player

The integration provides one media player entity per Yoto player. Each entity supports:

- Play, pause, and stop
- Skip to the previous or next track
- Seek to a position within the current track
- Set the volume directly, or step up and down in the 16 hardware steps the player uses
- Show the currently playing track title, the card title and author, and the card cover art as media artwork
- Browse your Yoto card library and start playback of a card, chapter, or track

Yoto players cannot be powered on or woken remotely. While a player is offline, its media player, sensors, and binary sensors show as unavailable. The day and night mode settings and alarms stay available, because they come from the Yoto cloud rather than the player.

To browse your Yoto card library, open the {% term "more info dialog" %} of the Yoto player and select the browse media button. From there, you can select a card, chapter, or track to start playback.

To start playback from a script or automation, call the [`media_player.play_media`](/integrations/media_player/#action-media_playerplay_media) action with `media_content_type: music` and a `yoto://` URI:

- `yoto://card/<card_id>` plays the card, honoring its own resume setting.
- `yoto://card/<card_id>/<chapter_key>` plays the chapter from its first track.
- `yoto://card/<card_id>/<chapter_key>/<track_key>` plays the track from the start.

The URI is case-sensitive. When picking a card in the media browser, the corresponding URI is the value passed to `media_content_id`.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.yoto_player
data:
  media_content_type: "music"
  media_content_id: "yoto://card/abc123/01/02"
```

### Time

Set when each mode starts, and change the time of each alarm set up in the Yoto app:

- **Day mode start**: The time the player switches to day mode.
- **Night mode start**: The time the player switches to night mode.
- **Alarm _N_ time**: The time configured for alarm _N_ on the player (created for each alarm set up in the Yoto app).

### Numbers

Set the display brightness and volume limit for each mode:

- **Day mode brightness**: The display brightness in day mode, from 0% to 100%. Unavailable while day mode uses automatic brightness.
- **Night mode brightness**: The display brightness in night mode, from 0% to 100%. Unavailable while night mode uses automatic brightness.
- **Day mode maximum volume**: The highest volume the player can reach in day mode, from 0 to 16.
- **Night mode maximum volume**: The highest volume the player can reach in night mode, from 0 to 16.

### Selects

Set the player's ambient light color for each mode, picked from a fixed palette. Available on players with an ambient light:

- **Day mode color**: The ambient light color in day mode.
- **Night mode color**: The ambient light color in night mode.

### Switches

Turn the following player settings and alarms on or off:

- **Bluetooth pairing**: Enables Bluetooth so you can pair an audio device.
- **Maximum headphone volume**: Limits the volume when headphones are connected.
- **Day mode automatic brightness**: Automatically adjusts the display brightness in day mode (only available on players with a light sensor). Turning this off sets the brightness to 100%.
- **Night mode automatic brightness**: Automatically adjusts the display brightness in night mode (only available on players with a light sensor). Turning this off sets the brightness to 100%.
- **Alarm _N_**: Turns alarm _N_ on or off (created for each alarm set up in the Yoto app).

### Binary sensors

Each Yoto player also provides several binary sensors:

- **Charging**: whether the player's battery is charging.
- **Headphones**: whether headphones are connected to the player.
- **Bluetooth audio**: whether a Bluetooth audio device is connected to the player.

### Sensors

Each Yoto player also provides several sensors:

- **Battery**: the player's battery charge.
- **Content source**: what the player is playing from, such as a physical card, the app, or streaming content.
- **Day mode**: the player's current mode (day or night).
- **Sleep timer**: when the running sleep timer stops playback. Shows **Unknown** when no timer is running.

{% include integrations/actions.md %}

## Yoto automation examples

Use your Yoto players together with the rest of your home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Playing a card from a bedside button

Pair a wireless button with a player so a card starts on demand, for example a bedtime story at the press of a button by the bed. The exact trigger depends on your button. This example uses a button that exposes an event entity.

- **Trigger**: State changed
  - **Entity**: Bedside button (`event.bedside_button`)
  - **From**: Is not Unknown and Unavailable
- **Action**: Play specified media
  - **Target**: Your Yoto player (`media_player.yoto_player`)
  - **Media**: The card `yoto://card/abc123`

{% details "YAML example for playing a card from a bedside button" %}

Replace the entity IDs with the ones of your button and Yoto player. Replace `abc123` with the ID of a card from your own library: browse your library in the media browser and copy the `media_content_id` of the card you want.

{% example %}
automation: |
  alias: "Play the bedtime card from the bedside button"
  triggers:
    - trigger: state
      entity_id: event.bedside_button
      not_from:
        - "unknown"
        - "unavailable"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.yoto_player
      data:
        media_content_type: "music"
        media_content_id: "yoto://card/abc123"
{% endexample %}

{% enddetails %}

### Automation: Stopping playback after 30 minutes in the evening

When a player starts playing in the evening, this automation sets a sleep timer so the story stops on its own after 30 minutes.

- **Trigger**: State changed
  - **Entity**: Your Yoto player (`media_player.yoto_player`)
  - **To**: Playing
- **Condition**: Time
  - **After**: `19:00`
- **Action**: Set sleep timer
  - **Target**: Your Yoto player (`media_player.yoto_player`)
  - **Mode**: Duration
  - **Duration**: `00:30:00`

{% details "YAML example for stopping playback after 30 minutes in the evening" %}

Replace the entity ID with the one of your Yoto player.

{% example %}
automation: |
  alias: "Yoto sleep timer in the evening"
  triggers:
    - trigger: state
      entity_id: media_player.yoto_player
      to: "playing"
  conditions:
    - condition: time
      after: "19:00:00"
  actions:
    - action: yoto.set_sleep_timer
      target:
        entity_id: media_player.yoto_player
      data:
        duration:
          minutes: 30
{% endexample %}

{% enddetails %}

### Automation: Setting a later wake-up time on weekends

Each player has a **Day mode start** time entity that controls when it switches to day mode. Change that time so the player lights up later on weekends: just after midnight, set the day mode start to 8:00 AM on Saturday and Sunday, and back to 7:00 AM on the other days.

- **Trigger**: Time
  - **At time**: `00:01`
- **Action**: If-then
  - **If**: Time, with **Days of the week** Saturday and Sunday
  - **Then**: Set time, with the target Your Yoto player Day mode start (`time.yoto_player_day_mode_start`) and **Time** `08:00`
  - **Else**: Set time, with the target Your Yoto player Day mode start (`time.yoto_player_day_mode_start`) and **Time** `07:00`

{% details "YAML example for setting a later wake-up time on weekends" %}

Replace the entity ID with the one of the Day mode start entity of your Yoto player.

{% example %}
automation: |
  alias: "Later wake-up on weekends"
  triggers:
    - trigger: time
      at: "00:01:00"
  actions:
    - if:
        - condition: time
          weekday:
            - sat
            - sun
      then:
        - action: time.set_value
          target:
            entity_id: time.yoto_player_day_mode_start
          data:
            time: "08:00:00"
      else:
        - action: time.set_value
          target:
            entity_id: time.yoto_player_day_mode_start
          data:
            time: "07:00:00"
{% endexample %}

{% enddetails %}

### Automation: Notifying when the battery is low

Send a notification when the battery of a player drops below 20%.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Your Yoto player Battery (`sensor.yoto_player_battery`)
  - **Below**: `20`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `The Yoto player battery is below 20%.`

{% details "YAML example for a notification when the battery is low" %}

Replace the entity IDs with the ones of your Yoto player Battery sensor and notification device.

{% example %}
automation: |
  alias: "Notify when the Yoto battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.yoto_player_battery
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Yoto player battery is below 20%."
{% endexample %}

{% enddetails %}

## Data updates

The integration updates each Yoto player's data in three ways:

- Media player and playback state are pushed live over MQTT, so play, pause, volume, and track changes appear in Home Assistant right away. A player going online or offline is pushed the same way, so its media player, sensors, and binary sensors switch to available or unavailable instantly.
- Sensor values are refreshed every minute, when the integration requests a status snapshot from each player.
- Configuration, such as the day and night mode settings and player alarms, is refreshed from the Yoto cloud through {% term polling %} every 5 minutes. This is also when newly linked players and alarms added or removed in the Yoto app are synced.

## Known limitations

- Yoto players cannot be powered on or off from Home Assistant.
- Alarms must be created or deleted in the Yoto app. Alarm repeat days, sound, and volume cannot be changed from Home Assistant, and Home Assistant does not display each alarm's repeat days or sound.
- Because the Yoto API does not assign permanent IDs to alarms, Home Assistant maps them to **Alarm 1**, **Alarm 2**, and so on ordered by repeat days, sound, and volume. Changing an alarm's wake-up time does not swap slots unless two alarms share identical repeat days, sound, and volume, while adding or deleting an alarm or changing its repeat days, sound, or volume in the Yoto app can renumber slots.
- Alarm additions or deletions made in the Yoto app sync on the 5-minute poll, or immediately when you interact with an alarm in Home Assistant.

## Troubleshooting

### The media player and sensors show as unavailable

To save battery, a Yoto player turns itself off after a period of inactivity. While it is off, it disconnects from the Yoto cloud, so its media player, sensors, and binary sensors show as unavailable in Home Assistant. The day and night mode settings and alarms stay available. To bring the rest back, wake the player by pressing a button on it or inserting a card, or plug it into power to keep it awake.

### Home Assistant asks you to sign in again

Access to your Yoto account can expire or be revoked, for example if you change your Yoto password. When that happens, Home Assistant starts a reauthentication flow and shows a notification. Follow the prompts to sign in again and restore the connection.

### Playback controls do not respond

Yoto players cannot be powered on remotely, so playback actions have no effect while a player is off or disconnected. Wake the player by pressing a button on it or inserting a card, then try again.

## Development and testing with your own client ID

Only follow these steps if you need to use your own OAuth application, like when you are developing or testing the integration.

{% details "Set up your own client ID" icon="mdi:account-key" %}

To set up the integration with your own development credentials, create a **Confidential Client** application in the [Yoto developer dashboard](https://dashboard.yoto.dev/) with the following settings:

1. Under **Allowed Callback URLs**, enter `https://my.home-assistant.io/redirect/oauth`.
2. Under **Scopes**, select:
   - `offline_access`
   - `family:view`
   - `family:devices:view`
   - `family:devices:control`
   - `family:devices:manage`
   - `family:library:view`
   - `user:content:view`
   - `user:icons:manage`
3. Copy the **Client ID** and **Client secret**, and add them as [Application Credentials](/integrations/application_credentials/) before starting the integration setup.

For more details, see the [Yoto Developers documentation](https://yoto.dev/get-started/start-here/).

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

After removing the integration, you can also delete the developer application you created on the Yoto developer portal if you no longer need it.
