---
description: Instructions on how to integrate SolarEdge sensor within Home Assistant.
ha_release: 0.85
ha_domain: solaredge
---

The **SolarEdge** {% term integration %} allows you to get details from your SolarEdge solar power setup and integrate these in your Home Assistant installation.
It provides two main features:

1.  Site sensors: Provide real-time energy data for your entire site. For example, current power, energy today, and lifetime energy. If your site includes one or more SolarEdge batteries, additional sensors for battery state of charge, power, and daily charge/discharge energy are also created. This requires a site ID and an API key.
2.  Module-level statistics: Retrieves energy production data per inverter, string, and module, and inserts it into Home Assistant statistics. This is useful for identifying underperforming modules. This requires a site ID, username, and password.

You can configure either feature individually or both at the same time for the same site.

{% include integrations/config_flow.md %}

## Site sensors (API key)

To get sensors for your installation, you need your installation's site ID and an API key from the [SolarEdge web portal](https://monitoring.solaredge.com/). Note: if your portal is not in English, the labels will be different.

1. Find your **Site ID** in the browser URL after signing in (for example, `1234` from `https://monitoring.solaredge.com/solaredge-web/p/site/1234/`), or under **Admin** > **Site Details** if visible.
2. Go to **Admin** > **Site Access** > **Access Control** > **API Access**.
3. Select **Generate key**.
4. Select **Save**.

Access to **Admin** and **API Access** depends on the permissions assigned to your SolarEdge account, and many homeowner accounts do not show this option by default. If **Admin** or **API Access** is not available, contact your installer or SolarEdge site administrator to obtain administrator access or an API key.

{% note %}
The site sensors need an API key from the SolarEdge web portal. Credentials from the SolarEdge Developer Platform don't work with this integration.
{% endnote %}

Sensor data is updated every 15 minutes to stay within the daily rate limit of 300 requests per day.

## Module-level statistics (username & password)

