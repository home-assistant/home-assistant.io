---
description: Instructions on how to integrate Twente Milieu with Home Assistant.
ha_release: 0.97
ha_domain: twentemilieu
---

The **Twente Milieu** {% term integration %} enables you to monitor the upcoming waste collection schedules provided by [Twente Milieu](https://www.twentemilieu.nl/), a waste collection company serving municipalities in the Twente region of the Netherlands, including Enschede, Hengelo, Almelo, Borne, Hof van Twente, Oldenzaal, and Losser. This integration helps you stay informed about the next pickup dates for different types of waste (like organic, paper, plastic, and non-recyclable), ensuring you never miss a collection day.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Postal code:
  description: The postal code of the address, for example "7500AA".
House number:
  description: The house number of the address.
House letter/additional:
  description: The house letter or additional information of the address, if applicable.
{% endconfiguration_basic %}

## Use cases

With the Twente Milieu integration, you can:

- Monitor upcoming waste collection dates for different waste types
- Create automations to remind you to put out your waste bins before collection day
- View all your upcoming waste pickups in the calendar dashboard
- See at a glance when your next waste collection is due

## Supported functionality

### Calendar

The integration provides a {% term calendar %} entity that displays all upcoming waste collection dates from Twente Milieu. You can view this calendar in your {% my calendar title="Calendar dashboard" %}.

### Sensors

This integration creates a sensor for the next collection date of each waste type:

- **Organic waste pickup**: The next collection date for organic waste.
- **Packages waste pickup**: The next collection date for packaging waste, such as plastic, metal, and drink cartons.
- **Paper waste pickup**: The next collection date for paper and cardboard.
- **Non-recyclable waste pickup**: The next collection date for non-recyclable waste.
- **Christmas tree pickup**: The next collection date for Christmas trees, which only has a date during the seasonal collection period.

Each sensor shows the next scheduled date for its waste type, so you know when to put out which bin.

## Twente Milieu automation examples

Use the Twente Milieu calendar to get reminders about your waste collection. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying the evening before the pickup day

Send a notification to your phone the evening before collection day, so you remember to put out the correct bin. The automation runs 12 hours before the calendar event starts.

- **Trigger**: Calendar
  - **Event**: Event start
  - **Offset**: 12 hours before
  - **Entity**: Twente Milieu (`calendar.twente_milieu`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Garbage day!`
  - **Message**: The waste type, using the template from the YAML example

{% details "YAML example for a notification the evening before the pickup day" %}

Replace the entity IDs with the ones of your Twente Milieu calendar and notification device.

{% example %}
automation: |
  alias: "Reminder to put out the bin"
  triggers:
    - trigger: calendar
      event: start
      entity_id: calendar.twente_milieu
      offset: "-12:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Garbage day!"
        message: >
          Reminder: Tomorrow is {{ trigger.calendar_event.summary }} pickup
          day. Don't forget to put out the bin!
{% endexample %}

{% enddetails %}

### Automation: Notifying in the evening to bring in the empty bin

Send a notification to remind you to bring the empty bin back in after collection. The automation runs 4 hours before the calendar event ends, in the evening of the pickup day.

- **Trigger**: Calendar
  - **Event**: Event end
  - **Offset**: 4 hours before
  - **Entity**: Twente Milieu (`calendar.twente_milieu`)
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Bring in the bin!`
  - **Message**: `Reminder: The waste has been collected today. Don't forget to bring in your empty bin!`

{% details "YAML example for a notification to bring in the empty bin" %}

Replace the entity IDs with the ones of your Twente Milieu calendar and notification device.

{% example %}
automation: |
  alias: "Reminder to bring in the bin"
  triggers:
    - trigger: calendar
      event: end
      entity_id: calendar.twente_milieu
      offset: "-4:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Bring in the bin!"
        message: >
          Reminder: The waste has been collected today. Don't forget to
          bring in your empty bin!
{% endexample %}

{% enddetails %}

## Data updates

The integration updates its information by {% term polling %} the Twente Milieu service every hour. This ensures your waste collection schedule in Home Assistant stays current.

## Known limitations

- Home Assistant currently doesn't support translating calendar items. Therefore, waste collection events in the calendar will always be displayed in English, regardless of your language settings.

## Troubleshooting

There are no commonly known issues with this integration.

## Removing the integration

This integration follows standard integration removal. No additional steps are required.

{% include integrations/remove_device_service.md %}
