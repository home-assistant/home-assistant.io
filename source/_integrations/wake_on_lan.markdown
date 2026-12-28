---
description: Instructions on how to set up the Wake on LAN integration in Home Assistant.
ha_release: 0.49
ha_domain: wake_on_lan
related:
  - docs: /docs/configuration/
    title: Configuration file
  - docs: /integrations/ping/
    title: Ping (ICMP) integration
  - docs: /integrations/template/
    title: Template integration
---

The **Wake on LAN** {% term integration %} turns on computers and other devices on your network from Home Assistant.
It uses [Wake-on-LAN](https://en.wikipedia.org/wiki/Wake-on-LAN), a networking standard that lets a device that is asleep or turned off start when it receives a special network message, called a _magic packet_.

Use it to start a device only when you need it, instead of leaving it on all day. For example, you can:

- Start your office computer from a dashboard before you sit down at your desk.
- Wake up a media server when you get home.
- Turn on a backup server at night, shortly before a backup starts.

## Supported devices

The integration works with any device that supports Wake-on-LAN, regardless of the brand. These are typically:

- Desktop computers and laptops
- Servers and network-attached storage (NAS) devices
- Other network devices that list Wake-on-LAN, or WOL, in their specifications

Wake-on-LAN is most reliable over a wired Ethernet connection. Some devices also support it over Wi-Fi.

## Unsupported devices

The following devices can't be turned on with this integration:

- Devices with a network adapter or firmware that does not support Wake-on-LAN
- Devices that are disconnected from power, for example because they are unplugged or connected to a smart plug that is turned off

## Prerequisites

1. On the device you want to wake up, turn on Wake-on-LAN.
   - Depending on the device, you find this setting in the BIOS or UEFI settings, in the operating system, or in both.
   - For the exact steps, refer to the documentation of your device.
2. Find the MAC address of the network adapter that connects the device to your network.
   - You can usually find it in the network settings of the device or in the device list of your router.
   - If the device has both Ethernet and Wi-Fi, each has its own MAC address. Use the one of the connection that supports Wake-on-LAN.
3. Make sure the device is on the same local network as Home Assistant.

{% include integrations/config_flow.md %}

Add the integration once for each device you want to wake up.

{% configuration_basic %}
MAC address:
  description: "The MAC address of the device to wake up. For example, `00:01:02:03:04:05`."
SecureOn password:
  description: "The SecureOn password to append to the magic packet, in 6-byte hexadecimal format. For example, `00:aa:22:bb:33:cc`. Only enter a password if you have set one on the network adapter of the device."
Broadcast address:
  description: "The IP address or hostname to send the magic packet to. Defaults to `255.255.255.255`, which reaches all devices on the local network, and is normally not changed."
Broadcast port:
  description: "The port to send the magic packet to. Defaults to `9` and is normally not changed."
{% endconfiguration_basic %}

### Setting up a switch in YAML

Setting up the integration from the UI gives you a [button](#button).
If you want a [switch](#switch) that can also show whether the device is on and run your own actions to turn it off, set it up in YAML.

{% tip %}
You can also create a switch without YAML by using a [template switch helper](/integrations/template/#switch). Use the Wake on LAN button for the turn on action, a [ping](/integrations/ping/) sensor for the state, and an action of your choice to turn off the device.
{% endtip %}

1. Add the following to your {% term "`configuration.yaml`" %} file:

   ```yaml
   # Example configuration.yaml entry
   switch:
     - platform: wake_on_lan
       mac: "00:01:02:03:04:05"
   ```

2. Replace the MAC address with the one of your device, and add any of the options below.
3. Save the file and [restart Home Assistant](/common-tasks/general/restarting/#restarting-home-assistant).

{% configuration %}
mac:
  description: "The MAC address of the device to wake up. For example, `00:01:02:03:04:05`."
  required: true
  type: string
name:
  description: The name of the switch.
  required: false
  default: Wake on LAN
  type: string
host:
  description: The IP address or hostname used to check whether the device is on. If you leave this out, Home Assistant assumes the state based on the last action.
  required: false
  type: string
turn_off:
  description: The [actions](/docs/automation/action/) to run when the switch is turned off.
  required: false
  type: action
broadcast_address:
  description: The IP address or hostname to send the magic packet to. Normally not changed.
  required: false
  default: 255.255.255.255
  type: string
broadcast_port:
  description: The port to send the magic packet to. Normally not changed.
  required: false
  default: 9
  type: integer
{% endconfiguration %}

### Suspending a Linux computer with the switch

There is no universal way to turn off a computer remotely, so the switch lets you define your own `turn_off` actions.
This example suspends a Linux computer (the _target_) over SSH, from Home Assistant running on another Linux computer (the _server_).

1. On the server, log in with the user account that runs Home Assistant. In this example, the account is `hass`.
2. On the server, create a `.ssh` directory in `/config`.
   - Without this directory, the SSH command fails with error 255.
3. On the server, run `ssh-keygen` to create SSH keys. Press <kbd>Enter</kbd> to accept the default for each question.
4. On the target, create an account that Home Assistant can use to connect: `sudo adduser hass`.
   - Set a password, and press <kbd>Enter</kbd> for all other questions.
   - If you use the same username as on the server, you can leave out `hass@` in the SSH commands below.
5. On the server, copy your public SSH key to the target: `ssh-copy-id hass@TARGET`.
   - Replace `TARGET` with the hostname or IP address of the target.
   - Enter the password you set in step 4.
6. On the server, run `ssh hass@TARGET` to check that you can connect without a password.
7. On the target, find the full path of the command that suspends the computer: `which pm-suspend`.
   - The result is, for example, `/usr/sbin/pm-suspend`.
   - To turn off the computer instead of suspending it, use `poweroff`.
8. On the target, allow the `hass` account to run that command without a password. From an account with sudo access, run `sudo visudo` and add this line at the end of the file:

   ```text
   hass ALL=NOPASSWD:/usr/sbin/pm-suspend
   ```

   - If needed, replace the username and the path with your own.
9. On the server, add the following to your {% term "`configuration.yaml`" %} file. Replace `TARGET` and the MAC address with those of the target:

   ```yaml
   switch:
     - platform: wake_on_lan
       name: "Linux computer"
       mac: "00:01:02:03:04:05"
       host: TARGET
       turn_off:
         - action: shell_command.suspend_linux_computer

   shell_command:
     suspend_linux_computer: "ssh hass@TARGET sudo pm-suspend"
   ```

10. Save the file and [restart Home Assistant](/common-tasks/general/restarting/#restarting-home-assistant).
    - Result: Turning off the switch suspends the target. Turning it on sends the magic packet to wake it up.

### Enabling only the action in YAML

The [Send magic packet](/actions/wake_on_lan.send_magic_packet/) action is available as soon as you add a button or a switch.
To use the action without either of them, add the following to your {% term "`configuration.yaml`" %} file, and [restart Home Assistant](/common-tasks/general/restarting/#restarting-home-assistant):

```yaml
# Example configuration.yaml entry
wake_on_lan:
```

{% include integrations/option_flow.md %}

{% configuration_basic %}
SecureOn password:
  description: "The SecureOn password to append to the magic packet, in 6-byte hexadecimal format. For example, `00:aa:22:bb:33:cc`."
Broadcast address:
  description: "The IP address or hostname to send the magic packet to. Defaults to `255.255.255.255` and is normally not changed."
Broadcast port:
  description: "The port to send the magic packet to. Defaults to `9` and is normally not changed."
{% endconfiguration_basic %}

## Supported functionality

The **Wake on LAN** integration provides the following entities.

### Button

- **Wake on LAN button**
  - **Description**: Sends a magic packet to the device when you press it.
  - **Available**: When you set up the integration from the UI. You get one button for each device you add.
  - **Remarks**: The button does not show whether the device is on.

### Switch

- **Wake on LAN switch**
  - **Description**: Sends a magic packet to the device when you turn it on, and runs your own `turn_off` actions when you turn it off.
  - **Available**: When you [set up the switch in YAML](#setting-up-a-switch-in-yaml).
  - **Remarks**: Shows whether the device is on if you set the `host` option. Without `turn_off` actions, turning off the switch does not turn off the device.

{% include integrations/actions.md %}

## Wake on LAN automation examples

Have your devices ready at the moment you need them. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Wake up the office computer on workdays

Start your computer a few minutes before you begin to work, so it is ready when you sit down.

- **Trigger**: Time
  - **At time**: `08:25:00`
  - **Days of the Week**: Monday through Friday
- **Action**: Press button
  - **Target**: Office computer (`button.office_computer`)

{% details "YAML example for waking up the office computer on workdays" %}

Replace `button.office_computer` with the entity ID of your Wake on LAN button.

{% example %}
automation: |
  alias: "Wake up the office computer on workdays"
  triggers:
    - trigger: time
      at: "08:25:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: button.press
      target:
        entity_id: button.office_computer
{% endexample %}

{% enddetails %}

### Automation: Wake up the media server when you get home

Keep your media server asleep while you are away, and wake it up when you arrive.

- **Trigger**: Zone entered
  - **Target**: Nina (`person.nina`)
  - **Zone**: Home (`zone.home`)
- **Action**: Press button
  - **Target**: Media server (`button.media_server`)

{% details "YAML example for waking up the media server when you get home" %}

Replace `person.nina` with your own person entity, and `button.media_server` with the entity ID of your Wake on LAN button.

{% example %}
automation: |
  alias: "Wake up the media server when Nina gets home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: button.press
      target:
        entity_id: button.media_server
{% endexample %}

{% enddetails %}

## Data updates

Magic packets only travel one way, so the button does not receive any data from the device.

If you set the `host` option of the switch, Home Assistant checks whether the device is on by {% term polling %}: it pings the device every 30 seconds.
Because a device takes some time to start, the switch can show as off for a while after you turn it on.
Without the `host` option, the switch does not poll, and its state is assumed from the last action.

## Known limitations

- **No confirmation**: Wake-on-LAN does not send a reply. Home Assistant can't tell whether the device received the magic packet or has started. To monitor the device, use the [Ping (ICMP)](/integrations/ping/) integration, or the `host` option of the switch.
- **No built-in way to turn off a device**: Wake-on-LAN can only wake up a device. To turn it off, define your own `turn_off` actions for the switch.
- **Local network only**: Magic packets normally don't reach devices on another subnet or VLAN. This requires a router that can forward them.
- **No discovery**: Home Assistant can't find Wake-on-LAN devices by itself. You need to enter the MAC address of each device.
- **Fixed MAC address**: You can't change the MAC address after setup. If it changes, for example because you replaced the network adapter, remove the integration entry and add it again.
- **No SecureOn password for the switch**: The switch does not support SecureOn passwords. Use the button or the [Send magic packet](/actions/wake_on_lan.send_magic_packet/) action instead.

## Troubleshooting

{% details "The device doesn't wake up" %}

### Symptom: Nothing happens after pressing the button

You press the button, turn on the switch, or run the action. Home Assistant does not show an error, but the device stays off.

#### Description

Home Assistant sends the magic packet, but does not receive a reply. The packet may not reach the device, or the device may not be set up to respond to it.

#### Resolution

1. Check that the device is connected to power and to your network.
   - On many devices, the lights of the Ethernet port stay on while the device is off. If they are off, the network adapter may not be listening for magic packets.
2. Check that Wake-on-LAN is turned on, both in the BIOS or UEFI settings and in the operating system. For details, refer to [Prerequisites](#prerequisites).
3. Put the device to sleep instead of turning it off, and try again.
   - If this works, the device may only support Wake-on-LAN from sleep, or it may need another setting to wake up when it is turned off.
4. Check that you entered the MAC address of the correct network adapter.
5. If you set a SecureOn password on the network adapter, check that you entered the same password in Home Assistant. If you did not set one, leave the field empty.
6. If you changed the broadcast address or the broadcast port, go back to the default values.
7. Check that Home Assistant and the device are on the same subnet.
8. If you run {% term "Home Assistant Container" %}, check that the container uses the network of the host, as described in the [installation instructions](/installation/linux/).

{% enddetails %}

{% details "The switch shows as off while the device is on" %}

### Symptom: The switch turns off again by itself

You turn on the switch and the device starts, but the switch shows as off, or goes back to off after a short time.

#### Description

This can happen when you set the `host` option. Home Assistant then pings the device to check whether it is on. If the device doesn't reply, the switch shows as off.

#### Resolution

1. Wait until the device has fully started. Home Assistant checks the state every 30 seconds.
2. Check that the `host` option has the current IP address or hostname of the device.
   - To prevent the IP address from changing, reserve a fixed IP address for the device in your router.
3. Check that the firewall of the device allows ping requests (ICMP echo requests).
4. If your Home Assistant installation runs in an environment you manage yourself, check that the `ping` command is available to Home Assistant.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. Repeat the steps for each device you want to remove.

{% include integrations/remove_device_service.md %}

If you set up a switch or the action in YAML, also remove the related entries from your {% term "`configuration.yaml`" %} file, and [restart Home Assistant](/common-tasks/general/restarting/#restarting-home-assistant).

Removing the integration does not change any settings on your devices. If you no longer use Wake-on-LAN, you can turn it off on the device itself.
