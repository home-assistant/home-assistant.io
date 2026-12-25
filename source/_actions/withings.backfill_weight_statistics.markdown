---
title: "Backfill weight statistics"
action: withings.backfill_weight_statistics
domain: withings
description: "Imports historical weight readings into the existing weight sensor's statistics."
---

The **Withings: Backfill weight statistics** action imports past weigh-ins into your existing weight sensor's long-term statistics.
Use it after setting up Withings to see readings from before Home Assistant started tracking your weight.
It doesn't create a new sensor or change the current reading.

You need administrator access to run this action.
Make sure [Recorder](/integrations/recorder/) is enabled and includes your account's weight sensor.
If the sensor doesn't exist yet, take a new measurement and let it sync to the Withings app and Home Assistant.
If the sensor is disabled, [enable it](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) first.

{% include actions/ui_header.md %}

To import your weight history from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Withings: Backfill weight statistics**.
6. Under **Account**, select the Withings account whose weight history you want to import.
7. Select **Save**.

This action does not support targets. In the UI, you are not prompted to choose an area, device, entity, or label.

### Options in the UI

{% options_ui %}
Account:
  description: The Withings account whose weight history you want to import.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `withings.backfill_weight_statistics`. A basic example looks like this:

{% example %}
action: |
  action: withings.backfill_weight_statistics
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
{% endexample %}

Replace `YOUR_CONFIG_ENTRY_ID` with the configuration entry ID of your Withings account.
To find it, select your **Account** in the action editor, then switch to YAML and copy the value of `config_entry_id`.

### Options in YAML

{% options_yaml %}
config_entry_id:
  description: The configuration entry ID of the Withings account to import.
  required: true
  type: string
{% endoptions_yaml %}

## Good to know

- Run the action once to import your history. Recorder handles new readings automatically.
- For each hour with weigh-ins, the action calculates the minimum, maximum, and mean weight. It groups readings by hour in UTC and skips the current and previous hour so Recorder can process recent readings.
- Recorder keeps the first statistics saved for each hour, whether they came from live readings or an import. Running the action again fills gaps but won't apply corrections to hours that already have statistics.
- The action skips hours without weigh-ins. It excludes unassigned or ambiguous readings and weight goals.
- Imported values use the unit of the sensor's existing statistics. If the sensor has no statistics yet, the action uses the sensor's current unit.

## Try it yourself

1. Go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}.
2. Search for and select **Withings: Backfill weight statistics**.
3. Under **Account**, select the Withings account whose history you want to import.
4. Select **Perform action**.
5. View your weight sensor in a [statistics graph card](/dashboards/statistics-graph/) covering the dates of your earlier weigh-ins.

Recorder may take a moment to save the imported statistics after the action finishes.
The import doesn't add individual readings to the sensor's state history.

## Troubleshooting

{% details "Recorder is not ready" %}

### Symptom

You see "Recorder is not ready. No weight statistics were imported. Try again later."

#### Description

Recorder is still recovering statistics after startup or didn't finish processing earlier changes in time.

#### Resolution

Wait for Recorder to catch up, then run the action again.

{% enddetails %}

{% details "Recorder could not recover missing statistics" %}

### Symptom

You see "Recorder could not recover missing statistics. Check the Recorder logs, resolve the database issue and restart Home Assistant before importing weight statistics."

#### Resolution

1. Go to {% my logs title="**Settings** > **System** > **Logs**" %} and check the Recorder errors.
2. Resolve the database issue and restart Home Assistant.
3. Once Recorder has finished starting up, run the action again.

{% enddetails %}

{% details "The weight sensor changed while importing statistics" %}

### Symptom

You see "The weight sensor changed while importing statistics. Run the action again."

#### Resolution

Check that the weight sensor still exists and is enabled.
If you changed its entity ID, wait for the change to take effect, then run the action again.

{% enddetails %}

{% details "The weight sensor's statistics have an unsupported unit" %}

### Symptom

You see "The weight sensor's statistics have an unsupported unit. Resolve the unit issue in Settings > Tools > Statistics before importing weight history."

#### Resolution

Go to {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} and resolve the unit issue for the weight sensor.
Then run the action again.

{% enddetails %}

{% details "Recorder skipped the import because the statistics changed" %}

### Symptom

The {% my logs title="Recorder logs" %} show a warning like "Skipping statistics import for sensor.weight because its metadata changed".

#### Description

The statistics settings, such as the unit, changed before Recorder could save the import.

#### Resolution

Check that the weight sensor uses the expected unit, then run the action again.

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
