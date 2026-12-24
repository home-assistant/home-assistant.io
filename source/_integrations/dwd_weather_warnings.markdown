---
description: Instructions on how to integrate Deutscher Wetterdienst weather warnings into Home Assistant.
ha_release: 0.51
ha_domain: dwd_weather_warnings
---

The **Deutscher Wetterdienst Weather Warnings** {% term integration %} uses the [Deutscher Wetterdienst (DWD)](https://www.dwd.de) as a source for current and advance weather warnings. The configured sensor checks for data every 15 minutes.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Warncell ID or name:
  description: Identifier of the region. It can be a warncell ID (integer) or a warncell name. It is heavily advised to use warncell ID because a warncell name is sometimes not unique. A list of valid warncell IDs and names can be found [here](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/cap_warncellids_csv.html). Some of the warncells are outdated but still listed. If the setup fails, search the list for a similar sounding warncell. If the warncell name is not unique, `" (not unique used ID)!"` will be added to the reported `region_name`.
Device tracker entity:
  description: A `device_tracker` entity that will be used to identify the warncell. The entity *has* to contain the attributes `latitude` and `longitude`. Setting either this field or `Warncell ID or name` is required, but not both.
{% endconfiguration_basic %}

### Attributes

| Attribute    | Description                            |
| ------------ | -------------------------------------- |
| `last_update` | *(time)* Time and date (UTC) of last update from DWD. |
| `region_name` | *(str)* Requested region name. This should be the same as the region name in the configuration, if a name was given. |
| `region_id` | *(int)* Region ID assigned by DWD. This should be the same as the region id in the configuration, if an id was given. |
| `warning_count` | *(int)* Number of issued warnings. There can be more than one warning issued at once. |
| `warning_<x>` | *(list)* The warning as a whole object containing the following attributes as nested attributes. |
| `warning_<x>_level` | *(int)* Issued warning level (0 - 4).<br/>0: Keine Warnungen <br/>1: Wetterwarnungen <br/>2: Warnungen vor markantem Wetter<br/>3: Unwetterwarnungen<br/>4: Warnungen vor extremem Unwetter |
| `warning_<x>_type` | *(int)* Issued warning type. More information can be found [here](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/warning_codes_pdf.pdf?__blob=publicationFile&v=5). |
| `warning_<x>_name` | *(str)* Warning name correlated with the warning type and represented as a short string. |
| `warning_<x>_headline` | *(str)* Official headline of the weather warning. |
| `warning_<x>_start` | *(time)* Starting time and date (UTC) of the issued warning. |
| `warning_<x>_end` | *(time)* Ending time and date (UTC) of the issued warning. |
| `warning_<x>_description` | *(str)* Details for the issued warning. |
| `warning_<x>_instruction` | *(str)* The DWD sometimes provides helpful information about precautions to take for the issued warning. |
| `warning_<x>_parameters` | *(list)* A list of additional warning parameters. More information can be found [here](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/warning_codes_pdf.pdf?__blob=publicationFile&v=5). |
| `warning_<x>_color` | *(str)* The DWD color of the warning encoded as `#rrggbb`. |

{% note %}
In the attribute name `x` is the counter of the warning starting from `1`.
{% endnote %}

## Deutscher Wetterdienst (DWD) Weather Warnings automation examples

Use the warning level sensors to hear about severe weather in time. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Read out level 3 warnings on a media player

When the current warning level reaches 3 during the day, set the volume of your media player and read out the headline, description, and instructions of each DWD warning.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Berlin Current warning level (`sensor.berlin_current_warning_level`)
  - **Above**: `2`
- **Condition**: State
  - **Entity**: Berlin Current warning level (`sensor.berlin_current_warning_level`)
  - **State**: `3`
- **Condition**: Time
  - **After**: `06:20`
  - **Before**: `22:00`
- **Action**: Set media player volume
  - **Target**: Living room (`media_player.living_room`)
  - **Level**: `0.14`
- **Action**: Speak
  - **Target**: Google Translate German (`tts.google_translate_de_de`)
  - **Media player entity**: Living room (`media_player.living_room`)
  - **Message**: The warnings, using the template from the YAML example

{% details "YAML example for reading out weather warnings" %}

Replace the entity IDs with the ones of your DWD warning level sensor, media player, and text-to-speech entity.

{% example %}
automation: |
  alias: "DWD warning at level 3"
  description: "Read out DWD warnings at level 3"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.berlin_current_warning_level
      above: 2
  conditions:
    - condition: state
      entity_id: sensor.berlin_current_warning_level
      state: "3"
    - condition: time
      after: "06:20:00"
      before: "22:00:00"
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.living_room
      data:
        volume_level: 0.14
    - action: tts.speak
      target:
        entity_id: tts.google_translate_de_de
      data:
        media_player_entity_id: media_player.living_room
        message: >
          {% set s = 'sensor.berlin_current_warning_level' %}
          {% set count = state_attr(s, 'warning_count') | int(0) %}
          Warning! There are {{ count }} weather warnings from DWD.
          {% for i in range(1, count + 1) %}
            {% set headline = state_attr(s, 'warning_' ~ i ~ '_headline') %}
            {% set desc = state_attr(s, 'warning_' ~ i ~ '_description') %}
            {% set instr = state_attr(s, 'warning_' ~ i ~ '_instruction') %}
            {% if headline and desc %}
              Warning {{ i }}: {{ headline }}. {{ desc }}
              {% if instr %} {{ instr }} {% endif %}
            {% endif %}
          {% endfor %}
{% endexample %}

{% enddetails %}

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}
