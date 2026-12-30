---
title: "Managing dashboards"
description: "Manage dashboards in Home Assistant, including built-in dashboards, creating and editing dashboards, and adding them to the sidebar."
related:
  - docs: /integrations/logbook/
    title: Activity integration
  - docs: /integrations/history/
    title: History integration
  - docs: /integrations/todo/
    title: To-do list integration
  - docs: /docs/energy/
    title: Home energy management
  - docs: /dashboards/views/
    title: Views
  - docs: /dashboards/iframe/
    title: Webpage card
  - docs: /docs/organizing/
    title: Grouping your assets
  - docs: /docs/organizing/areas/
    title: Grouping by areas
---

You can define multiple dashboards in Home Assistant. Each dashboard can be added to the sidebar. This makes it possible to create separate control dashboards for each individual part of your house.

Under {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}, you can see your own dashboards as well as the predefined, built-in dashboards.

<p class='img'>
<img src='/images/dashboards/dashboard-manage-01.png' alt='Screenshot of the dashboard list'>
Screenshot of the Dashboard list.
</p>

## Dashboards that Home Assistant creates for you

Home Assistant creates several dashboards for you.
Under {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}, the **Type** column shows **Built-in** for some of the dashboards that Home Assistant provides.
Every other dashboard in the list has the type **User created**.
The **Map** dashboard is one of them.
It is created when you set up Home Assistant for the first time but it has type **User created**.

<p class='img'>
<img src='/images/dashboards/dashboards-out-of-the-box.png' alt='Screenshot of the dashboard list on a new installation'>
Screenshot of the Dashboard list on a new installation.
</p>

### Built-in dashboards

