---
title: "Get final prices"
action: ecosmart.get_final_prices
domain: ecosmart
response: required
description: "Retrieves the final wholesale prices of past half hours for a New Zealand connection point from ecosmart."
related_actions:
  - ecosmart.get_forecasts
---

Use this action to retrieve what the wholesale price turned out to be in each past half hour at one of your connection points. The market publishes these prices afterwards, and they can differ from what the spot price sensor showed at the time.

For example, you can check the wholesale price behind a past bill, or work out what the power you exported last week earned. Exports are usually credited without GST, so use `price_excl_gst` for those. A bill also has losses, lines charges, and fees on top of the wholesale price.

The action asks the ecosmart API each time it runs, and each run counts against the same per-minute request allowance as the price sensors. Once a price is final it no longer changes, so you only need to retrieve it once.

{% include actions/ui_header.md %}

To get the final prices from an automation or a script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you're setting up a new automation, add a trigger in the **When** section. Scripts don't need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. From the search box, search for and select **ecosmart: Get final prices**.
6. Select the **Connection point**. Each connection point on your key is its own device, named after the ICP number on your bill.
7. Select the **Start date** and the **End date**.
8. In the **Response variable** field, enter a name to store the prices in, such as `final_prices`. You'll use this name to read the prices in later steps.
9. Select **Save**.

This action does not support targets. You choose the connection point in its own field instead of by area, entity, or label.

### Options in the UI

{% options_ui %}
Connection point:
  description: The connection point (ICP) to get the final prices for. Each ICP on your key is its own device, named after the ICP number on your bill. Prices are set per grid exit point, so connection points that share one get the same prices.
  required: true
Start date:
  description: The first day to get prices for. Days run from midnight to midnight in New Zealand.
  required: true
End date:
  description: The last day to get prices for. It is included, and one run covers at most 62 days.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

In YAML, refer to this action as `ecosmart.get_final_prices`. Store the result in a response variable so you can use it in later steps:

{% example %}
action: |
  action: ecosmart.get_final_prices
  data:
    device_id: <id>
    start_date: "2026-08-20"
    end_date: "2026-08-22"
  response_variable: final_prices
{% endexample %}

This fetches the half-hour prices of August 20 to 22 for that connection point. The easiest way to get the device ID is to pick the connection point in the UI editor and then switch to YAML.

### Options in YAML

{% options_yaml %}
device_id:
  description: >
    The ID of the connection point (ICP) device to get the final prices for.
  required: true
  type: string
start_date:
  description: >
    The first day to get prices for, such as `2026-08-01`. Days run from
    midnight to midnight in New Zealand.
  required: true
  type: date
end_date:
  description: >
    The last day to get prices for. It is included, and one run covers at most
    62 days.
  required: true
  type: date
{% endoptions_yaml %}

## Response data

{% include actions/response.md %}

The response contains `prices`: a list of half hours, earliest first. The market usually publishes the prices of a day on the next day. Half hours without a price are left out, so the list can be empty for today or yesterday.

Each half hour includes the following fields:

- `start_time`: The start of the half hour, in UTC. In New Zealand, a day starts at 12:00 UTC on the day before, or at 11:00 UTC during daylight saving time.
- `price`: The wholesale price in cents per kWh including GST, the same unit as the spot price sensor. It can be negative.
- `price_excl_gst`: The same price excluding GST.
- `price_type`: How settled the price is.
  - `final`: The final price.
  - `interim`: The price the market has published for now. It can still change.
  - `dispatch`: The average of the five-minute prices, for a half hour that has no published price yet.

A shortened example of the response looks like this:

```yaml
prices:
  - start_time: "2026-08-19T12:00:00+00:00"
    price: 12.5258
    price_excl_gst: 10.892
    price_type: final
  - start_time: "2026-08-19T12:30:00+00:00"
    price: 14.7557
    price_excl_gst: 12.831
    price_type: final
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
