---
title: "Tutorial: Set up presence detection with your phone"
description: "Use the Home Assistant Companion app to share the location of your phone, so Home Assistant knows when you are home and your automations can react when you arrive or leave."
---

Presence detection tells Home Assistant who is at home and where they are.
Your automations can then react when people arrive or leave.
For example, Home Assistant can send you a notification when your child arrives at school, or turn on the air conditioning when you leave work.

<p class='img'>
    <img src="/images/dashboards/map-card.png" alt="Map dashboard showing four people: two at the home zone, one at a shop zone, and one away from any zone"/>
    Map dashboard showing a home zone, a shop zone, and the location of four people.
</p>

## What you will build

Your phone shares its location with Home Assistant, through the Home Assistant Companion app.
At the end, you see your location on the **Map** dashboard, and Home Assistant knows when you are at home.

In the [automation tutorial](/getting-started/automation/), your automations reacted to the time and the weather.
With presence detection, your automations can also react to where you are.

Along the way, you learn the following:

- How to share the location of your phone with Home Assistant.
- Where to find your phone and its location in Home Assistant.
- What the home {% term zone %} is.

## Prerequisites

- You have [installed Home Assistant](/installation/) and completed the [onboarding](/getting-started/onboarding/).
- You have a phone with Android 7 or later, or an iPhone with iOS 16.4 or later.
- To share your location when you are away from home, your phone needs an internet connection, and Home Assistant needs [remote access](/docs/configuration/remote/). For example, you can set up remote access with [Home Assistant Link](/link/).

## Step 1: Share the location of your phone

1. Install the Home Assistant Companion app on your phone.
   - For the steps, refer to [Getting started](https://companion.home-assistant.io/docs/getting_started/) in the Companion app documentation.
   - If you already installed the app, continue with the next step.
2. Open the app and sign in to Home Assistant with your own user account.
   - Home Assistant links the phone to your person, so it knows that the location of the phone is your location.
     For more information about users and people, refer to [People and users](/getting-started/concepts-terminology/#people-and-users).
3. When the app asks for location permission, select **Share my location**.
   - On Android 12 and later, the app also asks for the **Nearby devices** permission. Select **Allow**.
     The app needs this permission to share your location.
4. Allow location access all the time, so Home Assistant also gets your location when the app isn't open:
   - On iPhone, select **Allow While Using the App** first, and then **Allow always** when your phone asks again.
   - On Android 7 to 9, select **Allow**. This also allows location access when the app isn't open.
   - On Android 10, select **Allow all the time**.
   - On Android 11 and later, the first prompt doesn't offer **Allow all the time**. Allow access while using the app. Then, in the location permission of the app in the settings of your phone, select **Allow all the time**.

## Step 2: Find your phone and its location

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, and select **Mobile App**.
   - Result: The integration page opens, and lists your phone.
2. Select your phone.
   - Result: The device page opens. It shows the {% term entities %} of your phone.
     One of them is a {% term "device tracker" %}, which shows the location of your phone. To check if it is a device tracker entity, select the entity and then **Settings** {% icon "mdi:cog-outline" %}. The domain of the  {% term "entity ID" %} must be `device_tracker`.
3. To see where your phone is, open the **Map** dashboard.
   - Home Assistant created the **Map** dashboard during onboarding.
   - Result: A marker with your picture or your initials shows the location of your phone. Under **People**, you are listed as **Me**.
4. To see the details, select the marker.
   - Result: The details show your current state, for example **Home**, how long ago it changed, and your recent activity.

## Step 3: Check that Home Assistant knows you are home

A {% term zone %} is an area on the map.
Examples are your home, your office, and a shop.
During onboarding, Home Assistant created the home zone at the location of your home.
When your phone is in the home zone, Home Assistant knows that you are at home.

1. When you are at home, open the **Map** dashboard.
   - Result: Your marker is at the home zone, shown with the home icon.

You have set up presence detection with your phone.
To change the location or the size of your home zone, refer to [Zones](/integrations/zone/#about-the-home-zone).

## Next steps

- Set up presence detection for the other people in your home.
  Each person installs the Companion app, and signs in with their own user account.
  Home Assistant then links their phone to them.
  For people who don't have their own user account, or for devices that don't use the Companion app, refer to [Adding a device tracker to an existing person](/integrations/person/#adding-a-device-tracker-to-an-existing-person).
- Use a smartwatch with the Companion app.
  To share its location when you are away from home, the smartwatch needs its own mobile plan.
- Add more zones, like your office or your school, and use them in automations.
  For example, an automation can turn on the heating at home when you leave the office.
  For the steps, refer to [Adding a new zone or editing zones](/integrations/zone/#adding-a-new-zone-or-editing-zones).
- Create an automation that reacts to where you are.
  The automation editor works like in the [automation tutorial](/getting-started/automation/).
  For ideas, refer to the [zone automation examples](/integrations/zone/#zone-automation-examples).
- Detect presence without the app.
  If you have a [supported router](/integrations/category/presence_location/network_presence/), Home Assistant can check which phones are connected to your network.

{% include getting-started/next_step.html step="Join the Community" link="/getting-started/join-the-community/" %}
