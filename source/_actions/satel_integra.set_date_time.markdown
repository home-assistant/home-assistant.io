---
title: "Set date & time"
action: satel_integra.set_date_time
domain: satel_integra
description: "Sets the date and time on a Satel Integra alarm panel."
---

Use this action to set the date and time on your Satel Integra alarm panel. When you do not provide a date and time, the current date and time of your Home Assistant instance are used.

This is handy to keep the panel clock correct, for example with an automation that sets it after a power outage or when the panel clock has drifted.

The action uses the user code configured in the integration options. The code must have the right to set the panel clock.

{% include actions/ui_header.md %}

To set the panel date and time from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Set date & time**.
6. Select the **Config entry** of the panel to update. Optionally, set the **Date & time** you want.
7. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label.

### Options in the UI

{% options_ui %}
Config entry:
  description: The Satel Integra alarm panel to update.
  required: true
Date & time:
  description: The date and time to set. When not provided, the current date and time are used.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `satel_integra.set_date_time`. A basic example looks like this:

{% example %}
action: |
  action: satel_integra.set_date_time
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    datetime: "2026-11-22 15:00:00"
{% endexample %}

This sets the date and time on the selected panel to the given value.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: >
    The Satel Integra alarm panel to update.
  required: true
  type: string
datetime:
  description: >
    The date and time to set. The time zone of your Home Assistant instance
    is assumed. When not provided, the current date and time are used.
  required: false
  type: string
{% endoptions_yaml %}

## Good to know

- The action needs a user code in the integration options. Without a code, the action fails and asks you to configure one.
- If the panel does not accept the code, or the code has no right to set the clock, the action fails with an error.
- The panel keeps local time. A value with a time zone is converted to the time zone of your Home Assistant instance.
- If the panel synchronizes its clock with a time server, that keeps the clock correct on its own. This action is useful when no time server is available, or to correct the clock right away.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Keep the panel clock in sync

The clock of an alarm panel can drift over time. This automation sets the panel clock to your Home Assistant time every night. Because no date and time are provided, the current Home Assistant time is used.

- **Trigger**: Time
  - **At time**: `04:00`
- **Action**: Set date & time
  - **Config entry**: Your Satel Integra alarm panel

{% details "YAML example for syncing the panel clock every night" %}

{% example %}
automation: |
  alias: "Sync Satel alarm panel clock"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: satel_integra.set_date_time
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

### Automation: Correct the panel clock when mains power returns

After a long power outage, the panel can run on its backup battery and its clock can be off. This automation sets the panel clock to your Home Assistant time when the panel reports that its mains power is back. It uses the **Panel AC trouble** sensor, which is disabled by default. Enable it first.

- **Trigger**: State changed
  - **Entity**: Panel AC trouble
  - **From**: On
  - **To**: Off
- **Action**: Set date & time
  - **Config entry**: Your Satel Integra alarm panel

{% details "YAML example for correcting the panel clock when mains power returns" %}

{% example %}
automation: |
  alias: "Correct Satel alarm panel clock after a power outage"
  triggers:
    - trigger: state
      entity_id: binary_sensor.alarm_panel_panel_ac_trouble
      from: "on"
      to: "off"
  actions:
    - action: satel_integra.set_date_time
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
