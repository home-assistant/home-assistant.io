---
description: Instructions on how to set up Collection image in Home Assistant.
ha_release: 2026.9
ha_domain: collection_image
---

The **Collection image** {% term integration %} creates an [image entity](/integrations/image/) based on one or more [media source folders](/integrations/media_source) selected during integration setup. From the selected folders, a single image is randomly chosen and shown in the image entity.
This image entity can be used to display a dynamic picture in a frontend picture card, or as a dynamic view background.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Media:
  description: The media folders from which images will be chosen.
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## Example usage

When running the configuration flow, you are prompted to choose one or more media directories. The integration assumes you have already set up either a local media source or another integration providing a media source. In the pop-up media browser, go to the folder containing your desired images. To select a folder, at the top of the dialog, select the **Pick** option. To finish the configuration flow, select **Create**. For example, if you pick a folder called **Family Pictures**, this will create a new entity called `image.family_pictures_collection`. This entity can be used in one of two ways:

 - A card like a picture card can use the image entity directly. Create a new card on the frontend and in the entity browser, find your new `image` entity. Click it and select a picture card, and it will be placed on your dashboard, showing a random picture from the collection. Anytime you call the `shuffle` service targeting this entity, a new image will be chosen and automatically update the dashboard. You can even set the picture card with a tap action to shuffle on click, so a new image will be cycled anytime you click on the card (example):

```yaml
type: picture
image_entity: image.family_pictures_collection
tap_action:
  action: perform-action
  perform_action: collection_image.shuffle
  target:
    entity_id: image.family_pictures_collection
```  

 - Another option is using this image entity as a dashboard background. In this case you will not target the image entity directly, but pick its corresponding element in the media browser. In the view background options, click "Select from media" to launch the media browser again. In this case choose the top level "Image" folder, and inside this there will be an item called 'Family Pictures Collection'. This can also be dynamically shuffled based on any automation or UI button of your choice.

## Troubleshooting

{% details "Can't create an entity" %}

### Symptom

When trying to create a new entity, either you cannot find the media you want to show, or the submit button returns an error.

#### Resolution

The collection image requires that a source integration provides the images to display before you can set it up, or you have to add the files locally to your self hosted media. Visit the media browser before attempting to create the collection, and ensure the images you want to show are already visible in the media browser and can be selected without error. If everything works in the media browser, but you still cannot create images, please use the link at the bottom of this page to open a new issue for the integration, including [debug logs](/docs/configuration/troubleshooting/#debug-logs-and-diagnostics).

{% enddetails %}

{% details "Created entity is unknown, unavailable, or broken" %}

### Symptom

An image entity was created, but it is either unknown, unavailable, or shows a broken image icon.

#### Resolution

If an existing entity is no longer working, ensure that the original source media it was based on still exists and is accessible in the media browser. If the media was temporarily unavailable but has since been restored, you can use the `homeassistant.reload_config_entry` action to target the entity and cause it to reload and try to resolve the source media again.

If it still does not show properly, you can download diagnostics from the overflow menu for the entity from the helpers page, and use the link at the bottom of this page to open a new issue, including the diagnostic report.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
