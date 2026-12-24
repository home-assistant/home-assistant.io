---
description: Instructions on how to integrate your Dexcom CGM data into Home Assistant.
ha_release: 0.113
ha_domain: dexcom
---

The **Dexcom** {% term integration %} allows you to view your CGM data from [Dexcom](https://www.dexcom.com/) in Home Assistant.

## Prerequisites

You will need to set up the Dexcom Share feature in your Dexcom [G6](https://provider.dexcom.com/education-research/cgm-education-use/videos/setting-dexcom-share-and-follow) or [G7](https://www.dexcom.com/faqs/how-do-i-share-my-dexcom-g7-glucose-data-with-followers) app to use this integration. Enabling the Dexcom Share service requires setup of at least one follower. The integration will use the Dexcom user's credentials, not the follower's credentials. If you want to access a dependent's data, use the dependent's own credentials. Home Assistant cannot select a dependent profile when you sign in with a parent or manager account.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "Username, email address, or phone number. Format phone numbers with a `+`, your country code, then your phone number."
Region:
    description: "The Dexcom Share API endpoint, one of US, Outside of US, Japan."
{% endconfiguration_basic %}

## Troubleshooting

Validate your Dexcom account credentials by logging on to the Dexcom Account Management website for your region:

For users in the United States: [uam1.dexcom.com](uam1.dexcom.com).
For users outside of the United States: [uam2.dexcom.com](uam2.dexcom.com).
For users in Japan: [uam.dexcom.jp](uam.dexcom.jp).

## Sensor

If you have a sensor session running, and once you have enabled the Dexcom integration, you should see the following sensors:

- **Glucose value**
- **Glucose trend**
- **Glucose reading time**: the time Dexcom recorded the latest reading.

The **Glucose reading time** sensor shows when the latest reading was taken. For example, "3 minutes ago". Use it to check how recent the reading is. When your glucose level stays the same, the **Glucose value** sensor doesn't change, so its last-changed time doesn't tell you how old the reading is.

If Dexcom has no reading from the last 10 minutes, for example when the transmitter is out of range, the sensors show as unknown.

## Dexcom automation examples

Use your glucose readings to get help when you need it. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Turn on the kitchen lights when your blood sugar drops low overnight

Turn on the lights in the kitchen if your blood sugar drops below 65 at night.

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Dexcom YOUR_USERNAME Glucose value (`sensor.dexcom_YOUR_USERNAME_glucose_value`)
  - **Below**: `65`
- **Condition**: Time
  - **After**: `22:00`
  - **Before**: `06:00`
- **Action**: Turn on light
  - **Target**: Kitchen (`light.kitchen`)

{% details "YAML example for overnight low kitchen lights" %}

Replace `YOUR_USERNAME` with your Dexcom username, and `light.kitchen` with the entity ID of your light.

{% example %}
automation: |
  alias: "Overnight low kitchen lights"
  description: >
    Turn on the lights in the kitchen if my blood sugar drops low overnight
  triggers:
    - trigger: numeric_state
      entity_id: sensor.dexcom_YOUR_USERNAME_glucose_value
      below: 65
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.kitchen
{% endexample %}

{% enddetails %}
