---
description: Instructions on how to integrate Repetier-Server with Home Assistant.
ha_release: 0.94
ha_domain: repetier
related:
  - url: https://www.repetier-server.com/
    title: Repetier-Server website
---

The **Repetier-Server** {% term integration %} connects Home Assistant to your [Repetier-Server](https://www.repetier-server.com/) 3D printer and CNC server.
It allows you to monitor multiple printers connected to the same server in real time, track active print jobs and estimated completion times, and monitor extruder, heated bed, and chamber temperatures from Home Assistant.

## Use cases

With the Repetier-Server integration, you can:

- Monitor printer status, print progress, and temperatures across all printers connected to your Repetier-Server instance on a single dashboard.
- Send notifications when a print finishes or pauses.
- Track layer progress and estimated job completion times while a print is running.

## Prerequisites

Before adding the integration, retrieve an API key from your Repetier-Server instance:

1. Open the Repetier-Server web interface.
2. Select the settings icon (gear icon) in the top right corner.
3. Select **Global Settings** > **Connectivity** and copy the **API key**.
   - Alternatively, select **User Profiles**, create a user profile for Home Assistant, and copy that user's API key.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your Repetier-Server instance. For example, `192.168.1.50` or `repetier.local`."
Port:
  description: "The port Repetier-Server is listening on. Defaults to `3344`."
API key:
  description: "The API key from Repetier-Server under **Global Settings** > **Connectivity** or from a user profile."
Uses an SSL certificate:
  description: "Enable this option if your Repetier-Server instance is served over HTTPS and WSS instead of HTTP and WS."
Verify SSL certificate:
  description: "Whether to verify the SSL certificate of the server. Disable this if the server uses a self-signed or otherwise invalid certificate."
{% endconfiguration_basic %}

You can update these connection settings later by going to {% my integrations title="**Settings** > **Devices & services**" %}, selecting **Repetier-Server**, selecting the three dots {% icon "mdi:dots-vertical" %} menu, and selecting **Reconfigure**.
Leave **API key** blank during reconfiguration to keep your existing key.

## Supported functionality

The **Repetier-Server** integration creates a hub device for your Repetier-Server instance and a separate child device for each printer configured on that server.
Printers added to or removed from Repetier-Server are synced with Home Assistant automatically.

### Sensors

Each printer device provides the following sensors:

- **Status**: The current operational state of the printer (`off`, `idle`, `printing`, or `paused`).
- **Job progress**: Percentage completion of the active print job.
- **Job name**: Name of the active print job.
- **Job start**: Estimated start timestamp of the active print job.
- **Job end**: Estimated completion timestamp of the active print job.
- **Current layer**: Current layer being printed.
- **Total layers**: Total number of layers in the active print job.
- **Lines sent**: Number of G-code lines sent for the active print job. Disabled by default.
- **Total lines**: Total number of G-code lines in the active print job. Disabled by default.
- **X position**: Current X-axis position in millimeters. Disabled by default.
- **Y position**: Current Y-axis position in millimeters. Disabled by default.
- **Z position**: Current Z-axis position in millimeters. Disabled by default.
- **Active extruder**: Index of the currently active extruder. Disabled by default.

Each extruder, heated bed, and heated chamber reported by an online printer also provides the following sensors (numbered starting at 1):

- **Extruder temperature**: Current temperature of the extruder.
- **Extruder output**: Current heater power output percentage of the extruder. Disabled by default.
- **Heated bed temperature**: Current temperature of the heated bed.
- **Heated bed output**: Current heater power output percentage of the heated bed. Disabled by default.
- **Heated chamber temperature**: Current temperature of the heated chamber.
- **Heated chamber output**: Current heater power output percentage of the heated chamber. Disabled by default.

{% note %}
Some sensors are disabled by default. To use them, enable them in Home Assistant first. See the [enabling or disabling entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) documentation for instructions.
{% endnote %}

## Data updates

This integration maintains a local WebSocket connection to your Repetier-Server instance to receive real-time push updates for temperatures, printer connectivity, and state changes.
While a printer is printing or paused, job progress details are refreshed on Repetier-Server's 30-second WebSocket timer event.
If the connection to Repetier-Server is interrupted, entities become unavailable and the integration reconnects automatically with exponential backoff.

## Migrating from YAML configuration

If you previously configured this integration in {% term "`configuration.yaml`" %}, your servers are imported automatically into UI entries when Home Assistant starts, and a repair issue is created to remind you to remove the YAML configuration.

The legacy `sensors.monitored_conditions` and `sensors.name` options are not imported, legacy sensor attributes are removed, and each printer is created as a device with new entity IDs. Update any dashboards or automations that reference the old sensor entity IDs or attributes.

After confirming the import succeeded in {% my integrations title="**Settings** > **Devices & services**" %}, remove the `repetier:` block from {% term "`configuration.yaml`" %} and restart Home Assistant.

## Known limitations

- Heater temperature and output sensors for a printer are created once that printer has been online at least once, because Repetier-Server does not report heater definitions for offline printers.
- **Job start** and **Job end** timestamps are calculated from elapsed and remaining print times rather than Repetier-Server's raw start timestamp to avoid timezone offset issues. Timestamp fluctuations smaller than 2 minutes are ignored to reduce unnecessary state updates.

## Troubleshooting

{% details "Cannot connect to Repetier-Server" %}

### Symptom: "Failed to connect"

When setting up or reconfiguring the integration, the form shows **Failed to connect**, or entities remain unavailable.

#### Description

Home Assistant cannot reach the Repetier-Server HTTP or WebSocket API at the configured host and port.

#### Resolution

1. Verify that Repetier-Server is running and reachable from your Home Assistant host on the configured port (`3344` by default).
2. Confirm that **Host** contains only the hostname or IP address without a port number.
3. If you access Repetier-Server through a reverse proxy using HTTPS, enable **Uses an SSL certificate** and verify that the proxy forwards WebSocket connections on `/socket/`.
4. If the server uses a self-signed certificate, disable **Verify SSL certificate**.

{% enddetails %}

{% details "Invalid authentication" %}

### Symptom: "Invalid authentication"

Setup fails with **Invalid authentication**, or Home Assistant prompts you to reauthenticate the integration.

#### Description

Repetier-Server rejected the configured API key.

#### Resolution

1. Open the Repetier-Server web interface and copy the current API key from **Global Settings** > **Connectivity** (or from the user profile you created for Home Assistant).
2. Enter the updated API key in the setup or reauthentication prompt in Home Assistant.

{% enddetails %}

{% details "Heater sensors are missing for a printer" %}

### Symptom: Extruder, heated bed, or chamber sensors do not appear for a printer

A printer device appears in Home Assistant with status `off`, but no temperature sensors exist for it.

#### Description

Repetier-Server only reports extruder, heated bed, and chamber structures for printers that are currently online and connected to firmware.

#### Resolution

1. Power on the printer and confirm it shows as online in the Repetier-Server web interface.
2. Home Assistant automatically discovers and creates the printer's heater sensors as soon as Repetier-Server reports them.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
