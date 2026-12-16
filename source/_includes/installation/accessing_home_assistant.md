After you have installed Home Assistant on your {{ include.device }}, follow these steps to open it from the Home Assistant Installer:

1. Open the Home Assistant Installer.
   - If you closed it, start it again, as described in [Getting the Home Assistant Installer on your computer](#step-1-getting-the-home-assistant-installer-on-your-computer).
2. Select **Open Home Assistant**.
   - The installer shows this button when your {{ include.device }} is ready.

     ![The You're all set! screen with the Open Home Assistant button.](/images/installation/access-open-home-assistant.png)

   - If you started the installer again, it shows your new Home Assistant on its welcome screen instead, marked **Not set up yet**. Select it there.

     ![The welcome screen of the Home Assistant Installer. Under Home Assistant on your network, it lists Home at 192.168.1.30:8123, marked Not set up yet.](/images/installation/access-welcome-not-set-up.png)

   - If the installer shows **Your device didn't show up**, follow the tips that it shows. For example, make sure that your computer is on the same network as your {{ include.device }}, not on a guest network or a VPN.

     ![The Your device didn't show up message, with tips to check the device and the network, and other ways to find the device.](/images/installation/access-device-not-found.png)

   - Result: Home Assistant opens in your browser.

You can also enter <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> in the browser of your computer.

{% note %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at `http://homeassistant` or `http://X.X.X.X` (replace `X.X.X.X` with your {{ include.device }}’s IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with [onboarding](/getting-started/onboarding/).
