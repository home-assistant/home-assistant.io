---
title: "Deactivate virtual input"
action: axis.deactivate_virtual_input
domain: axis
description: "Deactivates a virtual input on an Axis device."
related_actions:
  - axis.activate_virtual_input
---

Use this action to deactivate a virtual input on an Axis device. Action rules on the device that use the virtual input as a condition or trigger respond to the change, for example by stopping a recording or resetting an output port.

{% include actions/ui_header.md %}

To deactivate a virtual input from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Axis: Deactivate virtual input**.
6. Select the **Device** and enter the number of the **Virtual input**.
7. Select **Save**.

### Options in the UI

{% options_ui %}
Device:
  description: The Axis device to deactivate the virtual input on.
  required: true
Virtual input:
  description: Number of the virtual input, from 1 to 64.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `axis.deactivate_virtual_input`. A basic example looks like this:

{% example %}
action: |
  action: axis.deactivate_virtual_input
  data:
    device_id: 0123456789abcdef0123456789abcdef
    port: 1
{% endexample %}

This deactivates virtual input 1 on the selected Axis device.

### Options in YAML

{% options_yaml %}
device_id:
  description: >
    The Axis device to deactivate the virtual input on.
  required: true
  type: string
port:
  description: >
    Number of the virtual input, from 1 to 64.
  required: true
  type: integer
{% endoptions_yaml %}

## Good to know

- If the device does not support virtual inputs, the action fails with an error.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
