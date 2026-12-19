---
description: Instructions on how to integrate Alexa Devices into Home Assistant.
ha_release: '2025.6'
ha_domain: alexa_devices
---

The **Alexa Devices** {% term integration %} lets you control Alexa-enabled devices connected to your Amazon account.

The integration provides information on connected devices and enables control of the main features.

## Supported devices

There is support for the following device families within Home Assistant:

- **Amazon Echo Auto**
- **Amazon Echo Dot**
- **Amazon Echo Flex**
- **Amazon Echo Glow**
- **Amazon Echo Plus**
- **Amazon Echo Show**
- **Amazon Fire TV Stick**
- **Amazon Fire Tablet**
- **Amazon Air Quality Monitor**
- **Amazon Smart Plug**
- **Amazon Smart Thermostat**
- **Third-party devices** with built-in Alexa capabilities.

{% warning %}

This integration requires multi-factor authentication using an authentication app (such as Microsoft Authenticator, for example). To enable MFA, in your Amazon account settings select **Login & Security** > **2-step verification** > **Backup methods** > **Add new app**. See [Amazon's documentation](https://www.amazon.com/gp/help/customer/display.html?nodeId=G9MX9LXNWXFKMJYU) for more information.

You must ensure the authenticator app is set up as your preferred method for 2FA.

{% endwarning %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
  username:
    description: The email address of your Amazon account.
  password:
    description: The password of your Amazon account.
  otp:
    description: One-time password via Authenticator App.
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## Notifications

This integration creates **Speak** and **Announce** notify entities for devices that support them. To make a device say something, use the generic [`notify.send_message`](/integrations/notify/) action and target one of these entities.

The **Speak** entity reads your message out loud on the device. The **Announce** entity plays the Alexa notification chime first and then reads your message.

To send a message, target one of these notify entities and set the **Message** field to the text you want the device to say.

{% tip %}
When sending notifications to multiple devices, you may experience delays due to rate limiting by Amazon. You can avoid this by sending notifications to speaker groups created in Alexa.
{% endtip %}

{% details "Advanced message markup" %}

Amazon provide markup to control not only what is said but how it is said and to add additional option such as pausing and playing certain audio clips. Details of this are covered in [Amazon's documentation](https://developer.amazon.com/en-US/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html) where there are lots of examples (just pass everything between the `<speak>` and `</speak>` elements into the `message` parameter of the action).

Audio files must meet certain criteria on size, bit and sample rates and must be served over HTTPS (see [documentation](https://developer.amazon.com/en-US/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html#audio) for full details).  These restrictions make them fine for text and sound effects but you will not be able to play music this way.

Amazon provide a set of [sounds you can use](https://developer.amazon.com/en-US/docs/alexa/custom-skills/ask-soundlibrary.html) which contains the markup you will need for that clip.

For example:

```yaml
action: notify.send_message
data:
  message: >
    Hello, lets have some examples.
    <amazon:emotion name="excited" intensity="medium"> This is me being mildly excited! </amazon:emotion>
    The farmer's dog was called <say-as interpret-as='spell-out'>bingo</say-as>.
    <prosody pitch='high'> I can sing high </prosody> <prosody pitch='low'> and I can sing low </prosody>
target:
  entity_id: notify.study_dot_speak
```

```yaml
action: notify.send_message
data:
  message: >
    Stop! <break time='3s'/> Hammer Time. Watch out
    <audio src="soundbank://soundlibrary/scifi/amzn_sfx_scifi_laser_gun_battle_01"/>
    Shields up! <audio src="soundbank://soundlibrary/scifi/amzn_sfx_scifi_shields_up_01" />
    <amazon:effect name="whispered">
      <prosody rate="x-slow"><prosody volume="loud">Enough now</prosody></prosody>
    </amazon:effect>
target:
  entity_id: notify.study_dot_speak
```

{% enddetails %}

## Sensors

The integration creates sensor entities when the connected device exposes that information. Not every device supports every sensor.

### Alarm, timer, and reminder sensors

All Alexa-enabled devices have timestamp sensors that show the next scheduled alarm, timer, and reminder along with their labels. These sensors will show as unavailable if there is no next scheduled event.

### Environmental and device sensors

- **Temperature**
- **Illuminance**
- **Wi-Fi and Bluetooth connectivity**

#### Air Quality Monitor sensors

- **Particulate Matter** - 10 μm & 2.5 μm
- **Carbon Monoxide**
- **Volatile Organic Compounds Index**
- **Air Quality Index**

## Supported functionality

In addition to sensors, you can use the following entities:

- **Button** - Execute Alexa routines, restart the device
- **Climate** - Amazon Smart Thermostat HVAC mode (heat, cool, heat/cool, and off), target temperature, target temperature range in heat/cool mode, and fan mode (on, auto, and circulate)
- **Light** - Echo Glow on/off, brightness, color, and light modes such as **Campfire** or **Disco** as effects
- **Media Player** - Play audio/video from several sources
- **Notify** - Speak and Announce notifications
- **Number** - Brightness controls on Amazon Smart Thermostat
- **Select** - Select Drop In status
- **Switch** - Do not disturb, Amazon Smart Plug, AQM LED
- **To-do list** - Shopping, to-do, and custom lists.

## Creating a "Last Called" sensor

The integration exposes an event entity for each Alexa device that records voice interactions. Each voice interaction updates the corresponding event entity with details such as the recognized intent, the spoken command, and Alexa's reply. When Alexa's Voice ID recognizes the speaker, the event also includes the person's first name and type (for example, `ADULT` or `CHILD`). The following state-based template sensor tracks the Alexa device that most recently received a voice command and exposes related entities and attributes for use in automations. For an automation that uses it, see [Reply on the last Alexa device used](#automation-reply-on-the-last-alexa-device-used).

{% details "Template sensor" %}

```yaml
# Example state-based configuration.yaml entry
template:
  - sensor:
    - name: Alexa Devices Last Called
      unique_id: alexa_devices_last_called
      state: >
        {% set timestamps =
          integration_entities('alexa_devices')
            | select('match', '^event\.')
            | select('has_value')
            | map('states')
            | list
        %}
        {{ (timestamps | sort | last) if timestamps else none }}
      attributes:
        event_entity: >
          {{
            integration_entities('alexa_devices')
              | select('match', '^event\.')
              | select('has_value')
              | select('is_state', this.state)
              | first
              | default(none)
          }}
      
        voice_command: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'voice_command')
            if event_entity else none
          }}
      
        voice_reply: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'voice_reply')
            if event_entity else none
          }}
      
        person_first_name: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'person_first_name')
            if event_entity else none
          }}
      
        person_type: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'person_type')
            if event_entity else none
          }}
      
        notify_announce: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^notify\..*_announce$')
              | first
              | default(none)
            if dev else none
          }}
      
        notify_speak: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^notify\..*_speak$')
              | first
              | default(none)
            if dev else none
          }}
      
        media_player: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^media_player\.')
              | first
              | default(none)
            if dev else none
          }}
      
        serial_number: >-
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {% set identifiers = device_attr(dev, 'identifiers') if dev else none %}
          {{
            (identifiers | default([], true) | list | first | default([]) | last)
            | default(none)
          }}
      
        device_id: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{ device_id(event_entity) if event_entity else none }}
```
{% enddetails %}

This sensor automatically tracks all Alexa devices in the integration and does not require any changes when devices are added, removed, or renamed.

### Attributes

The sensor exposes `media_player`, `notify_speak`, `notify_announce`, `voice_command`, `voice_reply`, `person_first_name`, `person_type`, and device metadata `device_id`, `serial_number`, and `event_entity` as attributes for use in automations. The `person_first_name` and `person_type` attributes are only populated when Alexa's Voice ID recognizes the speaker.

## Alexa Devices automation examples

Use your Echo devices to greet you or to announce what happens at home. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Send an announcement when you arrive home

Announce a welcome message on your Echo device when you arrive home.

- **Trigger**: State changed
  - **Entity**: Simone (`person.simone`)
  - **To**: Home
- **Action**: Send a notification message
  - **Target**: Echo Dot living room announce (`notify.echo_dot_living_room_announce`)
  - **Message**: Welcome home, Simone

{% details "YAML example for an arrival announcement" %}

Replace the entity IDs with the ones of your person and Echo device.

{% example %}
automation: |
  alias: "Alexa announce"
  triggers:
    - trigger: state
      entity_id: person.simone
      to: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.echo_dot_living_room_announce
      data:
        message: "Welcome home, Simone"
{% endexample %}

{% enddetails %}

### Automation: Reply on the last Alexa device used

Announce motion on the Alexa device you used last. This example needs the ["Last Called" sensor](#creating-a-last-called-sensor).

- **Trigger**: State changed
  - **Entity**: Motion (`binary_sensor.motion`)
  - **To**: Detected
- **Action**: Send a notification message
  - **Target**: The `notify_speak` entity of the last called sensor, using the template from the YAML example
  - **Message**: Motion detected

{% details "YAML example for replying on the last Alexa device used" %}

Replace `binary_sensor.motion` with the entity ID of your motion sensor.

{% example %}
automation: |
  alias: "Notify using the last Alexa device"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: >
          {{ state_attr('sensor.alexa_devices_last_called', 'notify_speak') }}
      data:
        message: "Motion detected"
{% endexample %}

{% enddetails %}

## Data updates

This integration uses a mix of real-time push events and {% term polling polling %} Amazon for data. It checks for new devices at startup and then once every 24 hours.

Where possible updates are applied as soon as Amazon sends updates but the following entities are updated by {% term polling polling %} every five minutes by default:

- Communication settings
- Connectivity
- HVAC primary heater, cooler and fan stages
- Illuminance
- Motion Sensor

## Known limitations

- This integration requires multi-factor authentication using an authentication app (such as Microsoft Authenticator). To enable MFA, in your Amazon account settings, select **Login & Security** > **2-step verification** > **Backup methods** > **Add new app**. See [Amazon's documentation](https://www.amazon.com/gp/help/customer/display.html?nodeId=G9MX9LXNWXFKMJYU) for more information.
- Media playback on speaker groups is inconsistent. If you swap between media playback on a speaker group and a device within the group this can result in the wrong media item being shown.
- Reminders may not be added to the sensor if the configured account is linked to an Alexa Household.
- The thermostat cannot change its HVAC mode and target temperature in the same action. To change both, use two actions: first set the HVAC mode, then set the temperature.
- The thermostat does not report whether it is currently heating or cooling.
- You might see `Failed to refresh communications settings` warnings in the logs. These are caused by Amazon rate limiting connections, and the cause is under investigation. When this happens, the communication, drop-in, and announcement settings might be out of date. These settings rarely change, so you can safely ignore these warnings.

## Troubleshooting

### Unable to set up

#### Symptom: "CannotAuthenticate"

##### Description

You will see `MFA OTP code not found on login page` or `Cannot find "auth-mfa-otpcode" in html source` in the logs when trying to set up the integration. This means the authentication details are incorrect.

##### Resolution

Make sure that:

- You are using the right credentials. These are the ones you use to log in to the Alexa app and the Amazon shopping site.
- Your account is set up to use app-based 2FA.
- Your account is not set up to receive 2FA codes by SMS.

To test this, open your local Amazon shopping site in a private browser window and log in. Check that you are prompted for the OTP code from your authenticator app and that you can log in successfully.

### Sensors not updating

#### Symptom: Data is stale or not updated

Some sensors, particularly illuminance and motion sensors, show stale data.

##### Description

Amazon sometimes only sends sensor updates when it detects that the sensor is used in Alexa.

##### Resolution

To fix this, in the Alexa app, create a routine that is triggered when occupancy is detected. The routine does not need any actions. This enables the feature and makes sure the sensors update. For more information, see [Amazon's documentation](https://www.amazon.com/gp/help/customer/display.html?nodeId=GSR22RYDWS3KBUYW).

### Sensors unavailable

#### Symptom: "Too many requests"

You see messages similar to the following in the logs:

- `Error retrieving devices state: Too many requests for path ['listEndpoints']`
- `Error retrieving data: CannotRetrieveData('Request failed: Bad Request')`
- `Failed to obtain notification data. Timers and alarms have not been updated`
- `Failed to refresh communications settings for device XXXXXX, used cached values.`

##### Description

This happens because of rate limits applied by Amazon. We are working to reduce these errors.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
