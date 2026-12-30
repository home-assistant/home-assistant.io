---
description: Instructions on how to get started with tags in Home Assistant
ha_release: 0.115
ha_domain: tag
---

<p class='img'>
<img src="/images/blog/2020-09-15-home-assistant-tags/tag-reader.jpg" alt="Tag Reader for Home Assistant">
<a href="https://github.com/adonno/tagreader">Tag Reader for Home Assistant</a>
</p>

Home Assistant allows using tags to automate anything. Home Assistant is compatible with any type of tag. Our mobile apps work out of the box with NFC tags, but anything that can read IDs from something can be used.

To make tags accessible to anyone in your house hold, there is also a [standalone tag reader](https://github.com/adonno/tagreader) available that works with Home Assistant.

## Writing your first tag

The easiest way to get started with tags is to use NFC tags ([stickers](https://www.amazon.com/dp/B07N38MMTT), [cards](https://www.amazon.com/dp/B074M9J5L3)) with the official Home Assistant mobile apps. Once you have written a card, hover it with your phone to scan it.

<lite-youtube videoid="Xc120lClUgA" videotitle="Writing a tag (iOS)" posterquality="hqdefault"></lite-youtube>

{% important %}
Only iPhone XS, XR and iPhone 11 or later support background NFC tag reading.
{% endimportant %}

<lite-youtube videoid="xE7wm1bxRLs" videotitle="Writing a tag (Android)" posterquality="hqdefault"></lite-youtube>

## Managing tags

Home Assistant has a dedicated panel that allows you to manage your tags. You can add names, automate or delete them. If you open the tag dashboard from the mobile app, you can also write them directly to a tag.

![Tag user interface in Home Assistant](/images/blog/2020-09-15-home-assistant-tags/tag-ui.gif)

### Deleting tags

To delete a tag:

1. Go to {% my tags title="**Settings** > **Tags**" %}.
2. Select the tag you want to delete.
3. In the dialog, select **Delete**, then confirm.

To delete several tags at once:

1. Go to {% my tags title="**Settings** > **Tags**" %}.
2. Select the {% icon "mdi:format-list-checks" %} **Enter selection mode** button.
3. Select the tags you want to delete.
4. In the bar at the top of the list, select **Delete**, then confirm.
   - Result: The selected tags are permanently deleted.
   - If some tags can't be deleted, a dialog tells you. The other tags are still deleted. For details, check the system logs.

## Entities

Every card automatically creates an `tag` entity. This is useful for automations or for displaying on dashboards to see when the card was last scanned.

State shows the time when the card was last scanned in datetime string format. For example, `2013-09-17T07:32:51.095+00:00`

### Attributes

- **Tag ID**: identification as set during creation of the tag.
- **Last scanned by device ID**: Which device did scan the tag last time, useful in automations for doing different things depending on which device scanned the tag.

{% include integrations/triggers.md %}

## Printing tags

NFC tags come in many different shapes and formats. [NFC Stickers](https://www.amazon.com/dp/B07N38MMTT) are great to make existing objects scannable, like books or photos. But another fun use case is to get printable NFC cards. The great thing about these cards is that they are very accessible. Kids as young as 1 year old will be able to use it.

To get started with printing cards, you need the following hardware:

- [Canon TS702a Inkjet Printer](https://www.amazon.com/TS702a-Compact-Connected-Inkjet-Printer/dp/B09TG8F4YS/)
- [Compatible card printing tray](https://www.amazon.com/dp/B07T28MXMK)
- [Printable NFC cards](https://www.amazon.com/dp/B072FK4RZD)

The seller of above tray + cards also made an [ID card printing app](https://brainstormidsupply.com/try-id-maker/) available to prepare printable PDFs. It runs fully in your browser and no data is sent to their server. If you've used above equipment, pick Canon MP tray as what you're printing on.

Happy printing!

![NFC Cards](/images/blog/2020-09-15-home-assistant-tags/cards.jpg)

## Tag scanned events

When a tag is scanned, the `tag_scanned` event is fired. This event contains the values:

| Value | Description |
| - | - |
| `tag_id` | Identifier of the tag. Use this to decide what to do.
| `name` | Name of the tag. The name is not unique. Multiple tags can have the same name.
| `device_id` | Device registry identifier of the device that scanned the tag. Use this to decide where to do it.

## Tags automation examples

Use your tags to start something in your home with a scan. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Building an RFID jukebox

One of the most fun applications of tags is to pick music in your living room. Play an album or playlist on the media player next to the scanner when you scan a tag. The variables in this automation map each scanner to a media player, and each tag to an album or playlist.

Because templates choose the media player and the media, the automation editor cannot show these as separate steps. Paste the YAML example to create this automation.

{% details "YAML example for an RFID jukebox" %}

Replace `0e19cd3cf2b311ea88f469a7512c307d` with the device ID of your scanner, `media_player.spotify_balloob` with the entity ID of your media player, and the tag IDs and Spotify IDs with your own. To find your scanner's device ID, open {% my tools_events title="**Settings** > **Tools** > **Events**" %}, select **Listen to events** and subscribe to `tag_scanned`.
Then scan a tag on the reader and note down the `device_id` from the `data` section.

{% example %}
automation: |
  alias: "Handle tag scan"
  # Hide warnings when triggered while in delay
  max_exceeded: silent
  variables:
    # Map scanner device ID to media player entity ID
    media_players:
      0e19cd3cf2b311ea88f469a7512c307d: media_player.spotify_balloob
    # Map tag ID to content
    tags:
      A7-6B-90-5F:
        media_content_id: "spotify:album:0h2knr6qpiAq0tV5ri5JMF"
        media_content_type: album
      04-B1-C6-62-2F-64-80:
        media_content_id: "spotify:playlist:0OtWh3u6fZrBJTQtVBQWge"
        media_content_type: playlist
  triggers:
    - trigger: event
      event_type: tag_scanned
  conditions:
    # Test that we support this device and tag
    - "{{ trigger.event.data.tag_id in tags }}"
    - "{{ trigger.event.data.device_id in media_players }}"
  actions:
    - variables:
        media_player_entity_id: >
          {{ media_players[trigger.event.data.device_id] }}
        media_content_id: >
          {{ tags[trigger.event.data.tag_id].media_content_id }}
        media_content_type: >
          {{ tags[trigger.event.data.tag_id].media_content_type }}
    - action: media_player.play_media
      target:
        entity_id: "{{ media_player_entity_id }}"
      data:
        media_content_id: "{{ media_content_id }}"
        media_content_type: "{{ media_content_type }}"
    # Wait before allowing the next scan
    - delay:
        seconds: 2
{% endexample %}

{% enddetails %}
