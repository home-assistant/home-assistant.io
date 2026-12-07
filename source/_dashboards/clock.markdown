---
type: card
title: "Clock card"
sidebar_label: Clock
description: "The Clock card shows the current time as a digital or an analog clock, in different sizes and time zones."
related:
  - docs: /docs/configuration/basic/
    title: Set your time zone
  - docs: /dashboards/date/
    title: Date card
  - docs: /dashboards/cards/
    title: Dashboard cards
---

The Clock card shows the current time as a digital or an analog clock.
You can choose the size, show the date, and use another time zone, for example to show the time in another city.

<p class='img'>
<img src='/images/dashboards/clock_card_analog_minute_ticks_border.png' alt='Analog clock with a border, a mark for every minute, and a red seconds hand'>
For example, an analog clock card. The default style is digital.
</p>

{% include dashboard/edit_dashboard.md %}

## Card settings

You can configure all options of this card in the UI.
Some settings are only shown for one clock style.

{% configuration_basic %}
Title:
  description: Adds a title to the top of the card.
Clock style:
  description: "Sets the style of the clock to **Digital** or **Analog**. The default is **Digital**."
Clock size:
  description: "Sets the size of the clock to **Small**, **Medium**, or **Large**. The default is **Small**."
Display seconds:
  description: Shows the seconds. On an analog clock, this adds a seconds hand.
No background:
  description: Removes the background of the card.
Date:
  description: "Shows the date with the time. Select a preset, like **Short** or **Long**, or select **Custom** to choose and order the date parts yourself. If you leave it empty, no date is shown. For the presets and parts, refer to [Formatting the date](/dashboards/date/#formatting-the-date) on the Date card page."
Time format:
  description: "This setting is only shown for the digital clock. **Use user settings** follows the time format in your user profile. You can also select **Auto (use language setting)**, **Use system locale**, **12 hours (AM/PM)**, or **24 hours**."
Border:
  description: Shows a border around the clock. This setting is only shown for the analog clock.
Ticks:
  description: "Sets the marks on the outside of the clock to **None**, **Quarter** (every 15 minutes), **Hour** (every hour), or **Minute** (every minute). The default is **Hour**. This setting is only shown for the analog clock."
Seconds motion:
  description: "This setting is only shown for the analog clock, when **Display seconds** is on. **Continuous** moves the seconds hand smoothly, **Tick** moves it in steps of one second. The default is **Continuous**."
Clock face style:
  description: "This setting is only shown for the analog clock, when **Ticks** isn't **None**. **Markers** shows simple marks, **Numbers** shows numbers at the marks, and **Roman numerals** shows Roman numerals at the marks. For example, with **Quarter** ticks, you see 12, 3, 6, and 9. The default is **Markers**."
Time zone:
  description: Sets the time zone of the clock. By default, the clock uses the time zone setting of your user profile.
{% endconfiguration_basic %}

## YAML configuration

The following YAML options are available when you use YAML mode or prefer to use YAML in the code editor in the UI.

{% configuration %}
type:
  required: true
  description: "`clock`"
  type: string
title:
  description: Adds a title to the top of the card.
  type: string
  required: false
clock_style:
  description: Sets the style of the clock.
  type: list
  required: false
  default: digital
  keys:
    digital:
      description: Shows a digital clock.
    analog:
      description: Shows an analog clock.
clock_size:
  description: Sets the size of the clock.
  type: list
  required: false
  default: small
  keys:
    small:
      description: Shows a small clock.
    medium:
      description: Shows a medium clock.
    large:
      description: Shows a large clock.
show_seconds:
  description: Shows the seconds. On an analog clock, this adds a seconds hand.
  type: boolean
  required: false
  default: false
no_background:
  description: Removes the background of the card.
  type: boolean
  required: false
  default: false
date_format:
  description: "Shows the date with the time, either as a preset or as a list of date parts. If left empty, no date is shown. For the available presets and parts, refer to [Formatting the date](/dashboards/date/#formatting-the-date) on the Date card page."
  type: [string, list]
  required: false
time_format:
  description: "Sets the time format of the digital clock to `language`, `system`, `12`, or `24`. If not set, the card uses the time format of your user profile."
  type: string
  required: false
