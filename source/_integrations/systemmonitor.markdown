---
description: Monitor disk, memory, network, processor, and process usage of the system that runs Home Assistant.
ha_release: pre 0.7
ha_domain: systemmonitor
---

The **System monitor** {% term integration %} shows how the system that runs Home Assistant is doing.
It provides sensors for disk usage, memory and swap usage, network traffic, processor load and temperature, fan speeds, battery level, and whether selected processes are running.

Use it to keep an eye on the health of your Home Assistant system.
For example, get a notification when the disk is almost full, track the processor temperature over time, or get an alert when a program you rely on stops running.

## Supported systems

The integration works on every system that Home Assistant runs on, including Home Assistant OS, Home Assistant Container, and Home Assistant Core.

Which sensors are available depends on the operating system and the hardware:

- Disk, memory, swap, network, processor use, load, and uptime sensors are available on all systems.
- Processor temperature and fan speed sensors are only available when the operating system reports them, which is mainly the case on Linux.
- Battery sensors are only available on systems with a battery, like a laptop.
- Pressure stall information sensors only show values on Linux systems that provide this information. On other systems, they show **Unknown**.

{% include integrations/config_flow.md %}

The setup form has no fields. Select **Submit** to add the integration.
You can add the integration only once.

{% include integrations/option_flow.md %}

{% configuration_basic %}
Processes to add as sensor(s):
  description: "The processes you want to monitor. Select a running process from the list, or enter the name of a process that is not running right now. You can add more than one process. For each process, the integration adds a **Process** binary sensor and an **Open file descriptors** sensor. When you remove a process from the list, its **Process** binary sensor is removed. If you enabled its **Open file descriptors** sensor, remove that entity yourself."
{% endconfiguration_basic %}

### Remove resources imported from YAML

If you imported the integration from a YAML configuration, the options also show a collapsed **Imported YAML resources** section. It lists the resources from your YAML configuration. To remove a resource, deselect it and select **Submit**. You cannot add resources in this section.

Removing a disk resource for a disk that is not mounted also removes its sensor. You can only remove disk resources while the integration is loaded.

## Supported functionality

The integration adds a **System Monitor** service to Home Assistant, with the entities below.

All entities are diagnostic entities, so they are not added to automatically generated dashboards.
All sensors and the **Charging** binary sensor are disabled by default. Only the **Process** binary sensors are enabled.
[Enable the entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) you want to use.

