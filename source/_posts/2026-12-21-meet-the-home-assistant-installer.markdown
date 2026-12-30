---
layout: post
title: "Meet the Home Assistant Installer"
description: "Meet the Home Assistant Installer: one free desktop app for Windows, macOS, and Linux that gets Home Assistant OS onto your hardware in a few clicks."
date: 2026-12-21 00:00:01
date_formatted: "December 21, 2026"
author: Franck Nijhof
comments: true
categories:
  - Announcements
og_image: /images/blog/2026-12-home-assistant-installer/hero.webp
---

<img src="/images/blog/2026-12-home-assistant-installer/hero.webp" alt="Meet the Home Assistant Installer" style="border: 0;box-shadow: none;">

**TL;DR:** Today we’re releasing the Home Assistant Installer: a free, open source app for Windows, macOS, and Linux that installs Home Assistant on your own hardware – a Raspberry Pi, mini PC, Proxmox server, or virtual machine on your Mac. Pick what you have, start the install, and it guides you all the way to your first login. [Download it here](/installer/).

Building a smart home with Home Assistant is rewarding and fun, but if you already run it, you’ll probably remember that the very first step was the hardest one 😅

Before you could automate a single light, you had to learn words like “image,” “flashing,” and “DHCP lease.” You needed the right download, a separate flashing tool, and a screwdriver if you were on a mini PC, before hunting through your router to find your new device. And even after all that, the first time you turned it on, you still had to wait 20 minutes for Home Assistant to get ready.

For anyone who didn’t want to deal with all that, the only real alternative was going plug-and-play with a preinstalled [Home Assistant Green](/green) (still the easiest way for absolute beginners to start).

Now there’s another choice. Say hi to the **Home Assistant Installer**! 👋 Tell it what you want to run Home Assistant on, and it handles the rest.

<img src="/images/blog/2026-12-home-assistant-installer/image3.webp" alt="A screenshot of the Home Assistant Installer welcome screen, with a Let’s go button to get started." style="border: 0;box-shadow: none;">

*Don’t want to read about it? [Download the Home Assistant Installer](/installer/) and give it a spin.*

<!--more-->

## Table of contents