time_zone:
  description: "Sets the time zone of the clock, for example `Europe/London`. If not set, the card uses the time zone setting of your user profile."
  type: string
  required: false
border:
  description: Shows a border around the clock. Only applies to the analog clock.
  type: boolean
  required: false
  default: false
ticks:
  description: Sets the marks on the outside of the clock. Only applies to the analog clock.
  type: list
  required: false
  default: hour
  keys:
    none:
      description: Shows no marks, only the hands.
    quarter:
      description: Shows a mark every 15 minutes.
    hour:
      description: Shows a mark every hour.
    minute:
      description: Shows a mark every minute.
seconds_motion:
  description: Sets how the seconds hand moves, when `show_seconds` is `true`. Only applies to the analog clock.
  type: list
  required: false
  default: continuous
  keys:
    continuous:
      description: The seconds hand moves smoothly.
    tick:
      description: The seconds hand moves in steps of one second.
face_style:
  description: Sets the marks on the clock face, when `ticks` isn't `none`. Only applies to the analog clock.
  type: list
  required: false
  default: markers
  keys:
    markers:
      description: Shows simple marks.
    numbers_upright:
      description: Shows numbers at the marks.
    roman:
      description: Shows Roman numerals at the marks.
{% endconfiguration %}

### Examples

This example shows a small digital clock with the default settings:

```yaml
type: clock
```

<p class='img'>
<img src='/images/dashboards/clock_card_default.png' alt='Small digital clock showing 21:50'>
A small digital clock
</p>

This example shows a large clock in 12-hour format with seconds, for example for a dashboard on a tablet:

```yaml
type: clock
clock_size: large
time_format: "12"
show_seconds: true
```

<p class='img'>
<img src='/images/dashboards/clock_card_large.png' alt='Large digital clock showing 09:50 PM with 28 seconds'>
A large digital clock with seconds
</p>

This example shows a medium clock in 12-hour format, for example for a dashboard on a computer:

```yaml
type: clock
clock_size: medium
time_format: "12"
show_seconds: false
```

<p class='img'>
<img src='/images/dashboards/clock_card_medium.png' alt='Medium-sized digital clock showing 09:50 PM'>
A medium-sized digital clock
</p>

This example shows a medium clock in 24-hour format with seconds, in the London time zone, with a title:

```yaml
type: clock
clock_size: medium
time_format: "24"
show_seconds: true
time_zone: Europe/London
title: London 💂
```

<p class='img'>
<img src='/images/dashboards/clock_card_london.png' alt='Digital clock titled London, showing 21:50 with 28 seconds'>
A clock in the London time zone
</p>

This example shows a medium clock in 12-hour format with seconds, in the New York time zone, with a title:

```yaml
type: clock
clock_size: medium
time_format: "12"
show_seconds: true
time_zone: America/New_York
title: New York 🦅
```

<p class='img'>
<img src='/images/dashboards/clock_card_new_york.png' alt='Digital clock titled New York, showing 04:50 PM with 28 seconds'>
A clock in the New York time zone
</p>

This example shows a medium clock with the date below the time, using the long date preset:

```yaml
type: clock
clock_size: medium
date_format: long
```

This example shows a medium analog clock with a mark for every hour and no border:

```yaml
type: clock
clock_style: analog
clock_size: medium
border: false
ticks: hour
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_hour_ticks.png' alt='Analog clock without a border, with a mark for every hour'>
An analog clock with hour marks
</p>

This example shows a medium analog clock with a border, a mark for every minute, and a seconds hand:

```yaml
type: clock
clock_style: analog
clock_size: medium
show_seconds: true
border: true
ticks: minute
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_minute_ticks_border.png' alt='Analog clock with a border, a mark for every minute, and a red seconds hand'>
An analog clock with minute marks and a seconds hand
</p>

This example shows a medium analog clock in the Mountain time zone, with a title, a border, a seconds hand, and no marks:

```yaml
type: clock
clock_style: analog
clock_size: medium
show_seconds: true
border: true
ticks: none
time_zone: America/Denver
title: Mountain Time
```

<p class='img'>
<img src='/images/dashboards/clock_card_analog_no_ticks_border_title_mountain_time.png' alt='Analog clock titled Mountain Time, with a border, no marks, and a red seconds hand'>
An analog clock with a title and no marks
</p>
