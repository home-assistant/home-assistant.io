---
title: "Home energy management"
description: "Track and understand how energy is used in your home with Home Assistant. See where your power is going, get the most out of your solar panels, and save money on your bills."
toc: false
---

Home Assistant turns your home into a clear, easy-to-read picture of how energy flows in and out of it. You can see how much electricity you draw from the grid and when, how much your solar panels produced today, how full your home battery is, and which appliances are quietly costing you the most. With that information, you can plan when to run the dishwasher, charge the car when power is cheap or your panels are at their peak, and set automations that quietly save you money in the background.

{% my energy badge %} {% my config_energy badge %}

The Energy dashboard works with electricity, gas, and water. For each one, your usage is grouped into three simple types: what you consume, what you produce, and what you store. You can start with a single source, even just your electricity meter, and add more as you go. Every source you add makes the picture more complete.

Home Assistant is open and works with hardware from many different brands, so you are not locked into one ecosystem. Any energy monitor, smart plug, solar inverter, or utility meter that integrates with Home Assistant can feed data into the Energy dashboard.

## Managing suggested meters

The energy settings suggest compatible meters that are not yet included in your Energy dashboard.
Open {% my config_energy title="energy settings" %} and select the tab for the type of meter you want to manage.

- Select a meter's name to open its more-info dialog and inspect it before adding it.
- Choose where the meter belongs under **Add as**, then select **Add** to configure it.
- Select **Dismiss** to hide one suggestion, or **Dismiss all** to dismiss all suggestions on the current tab, including those behind **Show more**. Dismissing a suggestion does not delete the sensor.

To bring back a dismissed suggestion:

1. Open the three dots {% icon "mdi:dots-vertical" %} menu on the energy settings page and select **Show dismissed meters**. The menu item includes the number of dismissed meters on the current tab and appears only when there are dismissed meters.
2. Under **Dismissed meters**, select **Restore** to suggest a meter again. You can also choose **Add as** and **Add** to configure it directly.
3. To hide the dismissed list again, select **Hide dismissed meters** from the same menu.

## Setting up the Energy dashboard

To add energy data to the dashboard, start with the type of source or device you want to track:

- [Integrate your energy use from the electricity grid](/docs/energy/electricity-grid/)
- [Integrate your solar panels](/docs/energy/solar-panels/)
- [Integrate your home consumption](/docs/energy/home-consumption/)
- [Integrate your home batteries](/docs/energy/battery/)
- [Integrate your gas consumption](/docs/energy/gas/)
- [Integrate your water consumption](/docs/energy/water/)
- [Integrate individual devices](/docs/energy/individual-devices/)

If you have a sensor that returns instantaneous power readings (W or kW), then to add a sensor that returns energy usage or generation (kWh), refer to the [Riemann sum integral integration](/integrations/integration/#energy).

You can also configure power sensors alongside energy sensors in the Energy dashboard. Power inputs accept sensors with `state_class: measurement` and appropriate units (for example `W` or `kW`).

<img src='/images/docs/energy/energy-overview.png' alt='Visual representation of how all different energy forms relate.' style='border: 0;box-shadow: none;'>

### Adding suggested meters

Home Assistant suggests the energy, gas, and water meters you have that are not on the Energy dashboard yet.
You can add a suggested meter in a few steps, without searching for its sensor.
Only meters that already have long-term statistics are suggested.
If a meter you expect is missing, see [The sensor doesn't appear in the selection list](/docs/energy/faq/#symptom-the-sensor-doesnt-appear-in-the-selection-list).

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Open the **Electricity**, **Gas**, or **Water** tab.
   - If there are meters to suggest, they are listed at the top of the tab.
3. If a meter has an **Add as** list, choose what the meter measures, such as **Grid consumption**, **Solar production**, or **Individual device**.
4. Select **Add**.
   - The settings for that source or device open, with the meter already selected.
5. Check the settings and select **Save**.
   - Result: The meter is added to your Energy dashboard.

If you don't want to add a meter, select **Dismiss**.
The meter is no longer suggested to you, but you can still add it manually.

## Customizing the Energy dashboard

The Energy dashboard is generated from the energy sources and devices you configure. You can show or hide individual cards without changing your energy sources. This lets you keep the dashboard focused on the graphs and summaries you use most.

Before you customize the dashboard, add at least one energy source or device. If no sources or devices are configured, the **Customize energy** dialog has no cards to show.

To show or hide cards on the Energy dashboard:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy** > **Edit dashboard**" %}.
2. In the toolbar, select **Customize cards**.
3. In the **Customize energy** dialog, expand a section, such as **Overview**, **Electricity**, **Gas**, **Water**, or **Now**.
4. Turn the switch for each card on or off.
5. Select **Save**.

Your card selection applies to the Energy dashboard for the whole Home Assistant system, not only to your browser or user account. Cards that you keep visible continue to use the same energy data and date controls as before.

### Cards that are not available

Some cards in the **Customize energy** dialog might be unavailable. A card is unavailable when the energy source or device it needs is not configured. For example, a solar card needs a solar panel source.

To make an unavailable card available, add the matching source or device on the energy settings page. The dialog only shows sections that have at least one card available for your current energy configuration.

### Hidden dashboard tabs

If you hide every card in an Energy dashboard tab, Home Assistant hides that tab. Home Assistant keeps at least one tab available, so the dashboard does not become empty.

To show a hidden card or tab again, return to **Customize cards**, turn the card back on, and save your changes.

## Combining sources of the same type

If you have more than one source of the same type, like two grid tariffs, several solar panel arrays, or two water meters, the Energy dashboard can show them as one entry per type. For example, all your solar panels then show as one **Solar** series in the graphs. This only changes how the data is shown. Your energy configuration stays the same.

To combine sources of the same type:

1. Open the {% my energy title="Energy dashboard" %} and go to the **Electricity**, **Gas**, or **Water** tab.
2. In the date picker at the bottom of the page, select **Menu** {% icon "mdi:dots-vertical" %} > **Combine sources**.

To show each source on its own again, select **Combine sources** again.

The **Combine sources** option is only shown on a tab where at least one source type has two or more sources. A type with a single source always looks the same. Home Assistant remembers your choice in your browser and applies it to the **Electricity**, **Gas**, and **Water** tabs. The **Summary** tab always combines sources, so the option is not shown there.
