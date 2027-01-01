---
description: Instructions on how to follow your Bambu Lab 3D printer in Home Assistant, over your local network.
ha_release: 2027.1
ha_domain: bambu_lab
related:
  - docs: /docs/automation/
    title: Automations
  - url: https://bambulab.com
    title: Bambu Lab
---

The **Bambu Lab** {% term integration %} lets you follow your [Bambu Lab](https://bambulab.com) 3D printer in Home Assistant.
You can see what the printer is doing, how far along the print is, when it will finish, and the temperatures of the nozzles, the bed, and the chamber.
You can also watch the camera of the printer, and turn the light inside the printer on and off.

The integration talks directly to the printer over your local network. It does not use the Bambu Lab cloud, and the printer sends its updates to Home Assistant as soon as something changes. For example, you can get a notification on your phone the moment a print finishes, or when the printer pauses a print and needs your attention.

## Supported devices

The integration works with Bambu Lab 3D printers that are connected to your local network. These models are known to the integration:

- A1
- A1 mini
- A2L
- H2C
- H2D
- H2D Pro
- H2S
- H3C
- P1P
- P1S
- P2S
- P3C
- X1 Carbon
- X1E
- X2D

## Prerequisites

To set up the integration, you need three things from your printer. You can find all of them on the screen of the printer.

1. Make sure the printer is connected to the same network as Home Assistant.
2. Write down the IP address of the printer.
3. Write down the serial number of the printer.
4. Write down the LAN access code of the printer.

The printer does not have to be in LAN only mode.

To pause, resume, or stop a print from Home Assistant, a printer with recent firmware has to be in developer mode.
Developer mode needs LAN only mode, which disconnects the printer from the Bambu Lab cloud.
You can turn on both in the network settings on the screen of the printer.
Without developer mode, you can still see the status of the printer and control its light, but Home Assistant doesn't add the buttons.

Some printers serve the video of their camera as a stream, which is turned off by default. To see the camera of such a printer in Home Assistant, turn on the video stream for your local network in the settings of the printer. Depending on the printer, this setting is called **LAN Only Liveview** or **LAN Mode Liveview**. It does not turn on LAN only mode, and the printer stays connected to the Bambu Lab cloud.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "The hostname or IP address of your printer. For example, `192.168.1.50`. You can find it on the screen of your printer, or in your router."
Serial number:
  description: "The serial number of your printer. You can find it on the screen of your printer. It is not case sensitive."
Access code:
  description: "The LAN access code of your printer. You can find it on the screen of your printer."
{% endconfiguration_basic %}

Before Home Assistant sends the access code, it checks that the device at the address you entered is a Bambu Lab printer with the serial number you entered.

## Supported functionality

The **Bambu Lab** integration adds your printer as a device, with the following entities.

### Binary sensors

- **Door**
  - **Description**: Whether the door of the printer is open. This is a diagnostic entity.
  - **Available for printers**: Printers with a door sensor.
  - **Remarks**: The X1 Carbon and X1E only report their door with recent firmware. With older firmware, Home Assistant doesn't add this sensor. If you update the firmware after you add the printer, reload the integration to get the sensor.
- **Top cover**
  - **Description**: Whether the top cover of the printer is open. This is a diagnostic entity.
  - **Available for printers**: Printers with a top cover sensor.

### Buttons

- **Pause print**
  - **Description**: Pauses the print.
  - **Remarks**: Only available while the printer is printing.
- **Resume print**
  - **Description**: Resumes a paused print.
  - **Remarks**: Only available while the print is paused.
- **Stop print**
  - **Description**: Stops the print. You can't resume a stopped print.
  - **Remarks**: Only available while the printer is printing, or while the print is paused.

Home Assistant only adds the buttons if the printer accepts commands. A printer with recent firmware only accepts commands in developer mode, as described in the [prerequisites](#prerequisites). If you turn on developer mode after you add the printer, reload the integration to get the buttons.

### Cameras

- **Camera**
  - **Description**: The camera inside the printer.
  - **Available for printers**: Printers with a camera.
  - **Remarks**: Printers like the A1 and P1 series send a new image every second or two, so the camera shows images, not video. Other printers serve a video stream, which you turn on in the settings of the printer, as described in the [prerequisites](#prerequisites). The camera is unavailable while that stream is turned off.

### Lights

- **Chamber light**
  - **Description**: The light inside the printer. You can turn it on and off.
  - **Available for printers**: Printers that report a chamber light.

### Sensors

- **Print status**
  - **Description**: What the printer is doing.
  - **Options**: Idle, Initializing, Slicing, Preparing, Printing, Paused, Finished, Failed
  - **Available for printers**: all
- **Current stage**
  - **Description**: The step the printer is at in the print job, like **Heating hotend**, **Leveling bed**, or **Changing filament**. This gives more detail than **Print status**. When a print pauses, it shows why, like **Paused: filament runout**.
  - **Available for printers**: all
- **Job name**
  - **Description**: The name of the print job, as the printer shows it.
  - **Available for printers**: all
- **Print progress**
  - **Description**: How far along the current print is, in percent.
  - **Available for printers**: all
- **Print finish**
  - **Description**: The date and time the current print is expected to finish.
  - **Available for printers**: all
  - **Remarks**: Calculated from the remaining time the printer reports. Only has a value while the printer is preparing, printing, or paused. To keep the value steady, it only changes when the estimate moves by two minutes or more.
- **Current layer**
  - **Description**: The layer the printer is printing.
  - **Available for printers**: all
- **Total layers**
  - **Description**: The number of layers of the current print.
  - **Available for printers**: all
- **Nozzle temperature**
  - **Description**: The temperature of the nozzle.
  - **Available for printers**: Printers with one nozzle.
- **Nozzle target temperature**
  - **Description**: The temperature that the printer heats the nozzle to. This is a diagnostic entity.
  - **Available for printers**: Printers with one nozzle.
  - **Remarks**: Shows 0 °C while the printer does not heat the nozzle.
- **Left nozzle temperature** and **Right nozzle temperature**
  - **Description**: The temperature of the left and the right nozzle.
  - **Available for printers**: Printers with two nozzles, like the H2C, H2D, and X2D.
  - **Remarks**: Each sensor follows the nozzle on its side of the toolhead, not the nozzle that is printing.
- **Left nozzle target temperature** and **Right nozzle target temperature**
  - **Description**: The temperature that the printer heats the left and the right nozzle to. These are diagnostic entities.
  - **Available for printers**: Printers with two nozzles, like the H2C, H2D, and X2D.
  - **Remarks**: Each sensor shows 0 °C while the printer does not heat its nozzle.
- **Active nozzle**
  - **Description**: The nozzle that is printing.
  - **Options**: Left, Right
  - **Available for printers**: Printers with two nozzles, like the H2C, H2D, and X2D.
  - **Remarks**: Has no value while the printer switches between its nozzles.
- **Loaded filament**
  - **Description**: The filament that is loaded in the nozzle: its name, or its type when the printer has no name for it.
  - **Available for printers**: Printers with one nozzle.
  - **Remarks**: Shows **None** while no filament is loaded.
- **Left loaded filament** and **Right loaded filament**
  - **Description**: The filament that is loaded in the left and the right nozzle.
  - **Available for printers**: Printers with two nozzles, like the H2C, H2D, and X2D.
  - **Remarks**: Each sensor shows **None** while no filament is loaded in its nozzle.
- **Loaded filament type**
  - **Description**: The type of the filament that is loaded in the nozzle, like PLA or PETG. This is a diagnostic entity.
  - **Available for printers**: Printers with one nozzle.
  - **Remarks**: Shows **None** while no filament is loaded.
- **Left loaded filament type** and **Right loaded filament type**
  - **Description**: The type of the filament that is loaded in the left and the right nozzle. These are diagnostic entities.
  - **Available for printers**: Printers with two nozzles, like the H2C, H2D, and X2D.
  - **Remarks**: Each sensor shows **None** while no filament is loaded in its nozzle.
- **Bed temperature**
  - **Description**: The temperature of the bed.
  - **Available for printers**: all
- **Bed target temperature**
  - **Description**: The temperature that the printer heats the bed to. This is a diagnostic entity.
  - **Available for printers**: all
  - **Remarks**: Shows 0 °C while the printer does not heat the bed.
- **Chamber temperature**
  - **Description**: The temperature inside the chamber of the printer.
  - **Available for printers**: Printers that measure the temperature of their chamber. The A1, A1 mini, A2L, P1P, and P1S do not have this sensor.

### External spool

Home Assistant adds the external spool of the printer as a device of its own. A printer with two nozzles, like the H2C, H2D, and X2D, has a **Left external spool** and a **Right external spool**. A printer that changes tools, like the H3C and the P3C, has none. The device has the following entities.

- **External spool**, or **Left external spool** and **Right external spool**
  - **Description**: The filament on the external spool: its name, or its type when the printer has no name for it.
  - **Remarks**: The sensor has the same name as its device. Shows **Empty** when no filament is set for the external spool.
- **Loaded**
  - **Description**: Whether the filament of the external spool is loaded in the printer. This is a diagnostic entity, and it is disabled by default.

### AMS units

Home Assistant adds each AMS that is connected to the printer as a device of its own. The device gets the name that the Bambu Lab apps show for the AMS, like **AMS-A**, **AMS-B**, or **HT-A**, and has the following entities.

- **Humidity**
  - **Description**: The humidity inside the AMS, in percent.
  - **Available for**: AMS units that measure the humidity, like the AMS 2 Pro and the AMS HT.
- **Temperature**
  - **Description**: The temperature inside the AMS.
  - **Available for**: AMS units that measure the temperature, like the AMS 2 Pro and the AMS HT.
- **Drying**
  - **Description**: Whether the AMS is drying its filament.
  - **Available for**: AMS units that can dry filament, like the AMS 2 Pro and the AMS HT.
- **Drying finish**
  - **Description**: The date and time the AMS is expected to finish drying its filament.
  - **Available for**: AMS units that can dry filament, like the AMS 2 Pro and the AMS HT.
  - **Remarks**: Calculated from the remaining time the printer reports. Only has a value while the AMS is drying. To keep the value steady, it only changes when the estimate moves by two minutes or more.
- **Slot 1** to **Slot 4**
  - **Description**: The filament in a slot of the AMS: its name, or its type when the printer has no name for it.
  - **Available for**: all
  - **Remarks**: Shows **Empty** when the slot has no spool. Has no value when the printer knows nothing about the spool in the slot.
- **Slot 1 remaining** to **Slot 4 remaining**
  - **Description**: How much filament is left on the spool in a slot of the AMS, in percent. This is a diagnostic entity.
  - **Available for**: all
  - **Remarks**: Only has a value for a Bambu Lab spool with a tag that the printer read.
- **Slot 1 loaded** to **Slot 4 loaded**
  - **Description**: Whether the filament in a slot of the AMS is loaded in the printer. This is a diagnostic entity, and it is disabled by default.
  - **Available for**: all

On an AMS with one slot, like the AMS HT, the slot entities have no number.

Some printers only report the humidity, the temperature, and the drying of an AMS with recent firmware. With older firmware, Home Assistant doesn't add these entities. If you update the firmware or connect an AMS after you add the printer, reload the integration to get them.

### Hotend rack and tool rack

Home Assistant adds the rack of the printer as a device of its own. A printer that swaps hotends, like the H2C, has a **Hotend rack**. A printer that changes tools, like the H3C and the P3C, has a **Tool rack**. The device has the following sensors.

- **Mounted hotend**
  - **Description**: The hotend of the rack that is on the toolhead.
  - **Options**: One for each slot of the rack, like **Hotend 1**, and **None**
  - **Available for printers**: Printers with a hotend rack, like the H2C.
  - **Remarks**: Shows **None** while no hotend of the rack is on the toolhead.
- **Active tool**
  - **Description**: The tool of the rack that is on the toolhead.
  - **Options**: One for each tool, like **Tool 1**, and **None**
  - **Available for printers**: Printers that change tools, like the H3C and the P3C.
  - **Remarks**: Shows **None** while all tools are parked.
- **Hotend 1**, **Hotend 2**, and so on
  - **Description**: The hotend that belongs in a slot of the rack: the flow and the diameter of its nozzle, like **Standard 0.4 mm** or **High flow 0.6 mm**.
  - **Available for printers**: Printers with a hotend rack, like the H2C.
  - **Remarks**: Shows **Empty** when no hotend belongs in the slot.
- **Tool 1**, **Tool 2**, and so on
  - **Description**: The tool that belongs in a slot of the rack: the flow and the diameter of its nozzle, like **Standard 0.4 mm**, or **Cutter** or **Pen** for a tool that doesn't print.
  - **Available for printers**: Printers that change tools, like the H3C and the P3C.
  - **Remarks**: Shows **Empty** when no tool belongs in the slot.

A slot keeps showing its hotend or its tool while it is on the toolhead.

### Hotend rack and tool rack

Home Assistant adds the rack of the printer as a device of its own. A printer that swaps hotends, like the H2C, has a **Hotend rack**. A printer that changes tools, like the H3C and the P3C, has a **Tool rack**. The device has the following sensors.

- **Mounted hotend**
  - **Description**: The hotend of the rack that is on the toolhead.
  - **Options**: One for each slot of the rack, like Hotend 1, and None
  - **Available for printers**: Printers with a hotend rack, like the H2C.
  - **Remarks**: Shows **None** while no hotend of the rack is on the toolhead.
- **Active tool**
  - **Description**: The tool of the rack that is on the toolhead.
  - **Options**: One for each tool, like Tool 1, and None
  - **Available for printers**: Printers that change tools, like the H3C and the P3C.
  - **Remarks**: Shows **None** while all tools are parked.
- **Hotend 1**, **Hotend 2**, and so on
  - **Description**: The hotend that belongs in a slot of the rack: the flow and the diameter of its nozzle, like **Standard 0.4 mm** or **High flow 0.6 mm**.
  - **Available for printers**: Printers with a hotend rack, like the H2C.
  - **Remarks**: Shows **Empty** when no hotend belongs in the slot.
- **Hotend 1 filament**, **Hotend 2 filament**, and so on
  - **Description**: The filament that was last in the hotend in this slot of the rack: its name, or its type when the printer has no name for it. This is a diagnostic entity.
  - **Available for printers**: Printers with a hotend rack, like the H2C.
  - **Remarks**: Shows **None** when the hotend has no filament or the slot has no hotend.
- **Tool 1**, **Tool 2**, and so on
  - **Description**: The tool that belongs in a slot of the rack: the flow and the diameter of its nozzle, like **Standard 0.4 mm**, or **Cutter** or **Pen** for a tool that doesn't print.
  - **Available for printers**: Printers that change tools, like the H3C and the P3C.
  - **Remarks**: Shows **Empty** when no tool belongs in the slot.

A slot keeps showing its hotend or its tool while it is on the toolhead.

## Bambu Lab automation examples

Because the printer tells Home Assistant right away when its status changes, you can act on it the moment something happens. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Get a notification when a print finishes

Get a message on your phone when your print is done, so you can take it off the bed.

- **Trigger**: State changed
  - **Entity**: P1S Print status (`sensor.p1s_print_status`)
  - **To**: Finished
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Your print is done.`

{% details "YAML example for a notification when a print finishes" %}

Replace the entity IDs with the ones of your printer's Print status sensor and notification device.

{% example %}
automation: |
  alias: "Notify when the print finishes"
  triggers:
    - trigger: state
      entity_id: sensor.p1s_print_status
      to: "finished"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Your print is done.
{% endexample %}

{% enddetails %}

### Automation: Get a notification when a print pauses

A printer can pause a print by itself, for example when it runs out of filament. Get a message on your phone, so you can check on the printer.

- **Trigger**: State changed
  - **Entity**: P1S Print status (`sensor.p1s_print_status`)
  - **To**: Paused
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Message**: `Your print is paused. Check on your printer.`

{% details "YAML example for a notification when a print pauses" %}

Replace the entity IDs with the ones of your printer's Print status sensor and notification device.

{% example %}
automation: |
  alias: "Notify when the print pauses"
  triggers:
    - trigger: state
      entity_id: sensor.p1s_print_status
      to: "paused"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Your print is paused. Check on your printer.
{% endexample %}

{% enddetails %}

## Data updates

The integration keeps a connection open to the printer, and the printer pushes its status to Home Assistant whenever something changes. There is no {% term polling %}.

When the connection to the printer is lost, for example because the printer is turned off, the entities become unavailable. The integration keeps trying to connect again, and the entities come back as soon as the printer is reachable.

## Known limitations

- You cannot start a print, and you cannot change the print speed, the fans, or the temperatures.
- A printer with recent firmware only lets Home Assistant pause, resume, or stop a print while it is in developer mode.
- The live video of a printer with a video stream might not play when you set up the printer with a hostname, like `printer.local`. Set up the printer with its IP address instead.
- Some printers stop sending their video stream to Home Assistant while Bambu Studio or Bambu Handy shows the camera.
- Home Assistant does not find printers on your network by itself yet. You enter the IP address and serial number yourself.
- If the access code of the printer changes, the integration can no longer connect. Remove the printer from Home Assistant, and add it again with the new access code.
- If the IP address of the printer changes, the integration can no longer connect. To prevent this, give the printer a fixed IP address in your router. Otherwise, remove the printer from Home Assistant, and add it again with the new address.

## Troubleshooting

{% details "The printer can't be reached" %}

### Symptom: "Failed to connect"

When you try to set up the integration, the form shows the message "Failed to connect".

#### Description

Home Assistant cannot reach the printer at the address you entered.

#### Resolution

1. Make sure the printer is turned on and connected to your network.
2. Check the IP address on the screen of the printer, and make sure it matches what you entered.
3. Make sure Home Assistant and the printer are on the same network, or that your network allows connections from Home Assistant to the printer on port 8883.

{% enddetails %}

{% details "The access code is not accepted" %}

### Symptom: "Invalid authentication"

When you try to set up the integration, the form shows the message "Invalid authentication".

#### Description

The printer rejected the access code.

#### Resolution

1. Check the LAN access code on the screen of the printer.
2. Enter the code again.

{% enddetails %}

{% details "The serial number doesn't match" %}

### Symptom: "The printer at this address has a different serial number"

When you try to set up the integration, the form shows the message "The printer at this address has a different serial number. Check the host and the serial number."

#### Description

There is a Bambu Lab printer at the address you entered, but it is a different printer than the serial number you entered. This can happen when you have more than one printer, or when the printer got a new IP address.

#### Resolution

1. On the screen of the printer you want to add, check its IP address and serial number.
2. Enter both again.

{% enddetails %}

{% details "The device at the address is not a Bambu Lab printer" %}

### Symptom: "The device at this address did not identify itself as a Bambu Lab printer"

When you try to set up the integration, the form shows the message "The device at this address did not identify itself as a Bambu Lab printer. Check the host."

#### Description

Something answered at the address you entered, but it is not a Bambu Lab printer. The integration only sends the access code to a device that proves it is a Bambu Lab printer.

#### Resolution

1. Check the IP address on the screen of the printer.
2. Enter the address again.

{% enddetails %}

{% details "The camera is unavailable or shows no image" %}

### Symptom: The camera is unavailable, or shows no image, while the sensors work

The sensors of the printer show values, but the **Camera** is unavailable or does not show an image.

#### Description

A printer with a video stream only serves it on your network when it is turned on in the settings of the printer. Other printers send images over a separate connection.

#### Resolution

1. If your printer has a video stream, turn it on in the settings of the printer, as described in the [prerequisites](#prerequisites).
   - Result: The camera becomes available right away.
2. Make sure Home Assistant can reach the printer on TCP port 322 for a video stream, or on TCP port 6000 for images. If the printer is in a different network than Home Assistant, allow this port in your firewall.
3. If your printer has a video stream, close Bambu Studio and Bambu Handy. Some printers stop sending the stream to Home Assistant while one of them shows the camera.

{% enddetails %}

{% details "The buttons are missing" %}

### Symptom: The printer has no buttons to pause, resume, or stop a print

The sensors of the printer show values, but the printer has no **Pause print**, **Resume print**, and **Stop print** buttons.

#### Description

Home Assistant only adds the buttons when the printer accepts commands. A printer with recent firmware only accepts commands in developer mode.

#### Resolution

1. Turn on developer mode on your printer, as described in the [prerequisites](#prerequisites).
2. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select the **Bambu Lab** integration.
3. Next to your printer, select the three-dot {% icon "mdi:dots-vertical" %} menu, and then select **Reload**.
   - Result: The buttons are added to the printer.

{% enddetails %}

{% details "The buttons are unavailable" %}

### Symptom: The buttons are unavailable, while the sensors work

The sensors of the printer show values, but **Pause print**, **Resume print**, or **Stop print** is unavailable.

#### Description

A button is only available when the printer can do what it asks. For example, you cannot pause a print while the printer is not printing. The buttons also become unavailable when you turn off developer mode on a printer that needs it.

#### Resolution

1. Check the **Print status** sensor. **Pause print** needs it to be **Printing**, **Resume print** needs it to be **Paused**, and **Stop print** needs either of them.
2. If the buttons stay unavailable during a print, check that developer mode is still on, as described in the [prerequisites](#prerequisites).

{% enddetails %}

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
