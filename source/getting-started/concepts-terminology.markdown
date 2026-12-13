---
title: "Concepts and terminology"
description: "The core concepts behind Home Assistant: integrations, devices, entities, areas, automations, and people."
---
Home Assistant is built around a small set of building blocks: integrations, devices, entities, areas, automations, scripts, scenes, and people.

![How the building blocks relate. An integration provides devices or services, and entities. A device or service is placed in an area and contains one or more entities. An entity can override the area of its device or service. Automations, scripts, and scenes use entities, devices, and areas. Dashboards show entities, often grouped by area.](/images/getting-started/concept-map.svg)

## Integrations

Integrations are pieces of software that allow Home Assistant to connect to other software and platforms. For example, a product by Philips called Hue would use the Philips Hue {% term integration %} and allow Home Assistant to talk to the hardware controller Hue Bridge. Any Home Assistant compatible {% term devices %} connected to the Hue Bridge would appear in Home Assistant as [devices](#devices-and-services).

![Screenshot of the Integrations page with cards for integrations like Bluetooth, ESPHome, and Met.no. Each card shows how many devices, services, or entities the integration has.](/images/getting-started/integrations.png)

Some integration cards show an icon:

- The globe icon {% icon "mdi:web" %} indicates that this integration requires the internet.
- The file icon {% icon "mdi:file-code-outline" %} indicates that this integration was not set up via the UI. You have either set it up in your {% term "`configuration.yaml`" %} file, or it is a dependency set up by another integration. If you want to configure it, you will need to do so in your {% term "`configuration.yaml`" %} file.
- The custom icon {% icon "mdi:package-variant" %} indicates that this is not an official Home Assistant integration but that it was custom made. It could be installed from another source, for example from the [Marketplace](/integrations/marketplace/) (formerly known as HACS).

For a full list of compatible {% term integrations %}, refer to the [integrations](/integrations/) documentation.

Once an {% term integration %} has been added, the hardware and/or data are represented in Home Assistant as [devices and entities](#devices-and-services).

## Discovery

Discovery is how Home Assistant finds compatible devices and services by itself.
It looks for them on your network, on USB adapters plugged into your system, and over Bluetooth.
You see the results under {% my integrations title="**Settings** > **Devices & services**" %}, in the **Discovered** section.
Items shown in the **Discovered** section aren't added until you select **Add** and follow the steps on screen.
To learn how to add an integration, refer to [Adding an integration](/common-tasks/general/integrations/#adding-an-integration).

## Devices and services

Devices are a logical grouping for one or more {% term entities %}. A {% term device %} may represent a physical {% term device %}, which can have one or more sensors. The sensors appear as entities associated with the {% term device %}. For example, a motion sensor is represented as a {% term device %}. It may provide motion detection, temperature, and light levels as {% term entities %}. Entities have states such as *detected* when motion is detected and *clear* when there is no motion.

Some of these groups are called services instead of devices.
A service holds the entities of something that is not a piece of hardware, such as an online provider or a program.
For example, the Met.no weather service provides entities with the weather forecast for your home.
Under {% my integrations title="**Settings** > **Devices & services**" %}, each integration shows how many devices and services it has.

![Device page of a Zigbee motion sensor in the bathroom. It shows the device info, sensor entities for motion, illuminance, and occupancy, a configuration entity, diagnostic entities like the battery level, and the recent activity.](/images/getting-started/home-assistant-device_01.png)

Devices and entities are used throughout Home Assistant. To name a few examples:

- [Dashboards](/getting-started/onboarding_dashboard/) can show a state of an {% term entity %}. For example, if a light is on or off.
- An [automation](#automations) can be triggered from a state change on an {% term entity %}. For example, a motion sensor entity detects motion and triggers a light to turn on.
- A predefined color and brightness setting for a light can be saved as a [scene](#scenes).

<p class='img' style='padding: 16px'><img src='/images/getting-started/home-assistant-device_02.png' alt="Outdoor area on a dashboard with tiles for a door light, a flood light, a motion sensor, an illuminance sensor, and a temperature graph."></p>

## Entities

Entities are the basic building blocks to hold data in Home Assistant. An {% term entity %} represents a {% term sensor %}, {% term actor %}, or function in Home Assistant. Entities are used to monitor physical properties or to control other {% term entities %}. An {% term entity %} is usually part of a {% term device %} or a {% term service %}.

Every entity has a {% term state %}: its current value.
For example, a light is `on` or `off`, and a temperature sensor shows `21.5`.
Every entity also has an entity ID, such as `light.living_room_lamp`.
Home Assistant uses the entity ID to refer to the entity, for example, in automations.
To learn more, refer to [Entities and domains](/docs/configuration/entities_domains/) and [State object](/docs/configuration/state_object/).

<p class='img'><img src='/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Entities table">The Entities table. Each line represents an entity.</p>

## Areas

An area in Home Assistant is a logical grouping of {% term devices %} and {% term entities %} that are meant to match areas (or rooms) in the physical world: your home. For example, the `living room` area groups devices and entities in your living room. Areas allow you to target actions at an entire group of devices. For example, turning off all the lights in the living room.
Areas can be assigned to {% term floors %}.
Areas can also be used for automatically generated cards, such as the [Area card](/dashboards/area/).

## Zones

A zone is a circle on the map around a place, such as your home, your office, or a school.
Home Assistant uses zones for [presence detection](/getting-started/presence-detection/), to know where people are.
For example, an automation can start when someone leaves home.

Zones are different from [areas](#areas).
An area is a part of your home, such as the kitchen or the garden, and groups the devices in it.
A zone is a location on the map.

During onboarding, Home Assistant creates the [home zone](/integrations/zone/#about-the-home-zone) at the location of your home.
You can add your own zones under {% my zones title="**Settings** > **Areas, labels & zones**" %}.
To learn how to add and edit zones, refer to [Zone](/integrations/zone/).

## Automations

An automation runs a set of steps by itself when something changes in your home. For example, it turns on the lights in the living room when the sun sets. In the visual automation editor, an automation has three sections:

- **When**: the {% term triggers %}
  - A trigger reacts to a change and starts the automation, for example, when the sun sets or a motion sensor detects motion.
- **And if**: the {% term conditions %}, which are optional
  - A condition is a test that must be true for the automation to continue, for example, someone is home.
- **Then do**: the {% term actions %}
  - The actions are what the automation does, for example, turn on a light, send a notification, or activate a scene.
  - You can also add a condition between the actions. The actions after it then only run if the condition is true.

To learn the basics about {% term automations %}, refer to the [automation basics](/docs/automation/basics/) page or try [creating an automation](/getting-started/automation/) yourself.

## Scripts

A script is a saved list of steps that runs when you start it, for example, from a button on a dashboard, with Assist, or from an {% term automation %}. A step can be an {% term action %}, such as turning on a light, or a building block, such as waiting a few seconds. Unlike an automation, a script has no triggers, so it doesn't start by itself. Scripts are useful when you want to start the same steps from several places, or pass different values to the script each time, such as a message or a brightness level. To learn how to create and use scripts, refer to [Scripts](/docs/script/).

![Screenshot of the script editor with a Go to sleep script. Its steps turn off the lights, lock the doors, close the blinds, set the thermostat, wait 30 seconds, and turn off the bedside lamp.](/images/getting-started/script_01.png)

## Scenes

Scenes allow you to create predefined settings for your {% term devices %}. Similar to a driving mode on phones, or driver profiles in cars, it can change an environment to suit you. For example, your _Movie night_ {% term scene %} may dim the floor lamp, switch on the TV, and close the blinds. This can be saved as a {% term scene %} and used without having to set individual {% term devices %} every time.

To learn how to use {% term scenes %}, refer to the [scene](/integrations/scene/) documentation.

![Screenshot of the scene editor with a Movie night scene. It contains a TV plug, a floor lamp, and blinds in the living room.](/images/getting-started/scene_02.png)

## Apps

Apps are applications that run alongside Home Assistant on the same system, such as a file editor. Apps are only available on {% term "Home Assistant Operating System" %}. For details, refer to [Apps and integrations](/docs/apps-and-integrations/#apps).

Among the most used apps are the ones that provide [file access and edit files](/docs/configuration/#to-set-up-file-access-and-prepare-an-editor) in Home Assistant.

## People and users

A person and a user are two different things in Home Assistant:

- A person represents someone in your household. Home Assistant can track their presence, usually through the {% term "Companion app" %} on their phone. Home Assistant shows the {% term state %} of a person as the {% term zone %} they are in, for example **Home**, or **Away** when they're in no zone. People can be shown on the map and used in {% term automations %}.
- A user is a login account. It is what someone uses to sign in to Home Assistant.

Someone in your household can have both, or only one.
For example, a child can be a person without a user. Home Assistant then tracks the child's phone, but the child can't sign in.
A wall-mounted tablet can have a user without a person.

Each user has one of the following levels of access:

- Administrators can change settings, add {% term integrations %}, and manage other users. The owner is the administrator account created during onboarding. It can't be deleted.
- Other users can use dashboards, but can't open **Settings**.

You manage people and users under {% my people title="**Settings** > **People**" %}.
To learn how to add and manage them, refer to [People and user configuration](/docs/configuration/user-configuration/).

{% include getting-started/next_step.html step="Edit the dashboard" link="/getting-started/onboarding_dashboard/" %}
