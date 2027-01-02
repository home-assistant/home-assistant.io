---
title: "Working with tables"
description: "Filter for items in tables."
related:
  - docs: /docs/organizing/floors/
    title: Floors
  - docs: /docs/organizing/labels/
    title: Labels
  - docs: /docs/organizing/areas/
    title: Areas
  - docs: /docs/organizing/categories/
    title: Categories
  - docs: /docs/organizing/
    title: Grouping your assets
  - docs: /docs/configuration/customizing-entities/#disabling-or-enabling-an-entity
    title: Disabling or enabling an entity
---

Many pages under **Settings** show their items in a table, such as your devices, entities, automations, and helpers. Depending on the table, you can search, filter, group, sort, select several items at once, and choose which columns to show.

If you have [organized](/docs/organizing/) your items into floors, areas, labels, or categories, you can use those to filter and group the table.

## Selecting multiple items in a table

Selecting multiple items lets you change them all at the same time, instead of one by one.

1. Above the table, select the {% icon "mdi:format-list-checks" %} **Enter selection mode** button.

   ![Screenshots point out the enable selection mode button in the toolbar of the tables in Home Assistant](/images/blog/2024-04/enable-selection-mode.png)

2. Select the items you want to change. To select everything at once, open the selection menu and choose **Select all**.

   ![Selecting multiple elements in a list](/images/organizing/multiselect_01.png)

3. Apply your change to all selected items, such as [adding labels](/docs/organizing/labels/) or [enabling or disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity).

## Filtering items in a table

Filters narrow the table down, so you only see the items that match.

1. Above the table, select **Filters**.

   ![Select the filter button](/images/organizing/filters_01.png)

2. In the filters panel, choose what you want to see.
   - Which filters are available depends on the table. For example, you can filter by [floors](/docs/organizing/floors/), [areas](/docs/organizing/areas/), [labels](/docs/organizing/labels/), and [categories](/docs/organizing/categories/) once you have created them.
   - To remove a filter, select **Clear filter**.

   ![Screenshots showing the filter panel that tables can have, allowing you to easily find what you are looking for](/images/organizing/filter-panel.png)

### Finding items without an area, label, or other value

Not every item has an area, a label, or a category. To find those items, select the **No …** option at the top of the filter's list, such as **No area**, **No device**, **No label**, or **No category**. You can select it together with other options. For example, select **No label** and **Lighting** to show the items that have the **Lighting** label or no label at all.

Filters where every item always has a value, such as **Integrations**, don't have this option.

### Filtering by floor and area

In the **Areas** filter, areas are listed under their [floor](/docs/organizing/floors/):

- Selecting a floor selects all of its areas. On the automations and scripts pages, this also shows the items that target the floor itself.
- If you clear one area of a selected floor, its other areas stay selected, and the floor shows as partly selected.
- If you select all areas of a floor, the floor is selected again.

### Filtering entities by status

On the entities page, the **Status** filter groups opposite statuses in pairs:

- **Availability**: **Available** and **Unavailable**
- **Activation**: **Enabled** and **Disabled**
- **Visibility**: **Visible** and **Hidden**

Selecting the name of a pair selects both of its statuses. A disabled entity counts as **Unavailable**, as it has no state while it is disabled.

### Filtering entities by device class

On the entities page, the **Device class** filter shows only entities of the [device classes](/integrations/homeassistant/#device-class) you select, such as **Temperature** or **Motion**. You can select more than one device class.

The device class comes from the state of the entity. A disabled entity has no state, so it doesn't match any device class.

You can also type the name of a device class in the search field above the table to find entities of that device class.

## Grouping and sorting items in a table

Grouping puts related items together under a shared heading. Unlike filtering, it doesn't hide anything: all items stay in the table.

1. Above the table, select **Group by** and choose how to group the items.
   - Which options are available depends on the table. For example, you can group devices by manufacturer, and entities by domain.
   - To go back to a flat list, choose **Don't group**.

   ![Select the Group by button](/images/organizing/table_group_01.png)

2. To collapse or expand groups, select a group heading. To do this for all groups at once, use **Collapse all** or **Expand all** in the **Group by** menu.

   ![Collapse groups](/images/organizing/table_group_collapse.png)

3. To sort the items, select **Sort by** and choose a column. You can also select a column header to sort by that column. Select it again to reverse the order.

### Using the menu on a group heading

Some group headings have a three dots {% icon "mdi:dots-vertical" %} menu with actions for their group:

- When you group devices or entities by **Integration**, select **Open integration** in the menu to go to the integration's page.
  Only groups with a single integration have this menu.
  On the devices page, the **No integration** group and groups that list more than one integration don't have it.
- When you group a table by **Area**, select **Edit area** in the menu to [change the area's details](/docs/organizing/areas/#editing-an-area), or **Open area** to go to the area's page.
  The **Ungrouped** group, which holds the items without an area, doesn't have this menu.
- On the automations page, when you group by **Category**, **Area**, or **State**, select **Enable all** or **Disable all** in the menu to enable or disable the automations in that group.
  After you confirm, this changes all automations in the group that match your search and filters, even when the group is collapsed.
  **Enable all** only shows when at least one of those automations is disabled, and **Disable all** when at least one is enabled.

## Customizing columns

You can choose which columns a table shows, and in which order.

1. Above the table, select the {% icon "mdi:table-cog" %} **Customize table** button.
2. To hide or show a column, select the {% icon "mdi:eye" %} or {% icon "mdi:eye-off" %} icon next to it.
3. To change the order, drag a column by its {% icon "mdi:drag-horizontal-variant" %} handle to a new position.
4. To go back to the original layout, select **Restore defaults**.

   ![Screencast showing how to show, hide, and rearrange columns](/images/organizing/customize_columns.webp)

Some columns are hidden by default. For example:

- In the entities table, the **Device class** column shows the device class of each entity.
- In the devices table, the **Serial number** column shows the serial number of each device, if the integration provides one.

Like other columns, you can sort the table by these columns, and the search field also finds text in them.

Home Assistant remembers how you set up each table, including sorting, grouping, and columns. These settings are stored in your browser, so on another device or browser you start with the default layout.
