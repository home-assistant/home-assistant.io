---
title: Talking to Assist - Sentences starter pack
related:
  - docs: /voice_control/aliases/
    title: Create aliases
  - docs: /voice_control/custom_sentences/
    title: Create your own sentences
  - docs: /voice_control/troubleshooting/
    title: Sentence troubleshooting
  - url: https://github.com/home-assistant/intents/tree/main/sentences
    title: Built-in sentence definitions
  - url: https://github.com/home-assistant/intents/tree/main/responses
    title: Built-in response definitions
  - url: https://contributors.home-assistant.io/translate/voice/template-syntax/
    title: Template sentence syntax documentation
  - url: https://github.com/home-assistant/intents/tree/main/sentences
    title: Sentence test cases
  - docs: /voice_control/best_practices/
    title: Best practices with Assist
---

Home Assistant comes with [built-in sentences](https://github.com/home-assistant/intents/tree/main/sentences) contributed by the community for [dozens of languages](https://contributors.home-assistant.io/translate/voice/languages/).

## Prerequisites

- The entities you want to control with Assist must be [exposed to Assist](/voice_control/voice_remote_expose_devices/).
- When using the names of entities or areas, make sure to use them exactly as they are defined in Home Assistant, or, [create an alias](/voice_control/aliases/).

## Device control

### Turning entities on and off

- *turn on the living room light*
- *turn off ceiling fan*
- *turn on the TV*
- *lock all the doors*
- *open the main door*

### Lights

- *Change kitchen lights brightness to 50%*
- *Set bed light to green*
- *set bed light brightness to 50%*
- *set living room brightness to 50%*
- *set brightness to 50%*
  - Uses area of voice satellite
- *set kitchen lights to red*
- *set lights to red*
  - Uses area of voice satellite
- *turn on the lights in the living room*

### Fans

- *set kitchen fan speed to 50%*
- *kitchen fans 50%*

### Climate

- *what is the temperature in the living room?*
- *set bedroom temp to 21 degrees*
- *set the fan mode to auto*
- *set the bedroom fan mode to low*

### Covers

- *Close the garage door*
- *Open kitchen window*
- *Which curtains are closed*
- *Set bedroom curtain to 50%*

### Scenes and scripts

- *Run stealth mode script*
- *Activate dinner scene*
- *Turn kitchen dinner scene on*

### Media player

- *next item on TV*
- *next track*
- *next track in office*
- *previous track*
- *previous track in office*
- *skip song on the TV*
- *skip track on the TV*
- *skip to the next song on the TV*
- *pause|resume*
  - pauses or resumes music on voice satellite or in current area
- *pause|resume "area" music*
  - pauses or resumes music in area
- *pause|resume "entity"*
  - pauses or resumes music on media player
- *unpause TV*
- *TV unpause*
- *set TV volume to 90 percent*
- *change the TV volume to 90*
- *turn TV volume down to 90 percent*
- *Mute my TV*
- *Unmute the television*
- *volume up*
- *turn up the volume in the living room*

To play media by name, use a media player that can search for the type of media you want to play. [Music Assistant](/integrations/music_assistant/), [Sonos](/integrations/sonos/), and [Jellyfin](/integrations/jellyfin/) support media search for different types of media.

- *play the track Bohemian Rhapsody*
- *play the song Bohemian Rhapsody in the kitchen*

### Vacuum

- *return rover to base*
- *start rover*

To send a vacuum to clean an area, the vacuum must support cleaning areas, and its areas must be mapped to Home Assistant areas. For the steps, refer to [Mapping your vacuum areas to Home Assistant areas](/integrations/vacuum/#mapping-your-vacuum-areas-to-home-assistant-areas).

- *clean the living room*
- *vacuum in here*
  - Uses area of voice satellite
- *clean living room with rover*

### Lawn mower

- *start mowing*
- *start clippy*
  - Starts the lawn mower named "Clippy"
- *dock the mower*
- *stop mowing*
  - Sends the lawn mower back to its dock

### Lists

- *Add bread to my shopping list*
- *check off bread from my shopping list*
- *Add decorating christmas tree to my december chores list*
  - needs a todo list name "december chores"
- *add clean out garage to weekend list*
  - needs a todo list named "Weekend"
- *complete clean out garage on my weekend list*
- *delete clean out garage in my weekend list*

## Weather

- *what's the weather?*
- *what's the weather like in London?*
  - Needs a weather entity named "London"

## Date and time

- *what time is it?*
- *what's the date?*

## Broadcasting

- *broadcast that dinner is ready*
  - Plays the message on all other voice satellites that can play announcements. For example, [Home Assistant Voice Preview Edition](/voice-pe/) can. Analog phones that you connect through [Voice over IP](/integrations/voip/) don't get the message.

The built-in conversation agent always plays the message on all of these voice satellites. To play it in one area or on one floor only, use an AI {% term "conversation agent" %} that uses the [**Device control**](/integrations/llm/#sets-of-ai-tools) set of AI tools. Then you can say, for example:

- *tell the kitchen that dinner is ready*
  - Plays the message on the voice satellites in the area called Kitchen.
- *broadcast on the upstairs floor that the movie starts*
  - Plays the message on the voice satellites in all areas on the floor called Upstairs.

A voice satellite is in an area if the satellite or its device is assigned to that area. You don't need to expose the voice satellites to Assist. The voice satellite that you talk to doesn't play the message. For details, refer to the **Broadcast message** AI tool in [List of Device control AI tools](/integrations/llm/#list-of-device-control-ai-tools).

## Timers

Timers created with Assist are voice timers. They are separate from [Timer helper](/integrations/timer/) entities (`timer.*`). On supported voice satellites, such as [Wyoming](/integrations/wyoming/) voice satellites and [ESPHome](/integrations/esphome/) voice satellites including [Home Assistant Voice Preview Edition](/voice-pe/), voice timers are exposed through a [Timer list](/integrations/timer_list/) entity that you can view and control in dashboards, scripts, and automations.

A voice timer belongs to the {% term "voice satellite" %} where you start it. The voice satellite must support timers. For example, [Home Assistant Voice Preview Edition](/voice-pe/) supports them. The Assist dialog in Home Assistant doesn't. If you start a timer where timers aren't supported, Assist responds that the device doesn't support timers.

### Starting

- *set a timer for 5 minutes*
- *5 minute timer*
- *set a 20 minute timer for pizza*
- *set a timer for 1 hour and 3 minutes*
  - Break it up into hours, minutes, and seconds instead of using a technical term like *set a timer for 63 minutes*.

### Cancelling

- *cancel timer*
  - If several timers are running, Assist first looks for a timer of the voice satellite that you talk to. Then it looks in the area of the voice satellite, and then on its floor. If it still finds more than one timer, name the timer, or cancel all timers.
- *cancel 5 minute timer*
- *cancel pizza timer*
- *cancel kitchen timer*
  - Must have been set by a voice satellite in the kitchen
- *cancel all timers*
  - Cancels the voice timers of all voice satellites
- *cancel all kitchen timers*

### Pausing and resuming

- *pause timer*
- *resume timer*

### Adding/Removing Time

- *add 5 minutes to pizza timer*
- *add 5 minutes to kitchen timer*
- *remove 1 minute from timer*
- *remove 1 minute from 5 minute timer*

### Status

- *timer status*
- *how much time is left on pizza timer?*
- *how much time is left on kitchen timer?*
- *how much time is left on 5 minute timer?*

<p class='img'><lite-youtube videoid="v3mNdTsX4J0" videotitle="Voice timers with countdown text and loading bar"></lite-youtube>Timers running on an S3-Box-3B, with countdown text and a loading bar!</p>

To learn how to set this up, refer to the [ESP32-S3-Box-3B tutorial](/voice_control/s3_box_voice_assistant/).

### Combining timers and device control to add a delay

Unlike regular voice timers, delayed commands can't be canceled, paused, or changed. They also work where voice timers aren't supported. For example, they work in the Assist dialog in Home Assistant.

- *Turn off the lights in the living room in 5 minutes*
- *Pause TV in 10 minutes*
- *Open the blinds in 5 minutes*

## Aborting

- *Nevermind*: If you triggered the wake word by mistake and want to stop Home Assistant from listening

## Troubleshooting

{% details "Assist answers “Sorry, I couldn't understand that”" %}

<h3 class="no_toc">Symptom</h3>

Assist answers "Sorry, I couldn't understand that".

#### Description

The **Home Assistant** {% term "conversation agent" %} only understands sentences that match one of its built-in sentences for your language, or one of your own sentences. A small change in the wording can stop a sentence from matching. The community adds new sentences all the time, and there are too many to list them all on this page.

#### Resolution

To find a sentence that works in your language, follow these steps.

1. Test the sentence:
   - Go to {% my tools_assist title="**Settings** > **Tools** > **Assist**" %}.
   - Select your language, enter the sentence, and select **Parse sentences**.
   - If the result shows **No intent matched**, Assist doesn't understand this sentence. For more on the sentence parser, refer to [Testing a sentence without running it](/voice_control/troubleshooting/#testing-a-sentence-without-running-it).
2. Look at the tested sentences for your language.
   - On GitHub, open the [tests](https://github.com/OHF-Voice/intents/tree/main/tests) folder, and then the folder of your language. For example, `en` for English.
   - Each folder in it is named after an {% term intent %}. For example, `HassTurnOn` turns things on, and `HassLightSet` changes the brightness or color of lights.
   - Open a file in the folder of the intent. Each file tests one kind of sentence. For example, `area_domain.yaml` tests sentences with an area and a kind of entity, like *turn on the lights in the kitchen*.
   - The area and entity names in the test files are only examples. Use the names from your home instead.
3. To see all the sentences that Assist understands for an intent, open the same intent folder in the [sentences](https://github.com/OHF-Voice/intents/tree/main/sentences) folder of your language.
   - For example, `HassTurnOn/area_domain.yaml` contains these sentences, among others:

     ```yaml
     - "<turn> on [<all>] [<the>] {area} <light>"
     - "(light up|illuminate) [<the>] {area}"
     ```

   - () mean alternative elements.
   - [] mean optional elements.
   - {} mean a list, like the names of your areas.
   - &lt;&gt; mean an expansion rule. For these English examples, refer to the [English expansion rules](https://github.com/OHF-Voice/intents/tree/main/rules/en).
   - The syntax is explained in detail in the [template sentence syntax documentation](https://contributors.home-assistant.io/translate/voice/template-syntax/).
4. Rephrase your sentence to match one of these sentences, and test it again, as in step 1.
   - Result: The sentence parser shows the intent and the entities that your sentence targets.
5. If none of the built-in sentences fits, add your own sentence. For the steps, refer to [Create your own sentences](/voice_control/custom_sentences/).

{% enddetails %}

{% details "Assist answers “Sorry, I am not aware of any device called …”" %}

<h3 class="no_toc">Symptom</h3>

Assist answers "Sorry, I am not aware of any device called …", with the name that you used. For an area, it answers "Sorry, I am not aware of any area called …".

#### Description

Assist understood the sentence, but no {% term entity %} or {% term area %} in Home Assistant has the name that you used.

#### Resolution

1. Use the name of the entity or area exactly as it's defined in Home Assistant.
2. If you call it by another name, add that name as an alias. For the steps, refer to [Create aliases](/voice_control/aliases/).
3. Say the sentence again.
   - Result: Assist does what you asked.

{% enddetails %}

{% details "Assist answers “Sorry, … is not exposed”" %}

<h3 class="no_toc">Symptom</h3>

Assist answers "Sorry, … is not exposed", with the name of the entity.

#### Description

Assist found the {% term entity %}, but the entity isn't exposed to Assist. Assist can only control entities that you expose to it.

#### Resolution

1. Expose the entity to Assist. For the steps, refer to [Exposing entities to voice assistants](/voice_control/voice_remote_expose_devices/).
2. Say the sentence again.
   - Result: Assist does what you asked.

{% enddetails %}

{% details "Assist controls other entities instead of the one you named" %}

<h3 class="no_toc">Symptom</h3>

You used the name of an entity, such as `Light` in "turn on the light", but Assist controlled the matching entities in the area of the voice satellite instead.

#### Description

The name of the entity also describes a kind of device, such as `Light` or `Fan`. If the entity isn't in the area or on the floor that your sentence points to, Assist controls the matching entities there instead. If you don't say an area or a floor, this is the area of the voice satellite. For details, refer to [When a name also describes a kind of device](/voice_control/aliases/#when-a-name-also-describes-a-kind-of-device).

#### Resolution

1. Say the area or the floor of the entity in your sentence. For example, "turn on the kitchen light".
2. If you want to control the entity from anywhere, give it a name or an alias that doesn't describe a kind of device, such as `Desk lamp`. For the steps, refer to [Adding an alias of an entity](/voice_control/aliases/#adding-an-alias-of-an-entity).
3. Say the sentence again.
   - Result: Assist controls the entity.

{% enddetails %}

## More sentences

You can extend the [built-in sentences](https://github.com/home-assistant/intents/tree/main/sentences) or [add your own](/voice_control/custom_sentences) to trigger any action in Home Assistant.
