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
        description: Logger namespace and either a list of Regular Expressions, or a map with `patterns` and `include_children`. See [Log Filters](#log-filters).
        type: [list, map]
        keys:
          patterns:
            description: List of Regular Expressions. A message matching any of them is omitted.
            required: true
            type: list
          include_children:
            description: Also apply the filter to all loggers below this namespace. See [Filtering child loggers](#filtering-child-loggers).
            required: false
            type: boolean
            default: false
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
    # Filters out all "HTTP 429" errors for my_integration
    custom_components.my_integration:
      - "HTTP 429"
```

A filter only applies to the exact namespace you configure. To find the namespace of a message, look at the part between square brackets in the log entry:

```txt
2026-12-16 ERROR [homeassistant.components.mqtt.client]
```

Here the namespace is `homeassistant.components.mqtt.client`, not `homeassistant.components.mqtt`.

#### Filtering child loggers

Many integrations and libraries log from several namespaces below a common one, such as `homeassistant.components.mqtt.client` and `homeassistant.components.mqtt.discovery`. These are called child loggers. A filter on `homeassistant.components.mqtt` does not apply to them by default.

Set `include_children: true` to apply a filter to a namespace and everything below it. For example, if your MQTT broker restarts every night for updates, you can hide the reconnect errors from the whole MQTT integration:

```yaml
# Example configuration.yaml entry
logger:
  filters:
    homeassistant.components.mqtt:
      patterns:
        - "Unable to connect to the MQTT broker"
      include_children: true
```

To filter a message everywhere in Home Assistant, use an empty namespace together with `include_children`:

```yaml
# Example configuration.yaml entry
logger:
  filters:
    # Filters out all entries containing "unable to connect" system wide
    "":
      patterns:
        - "unable to connect"
      include_children: true
```

{% tip %}
Filters hide messages; they don't fix the underlying problem. Use them for messages you have looked into and know to be harmless.
{% endtip %}

{% note %}
To learn more about Regular Expression, see the [Python documentation](https://docs.python.org/3/library/re.html)
{% endnote %}

{% include integrations/actions.md %}

## Viewing logs

The primary way to view logs is through the Home Assistant UI. Go to {% my logs title="**Settings** > **System** > **Logs**" %} and select **Home Assistant Core**. To see the full unformatted log output, select **Menu** {% icon "mdi:dots-vertical" %} > **Show raw logs**. You can also download the log file from this page.

To find messages, use **Search logs**. To see only the messages of some integrations or levels, select **Filters**. These filters only change what the page shows, not what Home Assistant writes to the log. To change that, use the [logging configuration](#yaml-configuration). For the steps, and for how the page remembers your search and filters, refer to [Viewing the logs](/common-tasks/general/logs/#viewing-the-logs).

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