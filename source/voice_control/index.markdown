---
title: "Assist - Talk to your smart home with Home Assistant"
description: "Assist is the voice assistant built into Home Assistant. It can run fully on your own hardware, so your voice commands stay private."
related:
  - docs: /voice_control/android/
    title: Assist on Android
  - docs: /voice_control/apple/
    title: Assist on Apple
  - docs: /voice_control/thirteen-usd-voice-remote/
    title: Build a $13 voice remote using an ESPHome device
  - docs: /voice_control/best_practices/
    title: Best practices with Assist
  - url: https://www.nabucasa.com/config/assist/
    title: Home Assistant Link
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition
---

Assist is the voice assistant built into Home Assistant. It lets you control your smart home with natural language, and it can run fully on your own hardware, so your voice commands stay private. Assist works in the Home Assistant Companion app, on dedicated voice hardware like the [Home Assistant Voice Preview Edition](/voice-pe/), and on devices you build yourself with [ESPHome](https://www.esphome.io/components/voice_assistant/).

Look for the Assist icon <img src='/images/assist/assist-icon.svg' alt='Assist icon' style='height: 32px' class='no-shadow'> at the top right of your dashboard to try it out right away.

Assist is built on an open voice foundation and powered by knowledge contributed by our community. It can work locally or, if you prefer, use one of the latest large language models to handle more conversational requests.

<lite-youtube videoid="XF53wUbeLxA" videotitle="Voice at Home Assistant"></lite-youtube>

## Getting started

When you configure voice assistant hardware made for Home Assistant, it will use a wizard to help you configure your system and get started to use voice.

Our recommended voice assistant hardware is the [Home Assistant Voice Preview Edition](/voice-pe/).

In case your hardware does not support our wizard, do not worry. Here are two detailed guides based on how you plan to process your voice (Locally, or using Home Assistant Link voice services)

- [I plan to process my voice locally](/voice_control/voice_remote_local_assistant/)
- [I plan to use Home Assistant Link](/voice_control/voice_remote_cloud_assistant/) (recommended as it is the simplest)

## How Assist works

When you talk or type to Assist, an [assistant](#assistants) handles your request. The assistant uses a [conversation agent](#conversation-agents) to understand the request and decide what to do.

### Assistants

An assistant is a setup of Assist with its own name, language, and [conversation agent](#conversation-agents). An assistant can also use {% term "speech-to-text" %} to understand spoken requests, and {% term "text-to-speech" %} to reply out loud. For example, [Home Assistant Link](/voice_control/voice_remote_cloud_assistant/) provides both. You can also [run both locally](/voice_control/voice_remote_local_assistant/), on your own hardware. You can set up several assistants under {% my voice_assistants title="**Settings** > **Voice assistants**" %}. For example, you can have one assistant in English and one in German.

### Conversation agents

A conversation agent understands your request and decides what to do. The [built-in conversation agent](/integrations/conversation/) is called **Home Assistant**. It runs locally and understands the [built-in sentences](/voice_control/builtin_sentences/) and your own [custom sentences](/voice_control/custom_sentences/). For example, it understands "Turn on the kitchen lights".

[AI integrations](/integrations/category/ai_voice/ai_models/) add conversation agents that use AI. For example, [OpenAI](/integrations/openai_conversation/) and [Ollama](/integrations/ollama/) add them. These conversation agents understand more freely worded requests, and they can use {% term "AI tools" %}. For example, with AI tools, a conversation agent can tell you the temperature in the living room. For the AI tools that Home Assistant provides, refer to the [LLM integration](/integrations/llm/).

If you turn on **Prefer handling commands locally** in the assistant, the built-in conversation agent tries each command first. Only commands that it doesn't understand go to the AI conversation agent.

AI conversation agents can take a few seconds to answer, especially when they use {% term "AI tools" %}.
Under **Waiting phrases** in the assistant, you can add short phrases, such as `One moment.` or `Just a second.`.
When the conversation agent hasn't started to answer a second after your command, the assistant speaks one of them, and then the answer.
Keep the phrases short and general, so that they fit any request.
End them with a period instead of the `…` character, because some engines hold a phrase that ends with `…` back until the answer arrives.
Waiting phrases need a {% term "text-to-speech" %} engine that supports streaming, such as Home Assistant Link.
They are not used for commands that the built-in conversation agent handles.
Once the answer is ready, it plays after the phrase.
Voice satellites that only play the answer once it is complete, such as analog phones and some ESPHome devices, play the phrase right before the answer.
Engines that only start speaking once they have the whole text, such as [Google Cloud](/integrations/google_cloud/) voices other than Chirp 3 HD, do the same.
With Google Cloud Chirp 3 HD voices, an answer that arrives more than 5 seconds after the phrase is lost, because Google ends the call after 5 seconds without new text.

### Voice satellites

A voice satellite is a device with a microphone that you use to talk to Assist. For example, [Home Assistant Voice Preview Edition](/voice-pe/) is a voice satellite. Other examples are analog phones and devices that you build yourself with ESPHome. For more options, refer to [Expand and experiment](#expand-and-experiment). Many voice satellites start listening when you say a [wake word](/voice_control/about_wake_word/), such as "Okay Nabu".

Unlike a browser or the {% term "Home Assistant Companion app" %}, a voice satellite isn't signed in to a user account. So its [assistant](#assistants) can't use {% term "AI tools" %} that [only work for administrators](/integrations/llm/#sets-of-ai-tools). For example, it can turn on a light, but it can't read your logs. If the conversation agent of that assistant also has the **Home Assistant** set of AI tools selected, every request from the voice satellite fails. In that case, the voice satellite can't turn on a light either.

## Expand and experiment

Once your setup is up and running and you follow the [best practices](/voice_control/best_practices), check all the possibilities we found for [Expanding your Assist setup](/voice_control/expanding_assist), and further experiment with different setups like [wake words](/voice_control/about_wake_word/). Do you want to talk to Super Mario? Or another figure? If you want Assist to respond in a fun way, you can create an assistant with an [AI personality](/voice_control/assist_create_open_ai_personality/).

To further improve your setup, try building other voice assistant satellite devices that allow you to add Assist with wake words to all your rooms:

- Enable [wake word detection on your Android phone](/voice_control/android/#using-wake-word-detection-on-android) to activate Assist hands-free by saying "Hey Jarvis" or "Hey Nabu", even when your phone is locked.

- You can use [ESPHome](https://www.esphome.io/components/voice_assistant/) to create your own awesome voice assistant satellites based on inexpensive ESP32 microcontrollers, like [@piitaya](https://github.com/piitaya) did with his 3D-printed R5 droid. Follow our tutorial to [create your own for just $13](/voice_control/thirteen-usd-voice-remote/).

- Another alternative voice satellite solution is the experimental [Linux-Voice-Assistant](https://github.com/OHF-Voice/linux-voice-assistant) project that uses the [ESPHome](https://www.esphome.io/components/voice_assistant/) protocol. It allows you to build a Linux-based voice assistant smart speaker that runs on any x64 or ARM64 hardware capable of handling local, on-device audio processing. This approach provides greater flexibility for customization. Because it runs on a full Linux system, it also gives you access to significantly more local computing resources for additional features and other integrations on the same satellite. On HAOS, you can run it using the [Assist Satellite](https://github.com/OHF-Voice/apps/tree/main/assist_satellite) App if your Home Assistant machine has a connected microphone and speaker.

- If you are interested in a voice assistant that is not always listening, consider using Assist on an analog phone. It will only listen when you pick up the horn, and the responses are for your ears only. Follow our tutorial to create your own [analog phone voice assistant](/voice_control/worlds-most-private-voice-assistant/).

## Supported languages and sentences

Assist aims to support more languages than other voice assistants, but this is still a work in progress, and we need your help.

<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/css/nice-select2.css" integrity="sha384-LPh4ytLNuALl70+0CMnq0sP1tXQpGPWbSCH8/zknn1okTVRKHvyDGUg80R568fXO" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/js/nice-select2.js" integrity="sha384-efeEfE1PkalgBRHHJ3qv56R1qnZhbbpil0g7lyf+5MOqiWYw579wZUNTTwjH5jjn" crossorigin="anonymous"></script>

<div class="language-card">
	<div class="form-title h3">Check supported languages here</div>
	<div class="input-wrapper">
		<select id="language-select">
			<option data-display="Select">Choose your language</option>
			<option value="af-ZA">Afrikaans</option>
			<option value="sq-AL">Albanian</option>
			<option value="am-ET">Amharic</option>
			<option value="ar-JO">Arabic</option>
			<option value="hy-AM">Armenian</option>
			<option value="az-AZ">Azerbaijani</option>
			<option value="eu-ES">Basque</option>
			<option value="bn-IN">Bengali</option>
			<option value="bs-BA">Bosnian</option>
			<option value="bg-BG">Bulgarian</option>
			<option value="my-MM">Burmese</option>
			<option value="yue-CN">Cantonese</option>
			<option value="ca-ES">Catalan</option>
			<option value="zh-HK">Chinese (Cantonese)</option>
			<option value="zh-CN">Chinese (Mandarin)</option>
			<option value="hr-HR">Croatian</option>
			<option value="cs-CZ">Czech</option>
			<option value="da-DK">Danish</option>
			<option value="nl-BE">Dutch</option>
			<option value="en-US">English</option>
			<option value="et-EE">Estonian</option>
			<option value="fil-PH">Filipino</option>
			<option value="fi-FI">Finnish</option>
			<option value="fr-FR">French</option>
			<option value="gl-ES">Galician</option>
			<option value="ka-GE">Georgian</option>
			<option value="de-DE">German</option>
			<option value="el-GR">Greek</option>
			<option value="gu-IN">Gujarati</option>
			<option value="he-IL">Hebrew</option>
			<option value="hi-IN">Hindi</option>
			<option value="hu-HU">Hungarian</option>
			<option value="is-IS">Icelandic</option>
			<option value="id-ID">Indonesian</option>
			<option value="ga-IE">Irish</option>
			<option value="it-IT">Italian</option>
			<option value="ja-JP">Japanese</option>
			<option value="jv-ID">Javanese</option>
			<option value="kn-IN">Kannada</option>
			<option value="kk-KZ">Kazakh</option>
			<option value="km-KH">Khmer</option>
			<option value="ko-KR">Korean</option>
			<option value="lo-LA">Lao</option>
			<option value="lv-LV">Latvian</option>
			<option value="lt-LT">Lithuanian</option>
			<option value="lb-LU">Luxembourgish</option>
			<option value="mk-MK">Macedonian</option>
			<option value="ms-MY">Malay</option>
			<option value="ml-IN">Malayalam</option>
			<option value="mt-MT">Maltese</option>
			<option value="mr-IN">Marathi</option>
			<option value="mn-MN">Mongolian</option>
			<option value="ne-NP">Nepali</option>
			<option value="nb-NO">Norwegian Bokmål</option>
			<option value="ps-AF">Pashto</option>
			<option value="fa-IR">Persian</option>
			<option value="pl-PL">Polish</option>
			<option value="pt-BR">Portuguese</option>
			<option value="ro-RO">Romanian</option>
			<option value="ru-RU">Russian</option>
			<option value="sr-RS">Serbian</option>
			<option value="wuu-CN">Shanghainese</option>
			<option value="si-LK">Sinhala</option>
			<option value="sk-SK">Slovak</option>
			<option value="sl-SI">Slovenian</option>
			<option value="so-SO">Somali</option>
			<option value="es-ES">Spanish</option>
			<option value="su-ID">Sundanese</option>
			<option value="sw-KE">Swahili</option>
			<option value="sw-TZ">Swahili</option>
			<option value="sv-SE">Swedish</option>
			<option value="ta-IN">Tamil</option>
			<option value="te-IN">Telugu</option>
			<option value="th-TH">Thai</option>
			<option value="tr-TR">Turkish</option>
			<option value="uk-UA">Ukrainian</option>
			<option value="ur-IN">Urdu</option>
			<option value="uz-UZ">Uzbek</option>
			<option value="vi-VN">Vietnamese</option>
			<option value="cy-GB">Welsh</option>
			<option value="zu-ZA">Zulu</option>
		</select>
	</div>
	<div class="supported-cards">
		<div class="supported-card local warning" data-state="3">
			<div class="heading">
				<span>Local</span>
			</div>
			<div class="state-bar">
				<span></span><span></span><span></span>
			</div>
			<div class="info state-0">Not supported</div>
			<div class="info state-1">Needs more work</div>
			<div class="info state-2">Usable</div>
			<div class="info state-3">Fully supported</div>
		</div>
		<div class="supported-card cloud check" data-state="-1">
			<div class="heading">
				<span>Home Assistant Link</span>
			</div>
			<div class="state-bar">
				<span></span><span></span><span></span>
			</div>
			<div class="info state-0">Not supported</div>
			<div class="info state-1">Needs more work</div>
			<div class="info state-2">Usable</div>
			<div class="info state-3">Fully supported</div>
		</div>
	</div>
</div>

<style>
.nice-select {
	--grid-width: 6;
	box-shadow: 0 4px 12px 0px rgba(0, 35, 50, 0.2);
	border: unset;
	border-radius: 40px;
	line-height: 40px;
	height: 40px;
	width: 100%;
	max-width: calc(var(--grid-width) * var(--grid-m));

	.list {
		margin: 0;
	}
}

.language-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background-color: #ffffff;
	border-radius: 20px;
	padding: 30px 20px 40px 20px;
	height: calc(var(--grid-m) * 16);
	text-align: center;

	.input-wrapper{
		select{
			visibility: hidden;
			position: absolute;
		}
	}

	.supported-cards {
		display: flex;
		gap: 20px 40px;
		flex-wrap: wrap;
		width: 100%;
		margin-top: 40px;
		justify-content: center;
	}

	.supported-card {
		border-radius: 12px;
		align-items: center;
		color: #002332;
		display: flex;
		flex-direction: column;
		gap: 8px;
		height: 74px;
		/* margin-top: 19px; */
		max-width: 170px;
		margin: 0 12px;
		opacity: 1;
		position: relative;
		transition: border-color 0.2s, background-color 0.2s, opacity 0.2s;
		width: 100%;
		.heading {
			align-items: center;
			display: flex;
			gap: 12px;
			line-height: 1;
		}

		.heading span {
			font-size: 1rem;
			font-weight: 600;
		}

		.info {
			display: none;
			color: #4f606e;
			font-size: 0.75rem;
		}

		.state-bar {
			height: 4px;
			position: relative;
			display: flex;
			max-width: 166px;
			width: 100%;
			gap: 4px;
			margin: 10px 0;
		}

		.state-bar span {
			flex-grow: 1;
			flex-basis: 0;
			height: 4px;
			border-radius: 4px;
			position: relative;
			background-color: #e2e2e5;
		}

		.state-bar span:after {
			content: "";
			position: absolute;
			inset: 0;
			opacity: 0;
			transition: opacity 0.5s ease-out;
		}

		&[data-state="1"] .state-bar span:nth-child(1):after,
		&[data-state="2"] .state-bar span:nth-child(1):after,
		&[data-state="3"] .state-bar span:nth-child(1):after {
			background: linear-gradient(90deg, #ba1b1b 0%, #ff6b02 100%);
			opacity: 1;
		}

		&[data-state="2"] .state-bar span:nth-child(2):after,
		&[data-state="3"] .state-bar span:nth-child(2):after {
			background: linear-gradient(90deg, #ff6b02 0%, #fe0 100%);
			opacity: 1;
		}

		&[data-state="3"] .state-bar span:nth-child(3):after {
			background: linear-gradient(90deg, #fe0 0%, #16f3be 100%);
			opacity: 1;
		}

		.state-bar:before {
			content: "";
			background-color: #ffffff;
			width: 28px;
			height: 28px;
			border-radius: 50%;
			position: absolute;
			top: -12px;
			left: -12px;
			border: 1px solid #e2e2e5;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		.state-bar:after {
			content: "";
			background-color: red;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			position: absolute;
			top: -2px;
			left: -2px;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		&[data-state="0"] .info.state-0 {
			display: block;
		}

		&[data-state="0"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 0));
		}

		&[data-state="0"] .state-bar:after {
			background-color: #ba1b1b;
			left: calc(-4px + ((100% / 3) * 0));
		}

		&[data-state="1"] .info.state-1 {
			display: block;
		}

		&[data-state="1"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
			background-color: #ff6b02;
			left: calc(-4px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
		}

		&[data-state="2"] .info.state-2 {
			display: block;
		}

		&[data-state="2"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 2));
		}

		&[data-state="2"] .state-bar:after {
			background-color: #fe0;
			left: calc(-4px + ((100% / 3) * 2));
		}

		&[data-state="3"] .info.state-3 {
			display: block;
		}

		&[data-state="3"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 3));
		}

		&[data-state="3"] .state-bar:after {
			background-color: #16f3be;
			left: calc(-4px + ((100% / 3) * 3));
		}
	}
}
</style>
<script>
document.addEventListener("DOMContentLoaded", function () {
	registerNiceSelect();
	registerLanguageSelectChange();
});

let languageSelect = null;
function registerNiceSelect() {
	languageSelect = NiceSelect.bind(
		document.querySelector("select#language-select"),
		{ searchable: true }
	);
}

function registerLanguageSelectChange() {
	const browserLocale = navigator.language || navigator.userLanguage;

	updateLanguageSupports(browserLocale);

	document
		.querySelector("#language-select")
		.addEventListener("change", function (e) {
			updateLanguageSupports(e.target.value);
		});
}

function updateLanguageSupports(locale = null) {
	let data = {
		"af-ZA": [0, 0],
		"am-ET": [0, 0],
		"ar-JO": [0, 2],
		"az-AZ": [0, 0],
		"bg-BG": [0, 2],
		"bn-IN": [0, 0],
		"bs-BA": [0, 0],
		"ca-ES": [0, 3],
		"cs-CZ": [0, 1],
		"cy-GB": [0, 0],
		"da-DK": [0, 2],
		"de-DE": [3, 3],
		"el-GR": [0, 1],
		"en-US": [3, 3],
		"es-ES": [3, 3],
		"et-EE": [0, 1],
		"eu-ES": [0, 1],
		"fa-IR": [0, 1],
		"fi-FI": [0, 3],
		"fil-PH": [0, 0],
		"fr-FR": [0, 3],
		"ga-IE": [0, 0],
		"gl-ES": [0, 2],
		"gu-IN": [0, 0],
		"he-IL": [0, 2],
		"hi-IN": [0, 0],
		"hr-HR": [0, 3],
		"hu-HU": [0, 3],
		"hy-AM": [0, 0],
		"id-ID": [0, 1],
		"is-IS": [0, 1],
		"it-IT": [2, 2],
		"ja-JP": [0, 0],
		"jv-ID": [0, 0],
		"ka-GE": [0, 1],
		"kk-KZ": [0, 0],
		"km-KH": [0, 0],
		"kn-IN": [0, 0],
		"ko-KR": [0, 1],
		"lb-LU": [0, 0],
		"lo-LA": [0, 0],
		"lt-LT": [0, 1],
		"lv-LV": [0, 1],
		"mk-MK": [0, 0],
		"ml-IN": [0, 1],
		"mn-MN": [0, 0],
		"mr-IN": [0, 0],
		"ms-MY": [0, 1],
		"mt-MT": [0, 0],
		"my-MM": [0, 0],
		"nb-NO": [0, 3],
		"ne-NP": [0, 0],
		"nl-BE": [0, 3],
		"pl-PL": [0, 3],
		"ps-AF": [0, 0],
		"pt-BR": [3, 3],
		"ro-RO": [0, 3],
		"ru-RU": [2, 2],
		"si-LK": [0, 0],
		"sk-SK": [0, 1],
		"sl-SI": [0, 2],
		"so-SO": [0, 0],
		"sq-AL": [0, 0],
		"sr-RS": [0, 1],
		"su-ID": [0, 0],
		"sv-SE": [0, 2],
		"sw-KE": [0, 0],
		"sw-TZ": [0, 0],
		"ta-IN": [0, 0],
		"te-IN": [0, 1],
		"th-TH": [0, 1],
		"tr-TR": [0, 1],
		"uk-UA": [0, 2],
		"ur-IN": [0, 0],
		"uz-UZ": [0, 0],
		"vi-VN": [0, 1],
		"wuu-CN": [0, 0],
		"yue-CN": [0, 0],
		"zh-CN": [0, 1],
		"zh-HK": [0, 2],
		"zu-ZA": [0, 0]
	};

	let elems = document.querySelectorAll(".supported-cards .supported-card");
	if (!elems) return;

	let supports = data[locale];
	let foundLocale = locale;
	if (!supports) {
		Object.keys(data).forEach((key) => {
			if (key.split("-")[0] === locale.split("-")[0]) {
				supports = data[key];
				foundLocale = key;
			}
		});
	}
	if (!supports) return;

	document.querySelector("#language-select").value = foundLocale;
	languageSelect.update();

	elems.forEach((elem) => elem.setAttribute("data-state", "-1"));

	elems.forEach((elem, index) => {
		// set data-state to the value of the value
		elem.setAttribute("data-state", supports[index]);
	});
}
</script>


Assist already supports a wide range of [languages](https://contributors.home-assistant.io/translate/voice/languages/). Use the [built-in sentences](/voice_control/builtin_sentences) to control entities and areas, or [create your own sentences](/voice_control/custom_sentences/).


Did Assist not understand your sentence? [Contribute them](/voice_control/contribute-voice).

_Assist was introduced in Home Assistant 2023.2._
