---
layout: post
title: "WAGO joins Works with Home Assistant"
description: "Explore WAGO’s six new Matter devices joining the program: locally controlled relays and blind controls for greater flexibility in your smart home."
date: 2026-12-10 00:00:01
date_formatted: "December 10, 2026"
author: Miranda Bishop
comments: true
categories:
  - Works-with-Home-Assistant
og_image: /images/blog/2026-12-wago/art.webp
---

<img src="/images/blog/2026-12-wago/art.webp" alt="WAGO joins Works with Home Assistant" style="border: 0;box-shadow: none;">

Works with Home Assistant grows again with a brand new partner as we welcome <a href="https://www.wago.com/global/" target="_blank" rel="noopener">WAGO</a> to the program 🎉 The German electrical connection and automation specialist brings six Matter-based devices to our certified list – relays and blind controls, each with a Thread or Wi-Fi version, bringing even more choice and flexibility to your smart home setup.<!--more-->

## It was in the cards

Behind any switch or socket, you’ll find a bundle of wires and something holding them together. Traditionally that’s a screw, tightened down onto the bare wire. But screws are slow to install, and bound to come loose over time.

In 1950, over a game of cards in Berlin, brothers-in-law Heinrich Nagel and Friedrich Hohorst heard about a patent for a screwless connector that gripped the wire with a *spring* instead. Wasting no time, they bought the patent, and WAGO was founded the following year in Minden, Germany, where the family-owned business is still headquartered.

WAGO pioneered the CAGE CLAMP in 1977, a spring-clamp connection now standard across the industry. People know the company best for the lever-style connectors that followed: lift the lever to open it, drop in the wire, and close it to clamp. No tools needed, and nothing to come back and re-tighten.

While WAGO’s automation work to date has focused on commercial projects in offices and factories, this year the company brings that expertise into the home. “Home Automation” is the name of its smart home range: built for electricians and installers, but available for everyone. For our community, that means locally run hardware built to commercial standards, and made to reliably integrate into your Home Assistant setup.

## Wired for choice

All six WAGO devices joining the program use [Matter](/integrations/matter/), which for anyone new to the space, is an open connectivity standard developed by the <a href="https://csa-iot.org/" target="_blank" rel="noopener">Connectivity Standards Alliance</a>. It lets devices from different brands work together locally without ecosystem lock-in or cloud dependency.

Each of the three products comes in two versions: one for Wi-Fi, one for Thread. If you’re unfamiliar with it, Thread is a low-power mesh network where adding certain devices – like most of those from Wago – can help extend coverage and reliability. You’ll need a Thread border router to bring it into Home Assistant (if you don’t have one, check out the [Home Assistant Connect ZBT-2](/connect/zbt-2/) 😉)

We love to see WAGO building on open standards – every manufacturer that does so gives our community more say in how they set up their smart homes – which is exactly why the program exists.

<div class="alert">
<p>“The Home Assistant community shows what is possible when smart home technology is built around openness, choice, and the needs of users. These principles align strongly with our vision for WAGO Home Automation. By combining WAGO Home Modules with Matter over Thread and joining the Works with Home Assistant program, we are helping to make truly interoperable smart homes easier to realize.”</p>
<em style="text-align: right; display: block;">— Bennett Winkelmann, Product Line Manager Residential Automation at WAGO</em>
</div>

## Devices

Beyond smart home connectivity, electrical safety and reliability are essential. WAGO brings decades of experience in electrical connection technology to its Home Automation range. The modules are VDE-certified and developed in accordance with IEC 62443-4-1 cybersecurity processes, combining established electrical engineering standards with modern smart home technology.

The WAGO Home Relays and Home Blind Controls are compact and flush-mounted, so can tuck in behind switches, sockets, and blind controls. This means your lights, outlets, and shutters become things Home Assistant can control (and the wall switch carries on working, for anyone who’d rather just flick it).

<p class="img">
<img src="/images/blog/2026-12-wago/image2.webp" alt="The WAGO Home Relay: Little orange levers for a lot less hassle">
The WAGO Home Relay: Little orange levers for a lot less hassle
</p>

The Home Relay 16 A is designed to take heavier loads, including bigger appliances that a plug-in smart socket usually can’t handle (think tumble dryers, washing machines, and electric heaters). The Home Relay 6 A is for lighter loads, and has two independent channels so one device can control two things at once: for example two lighting circuits, or a bathroom fan and a light. And the Home Blind Control drives the motor both ways, so a roller shutter, blind, or awning can open and close on whatever schedule you choose – like closing against the afternoon sun, or opening at the crack of dawn.

Here’s the full list of WAGO devices joining the program:

{% include integrations/device_list.html brand="wago" exclude="2757-1107, 2757-1108" %}

Like every certified device in the program, WAGO’s relays and blind controls were rigorously tested in-house to ensure they meet our standards for local control, privacy, and sustainability. The company has also committed to providing long-term support for our community, along with ongoing firmware updates. And WAGO’s already walking the talk: the company acted quickly to add support for buttons, switches, and roller shutters in response to test feedback – the kind of active collaboration we’re always looking for in partners!

You can see the full range of local-first, open smart devices certified to the program by heading to our <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">certified device list</a>.

## With a bit of help from the pros

Smart home functionality doesn’t necessarily require a complete electrical renovation. All six WAGO Home Modules can be installed behind existing switches and sockets, provided the installation requirements are met. This allows homeowners to add smart control to existing electrical installations while continuing to use their familiar wall switches.

The devices use a simple push-in and lever design for a tool-free install, and the WAGO app creates the ability to set switch types and shutter travel times before anything goes into the wall. Those are advanced, installer-level settings rather than everyday controls, so they sit outside what our certification tests for – but handy to have all the same.

Some of those settings aren’t part of standard Matter, which is why WAGO created the WAGO app. However, during certification we’ve added all current configurations the WAGO devices support to Home Assistant, so as a Home Assistant user you don’t need the WAGO app to configure your devices.

## From little springs, big things grow

We’re delighted to have WAGO join the program, and can’t wait to see what you wire up with their range of devices. If you want to help more partners like WAGO come on board, a [Home Assistant Link](/link/) (formerly Home Assistant Cloud) subscription gives you secure, remote access to your smart home, and directly supports the <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> to expand our program.

The more brands that join, the more options you have to build your smart home exactly the way you like – with local control, privacy, and a heap of people at the ready if you need a helping hand 💪 Welcome to the community, WAGO!

## FAQs

Q: If I have a device that is not listed under Works with Home Assistant does this mean it’s not supported?

A: No! It just means that it hasn’t gone through a testing schedule with our team or doesn’t fit the requirements of the program. It might function perfectly well but be added to the testing schedule later down the road, or it might work under a different connectivity type that we don’t currently test under the program.

Q: OK, so what’s the point of the Works with program?

A: It highlights the devices we know work well with Home Assistant and the brands that make a long-term commitment to keeping support for these devices going. The certification agreement specifies that the devices must have the functionality you would expect within Home Assistant, operate locally without the need for cloud, and that they will continue to do so long-term.

Q: How were these devices tested?

A: All devices in this list were tested in a production setup using a Home Assistant Yellow Hub, the Home Assistant Connect ZBT-2 as the Thread border router, and our [certified Matter integration](/integrations/matter/). If you have another set-up that’s not a problem, but we test against these as they are the most effective way for our team to certify within our ecosystem.

Q: Will you be adding more WAGO devices to the program?

A: Why not! We’re thrilled to foster a close relationship with the team at WAGO to work together on any upcoming releases or add in further products that are not yet listed here.
