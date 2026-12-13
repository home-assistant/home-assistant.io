---
title: "Introduction to dashboards"
description: "Get to know the Overview dashboard that Home Assistant builds for you, and create your first dashboard for the kitchen, with the time, the weather forecast, and your shopping list. No coding required."
---

Dashboards show the state of your home and let you control it.
This page introduces the **Overview** dashboard.
Then you create your own dashboard for the kitchen.
It shows the time, the weather forecast, and your shopping list.

## Dashboards, views, and cards

You open your dashboards from the sidebar.
A dashboard has one or more views, which are its tabs.
Each view shows cards.
A card shows a {% term device %} or an {% term entity %}, and often lets you control it.
For example, a card can show a {% term light %} and let you turn it on or off.

Home Assistant comes with several [built-in dashboards](/dashboards/dashboards/#dashboards-that-home-assistant-creates-for-you).
Examples are **Overview**, **Energy**, and **History**.

## The Overview dashboard

The **Overview** dashboard is the first page you see after onboarding.
Home Assistant builds it from your {% term devices %} and {% term areas %}, and keeps it up to date.

![Overview dashboard with a welcome message, a Favorites section, area tiles grouped by floor, and summaries for lights, climate, security, media players, maintenance, and energy](/images/dashboards/overview-dashboard.png)

At the top are your favorites.
Below them, each area has a tile, grouped by {% term floor %}.
Devices without an area are behind the **Devices** tile.
Summaries such as **Lights** and **Climate** tell you what is going on.

To get the most out of the **Overview** dashboard, [create your areas](/docs/organizing/areas/#creating-an-area) and [assign your devices to them](/docs/organizing/areas/#assigning-an-area-to-multiple-items).

## Changing the Overview dashboard

To change the **Overview** dashboard, use one of the following tasks:

- [Personalizing the Overview dashboard](/dashboards/dashboards/#personalizing-the-overview-dashboard)
- [Adding, removing, and reordering favorites on the Overview dashboard](/dashboards/dashboards/#adding-removing-and-reordering-favorites-on-the-overview-dashboard)
- [Moving a card on the Overview dashboard](/dashboards/dashboards/#moving-a-card-on-the-overview-dashboard)
- [Deleting a card from the Overview dashboard](/dashboards/dashboards/#deleting-a-card-from-the-overview-dashboard)

## Tutorial: Create a kitchen dashboard

In this tutorial, you create a dashboard for your kitchen.
It shows the time, the weather forecast, and your shopping list.
You learn how to add cards in two ways, how to change a card, and how to arrange cards.
On your own dashboard, you decide which cards go where.
The **Overview** dashboard stays as it is.

During onboarding, Home Assistant set up a shopping list and a weather forecast for you.
You use them in this tutorial, so you don't need any {% term devices %}.

Prerequisites:

- You are signed in as an administrator.

### Step 1: Create the dashboard

1. Create a new dashboard from scratch, with the title `Kitchen`.
   - For the steps, refer to [Creating a new dashboard](/dashboards/dashboards/#creating-a-new-dashboard).
2. Open the **Kitchen** dashboard, and in the top right, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - Result: The dashboard has one section, called **New section**.

### Step 2: Add the weather forecast

The weather forecast is for the home location you chose during onboarding.
To change the location, follow the steps in [Editing the home information](/docs/configuration/basic/#editing-the-home-information).
The forecast follows the new location automatically.
If you didn't choose a location during onboarding, you don't have a weather forecast yet.
In that case, set your home location first, and then add the [Met.no](/integrations/met/) {% term integration %}.

1. In the section, select **Add card** {% icon "mdi:plus" %}.
2. On the **By entity** tab, select the weather {% term entity %} of your home.
   - The entity has the name you gave your home during onboarding.
3. From the suggested cards, select **Weather forecast - Daily**.
   - Result: The weather forecast card is added to the section.

### Step 3: Add the shopping list

1. Select **Add card** {% icon "mdi:plus" %}, and on the **By entity** tab, select **Shopping list**.
2. From the suggested cards, select **To-do list**.
   - Result: The shopping list is added below the weather forecast.
3. To give the card a name, select the card, and enter a **Title**.
   - For example, enter `Groceries`.
4. Select **Save**.
   - Result: The shopping list shows its new name.

### Step 4: Add a clock

1. Select **Add card** {% icon "mdi:plus" %}, and on the **By card** tab, select **Clock**.
   - Result: The settings of the clock card open.
2. To show a clock with hands, under **Clock style**, select **Analog**.
3. Under **Clock size**, select **Large**.
4. To change the size of the card, on the **Layout** tab, turn off **Use recommended size**.
   - To try different sizes, drag the sliders. The horizontal slider sets the width, and the vertical slider sets the height.
   - To let the clock fill the width of the section, turn on **Full width**.
5. Select **Save**.
   - Result: The clock is added below the shopping list.

### Step 5: Arrange the cards

1. To show the clock first, drag it above the weather forecast.
2. In the top right, select **Done**.
   - Result: Your kitchen dashboard shows the time, the weather forecast, and your shopping list.

To add more cards and change them later, refer to [Dashboard cards](/dashboards/cards/).

## Next step: integrations

To continue with this tutorial, select the button below to learn about {% term integrations %}.

{% include getting-started/next_step.html step="Integrations" link="/getting-started/integration/" %}

## Related topics

- [Dashboards](/dashboards/)
- [Managing dashboards](/dashboards/dashboards/)
- [Dashboard cards](/dashboards/cards/)
- [Areas](/docs/organizing/areas/)
- [Meteorologisk institutt (Met.no)](/integrations/met/)
- [Shopping list](/integrations/shopping_list/)
- [Clock card](/dashboards/clock/)
