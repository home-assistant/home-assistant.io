---
layout: post
title: "2 million homes strong: State of the Open Home 2025"
description: "We celebrate the biggest moments of 2025, the community, and look forward to what’s next."
date: 2025-04-16 00:00:01
date_formatted: "April 16, 2025"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Paulus Schoutsen
comments: true
categories: 
  - Announcements
  - State-of-the-Open-Home
og_image: /images/blog/2025-04-SOTOH/art.jpg
---
<lite-youtube videoid="o4Vctz1_KYE" videotitle="State of the Open Home 2025"></lite-youtube>

{% note title="Update" %}
From Home Assistant 2026.11, HACS is built into Home Assistant as the [Marketplace](/integrations/marketplace/). This post describes HACS as it was at time of writing.
{% endnote %}

The State of the Open Home 2025 has wrapped, and a big thanks to everyone who tuned in to the live stream! If you missed it, please [check out the recording](https://www.youtube.com/live/o4Vctz1_KYE?si=U7oCoNE0TLsWoUX8&t=601), it's a slick production and definitely the best way to take it all in. For those who would rather read about all the updates and announcements, we've also got you covered with this blog.

It was an over 2-hour event, and if you need a shorter summary than this blog, here's my best attempt 😅:

<div class="alert">
<b>Summary:</b>
<ul>
  <li>Home Assistant doubled its user base to 2M households</li>
  <li>Open Home Foundation is now tax-exempt</li>
  <li>The Foundation has taken on 39 full-time project staff</li>
  <li>Espressif has donated to the Foundation</li>
  <li>Announced upcoming Works with Home Assistant partners</li>
  <li>24 May will be Home Assistant Community Day with many meetups</li>
  <li>Music Assistant and HACS are now Foundation projects</li>
  <li>The Community Survey had 8k respondents and interesting results</li>
  <li>Roadmap 2025 sets out plans for a new device database</li>
</ul>
</div>

For all the juicy details, keep reading!<!--more-->

## Open Home Foundation year one
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=U7oCoNE0TLsWoUX8&t=601">(00:10:10)</a></p>

State of the Open Home is our annual opportunity to share the latest developments, celebrate community achievements, and outline our vision for the future of the Open Home.

It was at last year's State of the Open Home that [we announced the Open Home Foundation](https://www.openhomefoundation.org/blog/announcing-the-open-home-foundation/). I donated Home Assistant to the Foundation, and others in the community followed suit by contributing vital projects that form the core of the Open Home ecosystem. That's also where we set out our mission: to fight for privacy (your data is yours), choice (no vendor lock-in), and sustainability (devices built to last).

The Foundation wasn't just paperwork---it took us from being "just" a bunch of (very big) open-source GitHub projects to being seen as serious industry players. We're now recognized as a peer, invited to speak at events like the [Connections summit at CES](https://www.youtube.com/watch?v=VMif_tYODNU), joining the [Z-Wave Alliance board](/blog/2024/09/24/we-are-joining-the-z-wave-alliance-board/), and even being named by [Fast Company as a top innovator](https://www.fastcompany.com/91269253/consumer-electronics-most-innovative-companies-2025)---all because we respect user data! People always knew that we were building cool things, but now they understand why we were doing it.
<p class="img"><lite-youtube videoid="q20H9qOX1Ss" videotitle="The fake promise of better Siri" videoStartAt="5750"></lite-youtube>Vergecast talking about realizing that Home Assistant is the real deal!</p>

## Powering the Open Home
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=la1eHQWR0R3IwO2f&t=1393">(00:23:13)</a></p>

There are now 56 people working full-time to support Open Home projects and the community that surrounds them. These are some of the biggest open source projects in the world, including Home Assistant, ESPHome, Z-Wave JS, Zigpy, Open Home Matter Server, our voice technology, apps, and more. Many of the founders of these Open Home projects now work for the Open Home Foundation, turning their part-time passions into full-time careers - our in-house expertise is truly industry-leading. Supporting all this work requires a steady stream of income.

<p class="img"><img src='/images/blog/2025-04-SOTOH/ohf-structure.jpg' alt="how we fund our projects"/></p>

Nabu Casa existed before the Open Home Foundation, and during State of the Open Home 2025, [Ben Bangert](https://github.com/bbangert), Nabu Casa's co-founder and CTO, explained why and how it was set up,

<div class="alert">Our approach at Nabu Casa has always been about sustainable growth. By avoiding the startup model, we can ensure we are under no pressure to compromise on our mission and values. It has driven our ability to hire and expand the company without taking on outside interests that would have goals that don't align with ours.</div>

Nabu Casa builds and maintains the products that make Home Assistant easier to use, like [Home Assistant Link](/cloud/) (formerly known as Home Assistant Cloud) and [hardware](https://www.nabucasa.com/). A big chunk of its profit continues to go to projects like Home Assistant, but now it does so via the Open Home Foundation. The Open Home Foundation builds on Nabu Casa's original intent of removing outside pressures from the projects it funds, allowing them never to be bought or ruined by commercial meddling.

## Foundation upgrades

In the year since launching the Foundation, more steps have been taken to protect the Open Home. We chose Switzerland to base the Foundation as it provided the best protection for these projects. We recently transitioned from a Swiss Verein to [a more protective Stiftung](https://newsletter.openhomefoundation.org/we-are-number-one/#:~:text=Important%20changes%20to%20the%20Open%20Home%20Foundation). We also achieved tax-exempt status, meaning your support can go even further. Where previously, all 56 employees worked for Nabu Casa, now all employees who work directly on Foundation projects work for the Foundation, further enhancing the independence of Foundation projects.

<p class="img"><img src='/images/blog/2025-04-SOTOH/ohf-growth.jpg' alt="Employees move from Nabu Casa to the Foundation"/>The Open Home Foundation is growing</p>

A big shout-out to [Pascal](https://github.com/pvizeli)! He was instrumental in starting the Foundation and has spent the last year fine-tuning its operation.

## Donations and Partnerships
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=nnxO8H4GTtYRuMEL&t=1598">(00:26:38)</a></p>

This year, we received several high-profile donations, and at the State of the Open Home, we announced another considerable donation: [Espressif](https://www.espressif.com/) has donated $25,000 to the Foundation! Espressif designs many of the chips that power ESPHome. They are supporting Open Home software development to help drive the DIY sensor and controller revolution forward.

<p class="img"><img src='/images/blog/2025-04-SOTOH/ohf-supporters.jpg' alt="Commercial Partner: Nabu Casa. Donors: DuckDuckGo, Espressif. Supporters: Cloudflare, Ghost, GitHub, Lokalise, Netlify, Sentry."/>More than donations, we have projects that provide amazing in-kind support</p>

Late last year, we received [$25,000 from DuckDuckGo](https://newsletter.openhomefoundation.org/the-era-of-open-voice/#:~:text=DuckDuckGo%20donates%20to%20the%20Open%20Home%20Foundation) for being part of a better Internet ecosystem. These two sizeable donations make a meaningful impact on our work, and we are incredibly grateful for the support of these two organizations that believe in our mission. We also always try to support the projects that we believe are vital to our work and the broader Open Home ecosystem. That is why this year we started recurring donations to [Buildroot](https://buildroot.org/sponsors.html), [Alpine](https://opencollective.com/alpinelinux), and [aiohttp](https://opencollective.com/aio-libs).

As we said previously, we want sustainable funding, and small intermittent donations don't allow us to effectively financially plan. [Home Assistant Link subscriptions](https://www.nabucasa.com/) remain the best way for individuals to support us financially.

## New Open Home Foundation projects
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=6LVwbMVNkipqRcma&t=1903">(00:31:34)</a></p>

<p class="img"><img src='/images/blog/2025-04-SOTOH/hacs-ma.jpg' alt="Music Assistant and HACS become OHF projects"/></p>

The Open Home Foundation owns and governs over 240 open standards, drivers, and libraries that support the realization of the Open Home, and it's time to add a couple more.

[Marcel van der Veldt](https://github.com/marcelveldt) joined the live stream to announce that he has donated [Music Assistant](https://www.music-assistant.io/) to the Open Home Foundation! Music Assistant has always been deeply entwined with multiple Open Home projects, and we're excited to see how this extra support will allow more people to take back control of their music, on their players. If you want some interesting insight into Music Assistant, my [interview with Marcel](https://www.youtube.com/live/o4Vctz1_KYE?si=6LVwbMVNkipqRcma&t=1903) during the event is a must-watch.

And there was more! The [Home Assistant Community Store (HACS)](https://www.hacs.xyz/), created by [Joakim Sørensen](https://github.com/ludeeus), has also been donated to the Open Home Foundation! HACS is an amazing tool for the community, giving more choice to Home Assistant users and serving as a great starting point for your development journey. These projects are such a fantastic fit for the Foundation---I wouldn't be surprised if you already thought they were part of it.

## Community
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=Kxw6dH5h6p8QLdKb&t=2940">(00:49:00)</a></p>

When asked at a recent event "What is my North Star?", my answer came quickly, it is the "Community". Nothing we do would be possible without our contributions, and supporters. Meeting community members during my travels is one of the best parts of this job.

[Franck Nijhof](https://github.com/frenck), Home Assistant Lead at the Open Home Foundation, took the stage to celebrate the incredible community. He shared some of the biggest community highlights of the year, including becoming the most active open source project on GitHub (21,000+ unique contributors in 2024!) and winning the most welcoming open-source project award. He emphasized that this success belongs to the entire community, which extends far beyond developers, as there are so many ways to contribute including being a translator, designer, tester, forum helper, or content creator.

Our community is doing amazing things with Home Assistant,

<p class="img"><img src='/images/blog/2025-04-SOTOH/runar.jpg' alt="Rúnar Björn Herrera using Home Assistant in his home"/>Check out how Rúnar Björn Herrera is <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=D57cJ7Moy2nd5g-z&t=3788">making his home more accessible</a> and sharing his expertise with the community. <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=D57cJ7Moy2nd5g-z&t=3788">(01:03:08)</a></p>

One big announcement Franck made was that this year we went from 1 million to over 2 million active installations in 2024! The key to harnessing this community power, Franck explained, is actively listening and building with users, not just for them, but with them. Initiatives like the ["Month of What The Heck?!"](/blog/2024/11/30/the-month-of-what-the-heck/) and adapting plans based on feedback (like with backups) demonstrate this commitment to iterating together, even when initial ideas need adjustment.

<p class="img"><img src='/images/blog/2025-04-SOTOH/HA-community-day.jpg' alt="Home Assistant Community Day will be on May 24th 2025"/></p>

Looking ahead, the goal is to deepen this collaboration by developing "fully in the open" across all disciplines, fostering a collective intelligence. To further strengthen these connections, Franck announced the first official **Home Assistant Community Day on May 24th, 2025** 🎉, encouraging users worldwide to organize and attend local meetups.

## Research
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=W-QRbgOtwuIwddlX&t=4083">(01:08:03)</a></p>

We want the Foundation projects to serve our community, and that's why we've put a bigger focus on research. [Annika Schulz](https://github.com/anakinsbrna) is our UX Researcher, and at this year's State of the Open Home, she gave us a fantastic overview of the privacy-respecting research we're conducting and the invaluable insights it is bringing.

<p class="img"><img src='/images/blog/2025-04-SOTOH/ohf-survey.jpg' alt="Home Assistant Community Day will be on May 24th 2025"/>You love choice! but we're still learning what privacy and sustainability mean to you.</p>

Our 2024 Community Survey was a huge success, with over 8,600 responses! We learned so much about who uses Home Assistant. For instance, a big majority of the people who answered the survey are tech-curious, have been using HA for 3+ years, live in households of 2.8 people on average, and have somewhere between 11-100 devices 😎 ([watch the whole segment](https://www.youtube.com/live/o4Vctz1_KYE?si=W-QRbgOtwuIwddlX&t=4083), there are so many interesting results!). We also delved into their motivations and how deeply our values of Choice and Privacy resonate, even if the practical implementation of privacy remains a challenge for many. Annika's key message -- "User research helps remind us... We are not the users." -- we need to challenge our assumptions and personal biases.

## Works with Home Assistant
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=EeNgbeu5_8eiYsfR&t=5053">(01:24:13)</a></p>

<p class="img"><img src='/images/blog/2025-04-SOTOH/wwha.jpg' alt="Miranda and Paulus talking about Works with Home Assistant"/></p>

With choice playing such a big part in why our community uses Open Home projects, it's crucial to ensure users can find great devices that align with our values. [Miranda Bishop](https://github.com/miranda-gb), our Partnership Manager, joined me to discuss the "Works with Home Assistant" program. Explaining it isn't about exclusion but about *highlighting* manufacturers committed to local control. They also sign an agreement to provide long-term support and be a positive force in the community.

We had a couple of our existing partners send us messages about joining the program, and thanks for the warm words. Also teased during the live stream were new partners close to formally joining the program, including [Reolink](https://reolink.com/), [Eve](https://www.evehome.com/en), and [Shelly](https://www.shelly.com/) (but more details on those soon). Miranda stressed that the program isn't "pay us money and you can have the badge"; it's about shared ethics of privacy, choice, and sustainability. The goal remains: within 3 years, to offer certified choices for every device type, everywhere, at all budgets. Your feedback helps drive this -- keep telling manufacturers you want local control and point them to the [Works with Home Assistant program](https://works-with.home-assistant.io/), as we're here to help.

<p class="img"><img src='/images/blog/2025-04-SOTOH/mob-museum.jpg' alt="Video showing the Mob Museum in Las Vegas using Shelly and Home Assistant"/>Shelly with Home Assistant helps <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=vv6v0F-Pzv-46iMQ&t=6897">automate Las Vegas' Mob Museum</a>, including its moonshine production! <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=vv6v0F-Pzv-46iMQ&t=6897">(01:54:00)</a></p>

## Voice & AI
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=EskXSERmtLVlyAUg&t=5765">(01:36:05)</a></p>

[Mike Hansen](https://github.com/synesthesiam/), our "Voice Guy," was the next to take the stage. In case you missed it, this year we launched our first voice hardware device, Home Assistant Voice Preview Edition, which pairs incredibly with all the voice software we've been developing. To put it mildly, it's been a pretty big hit! Mike explained how we built it to help push forward open source voice development, and it's very much succeeding. Before Voice Preview Edition there wasn't an Icelandic-speaking voice assistant, this is now being developed---all without a single person at the Foundation speaking this language.

<p class="img"><img src='/images/blog/2025-04-SOTOH/voice-ai.jpg' alt="JLo's voice AI setup"/>
<a href="https://github.com/jlpouffier">@Jlo's</a> <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=VLjKXJoGuSXZmsRd&t=6157">AI-powered home in action (01:42:37)</a></p>

Mike touched on future plans for more conversational interactions and enhanced integration with Music Assistant. He also addressed AI, explaining how we see Home Assistant as the perfect private playground for users to experiment with AI technologies locally, focusing on utility, not monetization, unlike the big players. A landline phone on set even rang during the segment with an AI-powered notification from *my own* Home Assistant---apologies, it predates silent mode ☎️.

## Living Our Values
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=dWjKOI0s8ZE5JV5T&t=7025">(01:57:05)</a></p>

<p class="img"><img src='/images/blog/2025-04-SOTOH/values.jpg' alt="Paulus, Annika, Franck, and Madelena speaking about values"/></p>

We wrapped up with a discussion focused on our values with Annika Schulz, Franck Nijhof, and Madelena Mak. We touched on user privacy concerns Annika uncovered, the diverse ways Franck sees 'choice' manifesting (beyond just protocols, including local APIs), and how sustainability, as Madelena explained, connects to durability, energy management, and the right to repair.

Finally, together with [Madelena Mak](https://github.com/madelena), we looked back at our 2024 [roadmap](/blog/2024/06/12/roadmap-introduction/) -- I'm proud we delivered on nearly everything we set out to do, including top community requests. This builds trust. We gave a [glimpse into our 2025 Roadmap](https://www.youtube.com/live/o4Vctz1_KYE?si=zc_AKoWOKtx4zIB1&t=7855) ([02:16:51](https://www.youtube.com/live/o4Vctz1_KYE?si=H1jmjDisJ4tckLak&t=8211)), including a new focus on harnessing our collective intelligence. This will be driven by a new information architecture that gives context to devices via a device database (expect a detailed post on Roadmap 2025 soon!).

## Wrapping Up

<p class="img"><img src='/images/blog/2025-04-SOTOH/closing.jpg' alt="Paulus, Franck, and Madelena celebrate the shows finale"/></p>

The live Q&A session at the end was, as always, a highlight, [tackling great questions from the audience](https://www.youtube.com/live/o4Vctz1_KYE?si=WeI5OUe9lLdcZcii&t=9258).

It was an energizing day, reaffirming my belief in our mission and the incredible power of this community. We're building something unique and important together. Thank you to everyone who watched, participated, and continuously supports the Open Home. Your belief in this project makes it all possible.

And, of course, a huge thank you to all our [Home Assistant Link subscribers](/cloud/). Your financial support is the bedrock that allows the Open Home Foundation to thrive and continue driving innovation in the private, open smart home.
