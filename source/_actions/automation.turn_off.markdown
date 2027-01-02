---
title: "Turn off automation"
action: automation.turn_off
domain: automation
description: "Disables an automation."
related_actions:
  - automation.turn_on
  - automation.toggle
---

Use this action to disable an automation. While it's off, the automation no longer listens for its {% term triggers %} and doesn't run.

By default, any actions the automation is running right now are stopped as well. You can keep them running by turning off **Stop actions**.

You can also disable an automation only for a while: set a **Duration**, and the automation turns itself back on when the time is up.

{% include actions/ui_header.md %}

To disable an automation from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target** (see [Targets](#targets)), select the automation you want to disable.
6. From the actions shown for that target, select **Turn off automation**.
7. _Optional_: turn off **Stop actions** if you want actions that are already running to finish.
8. _Optional_: set a **Duration** to turn the automation back on automatically after that time.
9. Select **Save**.

To disable an automation for a while without building an automation, open it in {% my automations title="**Settings** > **Automations & scenes**" %}, open the three-dots {% icon "mdi:dots-vertical" %} menu, and select **Disable for…**. Pick how long it should stay off.

### Options in the UI

{% options_ui %}
Stop actions:
  description: Whether actions that are running right now are stopped. On by default.
  required: false
Duration:
  description: How long the automation stays disabled. When the time is up, it is turned back on. Leave it empty, or set it to `0`, to keep the automation disabled until you turn it back on.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `automation.turn_off`. A basic example looks like this:

{% example %}
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
{% endexample %}

This disables the `automation.away_lighting` automation and stops anything it is running.

To let the running actions finish, set `stop_actions` to `false`:

{% example %}
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
  data:
    stop_actions: false
{% endexample %}

To disable the automation for two hours only, add a `duration`:

{% example %}
action: |
  action: automation.turn_off
  target:
    entity_id: automation.away_lighting
  data:
    duration: "02:00:00"
{% endexample %}

### Options in YAML

{% options_yaml %}
stop_actions:
  description: Whether actions that are running right now are stopped.
  required: false
  type: boolean
  default: true
duration:
  description: >
    How long the automation stays disabled, given as a duration such as `"02:00:00"` for two hours. When the time is up, the automation is turned back on. Leave it out, or set it to `0`, to keep the automation disabled until you turn it back on.
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/targets.md %}

## Good to know

- A disabled automation still shows up in your automation list, and its settings are kept. It just doesn't run.
- Stopping the running actions does not undo what the automation already did.
- While an automation is disabled for a set time, its `disabled_until` attribute shows when it will be turned back on.
- The timer is kept when Home Assistant restarts or automations are reloaded. If the time ran out while Home Assistant was stopped, the automation is turned back on at startup.
- Turning the automation on, or turning it off again without a duration, cancels the timer. Turning it off again with a new duration replaces the timer.
- If the automation has `initial_state` set in YAML, that setting wins at startup and the timer is dropped.

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### Automation: pause the motion lights while you watch a movie

Disable the motion lighting automation so the lights stay as they are during the movie.

- **Trigger**: Media player started playing
  - **Target**: Living room
- **Action**: Automation: Turn off automation
  - **Target**: Motion lights

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Pause the motion lights during a movie"
    triggers:
      - trigger: media_player.started_playing
        target:
          entity_id: media_player.living_room
    actions:
      - action: automation.turn_off
        target:
          entity_id: automation.motion_lights
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
