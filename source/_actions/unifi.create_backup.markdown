---
title: "Create UniFi backup"
action: unifi.create_backup
domain: unifi
description: "Creates a backup of your UniFi OS console, or of the UniFi Network application if a console backup isn't possible."
related_actions:
  - unifi.reconnect_client
  - unifi.remove_clients
---

Use this action to create a backup on your UniFi console from an automation or a script, for example right before a Home Assistant backup so that it always includes a fresh UniFi backup.

The action first tries to create a UniFi OS console backup. This backup includes the console's users and settings next to the UniFi Network application. If the console backup isn't possible, a UniFi Network backup is created instead. The Network backup doesn't include the console's users.

{% important %}
Creating a console backup needs an account with the **Super Admin** role. Accounts that only have Network privileges, such as the one described in [Local user](/integrations/unifi/#local-user), get a Network backup instead, and Home Assistant logs a warning.
{% endimportant %}

{% include actions/ui_header.md %}

To create a backup from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the list of actions, search for and select **UniFi Network: Create UniFi backup**.
6. Select **Save**.

### Options in the UI

This action has no options.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `unifi.create_backup`. A basic example looks like this:

{% example %}
action: |
  action: unifi.create_backup
{% endexample %}

### Options in YAML

This action has no options.

## Good to know

- The action runs on every UniFi Network application you have set up in Home Assistant that is currently available.
- A console backup appears under **Control Plane** > **Backups** on your console. A Network backup appears in the UniFi Network application's backup list.
- If neither backup can be created, the action fails with an error.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: create a UniFi backup every night

Create a fresh backup at a fixed time, so it's ready before your other backups run.

- **Trigger**: Time: 02:30
- **Action**: UniFi Network: Create UniFi backup

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Nightly UniFi backup"
  triggers:
    - trigger: time
      at: "02:30:00"
  actions:
    - action: unifi.create_backup
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