The built-in dashboards are **Overview**, **Energy**, **Lights**, **Security**, **Climate**, and **Maintenance**.
You can't delete built-in dashboards, and you can edit built-in dashboards only to a limited degree.
For more information about the **Overview** and **Energy** dashboards, refer to [Overview dashboard](#overview-dashboard) and [Energy dashboard](#energy-dashboard).

The other built-in dashboards show the following:

- The **Lights** dashboard shows your {% term lights %}, grouped by {% term floors %} and {% term areas %}.
- The **Security** dashboard shows your security-related {% term devices %}, grouped by floors and areas.
  For more information, refer to [Security dashboard](#security-dashboard).
- The **Climate** dashboard shows your climate devices, grouped by floors and areas.
- The **Maintenance** dashboard shows your battery {% term entities %}, grouped by floors and areas.
  Low batteries are highlighted, so you can spot the batteries that need attention at a glance.

### Dashboards from integrations

Integrations provide the **Activity**, **History**, and **To-do lists** dashboards.
These dashboards are not listed under {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
For more information, refer to [Activity dashboard](#activity-dashboard), [History dashboard](#history-dashboard), and [To-do lists dashboard](#to-do-lists-dashboard).

### Dashboards shown in the sidebar by default

The following dashboards are shown in the sidebar by default:

- [Overview dashboard](#overview-dashboard)
- [Activity dashboard](#activity-dashboard)
- [Energy dashboard](#energy-dashboard)
- [History dashboard](#history-dashboard)
- [Map dashboard](#map-dashboard)
- [To-do lists dashboard](#to-do-lists-dashboard)

The **Overview** dashboard is shown in the sidebar only while it is set as your default dashboard.
If you set another dashboard as default, that dashboard appears in the sidebar instead.

The **Lights**, **Security**, **Climate**, and **Maintenance** dashboards are not shown in the sidebar by default, but are listed under {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.

### Overview dashboard

The **Overview** dashboard is the first page you see after onboarding.
Home Assistant generates it from your devices and your {% term areas %}, and keeps it up to date.
When you add a device or create an area, it shows up on the **Overview** dashboard without any work from you.
From the **Overview** dashboard, you open the dashboards for each area and for topics like lights, climate, or media players.

At the top, you find your favorites and your areas.
Summaries for topics like lights and climate tell you what is going on at home.

![Overview dashboard with a welcome message, a Favorites section, area tiles grouped by floor, and summaries for lights, climate, security, media players, maintenance, and energy](/images/dashboards/overview-dashboard.png)

#### Personalizing the Overview dashboard

You decide what is shown at the top of the **Overview** dashboard and which summaries appear.
The rest of the dashboard follows your devices and areas.

1. In the sidebar, select **Overview**.
2. In the top right, select **Edit overview** {% icon "mdi:pencil" %}.
   - On a phone or in a narrow window, select the menu {% icon "mdi:dots-vertical" %} first.
   - Result: The **Edit Overview page** dialog opens.

     ![The Edit Overview page dialog with the Personalize and Summaries sections](/images/dashboards/overview-edit-dialog.png)
3. To hide the greeting, turn off **Welcome message**.
4. To pin an entity to the top of the dashboard, under **Favorite entities**, select **Add favorite** and choose the entity.
   - Repeat this step for each entity you want to pin.
   - To remove or reorder favorites, refer to [Adding, removing, and reordering favorites on the **Overview** dashboard](#adding-removing-and-reordering-favorites-on-the-overview-dashboard).
5. To show only the entities you picked yourself, turn off **Suggested entities**.
   - Suggestions only use the space that your favorites leave free. If your favorites fill the section, no suggestions are shown, and you can't change this setting.
6. Under **Summaries**, turn off the summaries you don't need.
   - A summary only appears on the dashboard if there is something to show. For example, **Lights** needs at least one light.
   - To change their order, drag a summary by its handle {% icon "mdi:drag-horizontal-variant" %}.
7. To add a link to another page of Home Assistant, select **Add shortcut**.
   - Enter the **Navigation path** and a **Label**, and choose an **Icon** and a **Color**.
   - Result: The shortcut is added as a tile to the summaries.
8. Select **Save**.
   - Result: The **Overview** dashboard shows your changes.

The **Overview** dashboard organizes your devices by area.
To get the most out of it, [create your areas](/docs/organizing/areas/#creating-an-area) and [assign your devices to them](/docs/organizing/areas/#assigning-an-area-to-multiple-items).

#### Moving a card on the Overview dashboard

Home Assistant arranges the cards on the **Overview** dashboard for you, so you can't move the cards one by one.
You can change the order of the cards in the following ways:

- To show an entity at the top of the dashboard, [add it to your favorites](#adding-removing-and-reordering-favorites-on-the-overview-dashboard).
- To change the order of your floors and areas, follow the steps in [Reordering areas on built-in dashboards](/docs/organizing/areas/#reordering-areas-on-built-in-dashboards).

To arrange every card yourself, use a dashboard that you created yourself.
For the steps, refer to [Creating a new dashboard](#creating-a-new-dashboard).

#### Deleting a card from the Overview dashboard

Home Assistant creates the cards on the **Overview** dashboard for you, so you can't delete the cards one by one.
To remove a card, hide its entity.
A hidden entity keeps working, but dashboards that Home Assistant creates for you no longer show it.

1. On the **Overview** dashboard, open the area or the summary that shows the card.
2. Select the name on the card.
   - Result: The {% term "more info dialog" %} of the entity opens.
3. In the top right of the dialog, select **Settings** {% icon "mdi:cog-outline" %}.
4. Turn off **Visible**.
5. Select **Update**.
   - Result: The card is no longer shown on the **Overview** dashboard.

To show the card again, follow the steps in [Hiding an entity](/docs/configuration/customizing-entities/#hiding-an-entity), and turn on **Visible**.

#### Adding, removing, and reordering favorites on the Overview dashboard

Favorites are shown at the top of the **Overview** dashboard, so you can reach them quickly.

1. On the **Overview** dashboard, select **Edit overview** {% icon "mdi:pencil" %}.
   - On a phone or in a narrow window, select the menu {% icon "mdi:dots-vertical" %} first.
2. To add a favorite, under **Favorite entities**, select **Add favorite**, and then select the entity.
   - To add more favorites, repeat this step.
3. To remove a favorite, select **Delete** {% icon "mdi:delete" %} next to it.
4. To change the order of your favorites, drag a favorite by its handle {% icon "mdi:drag-horizontal-variant" %}.
5. Select **Save**.
   - Result: The **Favorites** section shows your favorites in the new order.

#### Troubleshooting: entity is not showing

1. Not all devices or entity types are automatically added to the **Overview** dashboard.
2. Make sure the entity is [assigned to an area](/docs/organizing/areas/#assigning-an-area-to-multiple-items) and check the dashboard again.

### History dashboard

The predefined **History** dashboard is powered by the [History integration](/integrations/history/). To learn about the data sources used and how to export data, refer to the documentation of the History integration.

### Activity dashboard

The predefined **Activity** dashboard is powered by the [Activity integration](/integrations/logbook/). To control which events to show or filter out, refer to the documentation of the Activity integration.

### Energy dashboard

The predefined **Energy** dashboard shows how much energy your home consumes, stores, and produces, where it is used, and what it costs.
Home Assistant generates the dashboard from the energy sources and devices you add under {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
A setup wizard helps you get started, and you can add more devices at any time.

The dashboard has a tab for each utility you track, such as **Electricity**, **Gas**, or **Water**.
The **Summary** tab brings them together, and the **Now** tab shows the power your home uses and produces right now.

<img class="no-shadow" src='/images/dashboards/energy-dashboard.png' alt='Electricity tab of the Energy dashboard, with tabs for Summary, Electricity, Gas, Water, and Now, an electricity usage graph, an energy distribution card, and gauges'>

For more details, refer to [Home energy management](/docs/energy/).

### Map dashboard

The predefined **Map** dashboard is populated by the [Map card](/dashboards/map/). On top of the map, you can see your [people, devices, and zones](/dashboards/map/#people-devices-and-zones-in-a-panel-view), and their recent activity.

To change the cards, [take control](#taking-control-of-a-generated-dashboard) of the **Map** dashboard.

You can edit this dashboard like any other dashboard. For example, you can edit the [view](/dashboards/views/) to use the **Sidebar** instead of the default **Panel** view type if you like. The **People**, **Devices**, and **Zones** tabs are only available in the **Panel** view type, so they are no longer shown when you switch. To change the look of the map, such as its **Map style**, edit the map card and expand **Appearance**.

The base map comes from the [Map tiles](/integrations/map_tiles/) integration, which needs no setup.
If you want another map, for example with other entities or settings, you can [create a new dashboard](#creating-a-new-dashboard) from the **Map** template.
To choose which entities it shows, [take control](#taking-control-of-a-generated-dashboard) of the new dashboard, and then edit its map card.
For the settings, refer to [Map card](/dashboards/map/#card-settings).

#### Maps and presence detection

If you see a [person](/integrations/person/) on the map, it means you have connected a device that allows [presence detection](/integrations/#presence-detection). This is the case for example if you have the [Home Assistant Companion App](https://companion.home-assistant.io/) on your phone and allowed location tracking.

### To-do lists dashboard

The predefined **To-do lists** dashboard is powered by the [To-do integration](/integrations/todo/). To learn how to use to-do and shopping lists, refer to the documentation of the to-do list integration.

### Security dashboard

The predefined **Security** dashboard shows information about security-related entities, namely:

- Cards for your alarm control panels, locks, cameras, doors, covers, motion sensors, and other binary sensors. You can group these cards by floor and area.
- An **Activity** section showing changes to your security-related entities during the past 24 hours in reverse chronological order.

You can add the following sections to the **Security** dashboard:

- The **Favorites** section lets you pin the entities you check most often so they always appear near the top.
- The **Active alerts** section appears only when one or more entities you chose need attention, such as a door left open or a smoke detector that is triggering.

#### Adding favorites to the Security dashboard

To add favorites of your security-related entities to the **Security** dashboard:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} and select the **Security** dashboard from the list.
2. In the top-right corner, select the {% icon "mdi:pencil" %} icon.
3. Under **Favorite entities**, select **Add favorite** and then select the entity you want to pin to the top of the page from the list. You can select more than one favorite.
4. Select **Save**.

#### Adding active alerts to the Security dashboard

To display alerts of your security-related entities on the **Security** dashboard:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} and select the **Security** dashboard from the list.
2. In the top right of the screen, select the {% icon "mdi:pencil" %} button.
3. Under **Active alert entities**, select **Add entity** and then select the entity you want to monitor from the list. You can select more than one entity.
4. For each added entity, select one of the display types:
    - **Alert** for issues that need immediate attention, such as a smoke detector going off.
    - **Warning** for less urgent issues, such as a window that was left open.
5. Select **Save**.

## Webpage dashboard

Another available (but not default) dashboard is the webpage dashboard. The webpage dashboard allows you to add and embed a webpage to your dashboard.
This could be a web page from the internet or a local web page from a local
machine or device like your router or NAS. The webpage dashboard uses the [webpage card](/dashboards/iframe/).

<img class="no-shadow" src='/images/blog/2024-04/dashboard-webpage.png' alt='Screenshots showing addition of a new webpage dashboard to Home Assistant, embedding the Home Assistant website.'>

This dashboard replaces the old iFrame panel (`iframe_panel`). If you have
existing panels configured in your YAML configuration, Home Assistant will
automatically migrate them to the new webpage dashboard on upgrade.

<img class="no-shadow" src='/images/blog/2024-04/embedded-home-assistant-website.png' alt='Screenshot showing the Home Assistant website embedded into the Home Assistant frontend using a webpage dashboard.'>

Note that not every webpage can be embedded due to security restrictions that
some sites have in place. These restrictions are enforced by your browser and prevent
embedding them into a Home Assistant dashboard.

## Setting a default dashboard

The default dashboard is the dashboard that is shown when you open Home Assistant.
It is listed at the top of the sidebar.
You can set a default dashboard for all users, and each user can choose a personal default dashboard.
A personal default dashboard takes priority over the default dashboard for all users.

### Setting the default dashboard for all users

Prerequisites:

- You need administrator rights.

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard you want to set as the default, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Set as default**.
   - For the dashboard that is already the default, **Set as default** is not available.
   - A dashboard that is **Admin-only** can't be the default dashboard. To set it as the default anyway, turn off **Admin-only** for the dashboard first.
3. In the **Set as default dashboard?** dialog, select **OK**.
   - Result: Home Assistant shows the dashboard to all users who have not chosen a personal default dashboard.

### Changing your own default dashboard

You do not need administrator rights to change your own default dashboard.
Your choice applies to your account on every device where you sign in.

1. Go to {% my profile_preferences title="**User profile** > **Appearance**" %}.
2. Next to **Dashboard**, select your default dashboard.

   ![Changing your own default dashboard](/images/dashboards/dashboard-change-your-default.png)
   - To use the default dashboard for all users again, select **Auto (use system settings)**.

To use a different default dashboard on a wall tablet, sign in on the wall tablet with a separate user.

## Creating a new dashboard

The built-in dashboards are generated for you, so you can't place your own cards on them.
When you want to decide yourself what goes where, create your own dashboard.
The built-in dashboards stay as they are, but you can still adjust some of them.
For example, you can [personalize the Overview dashboard](#personalizing-the-overview-dashboard) and [add favorites to the Security dashboard](#adding-favorites-to-the-security-dashboard).

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. Select **Add dashboard**.
3. Choose how to start.
   - To start with an empty dashboard, select **New dashboard from scratch**.
   - To start from a template, select it under **Dashboards**. Examples are **Overview (Legacy)** and **Map**. A dashboard made from a template is generated for you. To change its cards, [take control](#taking-control-of-a-generated-dashboard) of it.
   - To show a webpage, refer to [Webpage dashboard](#webpage-dashboard).
4. In the **Add new dashboard** dialog, enter a **Title** and select an **Icon**.
   - Home Assistant fills in the **URL** from the title. If you change the title later, the URL stays the same.
   - To show the dashboard only to administrators, turn on **Admin-only**. For more information, refer to [Making a dashboard admin-only](#making-a-dashboard-admin-only).
   - To open the dashboard from the sidebar, leave **Add to sidebar** turned on.
5. Select **Create**.
   - Result: The dashboard is added to the list of dashboards.

## Editing a new dashboard

How you edit a dashboard depends on how you created it:

- If you created it from a template, such as **Overview (Legacy)** or **Map**, it is generated for you. To change it, first [take control](#taking-control-of-a-generated-dashboard) of it. Then you can edit the cards that the template created.
- If you created it from scratch, it is ready to edit. Follow these steps.

1. To open your new dashboard, go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} and select it in the list.
   - If you left **Add to sidebar** turned on, you can also select its name in the sidebar.
   - Result: The dashboard has one view. The view uses the [sections view](/dashboards/sections/) layout and has one section, called **New section**.
2. In the top right, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - On a narrow screen, such as a phone, this option might be under **Menu** {% icon "mdi:dots-vertical" %}.
3. In the section, select **Add card** {% icon "mdi:plus" %}.
4. Choose how to add the card.
   - To start from your devices, on the **By entity** tab, select one or more entities. Then select one of the suggested cards. The card is added right away.
   - To pick a card type first, on the **By card** tab, select the card. Adjust the card if you like, and select **Save**.
   - Result: The card is shown in the section.
5. To rearrange your cards, drag them to a new position.
6. To undo or redo a change, select **Undo** or **Redo** on top of the dashboard.

   ![Undo and redo buttons on top of the dashboard](/images/dashboards/dashboard-undo-redo.png)

7. When you are done, in the top right, select **Done**.

From here, you can [add a badge](/dashboards/badges/#adding-a-badge-to-your-dashboard), [add more cards](/dashboards/cards/#adding-cards-to-your-dashboard), or [add a view](/dashboards/views/#adding-a-view-to-a-dashboard).

## Taking control of a generated dashboard

A dashboard that you created from a template, such as **Overview (Legacy)**, is generated for you.
Home Assistant keeps it up to date when you add new devices.
To change its cards one by one, take control of it.
After that, the dashboard no longer updates on its own, and you can't undo this step.
To get a generated dashboard again, [create a new dashboard](#creating-a-new-dashboard) from the template.

You can't take control of the [Overview dashboard](#overview-dashboard).
You don't need to take control of a dashboard that you created from scratch.

1. Open the dashboard, and in the top right, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - Result: The **Edit dashboard** dialog opens. For **Overview (Legacy)**, you can choose the **Areas to display** here without taking control.
   - For some templates, such as **Map**, the **Take control of your dashboard** dialog opens directly. In that case, continue with step 3.
2. In the dialog, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Take control**.
3. Read the text in the dialog. To continue, select **Take control**.
   - Result: You can now change the cards of the dashboard. For the steps, refer to [Dashboard cards](/dashboards/cards/).

## Setting a background for a dashboard

You can set a background image for a whole dashboard. The background is shown behind all views of the dashboard, unless a view has a [background of its own](/dashboards/views/#background).

1. Open the dashboard. In the top right of the screen, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - On a narrow screen, such as a phone, this option might be under **Menu** {% icon "mdi:dots-vertical" %}.
2. Next to the dashboard title, select **Edit title** {% icon "mdi:pencil" %}.
   - Result: A dialog opens with the settings of the dashboard.
3. Open the **Background** tab.
4. Select the **Background image**, and adjust the other background settings, such as the opacity and size, if needed.
   - The settings are the same as for a view. For a description of each setting, refer to [view-specific background settings](/dashboards/views/#view-specific-background-settings).
5. Select **Update**.

The **Background** tab is not available for [YAML dashboards](#adding-yaml-dashboards) and for dashboards that are still generated automatically. To set a background for a generated dashboard, [take control](#taking-control-of-a-generated-dashboard) of it first.

## Duplicating a dashboard

To start a new dashboard from one that you already have, duplicate it. The copy has all the views and cards of the original. You can duplicate the dashboards that you created in the UI, and the [Map dashboard](#map-dashboard). You can't duplicate the built-in dashboards or [YAML dashboards](#adding-yaml-dashboards).

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard you want to duplicate, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Duplicate**.
   - Result: The **Add new dashboard** dialog opens. The title is the title of the original, followed by **(copy)**.
3. If you like, change the title and the icon.
4. Choose if the dashboard is **Admin-only**, and if you want to **Add to sidebar**.
   - These settings aren't copied from the original.
5. Select **Create**.
   - Result: The copy is added to the list of dashboards.
   - In the copy, most links to the original dashboard now open the copy instead. For example, a card that opens a view of the original now opens that view in the copy. Links that you typed into the text of a card, such as a Markdown card, still open the original.

## Deleting dashboards

If you created a dashboard that you no longer need, you can delete the dashboard.
You can also delete the [Map dashboard](#map-dashboard).
After you delete a dashboard, the dashboard is no longer shown in the sidebar.

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard you want to delete, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Delete**.
3. In the confirmation dialog, select **Delete**.
   - Result: The dashboard is permanently deleted.

To delete several dashboards at once:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. Select the {% icon "mdi:format-list-checks" %} **Enter selection mode** button.
3. Select the dashboards you want to delete.
4. In the bar at the top of the list, select **Delete**, then confirm.
   - Result: The selected dashboards are permanently deleted.

You can only delete dashboards you created in the UI. Built-in dashboards and dashboards configured in YAML are skipped. In that case, the dialog tells you how many of the selected dashboards can be deleted.

## Adding or removing a dashboard from the sidebar

Except for the built-in **Overview**, any dashboard that is listed in {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} can be added to or removed from the vertical bar on the left side of Home Assistant UI at any time. This is different from [reordering or hiding items that are already in the sidebar](/dashboards/customizing-the-sidebar/#reordering-and-hiding-sidebar-items).

To add or remove a dashboard from the sidebar:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the listed dashboard you want to add or remove, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Edit**.
3. In the dashboard editing dialog, next to **Add to sidebar**, turn the setting on or off.
4. Select **Update**.

## Making a dashboard admin-only

An admin-only dashboard is only shown to [administrators](/docs/configuration/user-configuration/#about-user-accounts). Other users don't see it in their sidebar and can't open it. For example, use it for a dashboard with system information, such as updates and backups, or for a dashboard you are still building. Admin-only hides the dashboard, but not the entities on it. Other users can still see and control them in other places. To change this setting, you need to be an administrator.

To make a dashboard admin-only:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Edit**.
3. Turn on **Admin-only**.
   - You can't turn this on for the default dashboard. To make it admin-only, first [set another dashboard as default](#setting-a-default-dashboard).
   - To show the dashboard to all users again, turn this setting off.
4. Select **Update**.

## Adding YAML dashboards

You can use YAML to define dashboards. Each YAML dashboard is loaded from its own YAML file.

If it is the first time you edit the `configuration.yaml` file, refer to [Editing configuration.yaml](/docs/configuration/#editing-configuration.yaml) to know how to install a file editor and find the file.

To add YAML dashboards, in your `configuration.yaml` file, create a `dashboards:` section under the top-level `lovelace:` key.

```yaml
lovelace:
  # Use resource_mode to load resources from YAML
  resource_mode: yaml
  # Include external resources (requires resource_mode: yaml)
  resources:
    - url: /local/my-custom-card.js
      type: module
    - url: /local/my-webfont.css
      type: css
  # Add YAML dashboards
  dashboards:
    my-home: # Needs to contain a hyphen (-)
      mode: yaml
      filename: my-home.yaml
      title: My home
      icon: mdi:home-outline
      show_in_sidebar: true
    dashboard-hidden:
      mode: yaml
      filename: hidden.yaml
      title: Hidden
      show_in_sidebar: false
    dashboard-admin:
      mode: yaml
      title: Admin
      icon: mdi:tools
      show_in_sidebar: true
      require_admin: true
      filename: admin.yaml
```

{% configuration dashboards %}
resource_mode:
  required: false
  description: "Controls how resources are loaded. Set to `yaml` to load resources from the `resources` key in YAML configuration. Set to `storage` to manage resources through the UI."
  type: string
  default: storage
resources:
  required: false
  description: "List of resources that should be loaded. Requires `resource_mode: yaml` to take effect. After changing the YAML configuration, select the three dots {% icon "mdi:dots-vertical" %} menu (top-right) and select **Reload resources** to pick up changes without restarting Home Assistant. You can also use the [Reload dashboard resources](/actions/lovelace.reload_resources/) action."
  type: list
  keys:
    url:
      required: true
      description: The URL of the resource to load.
      type: string
    type:
      required: true
      description: "The type of resource, this should be either `module` for a JavaScript module or `css` for a StyleSheet."
      type: string
dashboards:
  required: false
  description: "Additional YAML dashboards. The key is used for the URL and should contain a hyphen (`-`), except for `lovelace`, which is allowed for backward compatibility."
  type: map
  keys:
    mode:
      required: true
      description: "The mode of the dashboard, this should always be `yaml`. Dashboards in `storage` mode can be created in the configuration panel."
      type: string
    filename:
      required: true
      description: "The file in your `config` directory where the configuration for this panel is."
      type: string
    title:
      required: true
      description: "The title of the dashboard, will be used in the sidebar."
      type: string
    icon:
      required: false
      description: The icon to show in the sidebar. You can use any icon from [Material Design Icons](https://pictogrammers.com/library/mdi/). Prefix the icon name with `mdi:`, ie `mdi:home`.
      type: string
    show_in_sidebar:
      required: false
      description: Should this dashboard be shown in the sidebar.
      type: boolean
      default: true
    require_admin:
      required: false
      description: Should this dashboard be only accessible for admin users.
      type: boolean
      default: false
{% endconfiguration %}

You can also add YAML dashboards when your main dashboard is configured in the UI:

```yaml
lovelace:
  # Add YAML dashboards
  dashboards:
    yaml-dashboard: # Needs to contain a hyphen (-)
      mode: yaml
      title: YAML
      icon: mdi:script
      show_in_sidebar: true
      filename: yaml-dashboard.yaml
```

### Refreshing a YAML dashboard

After changing the YAML file of a dashboard that uses `mode: yaml`, or a file it loads with `!include`, open the dashboard, select the three dots {% icon "mdi:dots-vertical" %} menu (top-right), and select **Refresh** to reload its configuration. Reloading the page in your browser does not always pick up these changes.

This is different from **Reload resources**, which reloads the Lovelace resources (JavaScript and CSS) configured under `resources:`.

As a super minimal example of a dashboard config, here's the bare minimum you will need for it to work:

```yaml
views:
    # View tab title.
  - title: Example
    cards:
        # The markdown card will render markdown text.
      - type: markdown
        title: Dashboard
        content: >
          Welcome to your **dashboard**.
```

Here is a more customized example:

```yaml
views:
    # View tab title.
  - title: Example
    # Unique path for direct access /lovelace/${path}
    path: example
    # Each view can have a different theme applied. Theme should be defined in the frontend.
    theme: dark-mode
    # The cards to show on this view.
    cards:
        # The filter card will filter entities for their state
      - type: entity-filter
        entities:
          - device_tracker.paulus
          - device_tracker.anne_there
        state_filter:
          - 'home'
        card:
          type: glance
          title: People that are home

        # The picture entity card will represent an entity with a picture
      - type: picture-entity
        image: https://www.home-assistant.io/images/default-social.png
        entity: light.bed_light

    # Specify a tab icon if you want the view tab to be an icon.
  - icon: mdi:home-assistant
    # Title of the view. Will be used as the tooltip for tab icon
    title: Second view
    cards:
        # Entities card will take a list of entities and show their state.
      - type: entities
        # Title of the entities card
        title: Example
        # The entities here will be shown in the same order as specified.
        # Each entry is an entity ID or a map with extra options.
        entities:
          - light.kitchen
          - switch.ac
          - entity: light.living_room
            # Override the name to use
            name: LR Lights

        # The markdown card will render markdown text.
      - type: markdown
        title: Dashboard
        content: >
          Welcome to your **dashboard**.
```
