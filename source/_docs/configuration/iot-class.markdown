---
title: "IoT class"
description: "The IoT class of an integration tells you where the data of the integration comes from, local or cloud, and how the data arrives, by push or by polling."
related:
  - docs: /integrations/
    title: List of integrations
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
    title: Defining a custom polling interval
  - docs: /docs/configuration/state_object/
    title: State and state object
---

The <abbr title="Internet of Things">IoT</abbr> class of an {% term integration %} describes where the data of the integration comes from and how the data arrives.

You can find the IoT class on the documentation page of each integration, in a line such as **Its IoT class is Local Push**.
The IoT class can help you choose a {% term device %}.
The IoT class might also explain why an {% term entity %} can update with a delay, or stop working when your internet connection is down.

## Local and cloud integrations

A local {% term integration %} talks directly to the {% term device %} or {% term service %}.
The connection stays in your home and runs over your network, using a radio such as Zigbee or Bluetooth, or a cable.
A local integration can keep working when your internet connection is down.

A cloud integration talks to a cloud server, which is usually run by the manufacturer.
A cloud integration needs a working internet connection.
The integration also depends on the cloud server being available.

The connection goes both ways.
With a local integration, the data from the device and the commands you send to the device stay in your home.
With a cloud integration, the data from the device and the commands you send to the device pass through the cloud server.
For example, when you turn on a {% term light %}, the command goes to the cloud server first.

If the integration needs the internet, the integration card under {% my integrations title="**Settings** > **Devices & services**" %} shows a globe icon {% icon "mdi:web" %}.

## Pushing and polling

With push, the {% term device %} or {% term service %} tells Home Assistant as soon as something changes.
The new {% term state %} shows up right away, so {% term automations %} that depend on the state react quickly.

With polling, Home Assistant asks the device or service for the current state at regular intervals.
A change shows up the next time Home Assistant asks, so there can be a delay.
The length of the interval depends on the {% term integration %}.
For some integrations, the interval can be changed.
For more information, refer to [Defining a custom polling interval](/common-tasks/general/#defining-a-custom-polling-interval).

## IoT classes

Most {% term integrations %} have one of the following IoT classes.
Some integrations have no IoT class.
For example, integrations that only provide a type of {% term entity %}, such as [Light](/integrations/light/), have none.

The following diagram shows how Local Push, Local Polling, Cloud Push, and Cloud Polling differ.

![How the four IoT classes differ. In all four classes, Home Assistant sends commands. With Local Push, Home Assistant sends commands directly to the device or service, and the device or service sends changes right away. With Local Polling, Home Assistant sends commands directly and asks for the state at regular intervals, and the device or service answers with the state. With Cloud Push, Home Assistant sends commands to the cloud. The cloud sends changes right away. With Cloud Polling, Home Assistant sends commands to the cloud and asks the cloud for the state at regular intervals, and the cloud answers with the state. In both cloud classes, data and commands travel between the cloud and the device in your home.](/images/docs/configuration/iot-classes.svg)

### Local Push

Home Assistant connects directly to the {% term device %} or {% term service %}, so the data and the commands you send stay in your home.
The device or service notifies Home Assistant as soon as a new {% term state %} is available.

### Local Polling

Home Assistant connects directly to the {% term device %} or {% term service %}, so the data and the commands you send stay in your home.
Home Assistant asks for the {% term state %} at regular intervals, so a change can show up with a delay.

### Cloud Push

Home Assistant connects to the {% term device %} or {% term service %} through a [cloud server](#local-and-cloud-integrations).
Home Assistant needs a working internet connection to reach the cloud server.
The cloud server notifies Home Assistant as soon as a new {% term state %} is available.
Home Assistant sends commands to the cloud server.
If a command is for a device in your home, the cloud server passes the command on to the device.

With some {% term integrations %}, the cloud server sends the updates directly to your Home Assistant.
For that, the cloud server needs [remote access](/docs/configuration/remote/) to reach your Home Assistant.
The documentation page of the integration usually tells you if the integration needs remote access.

### Cloud Polling

Home Assistant connects to the {% term device %} or {% term service %} through a [cloud server](#local-and-cloud-integrations).
Home Assistant needs a working internet connection to reach the cloud server.
Home Assistant asks the cloud server for the {% term state %} at regular intervals, so a change can show up with a delay.
Home Assistant sends commands to the cloud server.
If a command is for a device in your home, the cloud server passes the command on to the device.

### Assumed State

Home Assistant can send commands to the {% term device %}, but Home Assistant cannot read the {% term state %} of the device.
Instead, Home Assistant assumes the state from the last command sent.
For example, an air conditioner that is controlled with infrared signals does not report back.
If someone turns off the air conditioner with the handheld remote control, Home Assistant still shows the air conditioner as on.

An {% term entity %} of an {% term integration %} in another class can also have an assumed state.
For such an entity, the `assumed_state` attribute is `true`.
For details, refer to [State and state object](/docs/configuration/state_object/).

### Calculated

The {% term integration %} does not connect to a {% term device %} or {% term service %}.
Instead, the integration calculates the result from data that Home Assistant already has.
For example, the [Sun](/integrations/sun/) integration calculates the position of the sun from the location of your home.

### Configurable

With the IoT class Configurable, how the data arrives depends on the settings you choose.
For example, an MQTT {% term light %} with a state topic sends the new {% term state %} to Home Assistant as soon as something changes.
That behaves like [Local Push](#local-push).
Without a state topic, Home Assistant assumes the state based on the last command.
That behaves like [Assumed State](#assumed-state).
The IoT class Configurable is currently only used by MQTT pages such as [MQTT Light](/integrations/light.mqtt/).
The [MQTT](/integrations/mqtt/) {% term integration %} itself has the class Local Push.

## What the IoT class does not tell you

The IoT class is a general indication and has the following limits:

- The class describes the {% term integration %} as a whole, not every {% term device %} or {% term entity %}.
  An integration with a polling class can still receive pushed updates from some devices, and the other way around.
  If the documentation page of the integration has a **Data updates** section, that section describes how the integration updates the data.
- A local class does not always mean that you can do without an account or an internet connection.
  Some local integrations need an account with the manufacturer during setup or use the cloud as a fallback.
  One example is [Roborock](/integrations/roborock/).
  The **Connectivity** box on the documentation page of an integration lists every type of connection that the integration uses.
- The class describes the connection between Home Assistant and the device, not what the device does by itself.
  A device that Home Assistant controls locally can still send data to the manufacturer of the device.

## Finding integrations by connection or IoT class

When you choose a new {% term device %}, you can check which {% term integrations %} connect to the device locally before you buy.

1. Go to the [integrations page](/integrations/).
2. Under **Filters**, select an option:
   - To see all local or all cloud integrations, under **Connection**, select **Local** or **Cloud**.
   - To see the integrations of one class, under **IoT Class**, select the class.
3. Combine the filter with a category, or enter a brand name in the search field.
   - Result: The page lists the integrations that match.

You can also open the list of [local integrations](/integrations/?connection=local) or [cloud integrations](/integrations/?connection=cloud) directly.
