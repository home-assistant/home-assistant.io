---
description: Instructions on how to integrate HDFury devices within Home Assistant.
ha_release: 2026.2
ha_domain: hdfury
---

The **HDFury** {% term integration %} allows you to control and monitor your [HDFury](https://hdfury.com/) device.

## Use cases

- Monitor current device state.
- Control the HDMI port selectors and operation state.
- Control audio muting, and display/relay configuration.
- Monitor HDMI input, output, and audio signal status.

## Supported devices

- [VRROOM](https://hdfury.com/product/8k-vrroom-40gbps/)
- [Diva](https://hdfury.com/product/4k-diva-18gbps/)
- [Vertex 2](https://hdfury.com/product/4k-vertex2-18gbps/)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of the HDFury Device."
{% endconfiguration_basic %}

## Supported functionality

The integration will fetch data from each device.
Below is a complete overview of the entities this integration provides.

### Button

- Issue hotplug (Sends a command to hotplug TX & RX connected devices)
- Restart (Reboot the device remotely)

### Number

- Unmute delay (Controls time offset before sending audio data to SINK0)
- eARC unmute delay (Controls time offset before sending audio data to eARC TX)
- OLED fade timer (Controls time before the front-panel OLED display fades out)
- Restart timer (Controls interval for automatic device restarts)
- IP interrupt port (Controls the TCP command server port number)

### Select

- Operation Mode (Controls the device Operation Mode, such as Splitter or Matrix)
- Port Select TX0 (Controls the HDMI source selection for output TX0)
- Port Select TX1 (Controls the HDMI source selection for output TX1)

### Sensors

- Audio TX0 (Current audio format/status on HDMI output TX0)
- Audio TX1 (Current audio format/status on HDMI output TX1)
- Audio output (Current audio format/status on HDMI output AUD)
- eARC/ARC status (Current eARC or ARC connection state)
- EDID TXA0 (EDID received from TX0 audio channel)
- EDID TXA1 (EDID received from TX1 audio channel)
- EDID AUDA (EDID received from AUD audio output)
- Input RX0 (Status and signal information for HDMI input RX0)
- Input RX1 (Status and signal information for HDMI input RX1)
- EDID TX0 (EDID received from TX0 video channel)
- EDID TX1 (EDID received from TX1 video channel)
- EDID AUD (EDID received from AUD video channel)
- Output TX0 (Status and signal information for HDMI output TX0)
- Output TX1 (Status and signal information for HDMI output TX1)

### Switches

- Auto switch inputs (Automatically switches to the active HDMI input)
- CEC (Enables or disables HDMI-CEC on all inputs and outputs)
- CEC RX0 (Enables or disables HDMI-CEC on input RX0)
- CEC RX1 (Enables or disables HDMI-CEC on input RX1)
- CEC RX2 (Enables or disables HDMI-CEC on input RX2)
- CEC RX3 (Enables or disables HDMI-CEC on input RX3)
- HTPC mode RX0 (Enables HTPC-optimized mode for HDMI input RX0)
- HTPC mode RX1 (Enables HTPC-optimized mode for HDMI input RX1)
- HTPC mode RX2 (Enables HTPC-optimized mode for HDMI input RX2)
- HTPC mode RX3 (Enables HTPC-optimized mode for HDMI input RX3)
- Infrared (Enables or disables the IR receiver)
- Mute audio TX0 (Mutes audio output on HDMI output TX0)
- Mute audio TX1 (Mutes audio output on HDMI output TX1)
- OLED display (Turns the front-panel OLED display on or off)
- Relay (Controls the onboard relay output)
- TX0 force +5v (Forces the +5v line on the HDMI cable for TX0 to be active)
- TX1 force +5v (Forces the +5v line on the HDMI cable for TX1 to be active)
- IP interrupt (Enables or disables the TCP command server)

## HDFury automation examples

Use the HDFury selects in automations, for example to switch inputs when a device turns on. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Switch HDMI input

Switch the HDFury input to the correct source when the media player powers on.

- **Trigger**: State changed
  - **Entity**: NVIDIA SHIELD (`remote.nvidia_shield`)
  - **From**: Off
  - **To**: On
- **Action**: Select option
  - **Target**: HDFury Port select TX0 (`select.hdfury_port_selector_tx0`)
  - **Option**: Input 1

{% details "YAML example for switching the HDMI input" %}

Replace the entity IDs with the ones of your media player remote and HDFury port select.

{% example %}
automation: |
  alias: "Switch HDFury input to Nvidia SHIELD when powered on"
  triggers:
    - trigger: state
      entity_id: remote.nvidia_shield
      from: "off"
      to: "on"
  actions:
    - action: select.select_option
      target:
        entity_id: select.hdfury_port_selector_tx0
      data:
        option: "1"
{% endexample %}

{% enddetails %}

## Data updates

This integration uses local {% term polling %}, meaning it checks for changes to all entities by regularly communicating with the HDFury device.

The integration will retrieve data from the device every minute.

## Known limitations

The HDFury integration currently has no known limitations.

## Troubleshooting

If you're experiencing issues with your HDFury integration, try these general troubleshooting steps:

1. Make sure your HDFury device is powered on and properly connected to your home network.
2. Verify that the OLED screen on the HDFury device shows an IP address.
3. If the integration shows as unavailable, try restarting both your HDFury device and Home Assistant.

## Removing the integration

This integration follows standard integration removal, no extra steps are required.

{% include integrations/remove_device_service.md %}
