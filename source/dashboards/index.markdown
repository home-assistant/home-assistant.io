---
title: "Dashboards"
description: "Learn what a Home Assistant dashboard is made of, from the sidebar and toolbar to views, badges, sections, and cards, and build your own dashboard with drag and drop."
related:
  - docs: /integrations/entity/
    title: Dashboard themes
  - docs: /dashboards/dashboards/#creating-a-new-dashboard
    title: Creating a new dashboard
  - docs: /dashboards/cards/
    title: About cards
  - docs: /dashboards/naming/
    title: Entity and card naming
  - url: https://demo.home-assistant.io
    title: Interactive dashboard demo
  - url: https://home-assistant-cards.bessarabov.com/
    title: Home Assistant cards
  - url: https://github.com/custom-cards
    title: Community custom cards
interface_callouts:
  - number: 1
    label: Sidebar header
    x: 2
    y: 2
    width: 251
    height: 51
    marker_x: 240
    marker_y: 16
  - number: 2
    label: Dashboards
    x: 2
    y: 60
    width: 251
    height: 179
    marker_x: 240
    marker_y: 150
  - number: 3
    label: Settings, Notifications, and user profile
    x: 2
    y: 556
    width: 251
    height: 135
    marker_x: 240
    marker_y: 570
  - number: 4
    label: Toolbar
    x: 258
    y: 2
    width: 702
    height: 51
    marker_x: 399
    marker_y: 27
  - number: 5
    label: Toolbar buttons
    x: 968
    y: 6
    width: 141
    height: 43
    marker_x: 957
    marker_y: 27
  - number: 6
    label: Badges
    x: 552
    y: 73
    width: 274
    height: 49
    marker_x: 540
    marker_y: 97
  - number: 7
    label: Section
    x: 698
    y: 133
    width: 397
    height: 231
    marker_x: 1094
    marker_y: 133
  - number: 8
    label: Card
    x: 283
    y: 431
    width: 198
    height: 66
    marker_x: 480
    marker_y: 431
---

Your dashboard is what you and your family see when you open the Home Assistant app or website. It is the at-a-glance view of your home: which lights are on, what the temperature is in each room, who is home, and what is happening right now. From the same dashboard, a single tap dims the lights, starts your robot vacuum, or arms the alarm.

Home Assistant comes with a dashboard out of the box, automatically generated from the devices you add. From there, you can build your own dashboards visually, with drag and drop, no coding required. Make a focused dashboard for the kitchen tablet, a simple one for guests, and a detailed one for yourself.

## Sidebar, toolbar, and dashboard elements

When you open Home Assistant, you see a dashboard with the sidebar on the left and the toolbar at the top.

{% include docs/image_callouts.html
id="interface-callout"
image="/images/dashboards/interface-parts.png"
width=1120
height=700
alt="Screenshot of a Home Assistant dashboard in the Home Assistant demo, with the sidebar open and numbered callouts on its parts."
callouts=page.interface_callouts
caption="The parts of the interface, shown in the Home Assistant demo. Select a number to jump to its description."
%}

The numbers in the screenshot mark the following parts:

1. <span class="callout-target" id="interface-callout-1"></span>Sidebar header: The top of the sidebar shows the title **Home Assistant** and the **Sidebar toggle** {% icon "mdi:menu-open" %} button, which collapses or expands the sidebar. On a narrow screen, such as a phone, the sidebar is hidden. To open it, select **Sidebar toggle** {% icon "mdi:menu" %} in the top left.
2. <span class="callout-target" id="interface-callout-2"></span>Dashboards: The sidebar lists the dashboards and other pages that you can open.
3. <span class="callout-target" id="interface-callout-3"></span>**Settings**, **Notifications**, and your user profile: These items stay at the bottom of the sidebar. **Settings** is only shown to administrators. It isn't a dashboard. It's where you add devices, create automations, manage people, and maintain your system.
4. <span class="callout-target" id="interface-callout-4"></span>Toolbar: The bar at the top of the current page shows the title of the page. If a dashboard has more than one view, the toolbar shows a tab for each view.
5. <span class="callout-target" id="interface-callout-5"></span>Toolbar buttons: These buttons act on the current page. On a dashboard, they are **Add to Home Assistant** {% icon "mdi:plus" %}, **Search Home Assistant** {% icon "mdi:magnify" %}, and **Edit dashboard** {% icon "mdi:pencil" %}. On a narrow screen, these buttons move into the menu {% icon "mdi:dots-vertical" %} in the top right.
6. <span class="callout-target" id="interface-callout-6"></span>Badges: Badges are small elements at the top of a view. They show the state of an entity at a glance. For more information, refer to [Badges](/dashboards/badges/).
7. <span class="callout-target" id="interface-callout-7"></span>Section: A section is a group of cards with a heading. For example, a section can hold all the cards for the living room. For more information, refer to [Sections view](/dashboards/sections/).
8. <span class="callout-target" id="interface-callout-8"></span>Card: A card is one element of a dashboard. It shows information about a {% term device %} or an {% term entity %}, and often lets you control it. For more information, refer to [Cards](/dashboards/cards/).

Everything below the toolbar and to the right of the sidebar is the page itself.
On a dashboard, this is a [view](/dashboards/views/), which holds the badges, sections, and cards.

## What different users see

What you see depends on your user account:

- **Settings** is only shown to [administrators](/docs/configuration/user-configuration/#about-user-accounts). The same is true for the **Add to Home Assistant** {% icon "mdi:plus" %} and **Edit dashboard** {% icon "mdi:pencil" %} buttons.
- A dashboard that is set to **Admin-only** is hidden from all other users. To set this, refer to [Creating a new dashboard](/dashboards/dashboards/#creating-a-new-dashboard).
- The order of the items in the sidebar, and which of them are hidden, is your personal choice. It is saved with your user account. To change it, refer to [Reorganizing items in the sidebar](/dashboards/dashboards/#reorganizing-items-in-the-sidebar).

## Ways to customize a dashboard

You can customize your dashboard using various options:

- Different card types to visualize your data and control your smart home devices.
- [Themes](/integrations/frontend/#defining-themes) (even at a per card basis).
- Override [names](/dashboards/naming/) and icons of entities.
- Use custom cards from our amazing community.

## Explore the interactive demo dashboard

Try it yourself with [the interactive demo](https://demo.home-assistant.io).

## Get started with your own dashboard

To create your own dashboard, follow the steps on [creating a new dashboard](/dashboards/dashboards/#creating-a-new-dashboard).

<p class='img'>
  <img src="/images/dashboards/section_view_rearrange_cards.gif" alt="Screencast showing how to edit a dashboard in section view and how to rearrange cards"/>
  Screencast showing how to edit a dashboard in section view and how to rearrange cards
</p>

## Discuss dashboard

- Suggestions are welcome in the [frontend repository](https://github.com/home-assistant/frontend/)
- For help with dashboards, join the `#frontend` channel on [our chat](/join-chat/) or [our forums](https://community.home-assistant.io/c/34)
