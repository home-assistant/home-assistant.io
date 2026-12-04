---
description: Instructions on how to enable the logger integration for Home Assistant.
ha_release: 0.8
ha_domain: logger
---

The **Logger** {% term integration %} lets you define logging levels and filters in Home Assistant.

Each logging entry is in this form:

```txt
[timestamp] [level] [thread] [namespace] [message]
```

## Filtering logs in the UI

1. Go to {% my logs title="**Settings** > **System** > **Logs**" %} and select the Home Assistant Core log provider.
2. Use **Search logs** to find a message.
3. Open the filter pane and select an integration to narrow the list. The badges next to each integration show its log entry counts by severity. Repeated occurrences of the same entry count once.
4. Under **Level**, select **Critical**, **Error**, or **Warning** to show entries at those levels. You can select more than one level.

The level filter applies to condensed Core logs, not raw logs or other log providers.
If you switch to raw logs, the level filter is hidden; switching back restores it.
These display filters do not change which messages Home Assistant records. To change that, use the [logging configuration](#yaml-configuration).

When you reopen Core logs without filters in the link, Home Assistant restores your search and integration and level filters for the current browser session.
Your choice of raw or condensed view is also remembered across browser sessions.
Opening a link with explicit log filters uses those filters without replacing your saved choices.

## YAML configuration

To enable the `logger` integration in your installation,
add the following to your {% term "`configuration.yaml`" %} file:

```yaml
# Example configuration.yaml entry
logger:
```

### Configuration reference

{% configuration %}
  default:
    description: Default log level. See [log_level](#log-levels).
    required: false
    type: string
  logs:
    description: List of integrations and their log level. See [logs](#logs).
    required: false
    type: map
    keys:
      '&lt;component_namespace&gt;':
        description: Logger namespace of the integration. See [log_level](#log-levels).
        type: string
  filters:
    description: Regular Expression logging filters.
    required: false
    type: map
    keys:
      '&lt;component_namespace&gt;':
        description: Logger namespace of the integration and a list of Regular Expressions. See [Log Filters](#log-filters).
        type: list
{% endconfiguration %}

### Log levels

Possible log severity levels, listed in order from most severe to least severe, are:

- critical
- fatal
- error
- warning
- warn
- info
- debug
- notset

The standard log severity level is `warning` if the logger integration is not enabled in {% term "`configuration.yaml`" %}.
All messages lower than the specified level will be ignored in the logs.

### Logs

You can change logging severity for a specific component or integration.

Example `configuration.yaml` entry:

```yaml
logger:
  default: critical
  logs:
    # Log level for Home Assistant Core
    homeassistant.core: fatal

    # Log level for MQTT integration
    homeassistant.components.mqtt: warning

    # Log level for all python scripts
    homeassistant.components.python_script: warning

    # Individual log level for this python script
    homeassistant.components.python_script.my_new_script.py: debug

    # Log level for SmartThings lights
    homeassistant.components.smartthings.light: info

    # Log level for a custom integration
    custom_components.my_integration: debug

    # Log level for the `aiohttp` Python package
    aiohttp: error

    # Log level for both 'glances_api' and 'glances' integration
    homeassistant.components.glances: fatal
    glances_api: fatal
```

In the example, do note the difference between 'glances_api' and 'homeassistant.components.glances' namespaces,
both of which are at root. They are logged by different APIs.

If you want to know the namespaces in your own environment then check your log files on startup.
You will see INFO log messages from homeassistant.loader stating `loaded <component> from <namespace>`.
Those are the namespaces available for you to set a `log level` against.


### Log filters

Service-specific Regular Expression filters for logs. A message is omitted if it matches the Regular Expression.

An example configuration might look like this:

```yaml
# Example configuration.yaml entry
logger:
  default: info
  filters:
    # Filters out all entries containing "unable to connect" system wide
    "":
      - "unable to connect"

    # Filters out all "HTTP 429" errors for my_integration
    custom_components.my_integration:
      - "HTTP 429"
```

{% note %}
To learn more about Regular Expression, see the [Python documentation](https://docs.python.org/3/library/re.html)
{% endnote %}

{% include integrations/actions.md %}

## Viewing logs

The primary way to view logs is through the Home Assistant UI. Go to {% my logs title="**Settings** > **System** > **Logs**" %} and select **Home Assistant Core**. To see the full unformatted log output, enable **Show raw logs** at the top of the page. You can also download the log file from this page.

### Viewing logs on Home Assistant OS

On {% term "Home Assistant Operating System" %} installations, logs are not written to a file in the configuration directory. Use the UI as described above, or run the following command from the [SSH app for Home Assistant](/common-tasks/os/#installing-and-using-the-ssh-app):

```bash
ha core logs --follow
```

### Viewing logs on Container installations

For {% term "Home Assistant Container" %} installations, the log information is also written to a file called `home-assistant.log` in the [configuration directory](/docs/configuration/). You can follow it dynamically with the following command:

```bash
# Follow the log dynamically
docker logs --follow MY_CONTAINER_ID
```

Or read the file directly:

```bash
tail -f /config/home-assistant.log
```

To rely only on the container runtime logs and prevent Home Assistant from writing `home-assistant.log`, set the `HA_DISABLE_LOG_FILE` environment variable to `1` (or `true`). When the log file is disabled, `/config/home-assistant.log` is not available, and you cannot enable **Show raw logs** or download the log file in the Home Assistant UI.
