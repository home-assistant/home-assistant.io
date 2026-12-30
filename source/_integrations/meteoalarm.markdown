---
description: Instructions on how to get weather warnings for a European location or region from MeteoAlarm in Home Assistant.
ha_release: 0.93
ha_domain: meteoalarm
---

The **MeteoAlarm** {% term integration %} shows the weather warnings that national weather services in Europe publish on [MeteoAlarm](https://meteoalarm.org) (EUMETNET). It creates a binary sensor for a location or a region you choose. The sensor is on while there's a current warning there, and its attributes describe the most severe one, such as its level, type, headline and instructions. You can use it to get notified about storms, heavy rain, heat, or snow, or to show warnings on a dashboard.

The integration fetches each country's public MeteoAlarm feed every 5 minutes. No account or API key is needed.

## Use cases

- **Get notified about bad weather**: Send a warning's headline and instructions to your phone, or announce orange and red warnings on your speakers.
- **Prepare for a storm**: Retract the awnings and charge your home battery when there's a wind warning, in case the power goes out.
- **Keep the house cool**: Close the blinds in the morning when there's a high-temperature warning.
- **Show the warnings on a dashboard**: List every current warning with the [`meteoalarm.get_warnings`](/actions/meteoalarm.get_warnings/) action.
- **Keep an eye on other places**: Add your second home, your holiday destination, or the place where your family lives, in any country MeteoAlarm covers.

## Prerequisites

To get warnings for a location, such as your home, you don't need anything: you pick it on a map.

To get warnings for a region instead, you need its EMMA_ID code, or its name as MeteoAlarm uses it.
An EMMA_ID identifies a MeteoAlarm warning region, not an address.
It has five characters: the two-letter country code and three digits, such as `DK008` or `ES098`.

To find the EMMA_ID code:

1. Open the [MeteoAlarm EMMA_ID region explorer](https://saratoga-weather.org/meteoalarm-map/). Search for your address, or zoom in on your location.
2. Hover over your area.
   - The tooltip shows the code, for example **EMMA_ID: DK008**, and the region name next to **Name**.
   - The coordinates next to **Center** are the center of the region. **LAT** and **LON** below the map show the position of your cursor. Neither is the code.
3. Write down the code, or the region name.
   - You enter it in the **Region** field when you add the integration.

A code is the safest choice, because some regions have similar names. A name matches a whole region name, ignoring case, so "Ceuta" doesn't match "Costa - Ceuta".

{% include integrations/config_flow.md %}

When you add the integration, choose whether to get warnings for **A location** or for **A region name or code**. A location is the easiest choice: the sensor shows the warnings for the areas that contain it.

{% configuration_basic %}
Country:
    description: "The country whose MeteoAlarm feed to use. By default, this is the country of your Home Assistant, if MeteoAlarm covers it."
Location:
    description: "For a location: the place to get warnings for, on a map. By default, this is your home location."
Region:
    description: "For a region: the region's name as MeteoAlarm shows it, or its EMMA_ID code."
Language:
    description: "The language for the warning texts. By default, this is the language of your Home Assistant. Not every country publishes warnings in every language. If a warning isn't available in your language, the text is shown in the first language the feed has."
{% endconfiguration_basic %}

Home Assistant checks that it can load the country's feed before it adds the location or region. It can't check a region name, because MeteoAlarm's feeds only list regions that currently have a warning. If the sensor never turns on when MeteoAlarm shows a warning for your region, check the region name or code.

For a location, Home Assistant downloads MeteoAlarm's area outlines when you add it, to find the areas that contain it, and keeps that short list. Many feeds give a warning's area only as a code, and this list is how a location matches those warnings.

Home Assistant only reads the warnings of the country you choose. If the area outlines show that your location seems to be in another country, Home Assistant warns you before adding it. You can change the country or location, or use it anyway.

The outlines are rough in places, so the warning can be wrong near a border. If you're sure the country is right, set up a region instead, because a location there may not get any warnings. Home Assistant can't check countries that have no areas in the outlines, or a location that is in no area.

You can add several locations and regions, for example your home and a second home. Each location or region can be added once per language. A location added for your home location is named after your home, and its binary sensor is, for example, `binary_sensor.meteoalarm_home`.

## Reconfiguration

You can change an entry's location, region, country or language without removing it. You can also change from a region to a location, or back. The binary sensor and its history are kept.

If you set up MeteoAlarm in YAML, remove it from your `configuration.yaml` file first. Otherwise, the old region is added again when Home Assistant restarts.

1. Go to **Settings** > **Devices & services** and select the **MeteoAlarm** integration.
2. Next to the entry, select the three dots menu, then select **Reconfigure**.
3. Choose **A location** or **A region name or code**, change the values, and select **Submit**.

The entry's name changes to match, unless you renamed it or it was imported from YAML.

## Supported functionality

### Binary sensor

For each location or region, the integration creates a binary sensor:

- **On**: there's at least one current warning for the location or region.
- **Off**: there's no current warning. A warning that has expired doesn't turn the sensor on, even if the feed still lists it.

While the sensor is on, its attributes describe the most severe current warning. Warnings are ranked by their awareness level, then by severity. The attributes come from the warning's [CAP](https://en.wikipedia.org/wiki/Common_Alerting_Protocol) message and depend on the country, but usually include:

- `awareness_level`: the level and color, such as `3; orange; Severe`. Warnings are yellow (2), orange (3), or red (4).
- `awareness_type`: the type of weather, such as `1; Wind` or `8; forest-fire`.
- `event`, `headline`, `description`, and `instruction`: the warning's texts.
- `onset`, `effective` and `expires`: when the weather is expected to start, when the warning takes effect, and when it ends.
- `severity`, `certainty` and `urgency`: the CAP classification.
- `identifier`, `message_type`, `references` and `sent`: the CAP message fields. They identify each warning and link an update or cancellation to the warning it replaces.

An example of the attributes while the sensor is on:

```yaml
awareness_level: 3; orange; Severe
awareness_type: 8; forest-fire
event: Severe forest-fire warning
headline: Orange forest-fire for Hedmark, Oppland
description: >-
  High grass and heather fire hazard in areas without snow until significant
  amount of precipitation.
instruction: >-
  Be very careful with open fire. Follow the instructions from the local
  authorities.
onset: "2019-05-02T22:00:00+00:00"
expires: "2019-05-03T21:59:00+00:00"
severity: Severe
certainty: Likely
urgency: Immediate
identifier: 2.49.0.0.578.0.NO.190502140112.2805_190502
message_type: Alert
attribution: Information provided by MeteoAlarm
```

{% include integrations/actions.md %}

## Data updates

The integration {% term polling polls %} the country's MeteoAlarm feed every 5 minutes. If MeteoAlarm can't be reached, the error is logged once and the sensor becomes unavailable until the next successful update. If MeteoAlarm can't be reached when Home Assistant starts, the integration retries the setup later.

For a location, Home Assistant checks for newer area outlines at most once a month, and sooner when a warning has an area code it doesn't know yet.

## MeteoAlarm automation examples

The binary sensor turns on when your location or region gets a warning, so you can use it to be told about new weather warnings. Here is an idea to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Get notified about a new warning

Get a notification on your phone when your location or region gets a weather warning, with its headline, description and timing.

- **Trigger**: State changed
  - **Entity**: Your MeteoAlarm binary sensor
  - **From**: Off
  - **To**: On
- **Action**: Send a notification message
  - **Target**: Your phone
  - **Title** and **Message**: Templates that read the sensor's `headline`, `description`, `onset` and `expires` attributes, as in the YAML example below.

Using **From**: Off means you're notified when your location or region goes from no warnings to at least one. You aren't notified again for more warnings while the sensor is already on, or when the sensor comes back from unavailable while a warning is still current.

{% details "YAML example for a new warning notification" %}

{% example %}
automation: |
  alias: "Notify me about weather warnings"
  triggers:
    - trigger: state
      entity_id: binary_sensor.meteoalarm
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "{{ state_attr('binary_sensor.meteoalarm', 'headline') }}"
        message: >
          {{ state_attr('binary_sensor.meteoalarm', 'description') }}
          From {{ state_attr('binary_sensor.meteoalarm', 'onset') }}
          until {{ state_attr('binary_sensor.meteoalarm', 'expires') }}.
{% endexample %}

{% enddetails %}

Replace `binary_sensor.meteoalarm` with your sensor's entity ID, and `notify.my_phone` with your phone's notify entity.

## Known limitations

- The sensor shows one warning, the most severe one. When several warnings are current at once, use the [`meteoalarm.get_warnings`](/actions/meteoalarm.get_warnings/) action to get them all.
- The sensor is on from when a warning is published until it expires, which can be before the weather is expected. Some weather services, such as AEMET in Spain, publish warnings a day or two ahead. Use the `onset` attribute to see when the weather is expected to start.
- A location only gets the warnings from the feed of the country you chose. Near a border, add a second location or region for the neighboring country.
- A location can get fewer warnings than a region, because a warning may cover only part of a region. For example, the Met Office in the UK draws the area of each warning on a map, so an ice warning that names North West England may cover Carlisle but not Manchester.
- Not every country uses the same region names or codes in its feed, and some feeds keep warnings for a while after they expire.

## Troubleshooting

{% details "The MeteoAlarm YAML configuration import failed" %}

### Symptom: A repair issue says the MeteoAlarm YAML configuration import failed

After upgrading, Home Assistant shows the repair issue "The MeteoAlarm YAML configuration import failed", and there's no MeteoAlarm sensor for that region.

#### Description

Earlier versions of this integration were set up in YAML. When Home Assistant starts, it imports your YAML configuration and keeps the sensor's entity ID, `binary_sensor.meteoalarm` by default. The repair issue says why the import failed:

- **MeteoAlarm could not be reached**: Home Assistant couldn't load the country's feed.
- **MeteoAlarm has no feed for that country**: the country in your YAML configuration doesn't match a MeteoAlarm feed.

#### Resolution

1. If MeteoAlarm could not be reached, check your internet connection and restart Home Assistant to try again.
2. If MeteoAlarm has no feed for that country, correct the country in your YAML configuration and restart Home Assistant. The country must be written as in MeteoAlarm's feed address, `https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-<country>`, for example `united-kingdom`.
3. Alternatively, remove the YAML configuration and add the integration in the UI.

After a successful import, remove the `meteoalarm` binary sensor from your {% term "`configuration.yaml`" %} file and restart Home Assistant.

{% enddetails %}

{% details "The region may be only part of an area name" %}

### Symptom: A repair issue says the MeteoAlarm region may be only part of an area name

Home Assistant shows the repair issue "MeteoAlarm region ... may be only part of an area name".

#### Description

A region's name matches only a whole area name in MeteoAlarm's feed. Earlier versions also matched part of one, so an entry for "Rogaland" got the warnings for "Coast and fjords in Rogaland". Until you fix the repair, such an entry still gets the warnings for the areas whose names contain it. From Home Assistant 2027.7, it only gets warnings for an area with exactly its name.

#### Resolution

1. Select the repair issue, then choose how to fix it:
   - **Pick an area**: lists the areas whose names contain your region's name, from the warnings seen so far. Select the area you mean, or select your region's name to keep it as it is.
   - **Use my home location instead**: opens a form with your home location filled in. Check it, then submit the form to get the warnings for the areas that contain it.
2. The entry now uses that area or location, and its sensor keeps its entity ID.
3. To get warnings for more than one of the areas, add the others as new regions.

If the repair says the area is already configured, another entry already uses that area. Remove one of the two entries, then select the repair issue again.

{% enddetails %}

{% details "The sensor never turns on" %}

### Symptom: MeteoAlarm shows a warning for your region, but the sensor stays off

The MeteoAlarm website shows a current warning for your region, but the binary sensor stays off.

#### Description

MeteoAlarm's feeds only list regions that currently have a warning, so Home Assistant can't check the region you entered when you add it. If the name doesn't match the region in the feed, the sensor never turns on.

#### Resolution

1. Find your region's EMMA_ID code with the steps under [Prerequisites](#prerequisites).
2. Reconfigure the entry with its EMMA_ID code in the **Region** field, or change it to a location.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}

{% note %}
This integration is not affiliated with MeteoAlarm or EUMETNET.
{% endnote %}
