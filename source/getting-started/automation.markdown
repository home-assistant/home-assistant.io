---
title: "Tutorial: Create your first automation"
description: "Build your first Home Assistant automations using the visual editor, no code required."
---

In this tutorial, you create your first {% term automations %}. Automations let your home react to things on its own: turn the lights on when the sun goes down, lower the heat when everyone leaves, or remind you to close the garage door at bedtime. You build them with the visual automation editor, so you can follow this tutorial without writing a single line of code.

## What you will build

You create two automations. They don't depend on each other, so you can follow both or pick only one. You don't need a smart device for either of them.

- The first adds milk to your shopping list every Tuesday.
- The second warns you about frost the evening before a workday.

At the end, you have two automations that you can keep or adapt.

Along the way, you learn the following:

- How to create an automation in the visual editor.
- How a {% term trigger %} starts an automation, and how a {% term condition %} limits when it continues.
- How an {% term action %} makes something happen.
- How to test an automation.

## Prerequisites

- You have [installed Home Assistant](/installation/).
- You have completed the [onboarding steps](/getting-started/onboarding/), which set up the shopping list for you.

## Adding milk to the shopping list on Tuesdays

This {% term automation %} adds milk to your shopping list every Tuesday morning, so you don't forget it when you go shopping.

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %} and select **Create automation** > **Create new automation**.
   - Result: An empty automation opens.
2. Define what starts the automation. This is the {% term trigger %}.
   1. In the **When** section, select **Add trigger**.
   2. Search for and select the **Time** trigger.
   3. Choose a fixed time, and enter the time.
      - For example, `08:00`.
   4. Under **Days of the week**, select **Tuesday**.
   - Result: The automation starts every Tuesday at the time you chose.
3. Define what the automation does. This is the {% term action %}.
   1. In the **Then do** section, select **Add action**.
   2. Under **By target**, expand **Entities** > **To-do list** and select **Shopping list**.
   3. From the actions shown for the shopping list, select **Add to-do list item**.
   4. In **Item name**, enter `Milk`.
4. To save the automation, select **Save**. Enter a name, and optionally a description, and then select **Save** again.
   - Choose a specific name, so that you can find the automation even when you have many.
     - For example, `Add milk to the shopping list on Tuesdays`.
5. [Test your automation](/docs/automation/testing/#testing-your-automation), and then check your shopping list.
   - Result: The shopping list has a new item, **Milk**.

## Getting a frost warning the evening before a workday

This {% term automation %} sends you a notification on the evening before a workday when it is already cold, so you know that your car might be frosty the next morning.

Prerequisites:

- You have followed the steps on [adding an integration](/getting-started/integration/), and set up the [Workday](/integrations/workday/) {% term integration %} with **Offset** set to `1`, so its {% term sensor %} shows whether tomorrow is a workday.
- You have a weather forecast for your home. For the steps, refer to [Step 2: Add the weather forecast](/getting-started/onboarding_dashboard/#step-2-add-the-weather-forecast).

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %} and select **Create automation** > **Create new automation**.
   - Result: An empty automation opens.
2. Set the time when the automation starts. This is the {% term trigger %}.
   1. In the **When** section, select **Add trigger**.
   2. Search for and select the **Time** trigger.
   3. Choose a fixed time, and enter the time.
      - For example, `21:45`.
3. Add a {% term condition %}, so that the automation only continues if tomorrow is a workday.
   1. In the **And if** section, select **Add condition**.
   2. From the search box, search for and select **State**.
   3. In **Entity**, select the {% term sensor %} **Workday**.
      - If you gave the sensor another name in the integration tutorial, select that name.
   4. In **State**, select **On**.
4. Add a second condition, so that the automation only continues if it is already cold.
   1. In the **And if** section, select **Add condition**.
   2. From the search box, search for and select **Numeric state**.
   3. In **Entity**, select your weather {% term entity %}.
   4. In **Attribute**, select **Temperature**.
   5. In **Below**, enter a temperature just above freezing.
      - For example, enter `3` if your weather uses °C, or `37` if it uses °F.
   - Result: The automation only continues if tomorrow is a workday and the temperature is below the value you entered.
5. Define what the automation does. This is the {% term action %}.
   1. In the **Then do** section, select **Add action**.
   2. From the search box, search for and select **Persistent Notification: Create persistent notification**.
   3. In **Message**, enter the text of the notification.
      - For example, `Tomorrow is a workday and it is already cold. Your car might be frosty. Bring gloves and an ice scraper.`
6. To save the automation, select **Save**. Enter a name, and optionally a description, and then select **Save** again.
   - For example, `Frost warning the evening before a workday`.
7. [Test your automation](/docs/automation/testing/#testing-your-automation).
   - Result: The notification appears in the **Notifications** list in the sidebar.

## Next steps

- To get a notification like the frost warning on your phone, install the [Home Assistant Companion app](https://companion.home-assistant.io/). Then replace the action with **Send a notification message**, and select your phone as the target. A persistent notification is only shown in Home Assistant.
- Read more about [triggers](/docs/automation/trigger/), [conditions](/docs/automation/condition/), and [actions](/docs/automation/action/).

{% include getting-started/next_step.html step="Presence detection" link="/getting-started/presence-detection/" %}
