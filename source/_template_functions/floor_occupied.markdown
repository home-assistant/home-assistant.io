---
title: "Check if a floor is occupied: floor_occupied"
function_name: "floor_occupied"
description: "Returns whether any area on a given floor is occupied, based on the occupancy sensor of each area."
available_as:
  - function
  - filter
category: floor
return_type: boolean
limited: false
since: "2027.1"
related_functions:
  - floor_areas
  - floor_entities
  - floor_id
  - floor_name
  - floors
---

The `floor_occupied` template function tells you whether anyone is on a given {% term floor %}. You can specify the floor by its name (like _"Ground Floor"_) or by its internal ID. It looks at the occupancy {% term sensor %} set on each {% term area %} of that floor, and the floor counts as occupied when any of those areas is occupied.

This is useful when you want to act on a whole floor instead of a single room. For example, you could turn off the lights upstairs when nobody is there anymore, lower the heating on a floor that has been empty for a while, or show on a dashboard which floors are in use.

The function returns one of three values:

- `true` when the occupancy sensor of at least one area on the floor is on.
- `false` when at least one area's occupancy sensor is off and none are on.
- `none` when no area on the floor has an occupancy sensor, or all of them are unavailable or unknown.

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ floor_occupied("Ground Floor") }}'
type: boolean
output: "true"

---
filter: '{{ "Ground Floor" | floor_occupied }}'
type: boolean
output: "true"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
floor_occupied(
    floor_id_or_name: str,
) -> bool | None
```

### Function parameters

The following parameters can be provided to this function.

{% function_parameters %}
floor_id_or_name:
  description: >
    The name or ID of the floor. You can find floor IDs in {% my areas title="**Settings** > **Areas, labels & zones**" %}.
  required: true
  type: string
{% endfunction_parameters %}

## Good to know

- Only areas that have an occupancy sensor set are taken into account. Areas without one are ignored.
- An occupancy sensor is a binary sensor with the motion or occupancy device class.
- A template using `floor_occupied` updates whenever one of the floor's occupancy sensors changes. It does not update when you move an area to another floor or change an area's occupancy sensor, until it renders again.
- Returns `none` for a floor that does not exist.
- Not available in limited templates, because it reads the state of entities.

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### Turn off the lights on an empty floor

Use `floor_occupied` in an {% term automation %} {% term condition %} to turn off every light on the first floor once nobody is there anymore. Comparing with `false` makes sure nothing happens when the floor has no working occupancy sensors.

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ floor_occupied("First Floor") == false }}
  action:
    - action: light.turn_off
      target:
        floor_id: first_floor
{% endexample %}

### List the floors that are in use

Loop through all floors and show the names of the ones that are occupied, using [`floors`](/template-functions/floors/) and [`floor_name`](/template-functions/floor_name/).

{% example %}
template: |
  {% for id in floors() if floor_occupied(id) %}
    {{ floor_name(id) }}
  {% endfor %}
type: string
output: |
  Ground Floor
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
