---
description: Instructions on how to add XMPP notifications to Home Assistant.
ha_release: pre 0.7
ha_domain: xmpp
---

The **XMPP** {% term integration %} allows you to deliver notifications from Home Assistant to an [XMPP](https://xmpp.org/) account.

## Prerequisites

To set up the **XMPP** integration, you need your XMPP address (also known as Jabber ID or JID) and password. The integration does not support account registration.

If automatic server discovery is unavailable, you also need the XMPP server's hostname or IP address and port.

{% include integrations/config_flow.md %}

{% configuration_basic %}

XMPP address:
  description: "The XMPP address (Jabber ID or JID) of the account used to send messages. Include the domain, for example, `your_name@example.org`."
Password:
  description: "The password for your XMPP account."
Host (optional):
  description: "The hostname or IP address of the XMPP server."
Port:
  description: "The port of the XMPP server. The default is 5222."
Use TLS:
  description: "Enable TLS to encrypt the connection to the XMPP server."
Verify SSL certificate:
  description: "Whether to verify the SSL certificate of the server. Disable if the server uses a self-signed or otherwise invalid certificate.
{% endconfiguration %}

## Configuration options

The integration provides the following configuration options:

{% configuration_basic %}
XMPP resource:
    description: "The identifier for this client connection. This is used to distinguish between multiple connections from the same XMPP account."
{% endconfiguration_basic %}

## Adding recipients

During setup, your own XMPP address is automatically added as a recipient, allowing you to send notifications to yourself.

To add more recipients, choose one of the following options:

- **{% icon "mdi:plus" %} Add chat** to send notifications as direct messages to another XMPP user.
- **{% icon "mdi:plus" %} Add groupchat** to send notifications to an XMPP chat room.

{% note %}

Legacy notifiers support either a single groupchat or one or more chat recipients, but cannot combine both.

{% endnote %}

## XMPP automation examples

You can send text messages and images as well as other files through XMPP.

### XMPP text message

Here are some examples on how to set up a script, that can be run from an automation.

Number 1 shows a classical, text-only message. The Title is optional, although if omitted,
it will be set to the component's `title` configuration variable. To keep it empty, set it to `""`.

```yaml
# Example script.yaml entry
1_send_jabber_message:
  alias: "Text only XMPP message"
  sequence:
    - action: notify.jabber  # from notify.NOTIFIER_NAME
      data:
        title: "Optional Title"
        message: "My funny or witty message"
```

### XMPP image message

You can send images or files from locally stored files or remote web locations via XMPP's HTTP Upload feature.
To send files and images, your XMPP server must support [XEP_0363](https://xmpp.org/extensions/xep-0363.html).

{% note %}
Be aware that images are uploaded onto the XMPP server of your provider. They reside there un-encrypted and could be accessed by the server admins. Usually images are deleted after a few days.<br>
<br>
Home Assistant supports TLS encryption. Disable the **Use TLS** option only if needed.
{% endnote %}

Number 2 sends only an image, retrieved from the URL. The TLS connection to get the image is also not verified (use with caution).

```yaml
# Example script.yaml entry
2_send_jabber_message_with_image_url:
  alias: "Send Image via Jabber from website"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url: "https://www.graz.at:8443/webcam_neu/getimg.php"
          verify: false
```

Number 3 sends an image from a local path.

```yaml
# Example script.yaml entry
3_send_jabber_message_with_local_image_path:
  alias: "Send Image via Jabber from local file"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          path: "/home/homeassistant/super_view.jpg"
```

### XMPP file message


Number 4 sends a text-file, retrieved from GitHub, renamed to `Hass_Cheatsheet.txt` to be viewable on a mobile Android device, as most don't offer any application to view `.md` files. Optionally you can add a timeout for the HTTP upload in seconds.

```yaml      
# Example script.yaml entry
4_send_jabber_message_with_file:
  alias: "Send text file via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url: "https://raw.githubusercontent.com/arsaboo/homeassistant-config/master/HASS%20Cheatsheet.md"
          path: "Hass_Cheatsheet.txt"
          timeout: 10
```

### Templating

Number 5 sends an image retrieved from a URL, and an additional text message with `title` and `message`.

```yaml
# Example script.yaml entry
5_send_jabber_message_with_image_and_text:
  alias: "Send Image and Text via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: "The Time is now"
        message: "{{ now() }}, templating works as well..."
        data:
          url: "https://github.com/home-assistant/home-assistant.io/raw/next/source/images/favicon-192x192.png"
```

Number 6 sends an image from a templated URL.

```yaml
# Example script.yaml entry
6_send_jabber_message_with_image_from_url_template:
  alias: "Send Image from template URL via Jabber"
  sequence:
    - action: notify.jabber
      data:
        title: ""
        message: ""
        data:
          url_template: "https://www.foto-webcam.eu/webcam/dornbirn/{{ now().year }}/{{ '%02d' % now().month }}/{{ '%02d' % now().day }}/{{ '%02d' % now().hour }}{{ (now().minute + 58) % 60 // 10}}0_hd.jpg"
```

The possible source of a file is prioritized and only one will be picked up. `url_template` has the highest priority; next is `url` then `path_template` and finally if none of them are defined `path` would be used. `path` will be used to eliminate file extension guessing for unknown URL downloads. Only the file extension will be left, as Home Assistant changes the filename to a random string for added privacy.

To find out more about notifications, please see the [getting started with automation page](/getting-started/automation/).
