---
description: Instructions on how to integrate Keene Electronics IR over IP modules (Kira) into Home Assistant.
ha_release: 0.45
ha_domain: kira
---

The **Kira** {% term integration %} is the main integration to integrate Keene Electronics IR over IP [Kira](https://k2audio.co.uk/collections/ip-and-internet-control) modules with Home Assistant.

There is currently support for the following device types within Home Assistant:

- Remote (emit an IR code when instructed by Home Assistant)
- Sensor (trigger Home Assistant to do something when a particular IR signal is received)

Some models (original Kira and Kira128) can be configured to act as either a sensor or as a remote. They are also able act as both when set to Standalone mode. The wireless models are hardware specific so the receiver can only be integrated as a sensor and the transmitter can only be integrated as a remote.

If you are using two or more Kira devices for point to point IR transfer across your network they can continue to perform this function while also acting as a sensor or remote for Home Assistant.

## Configuration

```yaml
# Example configuration.yaml entry
kira:
```

Kira modules have no built-in mechanism for auto-discovery, so will need to be configured to send packets to Home Assistant. The process varies according to the module type. The documentation for each can be found on the [manufacturer's website](https://www.info.keene-electronics.co.uk).

### Configuration options

```yaml
# Example configuration.yaml entry
kira:
  sensors:
    - name: kira_sensor
      host: 0.0.0.0
      port: 65432
  remotes:
    - name: kira_remote
      host: 192.168.100.1
      port: 65432
```

{% configuration %}
sensors:
  description: Kira sensors to register.
  required: false
  type: map
  keys:
    name:
      description: Name of this sensor.
      required: false
      type: string
    host:
      description: Bind address for this sensor.
      required: false
      default: 0.0.0.0
      type: string
    port:
      description: UDP port to listen for packets on.
      required: false
      default: 65432
      type: integer
remotes:
  description: Remote Kira modules to register.
  required: false
  type: map
  keys:
    name:
      description: Name of this remote.
      required: false
      type: string
    host:
      description: IP address of Kira module to send commands to.
      required: true
      type: string
    port:
      description: UDP port to send packets to.
      required: false
      default: 65432
      type: integer
{% endconfiguration %}

If no sensors or remotes are specified, a sensor with default values will be added.

### Entities

Restart Home Assistant and you should now have an entity called `kira_remote` (or whatever you called it). To check, go to {% my tools_states title="**Settings** > **Tools** > **States**" %} and start to type “kira” within the entity list.

<p class='img'>
  <img src='/images/integrations/kira/kira_states.png' />
</p>

### IR codes

The first time the Kira integration is loaded, `kira_codes.yaml` will be created in the Home Assistant configuration directory.

```yaml
# Example kira_codes.yaml entry
- name: LivingRoomTVOn
  code: "K 2322 228A 1126 023E 0227 023E 0207 023F 0658 025D 0207 023F 0227 0220 0227 023F 0222 023E 0222 0220 067D 023F 0658 0222 0227 025C 0640 023F 0658 025D 0640 023E 0658 025D 0640 023F 0222 025C 0207 0222 0678 023E 0207 023F 0227 023F 0222 025C 063B 025C 0640 023E 0660 023E 0658 025D 0207 0222 0678 023E 0660 0220 0678 023E 0202 025D 0207 023F 2000"
  type: kira
- name: HDMI_1
  code: "0000 006d 0026 0000 0155 00aa 0016 0015 0016 0015 0016 0040 0016 0015 0016 0015 0016 0014 0016 0015 0016 0015 0016 0040 0016 0040 0016 0015 0016 0040 0016 0040 0016 0040 0016 0040 0016 0040 0016 0015 0016 0040 0016 0040 0016 0040 0016 0014 0016 0015 0016 0040 0016 0040 0016 0040 0016 0015 0016 0014 0016 0014 0016 0040 0016 0040 0016 0014 0016 0015 0016 060b 0155 0055 0016 0e58 0155 0055 0016 00aa"
  device: LivingRoomTv
  type: pronto
- name: RGB
  code: "F709 DC24"
  device: LivingRoomTv
  type: nec
```

{% configuration %}
name:
  description: The name of this code.
  required: true
  type: string
code:
  description: The data for this code (see below).
  required: true
  type: string
device:
  description: The device this code is associated with.
  required: false
  default: unknown
  type: string
type:
  description: The type of this code. If this field is omitted, the type will be autodetected if possible.
  required: false
  type: string
repeat:
  description: The number of times to repeat this code (on transmit).
  required: false
  default: 1
  type: integer
{% endconfiguration %}

Some manufacturers (e.g., Samsung) require an IR code to be sent a number of times in a row in rapid succession (usually 3). This doesn't apply to the vast majority of devices, but it can be helpful if needed.

You now need to edit `kira_codes.yaml` to make sure it contains the codes you want the Kira to blast out as a remote or respond to as a sensor. Note that each time you edit and save the `kira_codes.yaml` file you need to restart Home Assistant for the changes to take effect, reloading the automations alone is not sufficient.

### Example remote

Using the number 1 button from a Panasonic DVD player:

```yaml
# Example kira_codes.yaml entry
- name: PanaOne
  code: "K 2432 0D31 06EB 0196 01F3 0194 0538 01B4 01D3 01B4 01D1 01B4 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B4 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 0518 01B7 2000"
  device: DVD
  type: kira
```

Go to "Configuration" and select "Scripts" and click to add a new script. This is an example using the Panasonic code above.

<p class='img'>
  <img src='/images/integrations/kira/kira_remote_script.png' />
</p>

When you have filled in the data to match your YAML entry save the script and test it by clicking the play button next to the name you assigned. If all has gone well your Kira module should now blast this IR code and operate your equipment.

<p class='img'>
  <img src='/images/integrations/kira/kira_test_script.png' />
</p>

Once you know the code is working and procedure is correct you can use the facility in any number of ways, perhaps triggering the output based on sensor readings or by adding several buttons as a virtual remote in the Home Assistant front end.

### Example sensor

Using the number 1 and 2 buttons from a Panasonic DVD player:

```yaml
# Example kira_codes.yaml entry
- name: PanaOne
  code: "K 2432 0D31 06EB 0196 01F3 0194 0538 01B4 01D3 01B4 01D1 01B4 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B4 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 0518 01B7 2000"
  device: DVD
  type: kira

- name: PanaTwo
  code: "K 2432 0D30 06EE 0192 01F6 0192 053A 0192 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F6 0192 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F3 0194 01F3 0194 053A 0192 01F6 0192 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F3 0194 053A 0194 01F3 0194 01F3 0192 01F6 0192 053A 0192 01F3 0194 01F3 0194 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 053A 0192 2000"
  device: DVD
  type: kira
```

Visit the Kira module configuration page and be sure to make the following changes according to your module use:

If this is to be the only use of the Kira module then set the TARGET IP address to be that of your Home Assistant installation. Uncheck the “auto find” option box if present. Click on save and reboot the module.

If the Kira module is to used in conjunction with another module be for IR over IP then leave (or set) the TARGET IP address to that of the other Kira module and in this instance set the COMPUTER IP address to the IP address of your Home Assistant installation. Check the option box to "send to alternative device" if present. Click on save and reboot to make the changes effective.

Note that once you changed the COMPUTER IP you will longer be able to use the Kira utiltiy on your PC to capture IR codes.

Next within Home Assistant go to {% my tools_states title="**Settings** > **Tools** > **States**" %} and scroll down the list until you see `sensor.kira_(whatever you called it)`. Aim your remote at the Kira device and press the buttons you stored the code for. If all is well you should see the state change to match the name you gave to the code.

<p class='img'>
  <img src='/images/integrations/kira/kira_sensor_states.png' />
</p>

To use these IR codes to turn a plug on and off, see the [Kira automation examples](#kira-automation-examples).

### Code types

When creating an entry in `kira_codes.yaml`, a few different kinds of codes can be used.

- **kira**: This is the native wire protocol used by Kira modules. These can be captured using the free Kira utility available from the manufacturers website.
- **pronto**: Pronto codes are supported.
- **nec**: If the device uses NEC IR codes and the manufacturer has published them, they can be used here.

**NOTE**: NEC codes by themselves contain enough information to recognize an IR sequence, but not enough to reconstruct it. Codes of this type are receive-only (usable by sensors but not remotes).

## Kira automation examples

Use the IR codes your Kira sensor receives to control other devices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Turning on a plug with an IR code

Turn on a Sonoff S20 plug when the Kira sensor receives the `PanaOne` code from the number 1 button of the remote.

- **Trigger**: State changed
  - **Entity**: Your Kira sensor (`sensor.kira_wireless`)
  - **To**: `PanaOne`
- **Action**: Turn on switch
  - **Target**: Your plug (`switch.plug2_relay`)

{% details "YAML example for turning on a plug with an IR code" %}

Replace the entity IDs with the ones of your Kira sensor and plug, and `PanaOne` with the name of your IR code.

{% example %}
automation: |
  alias: "Panasonic on"
  triggers:
    - trigger: state
      entity_id: sensor.kira_wireless
      to: "PanaOne"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.plug2_relay
{% endexample %}

{% enddetails %}

### Automation: Turning off a plug with an IR code

Turn off the Sonoff S20 plug when the Kira sensor receives the `PanaTwo` code from the number 2 button of the remote.

- **Trigger**: State changed
  - **Entity**: Your Kira sensor (`sensor.kira_wireless`)
  - **To**: `PanaTwo`
- **Action**: Turn off switch
  - **Target**: Your plug (`switch.plug2_relay`)

{% details "YAML example for turning off a plug with an IR code" %}

Replace the entity IDs with the ones of your Kira sensor and plug, and `PanaTwo` with the name of your IR code.

{% example %}
automation: |
  alias: "Panasonic off"
  triggers:
    - trigger: state
      entity_id: sensor.kira_wireless
      to: "PanaTwo"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.plug2_relay
{% endexample %}

{% enddetails %}
