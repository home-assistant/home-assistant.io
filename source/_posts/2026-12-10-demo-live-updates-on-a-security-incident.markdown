---
layout: post
title: "Demo: live updates on a security incident"
description: "A demo of a live blog post, which is updated as an event develops. The updates in this post are sample content."
date: 2026-12-10 21:40:00
date_formatted: "December 10, 2026"
author: Darren Griffin
comments: false
categories:
  - Public-Service-Announcement
live: true
status: ongoing
---

Please update your Home Assistant to **2026.12.2** now to fix critical security vulnerabilities in orjson, a library Home Assistant uses to handle JSON.

{% note %}
This is a demo of a live blog post, made for a pull request preview. The updates below are sample content, written to show how the timeline looks. For the real announcement, read [Critical security update in Home Assistant 2026.12.2](/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/).
{% endnote %}

<!--more-->

There is no evidence the vulnerabilities were exploited in any Home Assistant instance. This post is where we share what we know as it develops.

{% live_update 2026-12-10T21:40:00Z title="Investigating" %}
We're aware of critical vulnerabilities disclosed today in **orjson**, a Python library Home Assistant uses to handle JSON. We're looking at how they affect Home Assistant and will post here as we learn more.
{% endlive_update %}

{% live_update 2026-12-11T00:01:00Z title="Fix released: update to 2026.12.2" %}
Home Assistant **2026.12.2** is out and fixes the vulnerabilities. Please update now:

1. Go to {% my updates title="**Settings** > **System** > **Updates**" %}.
2. Select **Home Assistant Core 2026.12.2**, then select **Update**.
{% endlive_update %}

{% live_update 2026-12-11T10:30:00Z title="How to check your version" %}
You can see which version you're running in **Settings** > **About**. If you use the command line, you can also run:

```bash
ha core info
```

Look for `version: 2026.12.2` or later.
{% endlive_update %}

{% live_update 2026-12-14T15:00:00Z title="Still monitoring" %}
We're continuing to monitor the situation. There is still no evidence the vulnerabilities were exploited in any Home Assistant instance. Thanks to everyone who has updated so quickly.
{% endlive_update %}
