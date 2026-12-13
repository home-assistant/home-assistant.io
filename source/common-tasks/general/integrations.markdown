---
title: "Integrations"
description: "How to add an integration, add another instance of an integration, and remove an integration instance from Home Assistant."
related:
  - docs: /docs/apps-and-integrations/
    title: Apps and integrations
  - docs: /integrations/
    title: List of integrations
  - docs: /getting-started/integration/
    title: "Tutorial: Add your first integration"
---

These tasks work the same way for every integration.
For what is specific to one integration, refer to the documentation of that integration.

## Adding an integration

An {% term integration %} connects Home Assistant to a device or service.
Each time you set up an integration, you add an integration instance.
The documentation of each integration describes how to add that specific integration, and what to enter during setup.
These are the general steps:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and in the bottom-right corner, select **Add integration**.
   - Result: The **Add device or integration** dialog opens.
2. In the search field, enter the name of the integration, and select it.
3. Follow the steps on screen.
   - The questions are different for each integration.
     For an explanation, refer to the documentation of the integration.
4. In the **Name and assign** dialog, you can enter a name and select an {% term area %} for each new device or service.
   - An area groups the devices of a room or another part of your home.
     For a service that isn't tied to a room, like a weather forecast, you usually don't need one.
     To learn more, refer to [Areas](/docs/organizing/areas/).
5. Select **Finish**.
   - If you didn't change anything, the button is called **Skip and finish**.
   - Result: The integration is in the list on the **Integrations** page.

## Adding another instance of an integration

Many {% term integrations %} can be set up more than once.
For example, with [Met.no](/integrations/met/), you add an instance for each place that you want a weather forecast for.
What another instance does depends on the integration.
For details, refer to the documentation of the integration.

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select the integration.
2. Select the button to add another instance.
   - The name of the button depends on the integration. For example, it's called **Add device**, **Add hub**, **Add service**, or **Add entry**.
   - If there is no such button, the integration allows only one instance.
     For example, you can only set up the [MQTT](/integrations/mqtt/) integration once.
3. Follow the steps on screen.

## Removing an integration instance

If you no longer want to use a device or service in Home Assistant, you can remove its integration instance, including all its devices and entities.

The following steps work for most integrations. Some integrations need more steps, such as resetting the device or deleting credentials. For these steps, refer to the documentation of the integration.

{% include integrations/remove_device_service_steps.md %}
