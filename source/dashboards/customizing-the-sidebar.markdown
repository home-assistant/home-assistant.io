---
title: "Customizing the sidebar"
description: "Reorder and hide the items in the Home Assistant sidebar with the mouse, by touch, or with the keyboard. Collapse the sidebar, hide it on one device, or reset it to its defaults."
related:
  - docs: /dashboards/
    title: Dashboards
  - docs: /dashboards/dashboards/
    title: Managing dashboards
  - docs: /docs/configuration/user-configuration/
    title: People and user configuration
  - docs: /docs/tools/quick-search/
    title: Quick search
---

The sidebar is the menu on the left side of Home Assistant.
It lists your dashboards, and gives you access to **Settings**, your notifications, and your user profile.
This page shows you how to put the items in the order you like, hide the ones you don't use, and change how much room the sidebar takes up.

Everyone can change their own sidebar.
To decide which dashboards are available in the sidebar for all users, you need to be an administrator.

This page is about the menu of Home Assistant.
For the view type that shows cards in a column next to the main content, refer to [Sidebar view](/dashboards/sidebar/).

## How sidebar changes are saved

Different changes apply to different places:

- The order of the items, and which items are hidden, are saved with your user account. They apply on every device where you sign in with that user. Other users keep their own sidebar.
- Whether the sidebar is collapsed, and the **Always hide the sidebar** setting, only apply to the browser or app you are using.
- Whether a dashboard is offered in the sidebar at all is decided by an administrator and applies to all users.

If one device needs a different sidebar than your other devices, sign in on that device with a separate user.
For example, use a separate user for a wall tablet.

## Reordering and hiding sidebar items

1. Open the **Edit sidebar** dialog in one of these ways:
   - Press and hold the sidebar header, where it says **Home Assistant**.
   - Go to {% my profile_preferences title="**User profile** > **Appearance**" %}. Next to **Change the order and hide items from the sidebar**, select **Edit**.

   ![The Edit sidebar dialog. Each item has a drag handle. Each item except the default dashboard also has a hide button.](/images/dashboards/sidebar-edit-dialog.png)
2. To move an item, drag it by its handle {% icon "mdi:drag-horizontal-variant" %} to the new position.
3. To hide an item, select the hide {% icon "mdi:eye" %} button next to it.
   - Result: The item is grayed out and moves to the end of the list.
   - You can't hide your default dashboard. It is marked with **(default)**.
4. To show a hidden item, select the show {% icon "mdi:eye-off" %} button next to it.
   - Some built-in dashboards aren't in the list until an administrator adds them to the sidebar. Examples are **Lights**, **Climate**, **Security**, and **Maintenance**. To add one, refer to [Adding a dashboard to the sidebar](#adding-a-dashboard-to-the-sidebar).
5. Select **Save**.
   - Result: The sidebar shows your items in the new order, on all devices where you are signed in.

**Settings**, **Notifications**, and your user profile are not in the list.
They always stay at the bottom of the sidebar.

## Reordering sidebar items with the keyboard

You can move items without a mouse.

1. Go to {% my profile_preferences title="**User profile** > **Appearance**" %}. Next to **Change the order and hide items from the sidebar**, select **Edit**.
2. Press `Tab` until an item in the list has the focus.
3. Press `↓` or `↑` to go to the item you want to move.
4. Move the item in one of these ways:
   - Press `Alt` + `↑` or `Alt` + `↓`. On macOS, press `Option` + `↑` or `Option` + `↓`.
   - Press `Space` to pick up the item, press `↑` or `↓` until it is in the right position, and then press `Space` again to drop it.
     - While you move the item, it is highlighted.
     - To stop moving the item, press `Esc`. The item stays where it is.
5. Press `Tab` until **Save** has the focus, and then press `Enter`.

Only visible items can be moved.

## Resetting the sidebar to its defaults

If you want to start over, you can restore the original order and show or hide the items as they were at the start.

1. Open the **Edit sidebar** dialog, as described in [Reordering and hiding sidebar items](#reordering-and-hiding-sidebar-items).
2. Select the menu {% icon "mdi:dots-vertical" %}, and then select **Reset to defaults**.
3. Confirm that you want to reset the sidebar.
   - Result: The dialog closes and the sidebar is back to its default configuration.

## Collapsing and expanding the sidebar

On a wide screen, you can collapse the sidebar to make more room for your dashboards.

1. In the sidebar header, select **Sidebar toggle** {% icon "mdi:menu-open" %}.
   - Result: The sidebar only shows icons. To see the name of an item, hover over its icon.
2. To expand the sidebar again, select **Sidebar toggle** {% icon "mdi:menu" %}.

On a narrow screen, such as a phone, the sidebar is hidden.
To open it, select **Sidebar toggle** {% icon "mdi:menu" %} in the top left.
To close it without opening another page, select anywhere outside the sidebar.

## Hiding the sidebar on one device

On a device where the sidebar is in the way, you can hide it.
For example, hide it on a wall tablet.

1. On that device, go to {% my profile_browser title="**User profile** > **This browser**" %}.
   - In the Home Assistant Companion app, this section is called **This mobile app**.
2. Turn on **Always hide the sidebar**.
   - Result: The sidebar is hidden, as it is on a phone. To open it, select **Sidebar toggle** {% icon "mdi:menu" %} in the top left.

## Adding a dashboard to the sidebar

Administrators decide which dashboards are offered in the sidebar for all users.
To add or remove a dashboard, refer to [Adding or removing a dashboard from the sidebar](/dashboards/dashboards/#adding-or-removing-a-dashboard-from-the-sidebar).
Each user can still hide it in their own sidebar.

## Opening a sidebar item from the keyboard

There is no keyboard shortcut that opens, collapses, or edits the sidebar.
To open one of its items without a mouse, use the [Quick search](/docs/tools/quick-search/).

Prerequisites:

- **Keyboard shortcuts** is turned on under {% my profile_browser title="**User profile** > **This browser**" %}.

To open a sidebar item from the keyboard:

1. Press `Ctrl`+`K`, or `Cmd`+`K` on a Mac.
   - Result: The Quick search opens. It lists the sidebar items under **Navigate**.
   - If you are an administrator, you can also press `c` to open the command palette directly.
2. Type the name of the item. For example, type `Energy`.
3. When the item is at the top of the list, press `Enter`.
