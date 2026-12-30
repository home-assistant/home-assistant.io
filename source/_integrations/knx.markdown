---
description: Instructions on how to integrate KNX components with Home Assistant.
featured: true
ha_release: 0.24
ha_domain: knx
---

The [KNX](https://www.knx.org) {% term integration %} connects Home Assistant to your KNX installation, allowing you to control KNX devices, act on telegrams and forward state changes from other integrations entities to your KNX bus.

This integration requires a local KNX/IP interface or router to establish the connection between Home Assistant and your KNX bus.

There is currently support for the following device types within Home Assistant:

- [Binary sensor](#binary-sensor)
- [Button](#button)
- [Climate](#climate)
- [Cover](#cover)
- [Date](#date)
- [DateTime](#datetime)
- [Fan](#fan)
- [Light](#light)
- [Notify](#notify)
- [Number](#number)
- [Scene](#scene)
- [Select](#select)
- [Sensor](#sensor)
- [Switch](#switch)
- [Text](#text)
- [Time](#time)
- [Weather](#weather)

{% include integrations/config_flow.md %}

### KNX Connection

Select the connection type to your KNX bus. The integration supports the following connection methods:

- 'Automatic' performs a gateway scan on start, to find a KNX IP interface. It will connect via a tunnel. This option is not available when a gateway scan at setup initiation was not successful.
- 'Tunneling' will connect to a specific KNX IP interface over a tunnel.
- 'Routing' will use Multicast to communicate with KNX IP routers.

For more information about KNX connection types see [Connection](#connection).

### Tunneling specific settings

You can select a specific tunnel device if multiple were found during the setup. In case no device was discovered, you can configure connection information manually.

{% configuration_basic %}
KNX tunneling type:
  description: "`UDP`, `TCP` or `Secure Tunneling`"
Host:
  description: "IP address or hostname of the KNX/IP tunneling device."
Port:
  description: "Port used by the KNX/IP tunneling device."
Route back / NAT mode:
  description: "Enable if your KNXnet/IP tunneling server is behind NAT. Only applies for UDP connections."
Local IP interface:
  description: "Local IP or interface name used for the connection from Home Assistant. Leave blank to use auto-discovery."
{% endconfiguration_basic %}

#### Tunnel endpoint

Select the tunnel endpoint used for the connection. This step is only available for `TCP` or `Secure Tunneling` connection types.

### Routing specific settings

{% configuration_basic %}
Individual address:
  description: "KNX individual address to be used by Home Assistant to send telegrams. This shall not be used by any other device in your installation."
KNX IP Secure Routing:
  description: "Select if your installation uses encrypted communication according to the KNX IP Secure standard. This setting requires compatible devices and configuration. You'll be prompted for credentials in the next step."
Multicast group:
  description: "Multicast group used by your installation. Default is `224.0.23.12`"
Multicast port:
  description: "Multicast port used by your installation. Default is `3671`"
Local IP interface:
  description: "Local IP or interface name used for the connection from Home Assistant. Leave blank to use auto-discovery."
{% endconfiguration_basic %}

### KNX IP Secure specific settings

See [Connection](#connection) on how to get the files or keys needed for this configuration step.

## Reconfiguration

You can change your KNX connection configuration at any time through the integration settings. This is useful when you need to update the Keyring file or switch to a different connection type.

1. Go to {% my integrations icon title="**Settings** > **Devices & services**" %}.
2. Select **KNX**.
3. Click the three-dot {% icon "mdi:dots-vertical" %} menu and then select **Reconfigure**.

### Configure KNX interface

Reconfigure your connection settings. See above for more information.

### Import KNX Keyring

Provide a new keyring file to be used by the integration. See [KNX Secure](#knx-secure) on how to get this file.

{% include integrations/option_flow.md %}

{% configuration_basic %}
State updater:
  description: "Sets the default behavior for periodically reading state addresses from the KNX Bus."
Rate limit:
  description: "Maximum outgoing telegrams per second. `0` to disable limit - which is recommended."
Group monitor history:
  description: "Hours of telegram history to load when you open the group monitor."
Retention period:
  description: "Days to keep telegram history. Older telegrams are automatically deleted during the nightly cleanup. Set this to `0` to delete all telegram history every night."
Telegram storage backend:
  description: "Where KNX telegrams are stored. Select **Internal storage (Default)** to keep them in the internal SQLite telegram store, or **PostgreSQL (External)** to store them in a separate PostgreSQL database. See [PostgreSQL telegram store](#postgresql-telegram-store) for details."
{% endconfiguration_basic %}

### PostgreSQL telegram store

By default, Home Assistant stores KNX telegram history in an internal SQLite telegram store. If you would rather keep this history in an external database, select the **PostgreSQL (External)** storage backend. This is useful when you want to keep long-term telegram history in a dedicated time-series database, query it with other tools, or share it with analysis tools.

The PostgreSQL backend works with any PostgreSQL server. When the [TimescaleDB](https://www.timescale.com/) extension is available, it is used automatically: telegrams are stored in a hypertable and older data is compressed. Without the extension, telegrams are stored in regular PostgreSQL tables with identical functionality. The first time Home Assistant connects, it creates the tables it needs (and enables the TimescaleDB extension when available). The database must already exist, and the account you provide needs permission to create tables in it.

When you select **PostgreSQL (External)** and continue, Home Assistant asks for the connection details and checks that it can reach the server before saving:

{% configuration_basic %}
Host:
  description: "Hostname or IP address of the PostgreSQL server."
Port:
  description: "Port the PostgreSQL server listens on. The default is `5432`."
Username:
  description: "Username used to connect to the PostgreSQL server."
Password:
  description: "Password for the account. Leave blank to keep the current password."
Database name:
  description: "Name of the existing database to store telegrams in."
Use TLS:
  description: "Encrypt the connection to the PostgreSQL server with TLS."
{% endconfiguration_basic %}

{% note %}
The connection check confirms that Home Assistant can reach the server and sign in. TimescaleDB is detected automatically and is not required.
{% endnote %}

## Basic configuration

To use the various platforms offered by the KNX integration, you will need to set them up via the KNX panel, which you can open from **Settings** > **Connectivity** > **KNX**, or add the corresponding configuration yaml to your {% term "`configuration.yaml`" %}. See [Splitting up the configuration](/docs/configuration/splitting_configuration/) if you like to arrange YAML parts in dedicated files.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
knx:
  # configure platforms directly in configuration.yaml
  binary_sensor:
    - name: "My first binary sensor"
      state_address: "1/2/3"
    # etc...
  # or outsource platform configuration to separate files
  sensor: !include knx_sensor.yaml
```

Please see the dedicated platform sections below about how to configure them correctly.

### Entity suggestions

Instead of setting up every entity by hand, you can let the KNX panel suggest entities for your installation. Suggestions are based on [project data](#project-data). If the KNX integration doesn't have any yet, upload your ETS project file in the KNX panel first.

To see the suggestions, go to **Entities** in the KNX panel and add an entity. On the page where you select the entity type, select **Show suggestions**. You can adjust the suggested names, select the suggestions you want, and create all of them at once.

Suggestions come from three sources:

- **Existing entities**: The configuration of an entity you already set up in the KNX panel, suggested for channels that are wired the same way on the same device and on identically programmed devices.
- **Functional blocks**: Information about the channels of a device that newer KNX application programs provide.
- **Building functions**: The functions you added to the rooms of the building structure in ETS, like lights, sun protection, heating, and sockets.

If a suggestion uses group addresses that one of your entities already uses, the panel marks it and names that entity.

### Group addresses

Group addresses are configured as strings or integers in the format "1/2/3" for 3-level GA-structure, "1/2" for 2-level GA-structure or "1" for free GA-structure.

The Home Assistant KNX integration uses configured `state_address` or `*_state_address` to update the state of a function. These addresses are read by GroupValueRead requests on startup and when there was no incoming telegram for one hour (default `sync_state`).

It is possible to configure passive/listening group addresses for all functions of every KNX platform (except `expose` and `notify`). This allows having multiple group addresses to update the state of its function (e.g., the brightness of a light). When group addresses are configured as a list of strings, the first item is the active sending or state-reading address and the rest is registered as passive addresses. This schema behaves like in ETS configuration where the first is the "sending" address and others are just for updating the group object.

If your KNX device provides active state group objects it is advised to use `*_state_address` instead of passive addresses as it reduces configuration complexity and avoids wrong states (e.g., when channels are logically locked).

```yaml
knx:
  switch:
    - name: "Switch without passive addresses"
      address: "1/1/1" # this is the address that will be sent to
      state_address: "8/8/8"  # this is the address GroupValueRead requests are sent to
    - name: "Switch with passive addresses"
      address:
        - "1/1/1" # this is the address that will be sent to
        - "1/1/2" # this and following are passive addresses
        - "1/1/3"
      state_address:
        - "8/8/8" # this is the address GroupValueRead requests are sent to
        - "8/8/2" # this and following are passive addresses
        - "8/8/3"
```

## Connection

Connection parameters are configured during integration setup and can be modified later in the integrations settings.

### KNX Secure

The KNX integration supports both IP Secure and Data Secure.

#### IP Secure

IP Secure credentials can be provided in two ways:

1. Using a `.knxkeys` file: This file can be exported from ETS and imported into the integration settings.
2. Manual configuration: If you are not using Data Secure, you can manually input the required IP Secure credentials in the integration settings.

#### Data Secure

Data Secure credentials are always sourced from a `.knxkeys` file. You can import or update the Keyring file from the integrations settings.

{% important %}

Assign all secured group addresses that Home Assistant will use to either the interface's tunnel endpoint or a dummy device in ETS before exporting the Keyring file.

{% endimportant %}

When updating secure groups, ensure all participating devices, routers, and couplers applications are updated as well. After making changes, load the updated Keyring file into Home Assistant.

### Tunneling

Tunneling uses a KNX IP Interface to connect to the KNX bus. Most KNX IP Routers also support tunneling connections. This is the recommended connection type and is also used when selecting an "Automatic" connection in the integration setup.

For modern interfaces (supporting TCP or IP Secure) you can select a specific tunnel endpoint to be used. Make sure that Home Assistant is the only client connecting to this tunnel endpoint.
In ETS it is recommended to connect the group addresses you want to use to the tunnel endpoint that Home Assistant uses. For secure group addresses, this is mandatory.

If you use KNX IP Secure tunneling or Data Secure, export the Keyring file from ETS and import it in the KNX integration settings.

![Tunnel endpoint setup in ETS 6](/images/integrations/knx/knx_ets_tunnel.png)

{% note %}

If you want Home Assistant to use a specific individual address, you can change the address of the used tunnel endpoint in ETS.

{% endnote %}

{% details "Manual IP Secure tunneling credentials" %}

If you opt for manual configuration of IP Secure tunneling, you will need the following:

1. User-ID: Use a User-ID of 2 or higher. (IDs 0 and 1 are reserved).
The first tunnel endpoint in ETS will typically use User-ID `2`, the second `3`, and so on.
2. User password.
3. Device authentication code (optional).

![Obtain the tunnel User-ID and password in ETS](/images/integrations/knx/knx_ets_tunnel_password.png)

The following screenshot will show how you can find the device authentication code in ETS.

![Obtain device authentication code in ETS](/images/integrations/knx/knx_ets_authentication_code.png)

{% enddetails %}

### Routing

Routing communicates with KNXnet/IP routers via IP Multicast.

When using routing:

1. Add a dummy device in ETS at the same topology level as your routers.
2. Assign this dummy device the same individual address configured in the KNX integration setup.
3. Connect all group addresses that Home Assistant will use to the dummy device.
This ensures routers and couplers maintain updated filter tables and enables the use of secure group addresses in Home Assistant.
4. If you use KNX IP Secure routing or Data Secure groups, export the Keyring file from ETS and import it in the KNX integration settings.

![Routing dummy setup in ETS 6](/images/integrations/knx/knx_ets_dummy.png)

{% details "Manual IP Secure routing credentials" %}

If you opt for manual configuration of IP Secure routing, you will need the backbone key. This can be found in the ETS "Project Security" report.

![Backbone key in ETS Project Security report](/images/integrations/knx/knx_ets_backbone_key.png)

{% enddetails %}

## Data updates

This integration uses the KNX/IP protocol to receive telegrams live as they appear on the bus. When the integration is loaded, it actively requests data needed to initialize the configured entities. See [Group Addresses](#group-addresses) for more details.

States of diagnostic entities of the "KNX Interface" device are {% term polling polled %} every 10 seconds.

## Project data

Project data has the group addresses of your installation with their names and data point types, its devices, and its building structure. With it, the KNX integration decodes telegrams, names group addresses in the group monitor and in trigger data, and [suggests entities](#entity-suggestions). You can upload a project file in the KNX panel.

### Providing project data from another program

Other integrations and tools can replace the project data with data that is already parsed into the format of [xknxproject](https://github.com/XKNX/xknxproject), the library the KNX integration uses to read project files. An example is a project editor that keeps Home Assistant up to date while you edit the project.

- An integration calls `homeassistant.components.knx.async_set_project(hass, project)`.
- An external tool sends the WebSocket command `knx/set_knx_project` with the data in `project`. It requires an administrator account.

```json
{
  "id": 1,
  "type": "knx/set_knx_project",
  "project": {
    "info": {
      "xknxproject_version": "3.11.1",
      "group_address_style": "ThreeLevel",
      "...": "..."
    },
    "group_addresses": { "...": "..." },
    "...": "..."
  }
}
```

The data must be in the format of the xknxproject version installed with Home Assistant, down to its minor version. It is validated before anything is stored. Invalid or incompatible data is refused with an error, and the current project is kept. Valid data is stored and used like an uploaded project file.

Each call stores the whole project. A tool that updates it while the project is edited should send it after a short pause in the changes rather than after every single change.

The WebSocket command sends the whole project in one message, which is limited to 4&nbsp;MiB. A larger message closes the connection. Larger project data can be provided from Python with `async_set_project`.

## Triggers

The KNX integration provides its own trigger platform which can be used in automations.

### Telegram trigger

The `knx.telegram` trigger can be used to trigger automations on incoming or outgoing KNX telegrams.

{% note %}
This trigger is also provided as a device trigger by the `KNX Interface` device. It supports setting the options in the automation builder UI, but doesn't support setting a specific <abbr title="data point type">DPT</abbr> (`type`) to decode the payload as it always relies on project data.
{% endnote %}

{% configuration %}
destination:
  description: A group address or a list of group addresses the trigger should listen on. If not set, or an empty list, the trigger will listen on all group addresses.
  type: [string, list]
  required: false
type:
  description: If set, the payload will be decoded as given DPT in the trigger data. When not set, the DPT is sourced from project data. KNX sensor types are valid values [KNX Sensor](#sensor) (e.g., "2byte_float" or "percent").
  type: [string, integer]
  required: false
group_value_write:
  description: If set to `false`, the trigger will not fire on GroupValueWrite telegrams.
  type: boolean
  default: true
  required: false
group_value_response:
  description: If set to `false`, the trigger will not fire on GroupValueResponse telegrams.
  type: boolean
  default: true
  required: false
group_value_read:
  description: If set to `false`, the trigger will not fire on GroupValueRead telegrams.
  type: boolean
  default: true
  required: false
incoming:
  description: If set to `false`, the trigger will not fire on incoming telegrams.
  type: boolean
  default: true
  required: false
outgoing:
  description: If set to `false`, the trigger will not fire on outgoing telegrams.
  type: boolean
  default: true
  required: false
{% endconfiguration %}

#### Available trigger data

In addition to the [standard automation trigger data](/docs/automation/trigger-data/#properties-of-all-triggers), the `knx.telegram` trigger platform has additional trigger data available for use.

- `trigger.destination` Destination group address
- `trigger.destination_name` Destination group address name
- `trigger.direction` Telegram direction
- `trigger.dpt_main` Destination group address main datapoint type number
- `trigger.dpt_sub` Destination group address sub datapoint type number
- `trigger.dpt_name` DPT value type name - see Sensor value types
- `trigger.payload` Raw telegram payload. DPT 1, 2, and 3 yield integers 0..255; other DPT yield lists of integers 0..255
- `trigger.source` Source individual address
- `trigger.source_name` Source name
- `trigger.telegramtype` APCI type of telegram
- `trigger.timestamp` Timestamp
- `trigger.unit` Unit according to group address DPT
- `trigger.value` Decoded telegram payload according to DPT

| Template variable          | Type                        | Project data required |
|----------------------------|-----------------------------|-----------------------|
| `trigger.destination`      | string                      | no                    |
| `trigger.destination_name` | string                      | yes                   |
| `trigger.direction`        | string                      | no                    |
| `trigger.dpt_main`         | integer                     | yes                   |
| `trigger.dpt_sub`          | integer                     | yes                   |
| `trigger.dpt_name`         | string                      | yes                   |
| `trigger.payload`          | integer or list of integers | no                    |
| `trigger.source`           | string                      | no                    |
| `trigger.source_name`      | string                      | yes                   |
| `trigger.telegramtype`     | string                      | no                    |
| `trigger.timestamp`        | timestamp                   | no                    |
| `trigger.unit`             | string                      | yes                   |
| `trigger.value`            | any                         | yes                   |

For values that require project data: if the information was not found, or if no project file was provided, data will be set to `null`.

#### Trigger examples

Example trigger configuration, with a condition that uses the trigger data:

```yaml
triggers:
  - trigger: knx.telegram
    destination: 1/2/3
    group_value_read: false
    outgoing: false
conditions: "{{ trigger.value == 0 }}"
```

Example trigger data

```yaml
variables:
  triggers:
    id: "0"
    idx: "0"
    alias: null
    destination: 1/2/3
    destination_name: Light office brightness
    direction: Incoming
    dpt_main: 5
    dpt_sub: 1
    dpt_name: percent
    payload:
      - 255
    source: 1.0.51
    source_name: Dimming actuator 1
    telegramtype: GroupValueWrite
    timestamp: "2024-01-09T10:38:28.447487+01:00"
    unit: "%"
    value: 100
context: null
```

## Events

{% tip %}
For automation triggers, it is recommended to use the [knx.telegram](#telegram-trigger) trigger instead of `knx_event`.
{% endtip %}

```yaml
knx:
  event:
    - address:
        - "0/1/*"
    - address:
        - "1/2/*"
        - "1/3/2-4"
      type: "2byte_unsigned"
    - address:
        - "3/4/5"
      type: "2byte_float"
```

{% configuration %}
address:
  description: Defines a list of patterns for matching KNX group addresses. Telegrams with destination addresses matching one of the patterns are sent to the Home Assistant event bus as `knx_event`.
  required: true
  type: [list, string]
type:
  description: Telegram payloads in `knx_event` events will be decoded using the configured type (DPT) for the addresses in the same block. The decoded value will be written to the event data `value` key. If not configured the `value` key will be `None` - the `data` key will still hold the raw payload (use this for DPT 1, 2, 3). All sensor types are valid types - see [KNX Sensor](#sensor) (e.g., "2byte_float" or "1byte_signed").
  type: [string, integer]
  required: false
{% endconfiguration %}

Every telegram that matches an address pattern with its destination field will be announced on the event bus as a `knx_event` event containing data attributes

- `data` contains the raw payload data (e.g., 1 or "[12, 55]").
- `destination` the KNX group address the telegram is sent to as string (e.g., "1/2/3").
- `direction` the direction of the telegram as string ("Incoming" / "Outgoing").
- `source` the KNX individual address of the sender as string (e.g., "1.2.3").
- `telegramtype` the APCI service of the telegram. "GroupValueWrite", "GroupValueRead" or "GroupValueResponse" generate a knx_event.
- `value` contains the decoded payload value if `type` is configured for the address. Will be `None` for "GroupValueRead" telegrams.

{% include integrations/actions.md %}

## KNX automation examples

Use your KNX entities to react to presses on your KNX switches. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Toggling a light on a single press

Toggle a light when the button of a KNX binary sensor named `Livingroom Switch` is pressed once. This needs `context_timeout` on the binary sensor, as described in [Counting presses](#counting-presses).

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Livingroom Switch (`binary_sensor.livingroom_switch`)
  - **Attribute**: Counter
  - **Above**: `0`
  - **Below**: `2`
- **Action**: Toggle light
  - **Target**: Livingroom ceiling lamp (`light.livingroom_ceiling_lamp`)

{% details "YAML example for toggling a light on a single press" %}

Replace the entity IDs with the ones of your KNX binary sensor and light.

{% example %}
automation: |
  alias: "Toggle the ceiling lamp on a single press"
  triggers:
    - trigger: numeric_state
      entity_id: binary_sensor.livingroom_switch
      attribute: counter
      above: 0
      below: 2
  actions:
    - action: light.toggle
      target:
        entity_id: light.livingroom_ceiling_lamp
{% endexample %}

{% enddetails %}

### Automation: Toggling another light on a double press

Toggle another light when the same button is pressed twice. This also needs `context_timeout` on the binary sensor.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Livingroom Switch (`binary_sensor.livingroom_switch`)
  - **Attribute**: Counter
  - **Above**: `1`
  - **Below**: `3`
- **Action**: Toggle light
  - **Target**: Livingroom floor lamp (`light.livingroom_floor_lamp`)

{% details "YAML example for toggling another light on a double press" %}

Replace the entity IDs with the ones of your KNX binary sensor and light.

{% example %}
automation: |
  alias: "Toggle the floor lamp on a double press"
  triggers:
    - trigger: numeric_state
      entity_id: binary_sensor.livingroom_switch
      attribute: counter
      above: 1
      below: 3
  actions:
    - action: light.toggle
      target:
        entity_id: light.livingroom_floor_lamp
{% endexample %}

{% enddetails %}

## KNX tools for AI conversation agents

The KNX integration registers an <abbr title="Large Language Model">LLM</abbr> <abbr title="application programming interface">API</abbr> named **KNX**. It gives a conversation agent, and through the [Model Context Protocol](/integrations/mcp_server/) also an external <abbr title="Model Context Protocol">MCP</abbr> client, a set of tools to inspect your KNX installation, to interact with the bus, to create and manage KNX entities, and to send the states and attributes of your Home Assistant entities to the bus.

With these tools, an agent can answer questions such as "Which device sent the last telegram to 1/2/3?", "What is connected to line 1.1?", or "What is the current temperature on 4/0/1?". None of this requires a Home Assistant {% term entity %} for the group address in question. An agent can also set up entities for you, for example "Create lights for all dimming channels in the living room".

### Enabling the KNX tools

{% important %}
Only administrators can use the KNX tools.
Requests from other users can't use them.
The same applies to requests that are not associated with a user, such as requests from voice satellites.
The tools include ones that write to the bus and ones that create, change, and delete entities, devices, and entity exposures.

Only enable the KNX API on agents you trust to write to the KNX bus and to add, change, and remove KNX entities, devices, and entity exposures in Home Assistant.
{% endimportant %}

The KNX API is not used by default. Select it on the {% term integration %} that provides your conversation agent, such as [Anthropic](/integrations/anthropic/), [Google Generative AI](/integrations/google_generative_ai_conversation/), [OpenAI](/integrations/openai_conversation/), or [Ollama](/integrations/ollama/):

1. Go to {% my integrations icon title="**Settings** > **Devices & services**" %}.
2. Select the conversation agent integration, then select **Configure**.
3. Add **KNX** to **AI tools**.

To use the tools from an external MCP client instead, use the [Model Context Protocol](/integrations/mcp_server/) integration. Its main URL exposes **KNX** when **Expose all AI tools** is on or when **KNX** is selected in **AI tools**. You can also point the client at `/api/mcp/knx`, which requires an administrator account.

### Available tools

The tools are organized in groups. If a tool cannot run, it reports the reason back to the agent, for example that no ETS project is loaded or that the telegram store is unavailable.

#### Telegram history

`query_telegrams`, `get_last_values`, `count_telegrams`, `get_store_stats`, and `get_store_capabilities` search and summarize the telegrams the integration recorded. They need telegram history to be present. See **Retention period** in the [integration options](#reconfiguration).

#### ETS project

`get_project_info`, `list_group_addresses`, `describe_group_address`, `list_devices`, `list_communication_objects`, `list_functions`, `describe_function`, and `get_topology` answer questions about your installation: group addresses and their names, devices and their communication objects, functional blocks, and the area and line topology.
`list_group_addresses` and `describe_group_address` also show the KNX entities that use a group address, and the Home Assistant entities whose state or attribute is exposed to it.
`list_channels`, `describe_channel`, and `find_similar_channels` look at the channels of a device, such as one output of a switch actuator.
They show which communication objects and group addresses belong to a channel, and find channels of the same kind across your installation.
`list_spaces` and `describe_space` look at the building structure of your project, such as buildings, floors, and rooms.
They show which devices and functions are placed in a space, and which spaces enclose it.
These spaces are not Home Assistant {% term areas %}.
All of these tools require a project file uploaded in the KNX panel.

#### Data point types

`list_dpts`, `describe_dpt`, `encode_value`, and `decode_payload` look up <abbr title="data point types">DPTs</abbr> and convert between native values and raw payloads. They need neither a project nor a bus connection.

#### Live bus access

`get_connection_status`, `read_group_value`, `send_group_value_read`, and `send_group_value_write` report the connection state and read from or write to group addresses on the bus. `send_group_value_write` sends a telegram to your installation, just like the group monitor does.

#### Group address usage

`list_group_address_usage` and `describe_entity_group_addresses` connect group addresses to your entities.
With them, an agent can tell which entity a telegram on the bus belongs to, and whether a group address is already in use.

`list_group_address_usage` lists group addresses together with the KNX entities that use them, and the Home Assistant entities whose state or attribute is [exposed](#exposing-entity-states-entity-attributes-or-time-to-knx-bus) to them.
It covers entities and exposures configured in the KNX panel and in YAML.
By default, it lists every group address in use.
An agent can also ask for specific group addresses, including ones that nothing uses yet.
Exposures that [serve the current time](#serve-current-time) or date are not included.
This tool works without a project file.
With a project file, each group address also carries its name.

`describe_entity_group_addresses` shows, for one KNX entity, which devices and channels of your ETS project its group addresses are linked to.
This helps an agent notice a group address that belongs to a different channel than the rest of the entity, which can point to a configuration mistake.
It is not always a mistake, because entities such as climate can use several devices.
This tool requires a project file uploaded in the KNX panel.

#### Entities and devices

These tools set up and manage KNX entities the same way the KNX panel does.

`list_entity_suggestions`, `get_entity_schema`, `validate_entity`, `create_entity`, and `create_device` create entities.
An agent can create an entity from a suggestion.
[Suggestions](#entity-suggestions) are based on your project file and on the KNX entities you already have.
An agent can also put a configuration together from the group addresses of your installation, or adjust a suggestion.
`validate_entity` checks a configuration without creating anything.
`create_device` adds a new Home Assistant {% term device %} that the agent can assign entities to, so entities that belong together are grouped.
This is not a KNX device from your ETS project.

`list_entities`, `get_entity_config`, `update_entity`, `delete_entity`, and `delete_device` manage the entities you have.
All of them only work with entities configured in the KNX panel.
They can't list, read, change, or delete entities configured in YAML.
`list_entities` lists your entities with the group addresses they use.
`get_entity_config` returns the configuration of one entity.
`update_entity` replaces the configuration of an entity.
It can't change the type of the entity, for example from a switch to a light.
`delete_entity` removes an entity and its configuration.
`delete_device` removes a Home Assistant device together with its entities, like removing the device in the UI does.
It can't remove a device that still has entities configured in YAML.

Entities and devices created by an agent show up in the KNX panel.
You can edit or delete them there like any other.
These tools don't send telegrams themselves.
A new entity requests its state from the bus, like any other KNX entity that has a state address.

#### Exposed entities

These tools set up and manage [entity exposures](#entity-exposures) the same way the KNX panel does.
An entity exposure sends the state or an attribute of a Home Assistant {% term entity %} to a KNX group address whenever it changes.

`list_exposes` lists the exposed entities with the group addresses they are sent to.
It shows for each group address whether it is configured in the KNX panel or in YAML.
It doesn't include time and date exposures.
`get_expose_config` returns the configuration of one entity: one set of options per group address, and your notes.

`validate_expose` checks a configuration without storing it.
`update_expose` creates an entity's exposures.
If the entity already has exposures configured in the KNX panel, it replaces all of them.
`delete_expose` stops exposing an entity and removes the configuration.
It doesn't change the entity itself.
The tools don't check whether the entity exists in Home Assistant.

A configuration needs at least one group address with its <abbr title="data point type">DPT</abbr>.
The other options are the same as in the KNX panel:

- An attribute to send instead of the state
- A value template
- A default value
- A cooldown
- Periodic sending
- Sending the value on start
- Responding to read requests

These tools can't read, change, or delete exposures configured in YAML.
`get_expose_config` and `delete_expose` only work with entities that have exposures configured in the KNX panel.
`validate_expose` and `update_expose` refuse a group address the entity is exposed to in YAML.
An agent can still add a different group address for that entity.
The exposures configured in YAML stay as they are.

Exposures created by an agent show up in the KNX panel.
You can edit or delete them there like any other.
`update_expose` can send telegrams to your installation.
When sending the value on start is turned on, the current value is sent as soon as the configuration is stored, and again every time the agent updates it.

### Read-only access for MCP clients

When **Read-only** is turned on in the [Model Context Protocol](/integrations/mcp_server/) integration, its main URL only exposes the tools that don't change anything.
It leaves out these KNX tools:

- `read_group_value` and `send_group_value_read`, because they send a telegram to the bus
- `send_group_value_write`
- `create_entity` and `create_device`
- `update_entity`, `delete_entity`, and `delete_device`
- `update_expose` and `delete_expose`

The `/api/mcp/knx` URL ignores this option and always exposes all KNX tools.

## Exposing entity states, entity attributes or time to KNX bus

Expose Home Assistant entity states and attributes to the KNX bus so other KNX devices can react to changes or read the latest values. You can also broadcast current time and date.

### Serve current time

You can broadcast the current local time, date, or combined date and time to the KNX bus every hour. This can be configured from the frontend in the KNX panel or via YAML.

{% details "Configuration of time exposures via YAML" %}

```yaml
knx:
  expose:
    - type: time
      address: "0/0/1"
```

{% configuration %}
address:
  description: The KNX group address where the time information will be sent. Other KNX devices can read the current time from this address.
  type: string
  required: true
type:
  description: Choose `time` (DPT 10.001) for time only, `date` (DPT 11.001) for date only, or `datetime` (DPT 19.001) for both date and time combined.
  type: string
  required: true
{% endconfiguration %}

{% enddetails %}

### Entity exposures

Expose Home Assistant entities to share their state or attributes with the KNX bus. Home Assistant automatically sends the current value whenever it changes and responds to read requests on the KNX bus. This can be configured from the frontend in the KNX panel or via YAML.

{% details "Configuration of entity exposures via YAML" %}

```yaml
knx:
  expose:
    - type: binary
      entity_id: binary_sensor.kitchen_window
      address: "0/6/5"
      send_on_init: true

    # state of an entity with default value
    - type: binary
      entity_id: light.office
      address: "0/3/0"
      default: false

    # attribute of an entity with default value
    - type: percent
      entity_id: light.office
      attribute: brightness
      default: 0
      address: "0/3/1"

    # limit updates and send periodically
    - type: temperature
      entity_id: sensor.kitchen_temperature
      address: "0/0/2"
      cooldown:
        minutes: 10
      periodic_send:
        hours: 1

    # value_template examples
    - type: percent
      address: "1/1/1"
      entity_id: cover.office
      attribute: current_position
      value_template: "{{ 100 - value }}"  # invert the value
      cooldown: 2  # seconds
    - type: percent
      address: "2/2/2"
      entity_id: media_player.kitchen
      attribute: volume_level
      value_template: "{{ value * 100 }}"  # convert from 0..1 to percent
```

{% configuration %}
address:
  description: The KNX group address where state updates will be sent. Other devices can read the value from this address, and Home Assistant will respond to read requests here.
  type: string
  required: true
type:
  description: The data type. Use `binary` for on/off states or boolean values (DPT 1), or any value type from [KNX Sensor](#sensor), like `temperature`, `humidity`, `percent`, or `string`.
  type: [string, integer]
  required: true
entity_id:
  description: The entity ID to expose.
  type: string
  required: false
attribute:
  description: Expose a specific entity attribute instead of the main state. For example, use `brightness` to expose a light's brightness level instead of whether it's on or off.
  type: string
  required: false
default:
  description: The value to send if the entity state is unavailable or unknown, or if the attribute is not set. If `default` is omitted, nothing is sent in these cases, but the last known value remains available for read requests.
  type: [boolean, string, integer, float]
  default: None
  required: false
value_template:
  description: A Jinja2 template to transform the value before sending. Access the entity state or attribute value as `value` in the template.
  required: false
  default: None
  type: template
cooldown:
  description: Minimum time between consecutive sends (in seconds or as a time period). This can be used to prevent high traffic on the KNX bus when values change very frequently. Only the most recent value during the cooldown period is sent.
  type: [time, float]
  required: false
  default: 0
periodic_send:
  description: Time interval (in seconds or as a time period) to automatically resend the current value to the KNX bus, even if it hasn't changed. `0` disables periodic sending.
  type: [time, float]
  required: false
  default: 0
respond_to_read:
  description: Respond to GroupValueRead telegrams received to the configured `address`.
  required: false
  type: boolean
  default: true
send_on_init:
  description: Sends the first valid value learned by the entity exposure to the KNX bus.
    When disabled, Home Assistant initializes the first valid value locally without sending a telegram.
    The value remains available for read responses and `periodic_send`. Subsequent value changes are sent normally.
  required: false
  type: boolean
  default: false
{% endconfiguration %}

{% enddetails %}

## Entity platforms

For lights, switches, and covers, **Activity** shows the KNX individual address of the device whose telegram changed the entity's state. If you have imported an ETS project, the device name is also shown.

Status feedback can retain the user, automation, or KNX command that caused the change. When feedback cannot be associated with a recent action, **Activity** identifies the actuator instead. For covers, this association can last through the estimated travel time. Position feedback received within that time can adjust the expected end, and a confirmed end position shortens the remaining time to at most one second.

**Activity** shows state changes, such as a light turning on or a cover stopping. Updates that only change brightness, color, cover position, or tilt do not create additional entries. See the [Activity limitations](#activity-limitations) when using this information in automations.

### Common entity configuration options

All KNX entity platforms support the following common configuration options.

{% configuration %}
name:
  description: An initial name for this entity.
    After the entity is created, this configuration setting will no longer be used.
    You can change the name in the Home Assistant UI.
  required: false
  type: string
default_entity_id:
  description: Sets a preferred initial entity ID instead of having it derived from name.
    For example, `sensor.my_awesome_sensor`.
    If the entity ID already exists, the entity ID is created with a number at the end.
    The `default_entity_id` is only used when the entity is added for the first time.
    After the entity is created, this configuration setting will no longer be used.
    You can change the entity ID in the Home Assistant UI.
  required: false
  type: string
unique_id:
  description: A custom unique ID for this entity. By default the unique ID is derived from the entity's group addresses. Set this to a stable value of your choice so the entity keeps its identity even if its group addresses change. When you add this option to an entity that already exists, its history, area, and other customizations are migrated to the new unique ID. Removing or changing the option again cannot restore the previous identity. The value must be unique among all entities of the same platform.
  required: false
  type: string
entity_category:
  description: The [category](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties) of the entity.
  required: false
  type: string
  default: None
device:
  description: Assign this entity to a device. Entities that share the same `id` are grouped into a single device.
  required: false
  type: map
  keys:
    id:
      description: Identifier of the device. Use the same value for every entity you want grouped into one device. Values are normalized, so `Living room` and `living room` resolve to the same device. To add the entity to a device you created in the UI, use that device's identifier instead. It is kept exactly as given.
      required: true
      type: string
    name:
      description: Name shown for the device. Leave it out to keep the name of a device you referenced by its identifier.
      required: false
      type: string
      default: None
{% endconfiguration %}

```yaml
# Example configuration.yaml entry fragment for common entity configuration options
knx:
  sensor:
    - name: Awesome sensor
      default_entity_id: "sensor.awesome_entity_id"
      unique_id: "never_change_me_1a2b3c4d"
      entity_category: diagnostic
      device:
        id: my_awesome_device
        name: My awesome device 🌸
      ...
```

Assigning a device groups the entity on the device page, and names it the same way entities you create in the UI are named: the device name is shown in front of the entity name. Give the entity a name relative to its device. For example, name the entity `Ceiling light` rather than `Kitchen ceiling light` on a device named `Kitchen`, so it's shown as `Kitchen Ceiling light` instead of `Kitchen Kitchen ceiling light`. If you leave out the entity's `name`, it's shown as just the device's name, which is useful for a device's main entity.

To add a YAML entity to a device you created in the UI, set `id` to that device's identifier, such as `knx_vdev_01KDXKXV66XBVCY8KVYSDAV1H5`, and leave out `name`:

```yaml
# Example configuration.yaml entry fragment adding a YAML entity to a UI-created device
knx:
  switch:
    - name: Ceiling light
      address: "1/1/1"
      device:
        id: knx_vdev_01KDXKXV66XBVCY8KVYSDAV1H5
```

A device you created in the UI has two different values. Do not confuse them:

- The **Home Assistant device ID**: an internal ID, such as `1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d`. You only need it to look up the KNX identifier.
- The **KNX device identifier**: the value that starts with `knx_vdev_`. This is what you set as `id` under `device`.

To find the KNX device identifier:

1. Go to **Settings** > **Devices & services** > **Devices** and open the device. The Home Assistant device ID is the last part of the page URL.
2. Go to **Tools** > **Template** and render the following, replacing `HA_DEVICE_ID` with that ID:

   ```text
   {{ device_attr('HA_DEVICE_ID', 'identifiers') }}
   ```

   The KNX device identifier is the returned value that starts with `knx_vdev_`.

### Binary sensor

The KNX binary sensor platform allows you to monitor [KNX](https://www.knx.org/) binary sensors like window/door contacts, motion detectors, or alarms.

{% note %}

Binary sensors are read-only entities. To write to the KNX bus, configure a [KNX Switch entity](#switch) or use the [`knx.send` action](/actions/knx.send/).

{% endnote %}

Binary sensor entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX binary sensor entities via YAML" %}

```yaml
knx:
  binary_sensor:
    - name: "Sensor 1"
      state_address: "6/0/2"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
state_address:
  description: KNX group address of the binary sensor. *DPT 1*
  required: true
  type: [string, list]
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
device_class:
  description: Sets the [class of the device](/integrations/binary_sensor/#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
reset_after:
  description: Reset back to "off" state after specified time in seconds.
  required: false
  type: float
invert:
  description: Invert the telegrams payload before processing. This is applied before `context_timeout` or `reset_after` is evaluated.
  required: false
  type: boolean
  default: false
ignore_internal_state:
  description: Specifies if telegrams should ignore the internal state and always trigger a Home Assistant state update.
  required: false
  type: boolean
  default: false
context_timeout:
  description: The time in seconds between multiple identical telegram payloads would count towards an internal counter that can be used for automations. This setting defines the time window that a second telegram would count toward a single state change. So if you set this 3.0 you can take up to 3 seconds to trigger the second button press, and a single press would take 3 seconds to trigger a Home Assistant state update. If this is set, `ignore_internal_state` will be set to `true` internally. Maximum value is 10.0.
  required: false
  type: float
  default: None
{% endconfiguration %}

{% enddetails %}

#### Counting presses

With `context_timeout` configured, the `counter` attribute counts multiple presses, such as a double press. For this to work, the switch has to send the same payloads on each press (`on` - `on` within the time window). For examples, see the automations that [toggle a light on a single press](#automation-toggling-a-light-on-a-single-press) and [toggle another light on a double press](#automation-toggling-another-light-on-a-double-press).

### Button

The KNX button platform allows you to send concurrent predefined values via the frontend or an action. When a user presses the button, the assigned generic raw payload is sent to the KNX bus.

{% tip %}
Telegrams received on the KNX bus for the group address of a button are not reflected in a new button state. Use the `knx.telegram` trigger if you want to automate on a specific payload received on a group address.
{% endtip %}

```yaml
# Example configuration.yaml entry
knx:
  button:
    - name: "DPT 1 - True button"
      address: "0/0/1"
    - name: "100% button"
      address: "0/0/2"
      payload: 0xFF
      payload_length: 1
    - name: "Temperature button"
      address: "0/0/3"
      value: 21.5
      type: temperature
```

{% important %}
When `type` is used `value` is required, `payload` is invalid.
When `payload_length` is used `value` is invalid.
{% endimportant %}

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: Group address to send to.
  required: true
  type: string
payload:
  description: The raw payload that shall be sent.
  required: false
  type: integer
  default: 1
payload_length:
  description: The length of the payload data in the telegram. Use `0` for DPT 1, 2 or 3.
  required: false
  type: integer
  default: 0
value:
  description: The value that shall be sent encoded by `type`.
  required: false
  type: [integer, float, string]
type:
  description: A type from the [value types table](/integrations/knx/#value-types) to encode the configured `value`.
  required: false
  type: [string, integer]
{% endconfiguration %}

### Climate

The KNX climate platform is used as an interface to KNX thermostats and room controllers.

Climate entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX climate entities via YAML" %}

To use your KNX thermostats in your installation, add the following lines to your top level [KNX Integration](/integrations/knx) configuration key in {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      target_temperature_state_address: "5/1/4"
      operation_mode_address: "5/1/5"
      operation_mode_state_address: "5/1/6"
```

Alternatively, if your device has dedicated binary group addresses for frost/night/comfort mode:

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      target_temperature_state_address: "5/1/4"
      operation_mode_frost_protection_address: "5/1/5"
      operation_mode_night_address: "5/1/6"
      operation_mode_comfort_address: "5/1/7"
      operation_mode_state_address: "5/1/8"
```

If your device doesn't support setpoint_shift calculations (that is, if you don't provide a `setpoint_shift_address` value) please set the `min_temp` and `max_temp`
attributes of the climate device to avoid issues with exceeding valid temperature values in the frontend. Please do also make sure to add the `target_temperature_address` to the configuration in this case.:

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/2"
      target_temperature_address: "5/1/4"
      target_temperature_state_address: "5/1/1"
      operation_mode_frost_protection_address: "5/1/5"
      operation_mode_night_address: "5/1/6"
      operation_mode_comfort_address: "5/1/7"
      operation_mode_state_address: "5/1/8"
      operation_mode_standby_address: "5/1/9"
      min_temp: 7.0
      max_temp: 32.0
```

`setpoint_shift_mode` allows the two following DPTs to be used:

- DPT6010 (for 1 byte signed integer with scale factor)
- DPT9002 (for 2 byte float)

Example:

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      setpoint_shift_mode: "DPT9002"
      target_temperature_state_address: "5/1/4"
      operation_mode_address: "5/1/5"
      operation_mode_state_address: "5/1/6"
```

`operation_mode_frost_protection_address` / `operation_mode_night_address` / `operation_mode_comfort_address` / `operation_mode_standby_address` are not necessary if `operation_mode_address` is specified.

The following values are valid for the `heat_cool_address` and the `heat_cool_state_address`:

- `0` (cooling)
- `1` (heating)

Supported HVAC modes for your KNX thermostats are found automatically. This can be overridden by using the `controller_modes` configuration variable. The following values are valid controller modes:

- `off`
- `auto`
- `heat`
- `cool`
- `fan_only`
- `dehumidification`

Supported preset modes for your KNX thermostats are found automatically. This can be overridden by using the `operation_modes` configuration variable. The following values are valid operation modes:

- `auto`
- `comfort`
- `standby`
- `economy`
- `building_protection`

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
temperature_address:
  description: KNX group address for reading current room temperature from KNX bus. *DPT 9.001*
  required: true
  type: [string, list]
temperature_step:
  description: Defines the step size in Kelvin for each step of setpoint_shift (scale factor). For non setpoint-shift configurations this is used to set the step of temperature sliders in UI.
  required: false
  type: float
  default: 0.1
target_temperature_address:
  description: KNX group address for setting target temperature. *DPT 9.001*
  required: false
  type: [string, list]
target_temperature_state_address:
  description: KNX group address for reading current target temperature from KNX bus. *DPT 9.001*
  required: true
  type: [string, list]
setpoint_shift_address:
  description: KNX address for setpoint_shift. *DPT 6.010 or DPT 9.002 based on setpoint_shift_mode*
  required: false
  type: [string, list]
setpoint_shift_state_address:
  description: KNX address for reading setpoint_shift. *DPT 6.010 or DPT 9.002 based on setpoint_shift_mode*
  required: false
  type: [string, list]
setpoint_shift_mode:
  description: Defines the internal device DPT used. Either 'DPT6010', 'DPT9002' or None. When `None` or omitted the DPT is auto-assigned from the first incoming telegram.
  required: false
  type: string
  default: None
setpoint_shift_min:
  description: Minimum value of setpoint shift.
  required: false
  default: -6
  type: float
setpoint_shift_max:
  description: Maximum value of setpoint shift.
  required: false
  default: 6
  type: float
active_state_address:
  description: KNX address for reading current activity. `0` is idle, `1` is active. *DPT 1*
  required: false
  type: [string, list]
command_value_state_address:
  description: KNX address for reading current command value in percent. `0` sets the climate entity to idle if `active_state_address` is not set. *DPT 5.001*
  required: false
  type: [string, list]
humidity_state_address:
  description: KNX address for reading current humidity. *DPT 9.007*
  required: false
  type: [string, list]
operation_mode_address:
  description: KNX address for setting operation mode (auto / building protection / economy / standby / comfort). *DPT 20.102*
  required: false
  type: [string, list]
operation_mode_state_address:
  description: KNX address for reading operation mode. *DPT 20.102*
  required: false
  type: [string, list]
controller_status_address:
  description: KNX address for HVAC controller status (in accordance with KNX AN 097/07 rev 3).
  required: false
  type: [string, list]
controller_status_state_address:
  description: KNX address for reading HVAC controller status.
  required: false
  type: [string, list]
controller_mode_address:
  description: KNX address for setting HVAC controller modes. *DPT 20.105*
  required: false
  type: [string, list]
controller_mode_state_address:
  description: KNX address for reading HVAC control mode. *DPT 20.105*
  required: false
  type: [string, list]
heat_cool_address:
  description: KNX address for switching between heat/cool mode. *DPT 1.100*
  required: false
  type: [string, list]
heat_cool_state_address:
  description: KNX address for reading heat/cool mode. *DPT 1.100*
  required: false
  type: [string, list]
operation_mode_frost_protection_address:
  description: KNX address for switching on/off frost/heat protection mode. *DPT 1*
  required: false
  type: [string, list]
operation_mode_night_address:
  description: KNX address for switching on/off economy mode. *DPT 1*
  required: false
  type: [string, list]
operation_mode_comfort_address:
  description: KNX address for switching on/off comfort mode. *DPT 1*
  required: false
  type: [string, list]
operation_mode_standby_address:
  description: KNX address for switching on/off standby mode. *DPT 1*
  required: false
  type: [string, list]
operation_modes:
  description: Overrides the supported operation modes. Provide the supported `preset_modes` value for your device.
  required: false
  type: list
controller_modes:
  description: Overrides the supported controller modes. Provide the supported `hvac_modes` value for your device.
  required: false
  type: list
default_controller_mode:
  description: Overrides the default controller mode. Any Home Assistant `hvac_mode` can be configured. This can, for example, be set to "cool" for cooling-only devices.
  required: false
  default: "heat"
  type: string
on_off_address:
  description: KNX address for switching the climate device on/off. *DPT 1*
  required: false
  type: [string, list]
on_off_invert:
  description: Value for switching the climate device on/off is inverted.
  required: false
  default: false
  type: boolean
on_off_state_address:
  description: KNX address for gathering the current state (on/off) of the climate device. *DPT 1*
  required: false
  type: [string, list]
min_temp:
  description: Override the minimum temperature.
  required: false
  type: float
max_temp:
  description: Override the maximum temperature.
  required: false
  type: float
fan_speed_address:
  description: KNX group address for setting the percentage or step of the fan. *DPT 5.001* or *DPT 5.010*
  required: false
  type: [string, list]
fan_speed_state_address:
  description: KNX group address for retrieving the percentage or step of the fan. *DPT 5.001* or *DPT 5.010*
  required: false
  type: [string, list]
fan_max_step:
  description: The maximum amount of steps for the fan.
  required: false
  type: integer
  default: 3
fan_speed_mode:
  description: Fan speed group address data type. `percent` for *DPT 5.001* and `step` for *DPT 5.010*.
  required: false
  type: string
  default: percent
fan_zero_mode:
  description: The fan mode for the zero speed, either `off` or `auto`. This affects the fan modes displayed in the UI.
  required: false
  type: string
  default: "off"
swing_address:
  description: KNX address for turning the (vertical) swing on/off. *DPT 1*
  required: false
  type: [string, list]
swing_state_address:
  description: KNX address for gathering the current state (on/off) of the (vertical) swing. *DPT 1*
  required: false
  type: [string, list]
swing_horizontal_address:
  description: KNX address for turning the horizontal swing on/off. *DPT 1*
  required: false
  type: [string, list]
swing_horizontal_state_address:
  description: KNX address for gathering the current state (on/off) of the horizontal swing. *DPT 1*
  required: false
  type: [string, list]
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Cover

The KNX cover platform is used as an interface to KNX covers.
Intermediate positions of covers are calculated based on the configured `travelling_time_down` and `travelling_time_up` values once a second when moving. A received position from the KNX bus takes precedence over the calculated position.

{% note %}
Unlike most KNX devices, Home Assistant defines 0% as closed and 100% as fully open in regards to covers. The corresponding value inversion is done internally by the KNX integration.

Home Assistant will, by default, `close` a cover by moving it in the `DOWN` direction in the KNX nomenclature, and `open` a cover by moving it in the `UP` direction.
{% endnote %}

Cover entities restore their last known position and tilt angle after Home Assistant is restarted. Covers that have a `position_state_address` or `angle_state_address` configured request their current state from the KNX bus according to their state updater configuration.

A restored position is reported as an assumed state until the cover receives a position from the KNX bus or is moved.

On some covers, like many venetian blinds, the slats are open somewhere between the two ends.
For these covers, set **Open tilt position** in the **Tilt** section to the tilt position at which the slats are horizontal, for example 50%.
Opening the tilt then moves the slats to this position, and Home Assistant treats them as closed at both 0% and 100%.
Closing the tilt moves the slats to the end that doesn't take them through the open position.
The value is a tilt position in Home Assistant: unless **Invert angle** is enabled, 100% in Home Assistant is 0% in KNX.
This setting applies to covers with a tilt angle group address.
See [tilt positions](/integrations/cover/#tilt-positions) for details.

Cover entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX cover entities via YAML" %}

To use your KNX covers in your installation, add the following lines to your top level [KNX Integration](/integrations/knx) configuration key in your {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
knx:
  cover:
    - name: "Kitchen shutter"
      move_long_address: "3/0/0"
      stop_address: "3/0/4"
      position_address: "3/0/3"
      position_state_address: "3/0/2"
      travelling_time_down: 51
      travelling_time_up: 61
    - name: "Bedroom blinds"
      move_long_address: "3/1/1"
      move_short_address: "3/1/4"
      position_address: "3/1/3"
      position_state_address: "3/1/2"
      angle_address: "3/1/5"
      angle_state_address: "3/1/6"
      travelling_time_down: 40
      travelling_time_up: 40
      open_tilt_position: 50
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
move_long_address:
  description: KNX group address for moving the cover full up or down. *DPT 1*
  required: false
  type: [string, list]
move_short_address:
  description: KNX group address for moving the cover stepwise up or down. Used by some covers also as the means to stop the cover. Stepwise moves are only mapped to tilt angle functions in Home Assistant, as no stepwise move of cover position is generally supported by the architecture. If tilt angle is not supported, prefer the use of a `stop_address`. *DPT 1*
  required: false
  type: [string, list]
stop_address:
  description: KNX group address for stopping the current movement of the cover. *DPT 1*
  required: false
  type: [string, list]
position_address:
  description: KNX group address for moving the cover to the dedicated position. *DPT 5.001*
  required: false
  type: [string, list]
position_state_address:
  description: Separate KNX group address for requesting the current position of the cover. *DPT 5.001*
  required: false
  type: [string, list]
angle_address:
  description: KNX group address for tilting the cover to the dedicated angle. *DPT 5.001*
  required: false
  type: [string, list]
angle_state_address:
  description: Separate KNX group address for requesting the current tilt angle of the cover. *DPT 5.001*
  required: false
  type: [string, list]
travelling_time_down:
  description: Time cover needs to travel down in seconds. Needed to calculate the intermediate positions of cover while traveling.
  required: false
  default: 25
  type: integer
travelling_time_up:
  description: Time cover needs to travel up in seconds. Needed to calculate the intermediate positions of cover while traveling.
  required: false
  default: 25
  type: integer
invert_updown:
  description: Set this to `true` to invert the up/down commands from/to your KNX actuator. Default is to consider `UP` (0) as opening of a cover and `DOWN` (1) as closing of a cover.
  required: false
  default: false
  type: boolean
invert_position:
  description: Set this to `true` if your actuator reports fully down position as 0% in KNX.
  required: false
  default: false
  type: boolean
invert_angle:
  description: Set this to `true` if your actuator reports fully closed tilt as 0% in KNX.
  required: false
  default: false
  type: boolean
open_tilt_position:
  description: The tilt position where the slats are open, from 0 to 100. This is the tilt position in Home Assistant. When `invert_angle` is `false` (the default), a tilt position of 100 is sent as 0% to the KNX bus. The slats are closed at 0 if they are open at 100, closed at 100 if they are open at 0, and closed at both 0 and 100 for any value in between. See [tilt positions](/integrations/cover/#tilt-positions).
  required: false
  default: 100
  type: integer
device_class:
  description: Sets the [class of the device](/integrations/cover/#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Date

The KNX date platform allows you to send date values to the KNX bus and update its state from received telegrams. It can optionally respond to read requests from the KNX bus.

Date entities restore their last known state after Home Assistant is restarted. Dates that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration.

{% note %}
DPT 11.001 covers the range 1990 to 2089. Year values outside of this range are not allowed.
{% endnote %}

Date entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX date entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  date:
    - name: "Date"
      address: "0/0/2"
      state_address: "0/0/2"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent. *DPT 11.001*
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus. *DPT 11.001*
  required: false
  type: [string, list]
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### DateTime

The KNX datetime platform allows you to send datetime values to the KNX bus and update its state from received telegrams. It can optionally respond to read requests from the KNX bus.

DateTime entities restore their last known state after Home Assistant is restarted. DateTimes that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration.

{% note %}
System timezone is used as DPT 19.001 doesn't provide timezone information.
Year values outside of the range 1900 to 2155 are invalid.
{% endnote %}

Datetime entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX datetime entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  datetime:
    - name: "DateTime"
      address: "0/0/3"
      state_address: "0/0/4"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent. *DPT 19.001*
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus. *DPT 19.001*
  required: false
  type: [string, list]
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Fan

The KNX fan integration is used to control KNX fans. Following control types are supported:

- Percentage controlled: Fans that set the percentage directly from 0-100%.
- Step controlled: Fans which have a fixed amount of steps to set. The integration will convert percentage to step automatically. The `max_step` attribute is set to the number of steps of the fan, not counting the `off`-step. Example: A fan supports the steps 0 to 3. To use this fan the `max_step` attribute has to be set to `3`. The integration will convert the percentage `66 %` to the step `2` when sending data to KNX.

Fan entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX fan entities via YAML" %}

To use your KNX fan in your installation, add the following lines to your top-level [KNX Integration](/integrations/knx) configuration key in your {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
knx:
  fan:
    - name: "Ceiling fan"
      address: "9/0/1"
      state_address: "9/0/2"
```

{% note %}
At least one of `address` or `switch_address` must be provided. If you set only `address`, Home Assistant also uses this address to switch the fan on and off by sending 0 to turn the fan off.
{% endnote %}

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: KNX group address for setting the percentage or step of the fan. *DPT 5.001* or *DPT 5.010*
  required: false
  type: [string, list]
state_address:
  description: KNX group address for retrieving the percentage or step of the fan. *DPT 5.001* or *DPT 5.010*
  required: false
  type: [string, list]
switch_address:
  description: KNX group address for switching the fan on/off. *DPT 1*
  required: false
  type: [string, list]
switch_state_address:
  description: KNX group address for retrieving the on/off state of the fan. *DPT 1*
  required: false
  type: [string, list]
oscillation_address:
  description: KNX group address for switching the fan oscillation on or off. *DPT 1*
  required: false
  type: [string, list]
oscillation_state_address:
  description: KNX group address for retrieving the state of the fan oscillation. *DPT 1*
  required: false
  type: [string, list]
max_step:
  description: The maximum amount of steps for a step-controlled fan. If set, the integration will convert percentages to steps automatically.
  required: false
  type: integer
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Light

The KNX light integration is used as an interface to control KNX actuators for lighting applications such as:

- Switching actuators
- Dimming actuators
- LED controllers
- DALI gateways

Light entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX light entities via YAML" %}

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: KNX group address for switching the light on and off. *DPT 1.001*
  required: true
  type: [string, list]
state_address:
  description: KNX group address for retrieving the switch state of the light. *DPT 1.001*
  required: false
  type: [string, list]
brightness_address:
  description: KNX group address for setting the brightness of the light in percent (absolute dimming). *DPT 5.001*
  required: false
  type: [string, list]
brightness_state_address:
  description: KNX group address for retrieving the brightness of the light in percent. *DPT 5.001*
  required: false
  type: [string, list]
color_address:
  description: KNX group address for setting the RGB color of the light. *DPT 232.600*
  required: false
  type: [string, list]
color_state_address:
  description: KNX group address for retrieving the RGB color of the light. *DPT 232.600*
  required: false
  type: [string, list]
rgbw_address:
  description: KNX group address for setting the RGBW color of the light. *DPT 251.600*
  required: false
  type: [string, list]
rgbw_state_address:
  description: KNX group address for retrieving the RGBW color of the light. *DPT 251.600*
  required: false
  type: [string, list]
hue_address:
  description: KNX group address for setting the hue of the light color in degrees. *DPT 5.003*
  required: false
  type: [string, list]
hue_state_address:
  description: KNX group address for retrieving the hue of the light color in degrees. *DPT 5.003*
  required: false
  type: [string, list]
saturation_address:
  description: KNX group address for setting the saturation of the light color in percent. *DPT 5.001*
  required: false
  type: [string, list]
saturation_state_address:
  description: KNX group address for retrieving the saturation of the light color in percent. *DPT 5.001*
  required: false
  type: [string, list]
xyy_address:
  description: KNX group address for setting the xyY color of the light. *DPT 242.600*
  required: false
  type: [string, list]
xyy_state_address:
  description: KNX group address for retrieving the xyY color of the light. *DPT 242.600*
  required: false
  type: [string, list]
individual_colors:
  description: Used when the actuator only supports individual group addresses for colors. When `individual_colors` is used the root `address` key may be omitted.
  required: false
  type: map
  keys:
    red:
      description: Group addresses for the red component.
      type: map
      required: true
      keys:
        address:
          description: KNX group address to switch the red component. *DPT 1.001*
          type: [string, list]
          required: false
        state_address:
          description: KNX group address for the state of the red component. *DPT 1.001*
          type: [string, list]
          required: false
        brightness_address:
          description: KNX group address to set the brightness of the red component. *DPT 5.001*
          type: [string, list]
          required: true
        brightness_state_address:
          description: KNX group address for the current brightness of the red component. *DPT 5.001*
          type: [string, list]
          required: false
    green:
      description: Group addresses for the green component. Same keys available as for red component above.
      type: map
      required: true
    blue:
      description: Group addresses for the blue component. Same keys available as for red component above.
      type: map
      required: true
    white:
      description: Group addresses for the white component. Same keys available as for red component above.
      type: map
      required: false
color_temperature_address:
  description: KNX group address for setting the color temperature of the light. *DPT 5.001, 7.600 or 9 based on color_temperature_mode*
  required: false
  type: [string, list]
color_temperature_state_address:
  description: KNX group address for retrieving the color temperature of the light. *DPT 5.001, 7.600 or 9 based on color_temperature_mode*
  required: false
  type: [string, list]
color_temperature_mode:
  description: |
    Color temperature group address data type:

    - `absolute` for color temperature in Kelvin (2 byte unsigned integer). *color_temperature_address -> DPT 7.600*.
    - `absolute_float` for color temperature represented in 2 byte float. *color_temperature_address -> DPT 9*.
    - `relative` color temperature in percent cold white (0% warmest; 100% coldest). *color_temperature_address -> DPT 5.001*
  required: false
  type: string
  default: absolute
min_kelvin:
  description: Warmest possible color temperature in Kelvin. Used in combination with `color_temperature_address`.
  required: false
  type: integer
  default: 2700
max_kelvin:
  description: Coldest possible color temperature in Kelvin. Used in combination with `color_temperature_address`.
  required: false
  type: integer
  default: 6000
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

Many KNX devices can change their state internally without a message to the switch address on the KNX bus, e.g., if you configure a scene or a timer on a channel. The optional `state_address` can be used to inform Home Assistant about these state changes. If a KNX message is seen on the bus addressed to the given `state_address` (in most cases from the light actuator), it will overwrite the state of the object.

For switching/light actuators that are only controlled by a single group address and don't have dedicated state group objects you can set `state_address` to the same value as `address` if it is readable from the bus.

#### YAML configuration examples

```yaml
knx:
  light:
    # dimmable light
    # color mode: brightness
    - name: "Dimmable light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"
      brightness_state_address: "1/3/9"
    # XYY light
    # color mode: xy
    - name: "XYY light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # optional - if not set brightness will be sent over the xyy data point
      brightness_state_address: "1/3/9"
      xyy_address: "1/4/9"
      xyy_state_address: "1/5/9"
    # HS light
    # color mode: hs
    - name: "HS light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # required for HS
      brightness_state_address: "1/3/9"
      hue_address: "1/4/8"
      hue_state_address: "1/5/8"  # required for HS
      saturation_address: "1/4/9"
      saturation_state_address: "1/5/9"  # required for HS
    # RGB light
    # color mode: rgb
    - name: "RGB light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # optional for RGB lights
      brightness_state_address: "1/3/9"
      color_address: "1/4/9"
      color_state_address: "1/5/9"
    # RGBW light
    # color mode: rgbw
    - name: "RGBW light"
      address: "0/4/83"
      state_address: "0/4/84"
      brightness_address: "0/4/85"  # optional for RGBW lights
      brightness_state_address: "0/4/86"
      rgbw_address: "0/4/87"
      rgbw_state_address: "0/4/88"
    # RGB(W) individual object light
    # color mode: rgb / rgbw
    - name: "RGBW individual light"
      address: "1/0/9"  # optional for individual color lights
      individual_colors:
        red:
          brightness_address: "0/4/61"
          brightness_state_address: "0/5/61"
        green:
          brightness_address: "0/4/62"
          brightness_state_address: "0/5/62"
        blue:
          brightness_address: "0/4/63"
          brightness_state_address: "0/5/63"
        white:
          brightness_address: "0/4/64"
          brightness_state_address: "0/5/64"
    # tunable white light
    # color mode: color_temp
    - name: "TW light"
      address: "1/0/21"
      state_address: "1/1/21"
      brightness_address: "1/2/21"
      brightness_state_address: "1/3/21"
      color_temperature_address: "1/4/21"
      color_temperature_state_address: "1/5/21"
      color_temperature_mode: absolute
      min_kelvin: 2550
      max_kelvin: 6200
    # actuator without dedicated state group object
    # color mode: onoff
    - name: "Simple light"
      address: "1/0/5"
      state_address: "1/0/5"
```

{% enddetails %}

### Notify

The KNX notify platform allows you to send notifications to [KNX](https://www.knx.org/) devices as DPT16 strings.

Notify entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX notify entities via YAML" %}

```yaml
knx:
  notify:
    - name: "Alarm"
      address: "5/1/10"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: KNX group address the notification will be sent to. *DPT 16*
  required: true
  type: [string, list]
type:
  description: A DPT identifier representing a text value ("string" or "latin_1" - see [KNX Sensor](#sensor)) used to encode the notification.
  required: false
  default: "latin_1"
  type: string
{% endconfiguration %}

{% enddetails %}

#### Example action

```yaml
action: notify.send_message
data:
  message: "Hello from HA!"
  entity_id: notify.alarm
```

### Number

The KNX number platform allows you to send generic numeric values to the KNX bus and update its state from received telegrams. It can optionally respond to read requests from the KNX bus.

Number entities restore their last known state after Home Assistant is restarted. Numbers that have a `state_address` configured request their current state from the KNX bus.

Number entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX number entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  number:
    - name: "Duration"
      address: "0/0/1"
      type: time_period_sec
    - name: "Volume"
      address: "0/0/2"
      state_address: "0/0/3"
      type: percent
    - name: "Temperature threshold"
      address: "0/0/4"
      respond_to_read: true
      type: temperature
      min: 20
      max: 24.5
      step: 0.1
      mode: slider
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent.
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus.
  required: false
  type: [string, list]
type:
  description: Any supported type of [KNX Sensor](#sensor) representing a numeric value (e.g., "percent" or "temperature").
  required: true
  type: [string, integer]
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
min:
  description: Minimum value that can be sent. Defaults to the `type` DPT minimum value.
  required: false
  type: float
max:
  description: Maximum value that can be sent. Defaults to the `type` DPT maximum value.
  required: false
  type: float
step:
  description: Step value. Defaults to the step size defined for the DPT in the KNX specifications.
  required: false
  type: float
mode:
  description: Specifies the mode used in the UI. `auto`, `box` or `slider` are valid.
  required: false
  type: string
  default: auto
device_class:
  description: Overrides the DPT's default [device class](/integrations/number#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
unit_of_measurement:
  description: Overrides the DPT's default native unit of measurement. The unit must be one of the [units listed for the selected device class](/integrations/number/#list-of-available-device-classes).
  required: false
  type: string
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Scene

The KNX scene platform allows you to activate KNX scenes and updates scene entities when the corresponding scene number is received on the KNX bus.

To store the current state of the actuators in a KNX scene, use the [`knx.save_scene` action](/actions/knx.save_scene/).

Scene entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX scene entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  scene:
    - name: "Romantic"
      address: 8/8/8
      scene_number: 23
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: KNX group address for the scene. *DPT 17.001 or DPT 18.001*
  required: true
  type: [string, list]
scene_number:
  description: KNX scene number to be activated (range 1..64 ).
  required: true
  type: integer
{% endconfiguration %}

{% enddetails %}

### Select

The KNX select platform allows the user to define a list of values that can be selected via the frontend and can be used within conditions of automation. When a user selects a new item, the assigned generic raw payload is sent to the KNX bus. A received telegram updates the state of the select entity. It can optionally respond to read requests from the KNX bus.

Select entities restore their last known state after Home Assistant is restarted. Selects that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration.

```yaml
# Example configuration.yaml entry
knx:
  select:
    - name: "DPT 2 selector"
      address: "0/0/1"
      payload_length: 0
      options:
        - option: "No control"
          payload: 0
        - option: "Control On"
          payload: 0b10
        - option: "Control Off"
          payload: 0b11
    - name: "DHWMode"
      address: "0/0/2"
      state_address: "0/0/3"
      payload_length: 1
      options:
        - option: "Auto"
          payload: 0
        - option: "LegioProtect"
          payload: 1
        - option: "Normal"
          payload: 2
        - option: "Reduced"
          payload: 3
        - option: "Off/FrostProtect"
          payload: 4
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent.
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus.
  required: false
  type: [string, list]
payload_length:
  description: The length of the payload expected for the DPT. Use `0` for DPT 1, 2 or 3.
  required: true
  type: integer
options:
  description: List of options to choose from. Each `option` and `payload` have to be unique.
  type: list
  required: true
  keys:
    option:
      description: The name of the option used to trigger the assigned `payload`.
      required: true
      type: string
    payload:
      description: The raw payload assigned to the `option`.
      required: true
      type: integer
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

### Sensor

The KNX sensor platform allows you to monitor [KNX](https://www.knx.org/) sensors.

{% note %}

Sensors are read-only entities. To write to the KNX bus, configure a [KNX Number entity](#number) or use the [`knx.send` action](/actions/knx.send/).

{% endnote %}

Sensor entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX sensor entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      type: percent
```

To actively read the sensor data from the bus every 30 minutes you can add the following lines to your {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      type: percent
      sync_state: every 30
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
state_address:
  description: KNX group address of the sensor.
  required: true
  type: [string, list]
type:
  description: A type from the [value types table](/integrations/knx/#value-types) below must be defined. The DPT of the group address should match the expected KNX DPT to be parsed correctly.
  required: true
  type: [string, integer]
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
always_callback:
  description: Defines if telegrams with equal payload as the previously received telegram should trigger a state update within Home Assistant.
  required: false
  type: boolean
  default: false
state_class:
  description: Overrides the DPT's default [state_class](/integrations/sensor/#state-class).
  required: false
  type: string
device_class:
  description: Overrides the DPT's default [device class](/integrations/sensor#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
unit_of_measurement:
  description: Overrides the DPT's default native unit of measurement. The unit must be one of the [units listed for the selected device class](/integrations/sensor/#list-of-available-device-classes).
  required: false
  type: string
{% endconfiguration %}

### More examples

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      sync_state: init
      type: percent
    - name: "Kitchen Temperature"
      state_address: "6/2/1"
      sync_state: every 60
      type: temperature
      state_class: measurement
```

{% enddetails %}

### Switch

The KNX switch platform is used as an interface to switching actuators.

Switch entities can be created from the frontend in the KNX panel or via YAML.

Switches restore their last known state after Home Assistant is restarted. Switches that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration. Until the bus responds or the state is restored, the state is unknown if no previous state exists.

{% details "Configuration of KNX switch entities via YAML" %}

```yaml
knx:
  switch:
    - name: "Kitchen coffee maker"
      address: "1/1/6"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: KNX group address for switching the switch on/off. *DPT 1*
  required: true
  type: [string, list]
state_address:
  description: Separate KNX group address for retrieving the switch state. *DPT 1*
  required: false
  type: [string, list]
invert:
  description: Invert the telegrams payload before processing or sending.
  required: false
  type: boolean
  default: false
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
device_class:
  description: Sets the [class of the device](/integrations/switch/#device-class), changing the device state and icon that is displayed on the frontend.
  required: false
  type: string
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

The optional `state_address` can be used to inform Home Assistant about state changes not triggered by a telegram to the `address` e.g., if you configure a timer on a channel. If a KNX message is seen on the bus addressed to the given state address, this will overwrite the state of the switch object.

{% enddetails %}

### Lock

The KNX lock platform is used as an interface to switching actuators.

Lock entities can be created from the frontend in the KNX panel or via YAML.

Locks restore their last known state after Home Assistant is restarted. Locks that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration. Until the bus responds or the state is restored, the state is unknown if no previous state exists.

{% details "Configuration of KNX lock entities via YAML" %}

```yaml
knx:
  lock:
    - name: "Front door"
      address: "1/1/6"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
description: KNX group address for locking/unlocking the lock. _DPT 1_
required: true
type: [string, list]
state*address:
description: Separate KNX group address for retrieving the lock state. \_DPT 1*
required: false
type: [string, list]
invert:
description: Invert the telegrams payload before processing or sending.
required: false
type: boolean
default: false
respond_to_read:
description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
required: false
type: boolean
default: false
sync_state:
description: >
Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid: - `true` equivalent to "expire 60" (default) - `every <minutes>` to update it regularly every \<minutes\> - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\> - `<minutes>` equivalent to "expire \<minutes\>" - `init` to just initialize the state on startup - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
required: false
type: [boolean, string, integer]
default: true
{% endconfiguration %}

The optional `state_address` can be used to inform Home Assistant about state changes not triggered by a telegram to the `address` e.g., if you configure a timer on a channel. If a KNX message is seen on the bus addressed to the given state address, this will overwrite the state of the lock object.

{% enddetails %}

### Text

The KNX text platform allows you to send text values to the KNX bus and update its state from received telegrams. It can optionally respond to read requests from the KNX bus.

Text entities restore their last known state after Home Assistant is restarted. Texts that have a `state_address` configured request their current state from the KNX bus.

Text entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX text entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  text:
    - name: "Info"
      address: "0/0/1"
    - name: "ASCII Info"
      address: "0/0/2"
      state_address: "0/0/3"
      type: string
    - name: "Greeting"
      address: "0/0/4"
      respond_to_read: true
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent.
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus.
  required: false
  type: [string, list]
type:
  description: Either `latin_1` for DPT 16.001 or `string` for DPT 16.000 (ASCII).
  required: false
  type: [string, integer]
  default: latin_1
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
mode:
  description: Specifies the mode used in the UI. `text` or `password` are valid.
  required: false
  type: string
  default: text
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
    - `false` is not supported for this platform. Don't configure state addresses if you don't want values to be read from the bus.
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Time

The KNX time platform allows you to send time values to the KNX bus and update its state from received telegrams. It can optionally respond to read requests from the KNX bus.

Time entities restore their last known state after Home Assistant is restarted. Times that have a `state_address` configured request their current state from the KNX bus according to their state updater configuration.

{% note %}
The `day` field of the time telegram will always be set to 0 (`no day`).
{% endnote %}

Time entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX time entities via YAML" %}

```yaml
# Example configuration.yaml entry
knx:
  time:
    - name: "Time"
      address: "0/0/2"
      state_address: "0/0/2"
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address:
  description: The group address to which new values will be sent. *DPT 10.001*
  required: true
  type: [string, list]
state_address:
  description: Group address for retrieving the state from the KNX bus. *DPT 10.001*
  required: false
  type: [string, list]
respond_to_read:
  description: If `true`, the entity will respond to GroupValueRead telegrams received on the configured `address` by sending a GroupValueResponse to the same `address`. This is typically used when Home Assistant acts as the state provider for the KNX bus. In such cases, only `address` is configured, and `state_address` is not set. Read-requests to passive or state addresses don't trigger responses.
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### Weather

The KNX weather platform is used as an interface to KNX weather stations.

Weather entities can be created from the frontend in the KNX panel or via YAML.

{% details "Configuration of KNX weather entities via YAML" %}

To use your KNX weather station in your installation, add the following lines to your top-level [KNX Integration](/integrations/knx) configuration key in your {% term "`configuration.yaml`" %}:

```yaml
# Example configuration.yaml entry
knx:
  weather:
    - name: "Home"
      address_temperature: "7/0/0"
      address_brightness_south: "7/0/1"
      address_brightness_west: "7/0/2"
      address_brightness_east: "7/0/3"
      address_brightness_north: "7/0/11"
      address_wind_speed: "7/0/4"
      address_rain_alarm: "7/0/5"
      address_frost_alarm: "7/0/6"
      address_wind_alarm: "7/0/7"
      address_day_night: "7/0/8"
      address_air_pressure: "7/0/9"
      address_humidity: "7/0/10"
      sync_state: true
```

See also the [common entity configuration options](#common-entity-configuration-options).

{% configuration %}
address_temperature:
  description: KNX group address for reading current outside temperature from KNX bus. *DPT 9.001*
  required: true
  type: [string, list]
address_brightness_south:
  description: KNX group address for reading current brightness to south coordinate from KNX bus. *DPT 9.004*
  required: false
  type: [string, list]
address_brightness_west:
  description: KNX group address for reading current brightness to west coordinate from KNX bus. *DPT 9.004*
  required: false
  type: [string, list]
address_brightness_east:
  description: KNX group address for reading current brightness to east coordinate from KNX bus. *DPT 9.004*
  required: false
  type: [string, list]
address_brightness_north:
  description: KNX group address for reading current brightness to north coordinate from KNX bus. *DPT 9.004*
  required: false
  type: [string, list]
address_wind_bearing:
  description: KNX group address for reading current wind bearing from KNX bus. *DPT 5.003*
  required: false
  type: [string, list]
address_wind_speed:
  description: KNX group address for reading current wind speed from KNX bus. *DPT 9.005*
  required: false
  type: [string, list]
address_rain_alarm:
  description: KNX group address for reading if rain alarm is on/off.
  required: false
  type: [string, list]
address_frost_alarm:
  description: KNX group address for reading if frost alarm is on/off.
  required: false
  type: [string, list]
address_wind_alarm:
  description: KNX group address for reading if wind alarm is on/off.
  required: false
  type: [string, list]
address_day_night:
  description: KNX group address for reading if it's day/night.
  required: false
  type: [string, list]
address_air_pressure:
  description: KNX address reading current air pressure. *DPT 9.006 or 14.058*
  required: false
  type: [string, list]
address_humidity:
  description: KNX address for reading current humidity. *DPT 9.007*
  required: false
  type: [string, list]
sync_state:
  description: >
    Actively read the value from the bus. The maximum time interval (`<minutes>`) is 1440. The following values are valid:
    - `true` equivalent to "expire 60" (default)
    - `false` no GroupValueRead telegrams will be sent to the bus
    - `every <minutes>` to update it regularly every \<minutes\>
    - `expire <minutes>` to read the state from the KNX bus when no telegram was received for \<minutes\>
    - `<minutes>` equivalent to "expire \<minutes\>"
    - `init` to just initialize the state on startup
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

## Value types

The following table lists the supported numeric Data Point Types (DPT). You can use either the `type` field or the DPT number as a string in your YAML configuration to specify the data type for your entities.

| KNX DPT | type                          | size in byte |           range            | unit           |
| ------: | ----------------------------- | -----------: | :------------------------: | -------------- |
|       5 | 1byte_unsigned                |            1 |         0 ... 255          |                |
|   5.001 | percent                       |            1 |         0 ... 100          | %              |
|   5.003 | angle                         |            1 |         0 ... 360          | °              |
|   5.004 | percentU8                     |            1 |         0 ... 255          | %              |
|   5.005 | decimal_factor                |            1 |         0 ... 255          |                |
|   5.006 | tariff                        |            1 |         0 ... 254          |                |
|   5.010 | pulse                         |            1 |         0 ... 255          | counter pulses |
|       6 | 1byte_signed                  |            1 |        -128 ... 127        |                |
|   6.001 | percentV8                     |            1 |        -128 ... 127        | %              |
|   6.010 | counter_pulses                |            1 |        -128 ... 127        | counter pulses |
|       7 | 2byte_unsigned                |            2 |        0 ... 65535         |                |
|   7.001 | pulse_2byte                   |            2 |        0 ... 65535         | pulses         |
|   7.002 | time_period_msec              |            2 |        0 ... 65535         | ms             |
|   7.003 | time_period_10msec            |            2 |        0 ... 65535         | ms             |
|   7.004 | time_period_100msec           |            2 |        0 ... 65535         | ms             |
|   7.005 | time_period_sec               |            2 |        0 ... 65535         | s              |
|   7.006 | time_period_min               |            2 |        0 ... 65535         | min            |
|   7.007 | time_period_hrs               |            2 |        0 ... 65535         | h              |
|   7.011 | length_mm                     |            2 |        0 ... 65535         | mm             |
|   7.012 | current                       |            2 |        0 ... 65535         | mA             |
|   7.013 | brightness                    |            2 |        0 ... 65535         | lx             |
|   7.600 | color_temperature             |            2 |        0 ... 65535         | K              |
|       8 | 2byte_signed                  |            2 |      -32768 ... 32767      |                |
|   8.001 | pulse_2byte_signed            |            2 |      -32768 ... 32767      | pulses         |
|   8.002 | delta_time_ms                 |            2 |      -32768 ... 32767      | ms             |
|   8.003 | delta_time_10ms               |            2 |      -32768 ... 32767      | ms             |
|   8.004 | delta_time_100ms              |            2 |      -32768 ... 32767      | ms             |
|   8.005 | delta_time_sec                |            2 |      -32768 ... 32767      | s              |
|   8.006 | delta_time_min                |            2 |      -32768 ... 32767      | min            |
|   8.007 | delta_time_hrs                |            2 |      -32768 ... 32767      | h              |
|   8.010 | percentV16                    |            2 |      -32768 ... 32767      | %              |
|   8.011 | rotation_angle                |            2 |      -32768 ... 32767      | °              |
|   8.012 | length_m                      |            2 |      -32768 ... 32767      | m              |
|       9 | 2byte_float                   |            2 |  -671088.64 ... 670760.96  |                |
|   9.001 | temperature                   |            2 |      -273 ... 670760       | °C             |
|   9.002 | temperature_difference_2byte  |            2 |     -670760 ... 670760     | K              |
|   9.003 | temperature_a                 |            2 |     -670760 ... 670760     | K/h            |
|   9.004 | illuminance                   |            2 |        0 ... 670760        | lx             |
|   9.005 | wind_speed_ms                 |            2 |        0 ... 670760        | m/s            |
|   9.006 | pressure_2byte                |            2 |        0 ... 670760        | Pa             |
|   9.007 | humidity                      |            2 |        0 ... 670760        | %              |
|   9.008 | ppm                           |            2 |  -671088.64 ... 670760.96  | ppm            |
|   9.009 | air_flow                      |            2 |  -671088.64 ... 670760.96  | m³/h           |
|   9.010 | time_1                        |            2 |     -670760 ... 670760     | s              |
|   9.011 | time_2                        |            2 |     -670760 ... 670760     | ms             |
|   9.020 | voltage                       |            2 |  -671088.64 ... 670760.96  | mV             |
|   9.021 | curr                          |            2 |  -671088.64 ... 670760.96  | mA             |
|   9.022 | power_density                 |            2 |  -671088.64 ... 670760.96  | W/m²           |
|   9.023 | kelvin_per_percent            |            2 |  -671088.64 ... 670760.96  | K/%            |
|   9.024 | power_2byte                   |            2 |  -671088.64 ... 670760.96  | kW             |
|   9.025 | volume_flow                   |            2 |  -671088.64 ... 670760.96  | l/h            |
|   9.026 | rain_amount                   |            2 |  -671088.64 ... 670760.96  | l/m²           |
|   9.027 | temperature_f                 |            2 |     -459.6 ... 670760      | °F             |
|   9.028 | wind_speed_kmh                |            2 |        0 ... 670760        | km/h           |
|   9.029 | absolute_humidity             |            2 |        0 ... 670760        | g/m³           |
|   9.030 | concentration_ugm3            |            2 |        0 ... 670760        | μg/m³          |
|     9.? | enthalpy                      |            2 |  -671088.64 ... 670760.96  | H              |
|      12 | 4byte_unsigned                |            4 |      0 ... 4294967295      |                |
|  12.001 | pulse_4_ucount                |            4 |      0 ... 4294967295      | counter pulses |
|  12.100 | long_time_period_sec          |            4 |      0 ... 4294967295      | s              |
|  12.101 | long_time_period_min          |            4 |      0 ... 4294967295      | min            |
|  12.102 | long_time_period_hrs          |            4 |      0 ... 4294967295      | h              |
| 12.1200 | volume_liquid_litre           |            4 |      0 ... 4294967295      | l              |
| 12.1201 | volume_m3                     |            4 |      0 ... 4294967295      | m³             |
|      13 | 4byte_signed                  |            4 | -2147483648 ... 2147483647 |                |
|  13.001 | pulse_4byte                   |            4 | -2147483648 ... 2147483647 | counter pulses |
|  13.002 | flow_rate_m3h                 |            4 | -2147483648 ... 2147483647 | m³/h           |
|  13.010 | active_energy                 |            4 | -2147483648 ... 2147483647 | Wh             |
|  13.011 | apparant_energy               |            4 | -2147483648 ... 2147483647 | VAh            |
|  13.012 | reactive_energy               |            4 | -2147483648 ... 2147483647 | VARh           |
|  13.013 | active_energy_kwh             |            4 | -2147483648 ... 2147483647 | kWh            |
|  13.014 | apparant_energy_kvah          |            4 | -2147483648 ... 2147483647 | kVAh           |
|  13.015 | reactive_energy_kvarh         |            4 | -2147483648 ... 2147483647 | kVARh          |
|  13.016 | active_energy_mwh             |            4 | -2147483648 ... 2147483647 | MWh            |
|  13.100 | long_delta_timesec            |            4 | -2147483648 ... 2147483647 | s              |
| 13.1200 | delta_volume_liquid_litre     |            4 | -2147483648 ... 2147483647 | L              |
| 13.1201 | delta_volume_m3               |            4 | -2147483648 ... 2147483647 | m³             |
|      14 | 4byte_float                   |            4 |                            |                |
|  14.000 | acceleration                  |            4 |                            | m/s²           |
|  14.001 | acceleration_angular          |            4 |                            | rad/s²         |
|  14.002 | activation_energy             |            4 |                            | J/mol          |
|  14.003 | activity                      |            4 |                            | s⁻¹            |
|  14.004 | mol                           |            4 |                            | mol            |
|  14.005 | amplitude                     |            4 |                            |                |
|  14.006 | angle_rad                     |            4 |                            | rad            |
|  14.007 | angle_deg                     |            4 |                            | °              |
|  14.008 | angular_momentum              |            4 |                            | J s            |
|  14.009 | angular_velocity              |            4 |                            | rad/s          |
|  14.010 | area                          |            4 |                            | m²             |
|  14.011 | capacitance                   |            4 |                            | F              |
|  14.012 | charge_density_surface        |            4 |                            | C/m²           |
|  14.013 | charge_density_volume         |            4 |                            | C/m³           |
|  14.014 | compressibility               |            4 |                            | m²/N           |
|  14.015 | conductance                   |            4 |                            | S              |
|  14.016 | electrical_conductivity       |            4 |                            | S/m            |
|  14.017 | density                       |            4 |                            | kg/m³          |
|  14.018 | electric_charge               |            4 |                            | C              |
|  14.019 | electric_current              |            4 |                            | A              |
|  14.020 | electric_current_density      |            4 |                            | A/m²           |
|  14.021 | electric_dipole_moment        |            4 |                            | C m            |
|  14.022 | electric_displacement         |            4 |                            | C/m²           |
|  14.023 | electric_field_strength       |            4 |                            | V/m            |
|  14.024 | electric_flux                 |            4 |                            | c              |
|  14.025 | electric_flux_density         |            4 |                            | C/m²           |
|  14.026 | electric_polarization         |            4 |                            | C/m²           |
|  14.027 | electric_potential            |            4 |                            | V              |
|  14.028 | electric_potential_difference |            4 |                            | V              |
|  14.029 | electromagnetic_moment        |            4 |                            | A m²           |
|  14.030 | electromotive_force           |            4 |                            | V              |
|  14.031 | energy                        |            4 |                            | J              |
|  14.032 | force                         |            4 |                            | N              |
|  14.033 | frequency                     |            4 |                            | Hz             |
|  14.034 | angular_frequency             |            4 |                            | rad/s          |
|  14.035 | heatcapacity                  |            4 |                            | J/K            |
|  14.036 | heatflowrate                  |            4 |                            | W              |
|  14.037 | heat_quantity                 |            4 |                            | J              |
|  14.038 | impedance                     |            4 |                            | Ω              |
|  14.039 | length                        |            4 |                            | m              |
|  14.040 | light_quantity                |            4 |                            | lm s           |
|  14.041 | luminance                     |            4 |                            | cd/m²          |
|  14.042 | luminous_flux                 |            4 |                            | lm             |
|  14.043 | luminous_intensity            |            4 |                            | cd             |
|  14.044 | magnetic_field_strength       |            4 |                            | A/m            |
|  14.045 | magnetic_flux                 |            4 |                            | Wb             |
|  14.046 | magnetic_flux_density         |            4 |                            | T              |
|  14.047 | magnetic_moment               |            4 |                            | A m²           |
|  14.048 | magnetic_polarization         |            4 |                            | T              |
|  14.049 | magnetization                 |            4 |                            | A/m            |
|  14.050 | magnetomotive_force           |            4 |                            | A              |
|  14.051 | mass                          |            4 |                            | kg             |
|  14.052 | mass_flux                     |            4 |                            | kg/s           |
|  14.053 | momentum                      |            4 |                            | N/s            |
|  14.054 | phaseanglerad                 |            4 |                            | rad            |
|  14.055 | phaseangledeg                 |            4 |                            | °              |
|  14.056 | power                         |            4 |                            | W              |
|  14.057 | powerfactor                   |            4 |                            |                |
|  14.058 | pressure                      |            4 |                            | Pa             |
|  14.059 | reactance                     |            4 |                            | Ω              |
|  14.060 | resistance                    |            4 |                            | Ω              |
|  14.061 | resistivity                   |            4 |                            | Ωm             |
|  14.062 | self_inductance               |            4 |                            | H              |
|  14.063 | solid_angle                   |            4 |                            | sr             |
|  14.064 | sound_intensity               |            4 |                            | W/m²           |
|  14.065 | speed                         |            4 |                            | m/s            |
|  14.066 | stress                        |            4 |                            | Pa             |
|  14.067 | surface_tension               |            4 |                            | N/m            |
|  14.068 | common_temperature            |            4 |                            | °C             |
|  14.069 | absolute_temperature          |            4 |                            | K              |
|  14.070 | temperature_difference        |            4 |                            | K              |
|  14.071 | thermal_capacity              |            4 |                            | J/K            |
|  14.072 | thermal_conductivity          |            4 |                            | W/mK           |
|  14.073 | thermoelectric_power          |            4 |                            | V/K            |
|  14.074 | time_seconds                  |            4 |                            | s              |
|  14.075 | torque                        |            4 |                            | Nm             |
|  14.076 | volume                        |            4 |                            | m³             |
|  14.077 | volume_flux                   |            4 |                            | m³/s           |
|  14.078 | weight                        |            4 |                            | N              |
|  14.079 | work                          |            4 |                            | J              |
|  14.080 | apparent_power                |            4 |                            | VA             |
| 14.1200 | volume_flux_meter             |            4 |                            | m³/h           |
| 14.1201 | volume_flux_ls                |            4 |                            | L/s            |
|  16.000 | string                        |           14 |           ASCII            |                |
|  16.001 | latin_1                       |           14 |    ISO 8859-1 / Latin-1    |                |
|  17.001 | scene_number                  |            1 |          1 ... 64          |                |
|      29 | 8byte_signed                  |            8 |    ±9223372036854775807    |                |
|  29.010 | active_energy_8byte           |            8 |    ±9223372036854775807    | Wh             |
|  29.011 | apparant_energy_8byte         |            8 |    ±9223372036854775807    | VAh            |
|  29.012 | reactive_energy_8byte         |            8 |    ±9223372036854775807    | VARh           |

## Known limitations

- The integration aims to be compatible with a wide variety of KNX devices from different manufacturers and eras. However, there are some devices that use non-standard <abbr title="data point type">DPT</abbr> or use telegrams in a proprietary way. In these cases, you might not be able to configure {% term entities %} directly through this integration. However, you may still use [Template entities](/integrations/template/) with the [KNX telegram trigger](#telegram-trigger) to work around this.

- The [KNX tools for AI conversation agents](#knx-tools-for-ai-conversation-agents) return at most 1000 entries per call. An agent can page through the rest, but a question that would need the entire project or the full telegram history in a single answer may not be answered completely.

- The KNX tools work on raw KNX data: group addresses, individual addresses, and <abbr title="data point types">DPTs</abbr>. They can tell which Home Assistant {% term entities %} use a group address or are exposed to it, but they cannot control those entities. To let an agent control them as well, keep **Device control** selected alongside **KNX**.

- USB bus interfaces are not directly supported by the underlying [`xknx` library](https://github.com/XKNX/xknx). However, you could try to run a software KNX router such as `Calimero` or `knxd` alongside Home Assistant to serve as a USB to IP bridge. For best reliability, using a certified KNX IP interface or router is recommended.

### Activity limitations

The following limitations affect which source appears in **Activity**.

- A repeated command with the same value may not produce a device update, so it may leave the previous source unchanged.
- A group address configured for both commands and status is treated as a command address. Feedback on that address can therefore replace a previous user or automation source.
- Without a known cover position, Home Assistant cannot retain the source for an estimated full travel. Feedback after the association expires identifies the actuator.
- For commands sent to a central group address, add that address as a passive address on each affected entity. Home Assistant does not infer the source from another entity.
- Commands sent while Home Assistant is disconnected from KNX cannot be observed. A source retained across reconnection is still based on the last observed command.

## Troubleshooting / Common issues

### Logs for the KNX integration

The [`xknx` library](https://github.com/XKNX/xknx) is used for KNX communication. It provides various logging handlers for monitoring and debug purposes.
Add the following lines to your Home Assistant {% term "`configuration.yaml`" %} to activate them:

```yaml
logger:
  default: warning
  logs:
    # For most debugging needs `xnx.log` and `xknx.telegram` are a good choice.
    xknx: info  # sets the level of all loggers
    # Loggers for different layers of KNX communication
    xknx.log: debug  # provides general information (connection, etc.)
    xknx.telegram: debug  # logs telegrams before they are being processed or sent
    xknx.cemi: debug  # logs incoming and outgoing CEMI frames
    xknx.data_secure: debug  # logs Data Secure relevant information
    xknx.ip_secure: debug  # logs IP Secure relevant information
    xknx.knx: debug  # logs incoming and outgoing KNX/IP frames
    xknx.raw_socket: warning  # logs incoming UDP/TCP frames in raw hex format at socket level
    # Loggers for xknx internals
    xknx.ga_dpt: warning  # logs when payloads can't be decoded with given project file information
    xknx.state_updater: warning  # provides information about the state updater
```

You can use the `logger.set_level` action to change the log level of a handler on a running instance.
{% my tools_perform_action badge service="logger.set_level" %}

### Group address cannot be read

Every `*_state_address` is read on startup sequentially if not configured differently. If you see the following errors in your log, a group address could not be read by a GroupValueRead request from Home Assistant in time.

```log
> Could not sync group address '1/2/3' (Entity name - Feature)
> Error: KNX bus did not respond in time (2.0 secs) to GroupValueRead request for: '1/2/3'
```

#### No group object (GO) assigned to the group address (GA) has the Read-Flag set in ETS

- Enable the read flag for *one* GO assigned to the GA. Use the one most likely to hold the current state (e.g., for a light entity's `brightness_state_address` the according GO of the dimming actuator).

#### Response telegrams are not passing a line coupler, router or other filter in the installation

- Assign the group addresses used by Home Assistant to the used interface in ETS if your interface application supports that. ETS will generate filter tables that are applied to your line couplers after updating their application.
- If your interface application doesn't support that, use a dummy device in ETS for Home Assistant. These can be found in the ETS online catalog. Assign it to the line your interface connects Home Assistant to and link its group objects to the group addresses you are using in Home Assistant.

#### Unresponsive system

- The timeout for logging the errors (2 seconds) is started when the GroupValueRead request is scheduled to be sent. On systems experiencing high loads sending can be delayed (e.g., Raspberry Pi running lots of integrations at startup).
Incoming response telegrams are always processed, so no information gets lost.

### Duplicate entities

If you find following error in your log you seem to have a duplicated entity in your configuration.

```log
Platform knx does not generate unique IDs. ID 1/2/3 already exists - ignoring platform.name
```

The `unique_id` for KNX entities is generated based on required configuration values.

- binary_sensor: `state_address`
- climate: `temperature_address` `target_temperature_state_address` `target_temperature_address` `setpoint_shift_address`
- cover: `move_long_address` `position_address`
- fan: `address`
- light: `address` or all combined `brightness_address` if only `individual_colors` is used
- notify: `address`
- scene: `address` and `scene_number`
- sensor: `state_address`
- switch: `address`
- weather: `address_temperature`

There cannot be multiple entities on the same platform sharing these exact group addresses, even if they differ in other configuration.

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}

In addition, remove `knx:` from your {% term "`configuration.yaml`" %}.

{% warning %}

Removing the integration will delete an uploaded keyring file, ETS project information, telegram history, and all entity configuration done via the UI panel.

{% endwarning %}
