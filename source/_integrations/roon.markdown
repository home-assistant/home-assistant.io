---
description: Instructions on how to integrate a RoonLabs multi room player into Home Assistant.
ha_release: 0.115
ha_domain: roon
---

The **Roon** {% term integration %} allows you to control [RoonLabs](https://roonlabs.com/) music players from Home Assistant.

This integration uses Roon Core, a Roon application that runs on a machine on your network. Via Roon Core, Home Assistant can control all the Roon music players on your network.

## Configuration

1. From the Home Assistant front-end, go to {% my integrations title="**Settings** > **Devices & services**" %}. Select the **Roon** integration. Then, select **Configure**.
2. Home Assistant will then try to find your Roon Core - if it is successful it will display `Authorize HomeAssistant in Roon`. Select **Submit** and skip to step 4.
3. If your Roon Core is not automatically found, enter the `Hostname` or `IP address` for the Roon Core machine when requested and select **Submit**.
4. Home Assistant will then contact your Roon Core and ask to be authorized. You will need to enable this extension in the Room Application. Go to **Settings** and then **Extensions**. There, you will see an entry for Home Assistant with a button next to it. Select **Enable**.
5. Roon core will then provide Home Assistant with the details of your media players.
6. In Home Assistant you can then pick an area for each of your music players, and add them to Home Assistant.

## Playing media

The [`media_player.play_media`](/actions/media_player.play_media/) action plays media on a Roon player. Roon uses a path based on the Roon browser hierarchy to specify which media to play. You can find this by using the media browser, or by following the examples below. If Roon can't follow the path, you will find an error in the log that shows which part of the path Roon could not follow, and the possibilities at that point.

Target the media player you want to control, then provide the following data:

- `media_content_id` (required): A path to specify the media you want to play. See the examples below.
- `media_content_type` (required): Only `music` is supported.

For example, to play the album Harvest by Neil Young, set `media_content_id` to `Library/Artists/Neil Young/Harvest`. To play BBC Radio 4, set `media_content_id` to `My Live Radio/BBC Radio 4`.

If a name in the path contains a slash (`/`), put that part of the path in double quotes, so that the slash isn't taken as a separator. For example, to play the album Rock the Rebel/Metal the Devil by Volbeat, set `media_content_id` to `Library/Artists/Volbeat/"Rock the Rebel/Metal the Devil"`.

In YAML, put the whole value in single quotes, so that the double quotes stay part of the path:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room
data:
  media_content_type: music
  media_content_id: 'Library/Artists/Volbeat/"Rock the Rebel/Metal the Devil"'
```

{% include integrations/actions.md %}

## Roon endpoint volume control via Home Assistant

For media players that are not fully integrated into roon, it is possible to use Home Assistant to implement a volume control action. This allows the native Roon apps to change the volume of an endpoint via automation in Home Assistant.

For example if you have an amplifier where the volume can be controlled by Home Assistant (perhaps via an integration, or using an IR Blaster) you can have the roon apps use these to change volume.

### Configuration in Roon

The first step is to tell Roon to use Home Assistant to make volume changes. You do this in the roon app. First select the zone you wish to control; click on the cog item to enter Zone Setup, and then select Device Setup.

![Roon volume options](/images/integrations/roon/roon_volume_options.png)

One of the options shown is Volume Control. Alongside the normal roon options (such as DSP Volume) you will see a series of options called Home Assistant: *Zone Name*. Choose the option that matches the zone you are configuring.

The Roon volume control will now show plus and minus buttons rather than a volume control slider.

### Automation in Home Assistant

Selecting the plus and minus buttons in Roon now triggers an automation, through the volume control entity that matches the media player in Home Assistant.

In that automation, use Home Assistant actions to send `volume_up` and `volume_down`, as in the [automation that changes the amplifier volume from Roon](#automation-changing-the-amplifier-volume-from-roon).

## RoonLabs music player automation examples

Use the Roon volume control entities to control devices that Roon can't control directly. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Changing the amplifier volume from Roon

Turn the volume of an amplifier up or down with an IR blaster when you select the plus or minus button of the **Study** zone in Roon. This needs the volume control set up in Roon, as described in [Configuration in Roon](#configuration-in-roon).

- **Trigger**: State changed
  - **Entity**: Study roon volume (`event.study_roon_volume`)
  - **From**: Is not Unknown and Unavailable
- **Action**: Choose
  - **Option 1**: State, which checks if the **Event type** attribute of Study roon volume is `volume_up`, then Send remote command, with the target IR blaster (`remote.ir_blaster`), **Device** `amplifier`, and **Command** `volume_up`
  - **Option 2**: State, which checks if the **Event type** attribute of Study roon volume is `volume_down`, then Send remote command, with the target IR blaster (`remote.ir_blaster`), **Device** `amplifier`, and **Command** `volume_down`
- **Mode**: Queued

{% details "YAML example for changing the amplifier volume from Roon" %}

Replace the entity IDs with the ones of your Roon volume control entity and IR blaster, and `amplifier` and the commands with the ones your IR blaster has learned.

{% example %}
automation: |
  alias: "Roon study volume"
  mode: queued
  triggers:
    - trigger: state
      entity_id: event.study_roon_volume
      not_from:
        - "unknown"
        - "unavailable"
  actions:
    - choose:
        - conditions:
            - condition: state
              entity_id: event.study_roon_volume
              attribute: event_type
              state: "volume_up"
          sequence:
            - action: remote.send_command
              target:
                entity_id: remote.ir_blaster
              data:
                device: amplifier
                command: volume_up
        - conditions:
            - condition: state
              entity_id: event.study_roon_volume
              attribute: event_type
              state: "volume_down"
          sequence:
            - action: remote.send_command
              target:
                entity_id: remote.ir_blaster
              data:
                device: amplifier
                command: volume_down
{% endexample %}

{% enddetails %}
