---
description: Set up the Image Collection helper and browse the images in your collections in Home Assistant.
ha_release: 2026.9
ha_domain: collection_image
---

The **Image Collection** {% term helper %} creates an [image entity](/integrations/image/) that shows one image at a time from the images or [media folders](/integrations/media_source/) you select.
You can display the current image on a picture card or use it as a dashboard view background.
Use the **Shuffle** action to show a random image from the collection.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: The name of the image entity and its folder in **Collections**.
Media:
  description: The images or folders to include in your collection.
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## Using a collection on a picture card

When you set up the helper, select the images or folders you want to include from your media sources.
To include a folder, open it in the media browser and select **Pick**.

On your dashboard, add a [picture card](/dashboards/picture/) and select the helper's image entity.
To show a random image when you tap the card, set its tap action to **Image Collection: Shuffle** and select that entity as the target.

The following example uses `image.family_pictures_collection`.
Replace it with your own image entity ID.

```yaml
type: picture
image_entity: image.family_pictures_collection
tap_action:
  action: perform-action
  perform_action: collection_image.shuffle
  target:
    entity_id: image.family_pictures_collection
```  

## Browsing images in a collection

In the media browser, select **Collections**, then open a collection to see its images.
Each collection appears as a folder with the name you gave the helper.

When you choose a dashboard view background, select **select from media** and choose what to display:

- To keep the same picture, open **Collections**, open your collection, and select an image.
- To follow the helper's current image, open **Image** and select the helper's image entity.
  The background changes when you shuffle the collection or select another image for the entity.

## Image Collection automation examples

Use automations to control which image your image entity shows. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Rotate through the most recent camera snapshots

Show the 3 most recent snapshots from a camera, changing every 20 seconds. At the start of every minute, the automation shows the newest snapshot. At 20 and 40 seconds past the minute, it steps back to the previous snapshot. This example assumes your camera saves snapshots to a media folder with file names that sort by time, so the last image in the folder is the newest one.

- **Trigger**: Time pattern: seconds `0`
  - **Trigger ID**: newest
- **Trigger**: Time pattern: seconds `20`
- **Trigger**: Time pattern: seconds `40`
- **Action**: If-then
  - **If**: Triggered by newest
  - **Then**: Select last
    - **Target**: Camera snapshots (`image.camera_snapshots_collection`)
  - **Else**: Select previous
    - **Target**: Camera snapshots (`image.camera_snapshots_collection`)

{% details "YAML example for rotating through recent camera snapshots" %}

Replace `image.camera_snapshots_collection` with the entity ID of your own image entity.

{% example %}
automation: |
  alias: "Rotate through recent camera snapshots"
  triggers:
    - trigger: time_pattern
      seconds: 0
      id: "newest"
    - trigger: time_pattern
      seconds: 20
    - trigger: time_pattern
      seconds: 40
  actions:
    - if:
        - condition: trigger
          id: "newest"
      then:
        - action: collection_image.select_last
          target:
            entity_id: image.camera_snapshots_collection
      else:
        - action: collection_image.select_previous
          target:
            entity_id: image.camera_snapshots_collection
{% endexample %}

{% enddetails %}

### Automation: Show a sun or moon background

Change your dashboard background between day and night. At sunrise, the automation shows a picture of the sun. At sunset, it shows a picture of the moon. Use the image entity as your view background to see the change on your dashboard. This example uses pictures stored in a **backgrounds** folder in your [local media](/integrations/media_source/#local-media).

- **Trigger**: Sun: sunrise
  - **Trigger ID**: sunrise
- **Trigger**: Sun: sunset
- **Action**: If-then
  - **If**: Triggered by sunrise
  - **Then**: Select image
    - **Target**: Background (`image.background_collection`)
    - **Image**: Select `sun.jpg` from the `backgrounds` folder in the media browser
  - **Else**: Select image
    - **Target**: Background (`image.background_collection`)
    - **Image**: Select `moon.jpg` from the `backgrounds` folder in the media browser

{% details "YAML example for showing a sun or moon background" %}

Replace `image.background_collection` with the entity ID of your own image entity, and the `media_content_id` values with the paths to your own pictures.

{% example %}
automation: |
  alias: "Show a sun or moon background"
  triggers:
    - trigger: sun
      event: sunrise
      id: "sunrise"
    - trigger: sun
      event: sunset
  actions:
    - if:
        - condition: trigger
          id: "sunrise"
      then:
        - action: collection_image.select_image
          target:
            entity_id: image.background_collection
          data:
            image:
              media_content_id: "media-source://media_source/local/backgrounds/sun.jpg"
              media_content_type: "image/jpeg"
      else:
        - action: collection_image.select_image
          target:
            entity_id: image.background_collection
          data:
            image:
              media_content_id: "media-source://media_source/local/backgrounds/moon.jpg"
              media_content_type: "image/jpeg"
{% endexample %}

{% enddetails %}

## Troubleshooting

{% details "Can't create an entity" %}

### Symptom

When trying to create a new entity, either you cannot find the media you want to show, or the submit button returns an error.

#### Resolution

Before you set up the helper, add your images to local media or connect a media source that provides them.
Visit the media browser before attempting to create the collection, and ensure the images you want to show are already visible in the media browser and can be selected without error. If everything works in the media browser, but you still cannot create images, please use the link at the bottom of this page to open a new issue for the integration, including [debug logs](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics).

{% enddetails %}

{% details "Created entity is unknown, unavailable, or broken" %}

### Symptom

An image entity was created, but it is either unknown, unavailable, or shows a broken image icon.

#### Resolution

If the media was temporarily unavailable but has since been restored, use the [`homeassistant.reload_config_entry`](/integrations/homeassistant/#action-reload-config-entry) action with the helper's configuration entry ID to reload it and try to resolve the source media again.

If it still does not show properly, you can download diagnostics from the overflow menu for the entity from the helpers page, and use the link at the bottom of this page to open a new issue, including the diagnostic report.

{% enddetails %}

## Removing the helper

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}.
2. Next to the **Image Collection** helper you want to remove, select the three dots menu {% icon "mdi:dots-vertical" %}.
3. Select **Delete** and confirm.
