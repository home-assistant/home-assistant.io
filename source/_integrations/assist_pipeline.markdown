---
description: Assist pipeline integration.
ha_release: '2023.5'
ha_domain: assist_pipeline
related:
  - docs: /docs/configuration/
    title: Configuration file
  - docs: /voice_control/voice_remote_local_assistant/
    title: Configuring a voice pipeline
  - docs: /voice_control/
    title: Assist
---

The **Assist pipeline** {% term integration %} provides the foundation for the [Assist](/voice_control/) voice assistant in Home Assistant.

For most users, there is no need to install this integration manually. The Assist pipeline integration is part of the default configuration and is set up automatically if needed by other integrations.
If you are not using the default {% term integration %}, you need to add the following to your {% term "`configuration.yaml`" %} file.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
assist_pipeline:
```

For more information, refer to the procedure on [configuring a pipeline](/voice_control/voice_remote_local_assistant/).

## Debug recordings

If Assist doesn't understand you or doesn't react to the wake word, you can save the audio of your voice commands and listen to what Home Assistant received.

{% important %}
**Risk of recording private conversations**

If Home Assistant listens for the wake word itself, debug recording saves everything the microphone picks up while it's waiting for the wake word, not only your commands.
Anyone with an administrator account can play the recordings back.

To avoid this:

- Turn on debug recording only while you reproduce the problem.
- When you're done, [turn off debug recording](#turning-off-debug-recording).
{% endimportant %}

### Recording voice commands for debugging

Prerequisites:

- You're signed in as an administrator.

1. Go to {% my voice_assistants title="**Settings** > **Voice assistants**" %}.
2. Next to the assistant you want to debug, select the three dots {% icon "mdi:dots-vertical" %}, then select **Debug**.
3. In the upper-right corner, select **Record audio** {% icon "mdi:record-circle-outline" %}.
4. Under **Record for**, select how long to record, then select **Start recording**.
   - You can record from 15 minutes up to 7 days.
   - While Home Assistant records, the button turns red.
5. Reproduce the problem: say the wake word and your command to the device that has the problem.
6. At the top of the page, select the run you're interested in.
7. On the **Wake word** and **Speech-to-text** cards, select **Play audio**.
   - Result: You hear what wake word detection and speech-to-text received.
   - The **Wake word** card only has audio if Home Assistant detected the wake word, or if the device detected it and sent the wake word audio to Home Assistant.
   - If the run has no **Play audio** buttons, Home Assistant didn't record it. Check that the button was red when you gave the command.

Home Assistant saves the recordings in temporary storage.
It deletes them when Home Assistant restarts, after one day, and when they take up more than 50 MB. It deletes the oldest recordings first.

If something other than a folder is in the way, such as a link or a file, Home Assistant doesn't record and shows a repair in **Settings** > **System** > **Repairs**. If you select **Submit**, Home Assistant deletes it and creates the folder again.

When you're done, [turn off debug recording](#turning-off-debug-recording).

### Turning off debug recording

1. Go to the debug page of the assistant, as described in [Recording voice commands for debugging](#recording-voice-commands-for-debugging).
2. In the upper-right corner, select the red record button {% icon "mdi:record" %}.

Recording also stops by itself after the time you chose, and when Home Assistant restarts.
If you recorded every voice command by [using your `configuration.yaml` file](#recording-every-voice-command), remove the `debug_recording` section and restart Home Assistant instead.

### Recording every voice command

If you want Home Assistant to record every voice command of every assistant, for example to keep the recordings in a folder you can open from another computer, you can turn on debug recording in your {% term "`configuration.yaml`" %} file.
While this is turned on, you can't change recording on the debug page.

Prerequisites:

- You can [edit your `configuration.yaml` file](/docs/configuration/#editing-configurationyaml).
- On Home Assistant OS, to open the recordings from another computer: the [Samba app](/common-tasks/os/#installing-and-using-the-samba-app) is installed.

1. In your {% term "`configuration.yaml`" %} file, add `debug_recording` under `assist_pipeline`:

   ```yaml
   # Example configuration.yaml entry
   assist_pipeline:
     debug_recording:
       enabled: true
       dir: /share/assist_pipeline
   ```

   - On Home Assistant OS, use a folder in `/share`. This is the **share** folder in the Samba app.
   - On other installation types, use a folder that you can access from outside Home Assistant.
   - Home Assistant creates the folder if it doesn't exist.
2. Restart Home Assistant.
3. Reproduce the problem: say the wake word and your command to the device that has the problem.
4. Play the recordings on the debug page of the assistant, or open the folder with the recording.
   - Each voice command gets its own folder: `<dir>/<device ID>/<assistant name>/<run ID>`. If the command didn't come from a device, there is no `<device ID>` folder.
   - To find the device ID, go to {% my devices title="**Settings** > **Devices & services** > **Devices**" %} and select the device. The ID is the last part of the URL.
   - The run IDs sort by time. The most recent recording is last.
   - `01_stt-*.wav`: the audio that was sent to speech-to-text.
   - `00_wake-*.wav`: the wake word audio.

Home Assistant doesn't delete the recordings in your own folder unless you set `max_size_mb` or `max_age`.
When you're done, remove the `debug_recording` section, restart Home Assistant, and delete the folder with the recordings.

### Debug recording options

The `debug_recording` section of the `assist_pipeline` configuration has these options:

{% configuration %}
debug_recording:
  description: Options for the debug recording of voice commands.
  required: false
  type: map
  keys:
    enabled:
      description: Record every voice command of every assistant. When this is turned off, you turn on recording for one assistant at a time on its debug page.
      required: false
      type: boolean
      default: false
    dir:
      description: The folder to save the recordings in. Without it, Home Assistant uses temporary storage, which it empties when Home Assistant restarts.
      required: false
      type: string
    max_size_mb:
      description: The maximum size of all recordings in megabytes. When the recordings take up more, Home Assistant deletes the oldest ones. By default, this is 50 for temporary storage and not limited for a folder you set with `dir`.
      required: false
      type: integer
    max_age:
      description: How long Home Assistant keeps a recording. By default, this is 1 day for temporary storage and not limited for a folder you set with `dir`.
      required: false
      type: time
{% endconfiguration %}
