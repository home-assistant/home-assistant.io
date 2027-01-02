---
title: "Get charging history"
action: teslemetry.get_charging_history
domain: teslemetry
response: required
description: "Returns the past Supercharger sessions of a vehicle."
---

The **Teslemetry: Get charging history** action returns the past Supercharger sessions of your Tesla vehicle, with the location, energy, and cost of each session.

Use it to review what you spent on Supercharging, for example by sending yourself a monthly summary.

{% include actions/ui_header.md %}

To get the charging history from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **Teslemetry: Get charging history**.
6. Select the **Vehicle** to get the charging history for.
7. _Optional_: set the **Start time** and **End time** to limit the date range.
8. In the **Response variable** field, enter a name to store the sessions, such as `charging_history`.
9. Select **Save**.

### Options in the UI

{% options_ui %}
Vehicle:
  description: The vehicle to get the charging history for.
Start time:
  description: The start of the date range to include. If omitted, the range starts with the first session.
  required: false
End time:
  description: The end of the date range to include. If omitted, the range ends now.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `teslemetry.get_charging_history`. A basic example looks like this:

{% example %}
action: |
  action: teslemetry.get_charging_history
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    start_time: "2026-08-01 00:00:00"
    end_time: "2026-09-01 00:00:00"
  response_variable: charging_history
{% endexample %}

This gets the Supercharger sessions from August 2026 and stores them in the `charging_history` response variable.

### Options in YAML

{% options_yaml %}
device_id:
  description: >
    The ID of the vehicle to get the charging history for.
  required: true
  type: string
start_time:
  description: >
    The start of the date range to include. If omitted, the range starts with the first session.
  required: false
  type: datetime
end_time:
  description: >
    The end of the date range to include. If omitted, the range ends now.
  required: false
  type: datetime
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response contains a `sessions` list, with the newest session first. Each session includes the following fields:

- `session_id`: The ID of the session.
- `vin`: The vehicle identification number (VIN).
- `site_location_name`: The name of the Supercharger location.
- `charge_start_date_time`: When charging started.
- `charge_stop_date_time`: When charging stopped.
- `unlatch_date_time`: When the charging cable was unlatched.
- `country_code`: The country of the Supercharger, such as `AU`.
- `billing_type`: How the session was billed, such as `IMMEDIATE`.
- `energy`: The energy billed in kWh, or empty if the session wasn't billed by kWh.
- `costs`: The total amount for each currency, including tax.
- `fees`: The individual fees, such as charging and parking, with their rate, usage, amount, and payment status.
- `invoices`: The file name, content ID, and type of each invoice.

A shortened example of the response looks like this:

```yaml
sessions:
  - session_id: "100000002"
    site_location_name: "Coolangatta, QLD"
    charge_start_date_time: "2026-08-02T21:20:05+10:00"
    charge_stop_date_time: "2026-08-02T21:48:31+10:00"
    energy: 30.0
    costs:
      AUD: 15.0
```

## Good to know

- The action requires the `Vehicle Charging Management` scope, and fails with an error if your Teslemetry account hasn't granted it.
- A start or end time without a UTC offset uses your Home Assistant time zone.

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
