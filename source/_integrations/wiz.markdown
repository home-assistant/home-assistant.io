---
description: Instructions on setting up WiZ within Home Assistant.
ha_release: '2022.3'
ha_domain: wiz
---

The **WiZ** {% term integration %} allows you to control your WiZ lights and smart sockets.
The devices are set up through your Wi-Fi network and don't need any additional bridge or gateway.

These devices have been sold under at least the following brands:

- [4Lite](https://4liteuk.com/)
- AEG
- [Altair](https://altairlighting.com/default.dmx)
- [Ansell](https://ansell-lighting.com/)
- [Atom Lighting](https://atomlighting.com.au/)
- [ATX LED](https://atxledinc.com/)
- [Brilliant](https://www.brilliantlightsource.com/)
- [Designers Fountain](https://designersfountain.com/)
- [Evoluziona](https://tecnolite.mx/)
- [Fischer & Honsel](https://fischer-honsel.com/)
- [Gauss](https://gauss.ru/smartlight/products/)
- iDual
- [KSR](https://www.ksrlighting.com/)
- [Laurie Lumiere](https://www.laurielumiere.com/)
- [Lednify](https://lednify.com/)
- [Leyton](https://www.leyton-lighting.co.uk/)
- [Liteline](https://www.liteline.com/page/oncloud)
- [Lutec](https://www.lutec.com/segments/connected)
- [Philips Smart LED lights with WiZ Connected](https://www.usa.lighting.philips.com/consumer/smart-wifi-led)
- [Spex](https://spexlighting.com/pages/smart-lights)
- [SLV](https://www.slv.com/)
- [Trenz](https://trenzlighting.com/pages/smart-lights)
- [Trio](https://wiz.trio-lighting.com/)
- [Wofi](https://wofi-wiz.com/)

The {% term integration %} can report the state of occupancy sensors that have been linked to a device.

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "The IP address of the WiZ device. Leave it empty to select one of the devices discovered on your network."
Signing key:
  description: "Only needed for devices with newer firmware that reject commands that are not signed. See [Signing key for newer firmware](#signing-key-for-newer-firmware)."
{% endconfiguration_basic %}

## Connect WiZ devices to your network

To connect a WiZ device to your Wi-Fi network, please follow the instructions in the [WiZ app](https://www.wizconnected.com/en-us/explore-wiz/app) (available for iOS and Android).
If you have further questions, please have a look at the [WiZ Support Page](https://www.wizconnected.com/en-us/support/faq).

### Enable local connectivity

The {% term integration %} needs to communicate locally with the WiZ device. Local communication is turned on by default, but you can turn it on or off in the WiZ app.

To turn on local communication:

1. Open the WiZ app on your phone.
2. Open the settings menu in the upper-right corner.
3. Select **Security**.
4. Turn on **Allow local** and **Allow all controls**.

In older versions of the WiZ app, the settings menu is in the upper-left corner, and the switch is called **Allow local communication**.

### Signing key for newer firmware

Devices with newer firmware only accept commands that are signed with the signing key of your WiZ home. Without the key, Home Assistant still shows the state of the device, but turning it on or off, or changing its settings, fails with the error **Error while communicating with the WiZ device**.

To get the signing key:

1. In the WiZ app, export the local integration of your home. The app gives you a link to a file. The link is only valid for 15 minutes.
2. Open the link and copy the value of `udp_signing_key` from the file.

All devices of the same WiZ home share the same signing key.

To add the signing key to a device that is already set up:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **WiZ**.
2. Next to the device, select the three dots {% icon "mdi:dots-vertical" %} menu, then select **Reconfigure**.
3. Paste the key in **Signing key** and select **Submit**.

You can also enter the key when you add a device. To remove the key, clear the field in **Reconfigure**.

### Occupancy sensors

The occupancy sensors will only be added once a motion event is detected. Home Assistant can detect the sensors if they turn on at least one device when the room is occupied, and turn off at least one device when the room is not occupied. Sensors that are not linked to a device cannot be detected.

When a device is linked to an occupancy sensor, by default, the sensor will be disabled for 30 minutes after manual control.

Devices linked to the occupancy sensor that was last controlled manually will show an unknown at startup. The state will be known the next time the light is controlled by the sensor.

### Power monitoring sensors

A power monitoring sensor is available on devices with the following hardware modules:

- ESP25_SOCKET_01
- ESP20_SHDW_31R
- ESP20_SHRGB_31R
- ESP20_SHTW_31R

### Effect speed

The speed of an effect can be controlled via a `number` {% term entity %}. The {% term entity %} will only be available when an effect has been set that allows the speed to be adjusted.
