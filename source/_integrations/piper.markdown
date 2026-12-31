---
description: Connect and control your Piper devices using the Wyoming Protocol integration
ha_domain: piper
ha_release: '2023.5'
---

{% include integrations/supported_brand.md %}

## Setting up Piper on Home Assistant OS

On Home Assistant OS, install the Piper app and connect it through the Wyoming Protocol integration.
Follow the [local voice pipeline setup guide](/voice_control/voice_remote_local_assistant/).

## Setting up Piper with Home Assistant Container

Home Assistant Container does not include apps.
Run Piper as a separate Wyoming service, then connect Home Assistant to it.

Prerequisites:

- A Docker host on which to run Piper.
- A network connection from Home Assistant to the Piper service.

1. Start the Piper container using the [Wyoming Piper Docker instructions](https://github.com/OHF-Voice/wyoming-piper#docker-image). Choose a voice, mount a persistent directory at `/data` for the voice files, and publish port `10200` as shown in those instructions.
2. Wait for Piper to finish downloading its voice and start listening for connections. You can check progress in the container logs.
3. In Home Assistant, go to {% my integrations title="**Settings** > **Devices & services**" %}, select **Add integration**, and select **Wyoming Protocol**.
4. For **Host**, enter the IP address or hostname of the Docker host that Home Assistant can reach. For **Port**, enter `10200`, or the host port you chose when publishing the container port. If Home Assistant has its own container network, `localhost` points to the Home Assistant container, not the Piper container.
5. Go to {% my voice_assistants title="**Settings** > **Voice assistants**" %} and open the assistant you want to use. Under **Text-to-speech**, select **Piper**, choose its language and voice, and save your changes.

Your assistant now uses Piper to generate spoken responses.
