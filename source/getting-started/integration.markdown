---
title: "Tutorial: Add your first integration"
description: "Add your first integration to Home Assistant. Choose from over a thousand brands, with most setups handled by the user interface."
---
In this tutorial, you add your first {% term integration %}. Integrations connect Home Assistant to your devices and services. Home Assistant works with devices and services from over a thousand brands, and you add most of them from the user interface in a few steps.

## What you will build

You add the **Workday** integration. It tells Home Assistant whether a day is a workday, a day off, or a holiday in your country. You don't need a smart device for it.

At the end, you have a Workday sensor that shows whether tomorrow is a workday. In the [next tutorial](/getting-started/automation/), you use this sensor in an automation.

Along the way, you learn the following:

- How to add an integration.
- Where to find the page of an integration, and the entities that it provides.
- How to rename a service, and the sensor that it provides.

## Prerequisites

- You have [installed Home Assistant](/installation/) and completed the [onboarding](/getting-started/onboarding/).

## Step 1: Add the Workday integration

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
   - Result: The **Integrations** page shows the integrations that you have. Home Assistant added some of them for you.
2. In the bottom-right corner, select **Add integration**.
   - Result: The **Add device or integration** dialog opens.
3. In the search field, enter `workday` and select **Workday**.
4. Under **Country**, select your country, then select **Submit**.
   - Workday uses the country to find your public holidays.
5. Check the options, then select **Submit**.
   - **Days to include** lists the days that you work, Monday to Friday. For example, if you don't work on Mondays, remove Monday.
   - Set **Offset** to `1`. The sensor then shows whether tomorrow is a workday. You need this for the automation tutorial.
   - To add the holidays of your region, open **Country settings** and select your region under **Subdivision of country**.
6. In the **Name and assign** dialog, select **Skip and finish**.
   - You can add Workday to an {% term area %} here, but you don't need to. Workday isn't tied to a room. If you select an area, the button changes to **Finish**.
   - Result: **Workday** is in the list on the **Integrations** page.

## Step 2: Find the Workday entities

Each integration has its own page. It lists the entries of the integration, and what each entry provides.

1. On the **Integrations** page, select **Workday**.
   - Result: The integration page opens. It lists your Workday entry, named after your country and region. For example, the entry is named **Workday Sensor US**, or **Workday Sensor US CA** if you selected a region.
2. On the entry, select **1 service**.
   - Result: The service page opens. It shows the following:
     - The two {% term entities %} of Workday. One is a binary sensor that shows whether tomorrow is a workday, and the other is a calendar.
     - The automations, scripts, and scenes that use the service.
     - The activity of the service, like changes and updates.

## Step 3: Rename the Workday service

1. On the service page, in the top-right corner, select **Edit settings** {% icon "mdi:pencil" %}.
2. In the **Name** field, enter `Workday`.
3. Select **Update**.
   - Result: The service is called **Workday**. The binary sensor uses the same name.

## Step 4: Check the Workday sensor

1. Under **Sensors**, select the binary sensor.
   - Result: The sensor shows **On** if tomorrow is a workday, and **Off** if it isn't.

You've added your first integration. You're now ready to use **Workday** in an automation.

## Next steps

- Use the Workday sensor in the [automation tutorial](/getting-started/automation/).
- Add Workday again for another country. For example, add it to know when your colleagues in another country have a holiday. On the Workday integration page, select **Add service** and follow the same steps as in [Step 1](#step-1-add-the-workday-integration). For more about adding an integration more than once, refer to [Adding another instance of an integration](/common-tasks/general/integrations/#adding-another-instance-of-an-integration).
- Add the devices that Home Assistant discovered. Examples are smart TVs, printers, or speakers. On the **Integrations** page, under **Discovered**, select **Add** on the device, then follow the steps on screen.
- Find other integrations in the **Add device or integration** dialog. To open it from a dashboard, select **Add to Home Assistant** {% icon "mdi:plus" %} > **Add device or integration**. On a narrow screen, such as a phone, select the three dots {% icon "mdi:dots-vertical" %} menu > **Add to Home Assistant** > **Add device or integration**. In the dialog, you can do the following:
  - Under **Add a device**, select **Discovered** to see the devices that Home Assistant found. If you use Zigbee, Z-Wave, or Matter, you also find buttons to add a device of that type.
  - Under **Browse**, you find all integrations by brand. To find them by category instead, select **Browse by: Brand** and select **Category**. The dialog remembers your choice in this browser.
  - To only show integrations that work without a cloud service, select **Connection: All** and select **Local**. To only show integrations that use a cloud service, select **Cloud**.
- Browse the [list of integrations](/integrations/).

{% include getting-started/next_step.html step="Automate Home Assistant" link="/getting-started/automation/" %}
