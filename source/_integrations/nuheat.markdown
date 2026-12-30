---
description: Connect your NuHeat floor-heating thermostats to Home Assistant and control schedules, temperature holds, and Standby.
ha_release: 0.61
ha_domain: nuheat
---

The **NuHeat** {% term integration %} connects your NuHeat account to Home Assistant. You can view thermostat temperatures, resume schedules, set temperature holds, and enter Standby.

## Supported devices

The integration has been tested with [NuHeat Signature](https://www.nuheat.com/products/thermostats/signature-thermostat) floor-heating thermostats.

## Prerequisites

- A NuHeat account with your thermostats already connected and working in the NuHeat app.
- An internet connection for Home Assistant and your thermostats.
- An OAuth provider for NuHeat. We recommend Home Assistant Link account linking when available. You can also use your own Application Credentials.

### OAuth options

- **Managed account linking** uses [Home Assistant Link](/integrations/cloud/) and requires the `cloud` integration, an active Link subscription, and NuHeat availability in the managed provider.
- **Local Application Credentials** use an OAuth application registered with Chemelex. Follow the [NuHeat OpenAPI documentation](https://api.nam.mynuheat.com/) to obtain the client credentials. Add them in **Settings** > **Devices & services** > **Application credentials**, then select them when adding or reconnecting NuHeat. The local option works without the `cloud` component or a Link subscription. Both options still use the NuHeat cloud API.

{% include integrations/config_flow.md %}

Follow the sign-in steps to authorize access to your NuHeat account. Home Assistant discovers the linked thermostats during setup.

### Reconnecting an existing NuHeat integration

Chemelex retired the API that used your NuHeat username and password. If you previously used that API, reconnect your existing NuHeat entry. If you select **Add integration** and sign in to an account that contains a previously configured thermostat, Home Assistant stops setup and asks you to reconnect the existing entry.

1. [Create a Home Assistant backup](/common-tasks/general/#backups).
2. Go to **Settings** > **Devices & services** and find your existing NuHeat entry.
3. If the entry is disabled, enable it before reconnecting.
4. Follow the reconnection prompt. In **Reconnect NuHeat**, confirm that you want to continue.
5. Sign in to the NuHeat account that contains your existing thermostat and authorize access.

Home Assistant removes the stored username and password during the upgrade. When you reconnect, it checks that the account contains the existing thermostat. Home Assistant merges the thermostat entries for that account into one entry and removes the redundant entries. Your device and entity IDs and registry customizations are preserved.

Home Assistant now reports **Chemelex / NuHeat** as the device manufacturer and no longer reports **nVent Signature** as the model.

## Supported functionality

Home Assistant creates one climate entity for each thermostat in your NuHeat account. Thermostats you add to your account later are added automatically with the next data update. The entity provides the current temperature, target temperature, heating activity, operating mode, and supported presets. Temperatures use Home Assistant's configured temperature unit.

### Operating modes

- **Auto** resumes the thermostat's programmed schedule and cancels a hold or Manual operation.
- **Heat** selects permanent hold, preserving the behavior of the previous integration.
- **Off** enters NuHeat Standby. This uses Manual operation at 5 °C (41 °F) and retains frost protection. It does not disconnect power or guarantee that heating can never run.

Turning the entity on resumes the schedule. Turning it off enters Standby. After cloud readback confirms Standby, the entity reports **Off** and does not display a target temperature. Setting a target temperature while off exits Standby into permanent hold at that target. To resume the schedule instead, turn the entity on.

### Presets

- **Run Schedule** resumes the programmed schedule.
- **Temporary Hold** holds the current target until the next scheduled event.
- **Permanent Hold** maintains the current target indefinitely, until you select another preset or operating mode.

Permanent hold keeps the thermostat in automatic operation with its schedule overridden. Manual operation is a separate operating mode. If the cloud response cannot distinguish them, Home Assistant does not report a permanent-hold preset.

### Changing the target temperature

The result depends on the thermostat's current state:

- During scheduled operation, changing the target creates a hold until the next scheduled event.
- During a timed hold, changing the target preserves the hold's end time.
- During a permanent hold, changing the target keeps the indefinite hold.
- During Manual operation, changing the target keeps Manual operation.

Calling the temperature action with **Auto** and an explicit temperature sets a Temporary Hold until the next scheduled event. Selecting **Auto** on its own resumes the schedule.

### Heating activity

The entity reports **Heating** when the thermostat reports active heating, **Idle** when it is not heating, and **Off** in Standby.

The standard climate actions also let you [set the operating mode](/actions/climate.set_hvac_mode/), [select a preset](/actions/climate.set_preset_mode/), and [change the target temperature](/actions/climate.set_temperature/).

## NuHeat automation examples

### Automation: control an existing thermostat

To add thermostat control to an existing automation or script:

1. Go to {% my automations title="**Settings** > **Automations & scenes**" %}.
2. Open an existing automation or script, or select **Create automation** > **Create new automation**.
3. If you are setting up a new automation, add a trigger in the **When** section. Scripts do not need a trigger. They run when something else calls them.
4. In the **Then do** section, select **Add action**.
5. Select what you want to control. Under **By target**, select your NuHeat climate entity.
6. From the actions shown for that target, select the thermostat action you want to use and set the required fields.
7. Select **Save**.

Use the preset values `Run Schedule`, `Temporary Hold`, and `Permanent Hold` when editing a climate preset action in YAML. Operating-mode values are `auto`, `heat`, and `off`.

## Data updates

The integration polls the NuHeat cloud every five minutes and reads back thermostat settings after a command. Home Assistant displays the confirmed setting as soon as NuHeat reports it. If NuHeat accepts a command but the new setting cannot be confirmed, Home Assistant reports an error and continues polling. Home Assistant does not automatically repeat the command.

## Known limitations

- The integration requires the NuHeat cloud; it does not provide local thermostat control.
- The previous integration displayed minimum and maximum temperatures reported by each thermostat. The replacement client does not expose those values. Home Assistant uses the documented NuHeat Signature range of 5–40 °C (41–104 °F). The separate Standby command uses 5 °C (41 °F).
- The integration follows schedules stored by NuHeat. It does not edit the thermostat's schedule.
- If schedule details are missing or conflicting, an implicit temperature change can be rejected rather than silently changing a hold to Manual. Select a preset or operating mode explicitly, then retry after the state updates.

## Troubleshooting

### Authorization needs to be renewed

Open the NuHeat entry under **Settings** > **Devices & services** and follow the reauthentication prompt. In **Relink NuHeat**, sign in to the same NuHeat account used by that entry.

### The thermostat becomes unavailable

Check that the thermostat is online in the NuHeat app and that Home Assistant can reach the internet. Offline thermostats, thermostats temporarily omitted by the cloud, and failed cloud updates are represented as unavailable without deleting their entities.

### Reconnection reports a different account

Sign in to the NuHeat account that contains the original thermostat. If validation fails, the thermostat entry stays available for another reconnection attempt.

### Reconnection reports conflicting device records

Reconnection stops before moving any entries when two device records share the same identity. Your devices and entities keep their existing IDs and associations. Check your existing NuHeat entries, remove the duplicate entry for the thermostat, and then reconnect.

## Removing the integration

{% include integrations/remove_device_service.md %}
