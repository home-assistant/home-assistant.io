---
title: "Select previous"
action: collection_image.select_previous
domain: collection_image
description: "Update the image entity to the previous image from the configured media."
---

Use this action to select the previous image from the configured media for an Image Collection entity.

{% include actions/ui_header.md %}

To update the image from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select your Image Collection helper's image entity.
6. From the actions shown for that target, under **Image Collection**, select **Select previous**.
7. Select **Save**.

### Options in the UI

{% options_ui %}
Wrap:
  description: When true and the first image is selected, the action wraps around to the last image. If false, the first image remains selected.
  default: false
{% endoptions_ui %}


{% include actions/yaml_header.md %}

In YAML, refer to this action as `collection_image.select_previous`. A basic example looks like this:

{% example %}
action: |
  action: collection_image.select_previous
  target:
    entity_id: image.my_photos
{% endexample %}

### Options in YAML

{% options_yaml %}
wrap:
  description: When true and the first image is selected, the action wraps around to the last image. If false, the first image remains selected.
  required: false
  default: false
  type: boolean
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Image Collection entity" example="image.my_photos" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}
