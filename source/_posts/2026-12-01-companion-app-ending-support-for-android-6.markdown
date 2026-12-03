---
layout: post
title: "Companion app: Ending support for Android 6.0"
description: "To keep building a stronger Companion app for Android, we’re ending support for Android 6.0. Read on for all the details."
date: 2026-12-01 00:00:00
date_formatted: "December 1, 2026"
author: Timothy Nibeaudeau
categories:
  - Announcements
og_image: /images/blog/2026-12-companion-app-ending-support-for-android-6/art.webp
---

<img src="/images/blog/2026-12-companion-app-ending-support-for-android-6/art.webp" alt="Companion app: Ending support for Android 6.0" style="border: 0;box-shadow: none;">

To build a better <a href="https://play.google.com/store/apps/details?id=io.homeassistant.companion.android" target="_blank" rel="noopener">Home Assistant Companion app</a> for everyone, we’re updating which Android versions the app supports. Openness is core to how we operate, so we want to be clear about what’s changing and what it means for users.<!--more-->

Starting with version 2026.11.2 of the Companion app, we will no longer support Android 6.0. The last supported version for Android 6.0 will be 2026.11.1.

Here’s everything you need to know.

## Why we’re making the change

Helping you use your device for the long run is a commitment we take seriously. You shouldn’t need a new phone or tablet just to keep using the Companion app. That’s why we try to support older Android versions for as long as we can. But every so often, the tools we build with change their requirements, and we have to change with them.

The Companion app is built on <a href="https://developer.android.com/jetpack" target="_blank" rel="noopener">Jetpack</a>, Google’s collection of core Android libraries. Google is raising the minimum requirement for many of those libraries from Android 6.0 (API 23, released in 2015) to Android 7.0 (API 24, released in 2016). We depend heavily on Jetpack libraries, and continuing to support Android 6.0 would mean having to use older versions of those libraries and missing out on the fixes, features, and security updates in newer versions. This is the same reason we [ended support for Android 5.0 and 5.1](/blog/2025/07/23/companion-app-for-android/) last year.

Using Android 7.0 as our minimum requirement means we can still reach 99.2% of active Android devices worldwide, according to Google’s device distribution data. Among the Companion app’s 1.6 million monthly active devices, approximately 650 (0.04%) run Android 6.0. Making this change allows us to keep the app up to date for the vast majority of our user base.

## What this means for you

Here’s an overview of what’s changing:

- The last Companion app update for Android 6.0 will be version 2026.11.1.
- From version 2026.11.2 onward, the minimum supported version will be Android 7.0.

This _doesn’t mean_ your Android 6.0 device will stop working. The Companion app will stay installed and continue functioning as usual – it simply won’t receive new updates.

The last compatible version (2026.11.1) will remain available on the Play Store and as <a href="https://github.com/home-assistant/android/releases/tag/2026.11.1" target="_blank" rel="noopener">APK files on GitHub</a>. The <a href="https://github.com/home-assistant/android" target="_blank" rel="noopener">source code</a> will also stay accessible on GitHub for anyone who wants to build the app themselves.

## Looking ahead

Changes like this ensure the Companion app stays fast and capable for everyone going forward. None of this work would be possible without your support, and we appreciate your understanding as we continue to evolve Home Assistant together. We look forward to what’s ahead.