Some entities are created once for each disk, network interface, fan, or process.
Their name includes the name of that item, for example **Disk usage /** or **Network in eth0**.

### Binary sensors

- **Process**
  - **Description**: Shows **Running** when a process with this name is running, and **Not running** when it is not.
  - **Remarks**: Created for each process you add in the [options](#options). Enabled by default.
- **Charging**
  - **Description**: Shows whether the system is plugged in to power (on) or running on battery (off).
  - **Remarks**: Only available on systems with a battery. Disabled by default.

### Sensors

#### Disks

The integration creates these sensors for each disk it finds, using the mount point as the name, like `/` or `/media`.

- **Disk free**
  - **Description**: Free space on the disk, in GiB.
- **Disk use**
  - **Description**: Used space on the disk, in GiB.
- **Disk usage**
  - **Description**: Used space on the disk, as a percentage.

#### Network

The integration creates these sensors for each network interface it finds, like `eth0` or `wlan0`.

- **IPv4 address**
  - **Description**: The IPv4 address of the network interface.
- **IPv6 address**
  - **Description**: The IPv6 address of the network interface.
  - **Remarks**: Link-local and loopback addresses are skipped.
- **Network in**
  - **Description**: Total data received on the network interface since the system started, in MiB.
- **Network out**
  - **Description**: Total data sent from the network interface since the system started, in MiB.
- **Packets in**
  - **Description**: Number of packets received on the network interface since the system started.
- **Packets out**
  - **Description**: Number of packets sent from the network interface since the system started.
- **Network throughput in**
  - **Description**: Current download speed of the network interface, in MB/s.
  - **Remarks**: Calculated from the difference between two updates, so it shows a value from the second update onward. If no data was received between two updates, it shows **Unknown**.
- **Network throughput out**
  - **Description**: Current upload speed of the network interface, in MB/s.
  - **Remarks**: Calculated from the difference between two updates, so it shows a value from the second update onward. If no data was sent between two updates, it shows **Unknown**.

#### Memory and swap

- **Memory free**
  - **Description**: Available memory, in MiB.
- **Memory use**
  - **Description**: Used memory, in MiB.
- **Memory usage**
  - **Description**: Used memory, as a percentage.
- **Swap free**
  - **Description**: Free swap space, in MiB.
- **Swap use**
  - **Description**: Used swap space, in MiB.
- **Swap usage**
  - **Description**: Used swap space, as a percentage.

#### Processor and system

- **Processor use**
  - **Description**: Processor usage, as a whole-number percentage.
- **Processor temperature**
  - **Description**: Current temperature of the processor.
  - **Remarks**: Only created when the temperature can be read when the integration starts. Shown in the temperature unit of your Home Assistant system.
- **Load (1 min)**, **Load (5 min)**, and **Load (15 min)**
  - **Description**: The average system load over the last 1, 5, and 15 minutes.
- **Fan speed**
  - **Description**: Speed of a fan, in revolutions per minute (RPM).
  - **Remarks**: Created for each fan the operating system reports, with the fan name at the start, like **cpu_fan fan speed**.
- **Uptime**
  - **Description**: The date and time when the system was last started.
- **Open file descriptors**
  - **Description**: The number of files and connections the process has open. If several processes have the same name, this is the total for all of them.
  - **Remarks**: Created for each process you add in the [options](#options). Disabled by default.

#### Battery

These sensors are only available on systems with a battery.

- **Battery**
  - **Description**: Remaining battery level, as a percentage.
- **Battery empty**
  - **Description**: The expected date and time when the battery is empty.
  - **Remarks**: Unavailable while the system is plugged in, or when the time cannot be estimated.

#### Pressure stall information

Pressure stall information (PSI) shows how much time tasks spend waiting for the processor, memory, or disk input and output (IO).
It tells you whether your system is held back by one of these resources.
For example, memory usage alone does not tell you if your system has too little memory, but memory pressure does.

- The `some` values show the share of time in which at least one task was waiting for the resource.
- The `full` values show the share of time in which all active tasks were waiting at the same time. In this state, the processor does no useful work, so high `full` values have a large impact on performance.

The averages are percentages over the last 10, 60, and 300 seconds.
The totals are the accumulated waiting time in microseconds.
To learn more, refer to the [Linux kernel documentation on PSI](https://docs.kernel.org/accounting/psi.html).

- **CPU pressure some 10s average**, **CPU pressure some 60s average**, and **CPU pressure some 300s average**
  - **Description**: Share of time in which at least one task waited for the processor.
- **CPU pressure some total**
  - **Description**: Total time in which at least one task waited for the processor.
- **Memory pressure some 10s average**, **Memory pressure some 60s average**, and **Memory pressure some 300s average**
  - **Description**: Share of time in which at least one task waited for memory.
- **Memory pressure some total**
  - **Description**: Total time in which at least one task waited for memory.
- **Memory pressure full 10s average**, **Memory pressure full 60s average**, and **Memory pressure full 300s average**
  - **Description**: Share of time in which all active tasks waited for memory.
- **Memory pressure full total**
  - **Description**: Total time in which all active tasks waited for memory.
- **IO pressure some 10s average**, **IO pressure some 60s average**, and **IO pressure some 300s average**
  - **Description**: Share of time in which at least one task waited for disk input and output.
- **IO pressure some total**
  - **Description**: Total time in which at least one task waited for disk input and output.
- **IO pressure full 10s average**, **IO pressure full 60s average**, and **IO pressure full 300s average**
  - **Description**: Share of time in which all active tasks waited for disk input and output.
- **IO pressure full total**
  - **Description**: Total time in which all active tasks waited for disk input and output.


## System monitor automation examples

Get notified when your Home Assistant system needs attention.
Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.
Make sure the entities you use in the automation are enabled.

{% include docs/paste_yaml_tip.md %}

### Automation: Get notified when the disk is almost full

When the disk is full, Home Assistant can no longer save history or create backups.
Send a notification to your phone when more than 90% of the disk is in use, so you have time to free up space.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: System Monitor Disk usage / (`sensor.system_monitor_disk_usage`)
  - **Above**: `90`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The Home Assistant disk is more than 90% full.

{% details "YAML example for a disk almost full notification" %}

Replace `notify.my_device` with the entity ID of your notification device.

{% example %}
automation: |
  alias: "Notify when the disk is almost full"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.system_monitor_disk_usage
      above: 90
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Home Assistant disk is more than 90% full."
{% endexample %}

{% enddetails %}

### Automation: Get notified when a process stops running

If a program on your system is important to you, get a notification when it stops.
This example uses a **Process** binary sensor for a process named `mosquitto`.
Add the process you want to monitor in the [options](#options) first.

- **Trigger**: State changed
  - **Entity**: System Monitor Process mosquitto (`binary_sensor.system_monitor_process_mosquitto`)
  - **To**: Not running
  - **For at least**: 5 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: The mosquitto process stopped running.

{% details "YAML example for a process stopped notification" %}

Replace `binary_sensor.system_monitor_process_mosquitto` with the entity ID of your **Process** binary sensor, and `notify.my_device` with the entity ID of your notification device.

{% example %}
automation: |
  alias: "Notify when a process stops running"
  triggers:
    - trigger: state
      entity_id: binary_sensor.system_monitor_process_mosquitto
      to: "off"
      for:
        minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The mosquitto process stopped running."
{% endexample %}

{% enddetails %}

## Data updates

After the initial update, it only collects the data for entities that are enabled.

## Known limitations

- The integration only monitors the system that Home Assistant runs on. To monitor other computers, use an integration like [Glances](/integrations/glances/) or [SNMP](/integrations/snmp/).
- If Home Assistant runs in a container, the integration sees the system from inside that container. Disks, network interfaces, and processes can differ from what you see on the host. For example, on Home Assistant OS, the processes of apps run in their own containers and are usually not visible.
- The disk sensors monitor disks (mount points), not the size of folders. To monitor the size of a folder, use the [Folder](/integrations/folder/) integration.
- Some disks and network interfaces are skipped: memory-based and virtual file systems like `tmpfs` and `proc`, empty disks, disks the integration can't read, and Docker virtual network interfaces (`veth`).
- The integration looks for disks, network interfaces, fans, and the processor temperature when it starts. To pick up new hardware, reload the integration or restart Home Assistant.
- The **Processor temperature** sensor reads only the first matching processor temperature sensor. Temperatures for individual processor cores are not available.
- The **Process** binary sensor matches the process name exactly as the operating system reports it. If several processes have the same name, the binary sensor is on when at least one of them is running.

## Troubleshooting

{% details "The integration has no sensors, or the sensors are not on my dashboard" %}

### Symptom: The System Monitor service shows no or only a few entities

After adding the integration, you don't see the sensors you expected on your dashboard, or they are listed as disabled.

#### Description

Most entities of this integration are disabled by default. All entities are diagnostic entities, which are not added to automatically generated dashboards.

#### Resolution

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **System monitor**.
2. Select the **System Monitor** service, and then select the entities that are not shown.
3. [Enable the entities](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) you want to use.
4. Add the entities to a dashboard yourself, for example with a tile card.

{% enddetails %}

{% details "The Processor temperature sensor is missing" %}

### Symptom: There is no Processor temperature entity

The **System Monitor** service has no **Processor temperature** entity, not even a disabled one.

#### Description

The integration only creates this sensor if it can read the processor temperature when it starts.
This is usually not possible when Home Assistant runs in a virtual machine.
It also fails when the operating system doesn't report the temperature of your processor, or reports it under a sensor name the integration doesn't recognize.

#### Resolution

1. Restart Home Assistant, in case the temperature could not be read when the integration started.
2. To see which temperature sensors your system reports, download the {% term diagnostics %} of the integration: go to {% my integrations title="**Settings** > **Devices & services**" %}, select **System monitor**, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Download diagnostics**. If the list of temperatures is empty, the operating system doesn't report them.

If Home Assistant runs in a virtual machine, there is no fix within Home Assistant. On some systems, you can read the temperature from the host instead, for example with the [Glances](/integrations/glances/) integration.

{% enddetails %}

{% details "A disk or network interface is missing" %}

### Symptom: There is no sensor for a disk or network interface I expect

The integration did not create sensors for a disk or network interface that exists on your system.

#### Description

The integration skips memory-based and virtual file systems, empty disks, disks it can't read, and Docker virtual network interfaces.
It looks for disks and network interfaces when it starts. Enabled network sensors for an interface that is temporarily gone come back automatically when the interface returns.
If Home Assistant runs in a container, it only sees the disks and network interfaces that are available inside that container.

#### Resolution

1. Check if the disk or network interface is visible from inside the container that runs Home Assistant.
2. If you connected the disk or network interface after Home Assistant started, reload the integration. Go to {% my integrations title="**Settings** > **Devices & services**" %}, select **System monitor**, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Reload**.

{% enddetails %}

{% details "A Process binary sensor shows Not running while the process is running" %}

### Symptom: The process runs, but its binary sensor shows Not running

You added a process in the options, and you know the process is running, but its **Process** binary sensor shows **Not running**.

#### Description

The name must match the process name exactly as the operating system reports it, including uppercase and lowercase letters.
The process must also be visible to Home Assistant. Processes that run in other containers, like apps on Home Assistant OS, are usually not visible.

#### Resolution

1. Open the [options](#options) of the integration.
2. Open the list of processes and check whether your process is listed. The list shows all processes that Home Assistant can see.
3. If the process is in the list, select it there instead of entering the name yourself, and then select **Submit**.
4. If the process is not in the list, Home Assistant cannot see it, and the integration can't monitor it.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. Removing the integration also removes all its entities.

{% include integrations/remove_device_service.md %}
