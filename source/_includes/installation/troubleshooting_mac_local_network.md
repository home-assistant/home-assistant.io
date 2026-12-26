{% details "The browser on your Mac is unable to connect to Home Assistant" %}

### Symptom: The browser on your Mac is unable to connect to Home Assistant

Home Assistant opens in one browser on your Mac, but another browser shows a message like "Unable to connect".
The address is correct, and the browser doesn't show a warning about HTTPS.

#### Description

On macOS 15 and later, each app needs permission to connect to devices on your local network.
Sometimes, macOS shows that an app has this permission, but it still blocks the app.
This can happen after the app updates itself.

#### Resolution

1. Go to **System Settings** > **Privacy & Security** > **Local Network**.
2. Turn off your browser, then turn it on again.
3. Quit your browser and open it again.
4. Open the address of Home Assistant again.
   - If it still doesn't open, restart your Mac.

{% enddetails %}