- [Table of contents](#table-of-contents)
- [Why the first step matters](#why-the-first-step-matters)
- [From a couch prototype to 1.0](#from-a-couch-prototype-to-10)
- [Meet the Home Assistant Installer](#meet-the-home-assistant-installer)
  - [Raspberry Pi and other boards](#raspberry-pi-and-other-boards)
  - [Mini PCs](#mini-pcs)
  - [Proxmox](#proxmox)
  - [Test drive on your Mac](#test-drive-on-your-mac)
  - [Or skip installing altogether](#or-skip-installing-altogether)
- [Get it for your computer](#get-it-for-your-computer)
- [This holiday season, be the one who installs it](#this-holiday-season-be-the-one-who-installs-it)
- [What’s next](#whats-next)
- [A smooth start for everyone](#a-smooth-start-for-everyone)

## Why the first step matters

Every day, new people discover Home Assistant. Many of them aren’t developers or sysadmins. That’s why we’ve been working so hard to make Home Assistant usable for everyone, technical or not. But all that work only helps if newcomers make it through the very first step. And for too many people, that’s exactly where it goes wrong.

If someone’s learning curve starts with unscrewing a mini PC to get its drive into a USB enclosure, Home Assistant has lost 10 points before anyone’s even begun. One more hurdle after that, and a lot of people give up. Which is a shame, because this is a really fun hobby.

The more people who can get started, the more homes become private, local, and truly owned by the people living in them. That’s why making Home Assistant more approachable has been one of our big themes this year. The Home Assistant Installer is the cherry on top 🍒

## From a couch prototype to 1.0

Back in 2020, I loved how easy Raspberry Pi made it to install their own operating system: download one app, pick your board, pick the software, flash, done. I thought: we should have that too. So I built a prototype for Home Assistant, based on a fork of the Raspberry Pi Imager. It worked, but it never made it onto the agenda.

![The Home Assistant Imager prototype window, with three buttons: target device, SD/eMMC destination, and Create.](/images/blog/2026-12-home-assistant-installer/image4.webp)

*The Home Assistant Imager prototype, May 2020.*

Fast forward to Christmas Eve 2025, on the couch with my laptop, when I picked up the idea again, this time with the help of AI. Yes, we used AI to build this. During those holidays it helped me build a working prototype that went a step further than just flashing an SD card. That got me wondering how much more of the setup such an installer could take off your hands.

Quite a lot, it turned out. Getting from a holiday prototype to something you can trust with your very first install took a lot of people, though. The backend team, our designers, the OS team, the product team, and everyone who joined the alpha and the community beta on Discord. Thank you all! ❤️

## Meet the Home Assistant Installer

It’s the official way to install Home Assistant on your own hardware, built and maintained by the same people who build Home Assistant itself. So it stays up to date with every new board and release.

Open it, and it speaks your language and shows any Home Assistant already running on your network. You don’t have to trawl through your router for an IP address anymore. Select **Let’s go**, and choose what you want to install Home Assistant on.

<img src="/images/blog/2026-12-home-assistant-installer/image1.webp" alt="The Installer asking what you’d like to install on, with six choices: Home Assistant hardware, Raspberry Pi and other boards, mini PC or other computer, Proxmox server, virtual machine, and other options." style="border: 0;box-shadow: none;">

Wherever you install, the Installer:

- Picks the right download automatically for your hardware, so you don’t need to know which one you need.
- Writes Home Assistant OS with Home Assistant already included, eliminating the 20-minute “preparing” wait.
- Watches your network until your new Home Assistant comes online, and takes you straight to onboarding.

And while it works, you’ll have some company. Keep an eye on the little character on the left 👀

<img src="/images/blog/2026-12-home-assistant-installer/image6.webp" alt="The Installer writing Home Assistant to a drive, at step 3 of 5, with a progress bar at 41 percent, less than a minute remaining, and a house-shaped character watching." style="border: 0;box-shadow: none;">

### Raspberry Pi and other boards

Pick your board (Raspberry Pi, ODROID, and more), select your SD card, and hit install. If you want to use Wi-Fi, you can enter your network details right there – although I’d still recommend a cable. The Installer tells you when to move the card over, then waits for your board to come online.

<img src="/images/blog/2026-12-home-assistant-installer/image5.webp" alt="The Installer’s “Almost there!” screen, confirming Home Assistant OS has been written to the storage device, with two next steps: insert the storage into the Raspberry Pi 5, then connect Ethernet and power. A house-shaped character smiles alongside." style="border: 0;box-shadow: none;">

### Mini PCs

A lot of you love giving an old mini PC, a thin client, or an unused laptop a second life. Every device that ends up running a home, instead of lurking in a drawer or ending up in a landfill, is less e-waste. Reviving an older device used to mean taking it apart; now the Installer removes this step by letting you install it directly onto a USB stick. Plug it into your mini PC, turn it on to launch the Installer, and follow the steps on screen.

No screwdriver, no enclosure, and once the USB stick is inserted into your mini PC, it doesn’t even need an internet connection. And it will keep the language from the device it was created on: insert the created USB stick on a computer set to German, and the Installer on the mini PC will be in German too. Prefer the old way? You can still write directly to a drive, or create an ISO if you have a use for those.

<img src="/images/blog/2026-12-home-assistant-installer/image8.webp" alt="The Installer showing three ways to install on a mini PC: create a USB installer (recommended), write the mini PC’s drive directly, or save an ISO file." style="border: 0;box-shadow: none;">

### Proxmox

Connect to your Proxmox server from the app and pick the node, storage, network, how many cores, and how much memory to give it. The Installer creates the virtual machine, uploads Home Assistant, starts it, and tells you where to find it. You don’t need helper scripts, or to copy any commands without knowing what they do.

<img src="/images/blog/2026-12-home-assistant-installer/image9.webp" alt="The Installer’s Configure VM step for a Proxmox server, with fields for storage, network bridge, VM ID, CPU cores, memory, and disk size." style="border: 0;box-shadow: none;">

### Test drive on your Mac

If you’re curious but not ready to buy hardware, the Installer can set up Home Assistant in a UTM virtual machine on a Mac with Apple silicon in minutes. It’s a great way to find out if Home Assistant is for you. I also use it almost every day for quick test instances. For your actual smart home, though, we still recommend dedicated hardware that’s always on, like a Home Assistant Green, Raspberry Pi, or mini PC.

<img src="/images/blog/2026-12-home-assistant-installer/image7.webp" alt="The Installer’s “You’re all set!” screen after setting up Home Assistant in UTM on a Mac, with next steps for opening it in a browser and creating an account, and a QR code for the Home Assistant Companion app." style="border: 0;box-shadow: none;">

### Or skip installing altogether

Like I said above, if you’d like to skip the install altogether, the easiest start is still to use a [Home Assistant Green](/green). It comes with Home Assistant already on it: plug in, and you’re ready to go. It’s made by one of Open Home Foundation’s commercial partners <a href="https://nabucasa.com" target="_blank" rel="noopener">Nabu Casa</a>, which means buying one supports the development of Home Assistant.

![The Home Assistant Green, a small box with a frosted see-through cover.](/images/blog/2026-12-home-assistant-installer/image2.webp)

And if you ever need or want to reinstall a Home Assistant Green, Yellow, or even a Blue you already own, the Home Assistant Installer helps you do that too.

## Get it for your computer

The Installer is available for:

- macOS 14.5 or newer, one app for both Apple silicon and Intel Macs.
- Windows 10 or 11 (x64).
- Linux on 64-bit Intel or AMD computers, with packages for Ubuntu, Debian, and Fedora, plus a portable version that runs on most other distributions.

[Download it here.](/installer/) Once installed, it keeps itself up to date.

Already running Home Assistant? Keep in mind the Installer only sets up a fresh Home Assistant OS installation. It won’t update or migrate an existing setup, and it doesn’t cover running Home Assistant in a container.

As for privacy, the Installer doesn’t send error reports or diagnostics anywhere, and there’s no account required. It only goes online for what it needs: downloading Home Assistant, talking to your Proxmox server, finding your new Home Assistant, and checking for its own updates.

## This holiday season, be the one who installs it

The holidays are coming 🎄 Chances are, you’ll be visiting someone who’s curious about that smart home thing you keep talking about. Maybe they even have an old laptop or mini PC collecting dust somewhere.

So why not arrive prepared? Load up a USB installer stick, bring it along, and help them take their first step. Their first experience with Home Assistant will be a lot smoother than yours probably was.

## What’s next

This is version 1.0, not the finish line. It won’t be perfect. Some of you will hit a board or a setup we never thought of. When you do, let us know via our <a href="https://github.com/orgs/home-assistant/discussions" target="_blank" rel="noopener">feature requests page</a>; that’s how it gets better.

The Installer is open source under the Apache 2.0 license. Find the code on <a href="https://github.com/home-assistant/installer" target="_blank" rel="noopener">GitHub</a>, and if you run into anything, open an issue. We’d love to hear from you.

## A smooth start for everyone

At the Open Home Foundation, we believe your home should be private, local, and yours. But that idea only reaches people who can actually get started. Every person who makes it through that first step smoothly is one more home that truly belongs to its owner, and one more person joining this community. That’s the whole point.

Give it a go, and if you know someone who keeps putting off trying Home Assistant, send it their way 🚀

Enjoy, and happy holidays!

../Frenck
