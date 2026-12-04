---
type: card
title: "Timer list card"
sidebar_label: Timer list
description: "The timer list card shows the timers in a timer list with a live countdown, and lets you start, pause, extend, and cancel them."
related:
  - docs: /integrations/timer_list/
    title: Timer list integration
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
---

The timer list card shows the timers of a [timer list](/integrations/timer_list/) {% term entity %}. Each timer shows its remaining time, which counts down live, and a progress bar. From the card, you can start new timers. You can also pause active timers, resume paused timers, add time to active or paused timers, and cancel timers.

A timer list is provided by another {% term integration %}. If you don't have any timer list entities, the card has nothing to show.

## Adding the timer list card to a dashboard

1. [Add the card using the **Add card** button](/dashboards/cards/#adding-cards-to-your-dashboard).
   - In the **By card** dialog, select the **Timer list** card.
2. In the **Entity** dropdown menu, select the timer list you want to show.
3. Optionally, enter a **Title** and select a **Theme**.
4. If you don't want people to start new timers from this card, turn on **Hide the add timer button**.
5. Select **Save**.

## Using the card

- **Start a timer**: Select **Add timer** at the top of the card. Enter a **Duration** and, optionally, a **Name**, then select **Start**. Timers without a name are shown with their original duration, for example _5 minutes_.
- **Pause or resume a timer**: Select the pause {% icon "mdi:pause" %} or play {% icon "mdi:play" %} button next to the timer. A paused timer shows _(paused)_ after its name.
- **Add time**: Select **+1:00** to add one minute to the timer.
- **Cancel a timer**: Select the close {% icon "mdi:close" %} button next to the timer.

When a timer finishes, it shows _(finished)_ after its name and moves to the top of the list. It stays visible for 5 minutes, so you can see which timer just went off. To remove it earlier, select the close {% icon "mdi:close" %} button. Active timers come next, followed by paused timers. Within each group, the timer that finishes first is at the top.

If no timers are active, paused, or recently finished, the card shows **No active timers**.

Not every integration supports every feature. The card only shows the buttons that the timer list supports. For example, if the timer list can't pause timers, the pause button is not shown.

### Timer list dialog

When you select a timer list entity elsewhere on a dashboard, for example in an [entities card](/dashboards/entities/), its dialog shows the same list of timers. In the dialog, the **Add timer** button is at the bottom of the list.

## YAML configuration

All options for this card can be configured via the user interface.

The following YAML options are available when you use YAML mode or just prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`timer-list`"
  type: string
entity:
  required: true
  description: The entity ID of the timer list to show. It must be an entity of the `timer_list` domain.
  type: string
title:
  required: false
  description: The title of the card.
  type: string
theme:
  required: false
  description: Override the used theme for this card with any loaded theme. For more information about themes, see the [frontend documentation](/integrations/frontend/).
  type: string
hide_create:
  required: false
  description: Hide the **Add timer** button, so timers can't be started from the card. You can still pause, extend, and cancel the timers in the list.
  type: boolean
  default: false
{% endconfiguration %}

## Examples

Show the kitchen timers with a title:

```yaml
type: timer-list
entity: timer_list.kitchen
title: "Kitchen timers"
```

Show the timers without the **Add timer** button, for example on a wall tablet where timers are only started by voice:

```yaml
type: timer-list
entity: timer_list.kitchen
hide_create: true
```
