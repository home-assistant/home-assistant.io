---
title: "Poll temperature sensors simultaneously"
action: onewire.poll_simultaneous
domain: onewire
response: optional
description: "Triggers a simultaneous temperature conversion on the 1-Wire bus and updates eligible temperature sensors."
---

Use this action to trigger a single bus-wide temperature conversion on `owserver` for all externally powered root-bus temperature sensors (families `10`, `22`, `28`, `3B`, `42`), wait for the conversion delay, and read the converted values without triggering individual conversions.

This is intended for large or long 1-Wire buses where individual 30-second entity polling causes bus lock contention or update delays. On mixed buses, externally powered root-bus sensors are updated simultaneously first, and parasitically powered sensors (`power=0`) or sensors behind `1F` couplers can optionally be polled sequentially afterward.

{% include actions/ui_header.md %}

To run this action from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **1-Wire: Poll temperature sensors simultaneously**.
6. Optionally select a **1-Wire hub**, specific **Entities**, override **Conversion wait time**, or toggle **Include parasitic sensors**.
7. Select **Save**.

### Options in the UI

{% options_ui %}
1-Wire hub:
  description: Optional config entry ID of the 1-Wire integration to poll. Defaults to all loaded 1-Wire hubs.
  required: false
Entities:
  description: Optional subset of 1-Wire temperature sensor entities to update. Defaults to all enabled eligible temperature sensors.
  required: false
Conversion wait time:
  description: Override the wait delay after triggering the simultaneous conversion, in seconds (`0.1`–`2.0`). By default, derived from the highest enabled **Temperature resolution** (`tempres`) entity, or `0.85 s` (12-bit) when unknown.
  required: false
Include parasitic sensors:
  description: Also poll parasitically powered sensors and sensors behind `1F` couplers sequentially using their regular path. Enabled by default.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `onewire.poll_simultaneous`. A basic example looks like this:

{% example %}
action: |
  action: onewire.poll_simultaneous
{% endexample %}

This polls all eligible temperature sensors across all loaded 1-Wire hubs using a conversion wait derived from the configured sensor precision.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: >
    Optional config entry ID of a specific 1-Wire hub to poll. Defaults to all
    loaded 1-Wire hubs.
  required: false
  type: string
entity_id:
  description: >
    Optional list of 1-Wire temperature sensor entity IDs to update. Defaults to
    all enabled eligible temperature sensors.
  required: false
  type: [string, list]
conversion_wait:
  description: >
    Override the delay in seconds (`0.1`–`2.0`) after triggering the
    simultaneous conversion. Defaults to a value derived from the highest
    known hardware resolution on enabled `tempres` select entities (`0.15` for
    9-bit, `0.25` for 10-bit, `0.45` for 11-bit, `0.85` for 12-bit), or
    `0.85` when unknown.
  required: false
  type: float
include_parasitic:
  description: >
    Also poll parasitically powered sensors and coupler-branch sensors
    sequentially using their regular path.
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

When you provide a response variable, the action returns a mapping with two integer fields:

- `powered`: number of externally powered root-bus sensors successfully polled simultaneously.
- `parasitic`: number of parasitic and coupler-branch sensors successfully polled sequentially.

```yaml
powered: 27
parasitic: 3
```

## Good to know

- If you use this action in a periodic automation on a large bus, disable automatic polling for the 1-Wire integration in **System options** so Home Assistant does not interleave sequential 30-second polls with simultaneous broadcasts.
- If you rely on a reduced conversion wait (for example, 9-bit or 11-bit precision) with automatic polling disabled, make sure each sensor's stored resolution (`tempres`) matches the configured precision; after a bus power-cycle, sensors revert to their EEPROM default (typically 12-bit).
- Sensors behind `1F` (DS2409) couplers are polled sequentially rather than via the root-bus broadcast, because DS2409 couplers isolate inactive branches.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: Poll a large 1-Wire bus on a fixed schedule

When you disable automatic polling for a large bus, trigger simultaneous polling every 30 seconds instead.

- **Trigger**: Time pattern, every 30 seconds
- **Action**: 1-Wire: Poll temperature sensors simultaneously

{% details "YAML example for periodic large-bus polling" %}

{% example %}
automation: |
  alias: "Poll 1-Wire temperature sensors every 30 seconds"
  triggers:
    - trigger: time_pattern
      seconds: "/30"
  actions:
    - action: onewire.poll_simultaneous
{% endexample %}

{% enddetails %}

### Automation: Poll and inspect the response counts

Store the action result in a response variable to check how many externally powered and parasitic sensors were updated, for example to alert if no sensors responded.

- **Trigger**: Time pattern, every 5 minutes
- **Action**: 1-Wire: Poll temperature sensors simultaneously
  - **Response variable**: `poll_result`
- **If-then**: Check `{% raw %}{{ poll_result.powered + poll_result.parasitic == 0 }}{% endraw %}` and send a notification

{% details "YAML example using a response variable" %}

{% example %}
automation: |
  alias: "Alert if simultaneous 1-Wire poll updates no sensors"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  actions:
    - action: onewire.poll_simultaneous
      response_variable: poll_result
    - if:
        - condition: template
          value_template: "{{ poll_result.powered + poll_result.parasitic == 0 }}"
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: >
              1-Wire simultaneous poll returned 0 updated sensors.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
