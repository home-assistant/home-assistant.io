---
title: "Schedule holiday"
action: vicare.schedule_holiday
domain: vicare
description: "Schedules a holiday program of the heating device."
related_actions:
  - vicare.cancel_holiday
---

The **Viessmann ViCare: Schedule holiday** action schedules a holiday program of your Viessmann heating device for a start and an end date. The device switches to the program on the start date and back to its normal operation after the end date.

{% include actions/ui_header.md %}

To schedule a holiday from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Viessmann ViCare: Schedule holiday**.
6. Select what you want to control. Under **By target** (see [Targets](#targets)), select the climate entity of your Viessmann device.
7. Enter the **Start date** and the **End date**.
8. Select **Save**.

### Options in the UI

{% options_ui %}
Program:
  description: The holiday program to use, **Holiday** or **Holiday at home**. Defaults to **Holiday**.
  required: false
Start date:
  description: The first day of the holiday.
  required: true
End date:
  description: The last day of the holiday.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `vicare.schedule_holiday`. A basic example looks like this:

{% example %}
action: |
  action: vicare.schedule_holiday
  target:
    entity_id: climate.living_room
  data:
    start_date: "2026-12-20"
    end_date: "2027-01-06"
{% endexample %}

This schedules the **Holiday** program from December 20, 2026, to January 6, 2027.

### Options in YAML

{% options_yaml %}
program:
  description: The holiday program to use, `holiday` or `holiday_at_home`.
  required: false
  type: string
  default: holiday
start_date:
  description: The first day of the holiday, as `YYYY-MM-DD`.
  required: true
  type: string
end_date:
  description: The last day of the holiday, as `YYYY-MM-DD`. It must not be before the start date.
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## Good to know

- The holiday program applies to the whole device, not only to the heating circuit of the climate entity you target. Target only one climate entity per device. Each additional entity sends the same command again, which counts against the daily API limit.
- Not every device has the **Holiday at home** program. If yours doesn't, the action fails with the error "This device does not support the holiday_at_home program".
- Some devices don't accept a holiday that starts and ends on the same day. The action then fails with an error that starts with "Unable to schedule the holiday program".
- The **Holiday** and **Holiday at home** binary sensors show whether the program is active. Their start and end date sensors show the scheduled dates.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Schedule the holiday from a calendar

This automation schedules the holiday program when an all-day event called "Holiday" starts in your calendar. All-day events end on the day after their last day, so the end date is moved back by one day.

- **Trigger**: Calendar
  - **Entity**: Family (`calendar.family`)
  - **Event**: Event start
- **Condition**: Template
  - **Value template**: The event is an all-day event called "Holiday"
- **Action**: Viessmann ViCare: Schedule holiday
  - **Target**: Living room (`climate.living_room`)
  - **Start date**: The first day of the event
  - **End date**: The last day of the event

{% details "YAML example for scheduling the holiday from a calendar" %}

{% example %}
automation: |
  alias: "Schedule the heating holiday from the calendar"
  triggers:
    - trigger: calendar
      event: start
      entity_id: calendar.family
  conditions:
    - condition: template
      value_template: >
        {{ trigger.calendar_event.all_day
           and trigger.calendar_event.summary == 'Holiday' }}
  actions:
    - action: vicare.schedule_holiday
      target:
        entity_id: climate.living_room
      data:
        start_date: "{{ trigger.calendar_event.start }}"
        end_date: >
          {{ (as_datetime(trigger.calendar_event.end)
              - timedelta(days=1)).date() }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
