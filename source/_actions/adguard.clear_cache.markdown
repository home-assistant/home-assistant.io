---
title: "Clear DNS cache"
action: adguard.clear_cache
domain: adguard
description: "Clears the DNS cache in AdGuard Home."
related_actions:
  - adguard.refresh
  - adguard.add_url
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.pause_protection
---

The **AdGuard Home: Clear DNS cache** action clears cached DNS lookups in AdGuard Home. This can help when DNS records have changed but devices or AdGuard Home continue using older cached results.

{% include actions/ui_header.md %}

To clear the DNS cache from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **AdGuard Home: Clear DNS cache**.
6. Select **Save**.

This action does not support targets or options. In the UI, you are not prompted to choose an area, device, entity, or label.

{% include actions/yaml_header.md %}

In YAML, refer to this action as `adguard.clear_cache`. A basic example looks like this:

{% example %}
action: |
  action: adguard.clear_cache
{% endexample %}

## Good to know

- If you have more than one AdGuard Home instance set up in Home Assistant, this action clears the DNS cache on all loaded instances.
- Use this action after changing DNS records or when AdGuard Home appears to keep using an outdated DNS response.
- Clearing the cache does not remove filtering rules or change AdGuard Home protection settings.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