To get detailed per-module production data, you need:
- A username and password with access to the [SolarEdge web portal](https://monitoring.solaredge.com/) and the **Layout** tab there. If not, you will have to ask your installer to grant you access.
- Your site ID, which you can get from the URL once you log in (for example, `1234` from `https://monitoring.solaredge.com/solaredge-web/p/site/1234/`).

The integration fetches energy production for the past 7 days every 12 hours and inserts the data into statistics.

You can find the created statistics under {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %}, searching for `solaredge:`.

You can show them in the UI using the [`Statistic card`](/dashboards/statistic/) or [`Statistics graph card`](/dashboards/statistics-graph/).
You can use them in automations using the [`SQL`](/integrations/sql/) integration.

### Module statistics examples

#### Statistics graph

An example of a Statistics graph that shows hourly production per module for the past 7 days.

![Screenshot of hourly production per module graph](/images/integrations/solaredge/hourly_production.png)

{% note %}
The statistic IDs below are examples. It's recommended to use **SHOW VISUAL EDITOR** to select the statistics by name instead.
{% endnote %}

```yaml
chart_type: line
period: hour
type: statistics-graph
entities:
  - solaredge:1234567_100000001
  - solaredge:1234567_100000002
  - solaredge:1234567_100000003
  - solaredge:1234567_100000004
stat_types:
  - change
days_to_show: 7
title: Hourly production per module on east side
```

Another example of a Statistics graph that shows daily production per module for the past 30 days.
It's easier here to identify any problematic modules.

![Screenshot of daily production per module graph](/images/integrations/solaredge/daily_production.png)

```yaml
chart_type: line
period: day
type: statistics-graph
entities:
  - solaredge:1234567_100000001
  - solaredge:1234567_100000002
  - solaredge:1234567_100000003
  - solaredge:1234567_100000004
stat_types:
  - change
title: Daily production per module on east side
days_to_show: 30
```

#### SQL sensor for low production

To identify problematic modules, you could set up the [`SQL`](/integrations/sql/) integration with the following:

{% note %}
The SQL code contains a couple of TODO items for you to adjust the threshold and to select the proper modules based on your solar installation. In the example, the panels on the east side contain "1.1." in their name while the ones on the west contain "1.2.".
{% endnote %}

Name: SolarEdge low production modules (East)

Column: `problematic_modules`

Query:

```sql
SELECT * FROM (
WITH RelevantTimeRange AS (
    -- Define the start and end timestamps for "past 7 days, ignoring today"
    -- start_ts is inclusive, end_ts is exclusive
    SELECT
        strftime('%s', date('now', 'localtime', 'start of day', '-7 days')) AS period_start_ts,
        strftime('%s', date('now', 'localtime', 'start of day')) AS period_end_ts
),
ModuleProduction AS (
    -- Calculate total production for each module in the relevant time period
    SELECT
        sm.name,
        SUM(s.state) AS total_production
    FROM statistics s
    JOIN statistics_meta sm ON s.metadata_id = sm.id
    CROSS JOIN RelevantTimeRange rt
    WHERE
        sm.source = 'solaredge'
        -- TODO: Adjust this to match your setup
        AND sm.name LIKE '% 1.1.%'
        AND s.start_ts >= rt.period_start_ts
        AND s.start_ts < rt.period_end_ts
        AND s.state IS NOT NULL
    GROUP BY
        sm.name
),
AverageProduction AS (
    -- Calculate the average production across all modules that produced something
    SELECT
        AVG(mp.total_production) AS average_total_production
    FROM ModuleProduction mp
    WHERE total_production > 0
)
SELECT
    IFNULL(
        GROUP_CONCAT(
            mp.name || ' (' || printf("%.1f", (mp.total_production * 100.0 / ap.average_total_production)) || '%)',
            ', '
        ),
        ''
    ) AS problematic_modules
FROM
    ModuleProduction mp, AverageProduction ap -- Implicit cross join, AP will have 1 row
WHERE
    -- TODO: Adjust the 95% threshold if needed
    mp.total_production < (0.95 * ap.average_total_production)
    AND ap.average_total_production IS NOT NULL
    AND ap.average_total_production > 0 -- Avoid division by zero if no production at all
) AS result
```

This will result in a sensor with a state. For example, `SolarEdge 1.1.13 (94.7%), SolarEdge 1.1.14 (94.2%)`

Because this SQL sensor will unnecessarily be updating every 30 seconds, in the [SQL integration entries page](https://my.home-assistant.io/redirect/integration/?domain=sql), select 3 dots, **System options**, uncheck **Enable polling for changes**, and select **UPDATE**.

Finally, create an automation that updates the sensors and notifies you, like the [automation that notifies you about low production modules](#automation-notifying-about-low-production-modules).

## SolarEdge automation examples

Use the module statistics to find solar modules that produce less than the others. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notifying about low production modules

Update the SQL sensors from [SQL sensor for low production](#sql-sensor-for-low-production) every day at 11:00, and create a notification if they list any modules.

- **Trigger**: Time
  - **At time**: `11:00`
- **Action**: Update entity
  - **Entities to update**: SolarEdge low production modules (East) (`sensor.solaredge_low_production_modules_east`) and SolarEdge low production modules (West) (`sensor.solaredge_low_production_modules_west`)
- **Action**: If-then
  - **If**: Template, with the template from the YAML example, which checks if one of the sensors lists any modules
  - **Then**: Create persistent notification, with the **Message** using the template from the YAML example, the **Title** `Low production detected on solar modules`, and the **Notification ID** `solaredge_modules_low_production_alert`

{% details "YAML example for notifying about low production modules" %}

Replace the entity IDs with the ones of your SQL sensors.

{% example %}
automation: |
  alias: "Notify: Low solar production modules"
  triggers:
    - trigger: time
      at: "11:00:00"
  actions:
    - action: homeassistant.update_entity
      data:
        entity_id:
          - sensor.solaredge_low_production_modules_east
          - sensor.solaredge_low_production_modules_west
    - if:
        - >
          {{ states('sensor.solaredge_low_production_modules_east') != ''
             or states('sensor.solaredge_low_production_modules_west') != '' }}
      then:
        - action: persistent_notification.create
          data:
            title: "Low production detected on solar modules"
            notification_id: solaredge_modules_low_production_alert
            message: >
              East: {{ states('sensor.solaredge_low_production_modules_east')
              | default('N/A') }}

              West: {{ states('sensor.solaredge_low_production_modules_west')
              | default('N/A') }}
{% endexample %}

{% enddetails %}

## Known limitations

Specifically for the module statistics:

- The integration intentionally doesn't create any entities/sensors for module data. All data is only available in statistics. This is because data is often delayed by a couple of hours.
- The statistics are intentionally updated infrequently (every 12 hours). If you want more frequent updates, you can call the [`homeassistant.reload_config_entry`](/integrations/homeassistant/#action-reload-config-entry) action from an automation.

## Removing the integration

{% include integrations/remove_device_service.md %}
