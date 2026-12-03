After you have installed Home Assistant on your {{ include.device }}, follow these steps to open it from the Home Assistant Installer:

1. Open the Home Assistant Installer.
   - If you closed it, start it again. For the steps, refer to the section for your computer: [Windows](/installation/using-installer/#windows), [macOS](/installation/using-installer/#macos), or [Linux](/installation/using-installer/#linux).
2. Select **Open Home Assistant**.
   - The installer shows this button when your {{ include.device }} is ready.
   - If you started the installer again, it shows your new Home Assistant on its welcome screen instead, marked **Not set up yet**. Select it there.
   - If the installer shows **Your device didn't show up**, follow the tips that it shows. For example, make sure that your computer is on the same network as your {{ include.device }}, not on a guest network or a VPN.
   - Result: Home Assistant opens in your browser.

You can also enter <a href="http://homeassistant.local" target="_blank">homeassistant.local</a> in the browser of your computer.

{% note %}
If you are running an older Windows version or have a stricter network configuration, you might need to access Home Assistant at <a href="http://homeassistant" target="_blank">homeassistant</a> or `http://X.X.X.X` (replace X.X.X.X with your {{ include.device }}’s IP address).

If Home Assistant does not open without a port number, try <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>, <a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a>, or `http://X.X.X.X:8123`.
If port `80` is already in use, for example, if you use a reverse proxy, Home Assistant uses port `8123`.
{% endnote %}

With the Home Assistant Operating System installed and accessible, you can continue with onboarding.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}
