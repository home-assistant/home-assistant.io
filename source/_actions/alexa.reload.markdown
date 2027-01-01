---
title: "Reload Alexa Smart Home"
action: alexa.reload
domain: alexa
description: "Reloads the Alexa Smart Home configuration from YAML."
---

The **Amazon Alexa: Reload** action applies changes to your [Alexa Smart Home YAML configuration](/integrations/alexa.smart_home/#reload-configuration) without restarting Home Assistant. It rereads `configuration.yaml` and files loaded with `!include`.

You need administrator rights to run this action. If you are adding `alexa.smart_home` to your YAML configuration for the first time, restart Home Assistant to make the action available.

{% include actions/ui_header.md %}

1. Save your YAML changes.
2. Go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}.
3. Select **Reload** for **Amazon Alexa** and then select **Perform action**.

You can also reload the Alexa Smart Home configuration from {% my server_controls title="**Settings** > **Tools** > **YAML**" %} by selecting **Amazon Alexa** under **YAML configuration reloading**.

The action has no targets or options.

{% include actions/yaml_header.md %}

Use `alexa.reload` as the action name in YAML:

{% example %}
action: |
  action: alexa.reload
{% endexample %}

## Good to know

- If validation fails, Home Assistant keeps the previous configuration and reports the error.
- Adding, changing, or removing `client_id` or `client_secret`, the optional credentials for [proactive events](/integrations/alexa.smart_home/#proactive-events), requires a Home Assistant restart.
- Removing `smart_home` and running the action disables Alexa Smart Home. To re-enable it without restarting, restore the `smart_home` section with the original credential settings and run the action again.
- If you changed which devices are exposed or how they appear, ask Alexa to discover devices after the reload.
