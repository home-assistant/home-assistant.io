---
description: Instructions on how to set up MQTT within Home Assistant.
featured: true
ha_release: pre 0.7
ha_domain: mqtt
---

MQTT (aka MQ Telemetry Transport) is a machine-to-machine or "Internet of Things" connectivity protocol on top of TCP/IP. It allows extremely lightweight publish/subscribe messaging transport.

{% include integrations/config_flow.md %}

MQTT devices and entities can be set up through [MQTT discovery](#mqtt-discovery) or [added manually](#manual-configured-mqtt-items) via YAML or [subentries](#adding-an-mqtt-device-via-a-subentry).

<a name="configuration-via-mqtt-discovery"></a><a name="configuration-via-yaml"></a><a name="configuration-via-subentries"></a>The table below shows which configuration methods each MQTT platform supports. Select a platform to see its configuration options.

| Platform | [YAML](#manual-configured-mqtt-items) | [Discovery](#mqtt-discovery) | [Subentry](#adding-an-mqtt-device-via-a-subentry) |
| :--- | :---: | :---: | :---: |
| [Alarm control panel](/integrations/alarm_control_panel.mqtt/) | ✅ | ✅ | ✅ |
| [Binary sensor](/integrations/binary_sensor.mqtt/) | ✅ | ✅ | ✅ |
| [Button](/integrations/button.mqtt/) | ✅ | ✅ | ✅ |
| [Camera](/integrations/camera.mqtt/) | ✅ | ✅ | ❌ |
| [Climate (HVAC)](/integrations/climate.mqtt/) | ✅ | ✅ | ✅ |
| [Cover](/integrations/cover.mqtt/) | ✅ | ✅ | ✅ |
| [Date](/integrations/date.mqtt/) | ✅ | ✅ | ✅ |
| [Date/Time](/integrations/datetime.mqtt/) | ✅ | ✅ | ✅ |
| [Device tracker](/integrations/device_tracker.mqtt/) | ✅ | ✅ | ❌ |
| [Device trigger](/integrations/device_trigger.mqtt/) | ❌ | ✅ | ❌ |
| [Event](/integrations/event.mqtt/) | ✅ | ✅ | ❌ |
| [Fan](/integrations/fan.mqtt/) | ✅ | ✅ | ✅ |
| [Humidifier](/integrations/humidifier.mqtt/) | ✅ | ✅ | ❌ |
| [Image](/integrations/image.mqtt/) | ✅ | ✅ | ✅ |
| [Infrared](/integrations/infrared.mqtt/) | ✅ | ✅ | ❌ |
| [Lawn mower](/integrations/lawn_mower.mqtt/) | ✅ | ✅ | ❌ |
| [Light](/integrations/light.mqtt/) | ✅ | ✅ | ✅ |
| [Lock](/integrations/lock.mqtt/) | ✅ | ✅ | ✅ |
| [Notify](/integrations/notify.mqtt/) | ✅ | ✅ | ✅ |
| [Number](/integrations/number.mqtt/) | ✅ | ✅ | ✅ |
| [Scene](/integrations/scene.mqtt/) | ✅ | ✅ | ❌ |
| [Select](/integrations/select.mqtt/) | ✅ | ✅ | ✅ |
| [Sensor](/integrations/sensor.mqtt/) | ✅ | ✅ | ✅ |
| [Siren](/integrations/siren.mqtt/) | ✅ | ✅ | ✅ |
| [Switch](/integrations/switch.mqtt/) | ✅ | ✅ | ✅ |
| [Tag scanner](/integrations/tag.mqtt/) | ❌ | ✅ | ❌ |
| [Text](/integrations/text.mqtt/) | ✅ | ✅ | ✅ |
| [Time](/integrations/time.mqtt/) | ✅ | ✅ | ✅ |
| [Update](/integrations/update.mqtt/) | ✅ | ✅ | ❌ |
| [Vacuum](/integrations/vacuum.mqtt/) | ✅ | ✅ | ❌ |
| [Valve](/integrations/valve.mqtt/) | ✅ | ✅ | ✅ |
| [Water heater](/integrations/water_heater.mqtt/) | ✅ | ✅ | ✅ |

<a name="adding-an-mqtt-device-via-a-subentry"></a>To add an MQTT device via a subentry, follow these steps:

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the MQTT integration.
3. Add a subentry via {% my integrations title="**Settings** > **Devices & services**" %}, select {% icon "mdi:dots-vertical" %}, and select **Add MQTT device**.

A device context and one or more entities can be added to the subentry.

Your first step to get MQTT and Home Assistant working is to choose a broker.

The easiest option is to install the official Mosquitto Broker app for Home Assistant (formerly known as Mosquitto Broker add-on). You can choose to set up and configure this app automatically when you set up the MQTT integration. Home Assistant will automatically generate and assign a safe username and password, and no further attention is required. This also works if you have already set up this app yourself in advance.
You can set up additional logins for your MQTT devices and services using the [Mosquitto app configuration](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto).
Home Assistant can also connect to the Mosquitto app through a Unix socket instead of the network. See [Connecting through a Unix socket](#connecting-through-a-unix-socket).

{% important %}
When MQTT is set up with the official Mosquitto MQTT broker app, the broker's credentials are generated and kept secret. If the official Mosquitto MQTT broker needs to be re-installed, make sure you save a copy of the app user options, like the additional logins. After re-installing the app, the MQTT integration will automatically update the new password for the re-installed broker. It will then reconnect automatically.
{% endimportant %}

 Alternatively, you can use a different MQTT broker that you configure yourself, ensuring it is compatible with Home Assistant.

## Setting up a broker

While public MQTT brokers are available, the easiest and most private option is running your own.

The recommended setup method is to use the [Mosquitto MQTT broker app](https://github.com/home-assistant/hassio-addons/blob/master/mosquitto/DOCS.md).

{% warning %}
Neither ActiveMQ MQTT broker nor the RabbitMQ MQTT Plugin are supported, use a known working broker like Mosquitto instead.
There are [at least two](https://issues.apache.org/jira/browse/AMQ-6360) [issues](https://issues.apache.org/jira/browse/AMQ-6575) with the ActiveMQ MQTT broker which break MQTT message retention.
{% endwarning %}

## Broker configuration

MQTT broker settings are configured when the MQTT integration is first set up and can be changed later if needed.

Add the MQTT integration. On Home Assistant OS, first select **Manually enter the MQTT broker connection details**. Then choose how Home Assistant connects to your broker:

- **Over the network (hostname or IP address)**: Provide your broker's hostname (or IP address), optionally the port (default `1883`), and (if required) the username and password that Home Assistant should use.
- **Through a unix socket**: Provide the path of the Unix socket of your broker and (if required) the username and password that Home Assistant should use. See [Connecting through a Unix socket](#connecting-through-a-unix-socket).

To change the settings later, follow these steps:

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the MQTT integration.
3. Select {% icon "mdi:dots-vertical" %} **Menu**, and then select **Reconfigure**.
4. Select **Over the network (hostname or IP address)** or **Through a unix socket**. The configured option is marked with a check mark (✓). During an automatic fallback to the network, the Unix socket stays marked, because it is still the configured option.

MQTT subentries can also be reconfigured. Additional entities can be added, or an entity can be removed from the sub entry. Each MQTT subentry holds one MQTT device. The MQTT device must have at least one entity.

{% important %}
If you experience an error message like `Failed to connect due to exception: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed`, then check the collapse section `Other settings` and set [Broker certificate validation](/integrations/mqtt/#broker-certificate-validation) to `Auto`.
{% endimportant %}

### Other broker configuration settings

Additional broker configuration options include setting a custom client ID, configuring a client certificate and key for authentication, and enabling TLS validation of the broker's certificate to ensure a secure connection. To access these settings, open the MQTT broker settings, and expand **Other settings**. The client certificate, TLS, and WebSocket settings are only available when Home Assistant connects over the network. The client ID and keep alive settings are also available when Home Assistant connects through a Unix socket.

#### Alternative client ID

You can set a custom MQTT client ID, this can help when debugging. Mind that the client ID must be unique. Leave this settings default if you want Home Assistant to generate a unique ID.

#### Keep alive

The time in seconds between sending keep alive messages for this client. The default is 60 seconds. The keep alive setting should be at least 15 seconds.

#### Broker certificate validation

To enable a secure connection to the broker, the broker certificate should be validated. If your broker uses a trusted certificate, then choose **Auto**. This validates the broker certificate against the bundled certificate authority (CA) certificates. If a self-signed certificate is used, select **Custom**. A custom PEM- or DER-encoded CA certificate can be uploaded. Select **Next** to show the control to upload the CA certificate.
Instead of uploading the CA certificate, you can enter the path to a PEM-encoded CA certificate file in **Custom CA certificate file path**, for example `/ssl/mqtt_ca.crt`. You cannot upload a CA certificate and enter a file path at the same time.
If the server certificate does not match the hostname then validation will fail. To allow a connection without the verification of the hostname, turn the **Ignore broker certificate validation** switch on.

#### MQTT Protocol

Home Assistant requires that your broker supports MQTT protocol version `5`. Most MQTT brokers, like the official "Mosquitto broker" App will support MQTT protocol version `5`.

#### Securing the connection

With a secure broker connection, it is possible to use a client certificate for authentication. To set the client certificate and private key, turn on the option **Use a client certificate** and select **Next** to reveal file upload controls. A client certificate and the corresponding private key must be uploaded together. Both client certificate and private key must be either PEM- or DER-encoded. If the private key is encrypted with a password, ensure you supply the correct password when uploading the client certificate and key files.

Instead of uploading the client certificate and private key, you can load them from files. Enter the paths in **Client certificate file path** and **Private key file path**, for example `/ssl/mqtt_client.crt` and `/ssl/mqtt_client.key`. Loading certificates from files makes it easier to renew them, as you only need to replace the files. Keep the following in mind:

- The files must be PEM-encoded, and the private key file must not be encrypted with a password.
- The file paths must be absolute, for example `/ssl/mqtt_client.crt`.
- For each certificate or key, either upload a file or enter a file path, not both.
- The client certificate and private key must both be uploaded, or both be loaded from files.
- The client certificate and private key files are only used when **Use a client certificate** is turned on. The CA certificate file is only used when **Broker certificate validation** is set to **Custom**.
- The files are loaded when MQTT is set up. A renewed certificate is used after MQTT is reloaded or Home Assistant is restarted. If the files cannot be loaded when MQTT is set up, for example while they are being renewed, Home Assistant retries setting up MQTT.

To learn how to create client certificates and set up the Mosquitto broker to require them, see [Setting up client certificate authentication](#setting-up-client-certificate-authentication).

#### Client certificate expiry

Home Assistant checks when the loaded client certificate expires, when MQTT is set up and once a day after that. If the client certificate expires within 30 days, or within the last third of its validity for certificates that are valid for a shorter time, a [repair issue](/integrations/repairs/) is created:

- If the client certificate was uploaded, upload a renewed client certificate and private key by reconfiguring the MQTT broker settings.
- If the client certificate is loaded from a file, and a renewed certificate is installed in that file, the repair offers to reload MQTT, so the renewed certificate is used.
- If the client certificate is loaded from a file, but no renewed certificate is installed yet, replace the client certificate and private key files with renewed ones.
- If the installed client certificate, private key, or CA certificate file cannot be loaded, or the client certificate and private key do not match, the repair tells you which file has a problem. MQTT keeps using the certificate that was loaded, but might not start correctly after a restart until the files are fixed. The files are checked once a day. To check them right away after fixing them, reload the MQTT integration.

Because the check runs once a day, certificates that are valid for less than 3 days can expire before a repair issue is created. If you use such short-lived certificates, reload the MQTT integration after each renewal, for example with an automation.

#### Using WebSockets as transport

You can select `websockets` as the transport method if your MQTT broker supports it. When you select `websockets` and select **Next**, you will be able to add a WebSockets path (default is `/`) and WebSockets headers (optional). The target WebSockets URI `ws://{broker}:{port}{ws_path}` is built with the `broker`, `port`, and `ws_path` (WebSocket path) settings.
To configure the WebSocket's headers, supply a valid JSON dictionary string. For example, `{ "Authorization": "token" , "x-header": "some header"}`. The default transport method is `tcp`. The WebSockets transport can be secured using TLS and optionally using user credentials or a client certificate.

{% note %}
A configured client certificate will only be active if broker certificate validation is enabled.
{% endnote %}

### Connecting through a Unix socket

Instead of connecting over the network, Home Assistant can connect to the MQTT broker through a Unix socket. The broker must listen on a Unix socket, and Home Assistant must be able to access the socket file.

To connect through a Unix socket, add the MQTT integration or reconfigure it as described in [Broker configuration](#broker-configuration), and select **Through a unix socket**. Then enter the following:

- **Socket path**: The absolute path of the Unix socket of your broker, as seen from Home Assistant, for example `/share/core-mosquitto/mosquitto.sock`.
- **Username** and **Password**: The login that Home Assistant uses to connect to the broker, if required.
- **Other settings** (optional): A custom [client ID](#alternative-client-id) and the [keep alive](#keep-alive) time. To access these settings, expand **Other settings**.

If no Unix socket is found at the path you entered, Home Assistant shows an error. Check that the path is correct and absolute, and that the socket is accessible to Home Assistant.

Connections through a Unix socket do not use TLS, a client certificate, or WebSockets. The host, port, TLS, and WebSocket settings are kept, and are used again when you switch back to a connection over the network, but they are ignored as long as the Unix socket is in use.

To switch back to a connection over the network, reconfigure the MQTT broker settings and select **Over the network (hostname or IP address)**.

#### Turning on the Unix socket in the Mosquitto broker app

The Mosquitto broker app has an optional **Unix socket** option, which is turned off by default. When you turn it on, the app creates a Unix socket at `/share/<app hostname>/mosquitto.sock` in addition to its network ports. For the official Mosquitto broker app, the socket is `/share/core-mosquitto/mosquitto.sock`. Home Assistant sees the same path.

{% warning %}
Every app with write access to the `share` folder can replace the socket and capture the login of a client that connects through it. Only turn on the **Unix socket** option if you trust all apps that have this access.
{% endwarning %}

1. Go to {% my supervisor_addon title="**Settings** > **Apps** > **Mosquitto broker**" addon="core_mosquitto" %} and select the **Configuration** tab.
2. Turn on **Show unused optional configuration options**. The **Unix socket** option is hidden until it is set.
3. Turn on the **Unix socket** option.
4. Save the configuration and restart the app.

Keep the following in mind:

- The app needs read and write access to the `share` folder to create the socket.
- The socket is owned by `root` and the `root` group, and is readable and writable by both. Other users cannot connect. Home Assistant Core runs as `root`, so it can connect. Apps that run as another user and are not in the `root` group cannot connect through the socket.
- Connections through the socket use the same logins as the network ports.

#### Connecting to the Unix socket of the Mosquitto broker app

When the app offers a Unix socket that Home Assistant can reach, the automatic setup of the MQTT integration and the discovery of the app ask how Home Assistant connects. Select **Through the unix socket (recommended)** to use the socket, or **Over the network**. Existing MQTT integration entries are not converted automatically. To use the Unix socket for an existing entry, reconfigure the MQTT broker settings and select **Through a unix socket**.

If the MQTT integration already connects to the Mosquitto broker app over the network, and the app offers a Unix socket, Home Assistant shows the repair **The Mosquitto broker app offers a unix socket** when the MQTT integration is set up. Open {% my repairs title="**Settings** > **System** > **Repairs**" %} and select **Submit** to connect through the Unix socket. The network settings are kept, so Home Assistant connects over the network if the Unix socket is not available. Home Assistant only shows this repair if the host, port, and username of the MQTT broker settings match the Mosquitto broker app. For other entries, for example an entry that uses an additional login of the app, reconfigure the MQTT broker settings manually.

#### Adding a Unix socket listener to a standalone Mosquitto broker

If you run Mosquitto yourself, add a Unix socket listener to your Mosquitto configuration. Mosquitto creates the socket file when it starts:

```text
listener 1883 localhost
listener 0 /path/to/mosquitto.sock
protocol mqtt
```

Adding a `listener` line disables the default listener of Mosquitto, which accepts connections on port `1883` from the local machine only. The `listener 1883 localhost` line in the example keeps that behavior. If your existing listener uses another port or address, use those values instead. If your configuration has the global options `port` or `bind_address`, remove them and move their values into the `listener` line. If your configuration already has `listener` lines, keep them and only add the Unix socket listener.

As soon as a `listener` is defined, Mosquitto 2.x no longer allows anonymous connections by default. If your broker used the default listener without authentication settings, configure authentication first, for example with a `password_file`. Otherwise both your existing clients and the connection through the Unix socket are rejected. Use the same authentication settings as for your other listeners. Restart Mosquitto to apply the changes. Then enter the path of the socket as **Socket path** in the MQTT broker settings.

Home Assistant must be able to read and write the socket path. If Home Assistant runs in a container, make the path available to the container, for example by mounting the folder that contains the socket as a shared volume in both containers, and enter the path as seen from Home Assistant.

#### Fallback to the network connection

If Home Assistant cannot connect through the Unix socket of the Mosquitto broker app, Home Assistant connects over the network instead, as long as the broker is reachable that way. The saved hostname must match the hostname advertised by the Mosquitto broker app. Home Assistant then checks whether it can connect using the saved port and login. Entries created by the app setup or discovery, and entries that were switched from the network to the Unix socket, have these settings. An entry that was set up manually with only a socket path has no hostname, so it has no fallback. If the broker rejects the login through the Unix socket, Home Assistant asks you to reauthenticate instead.

The broker settings are not changed. Home Assistant keeps checking the Unix socket, and switches back as soon as it can connect through it. After a restart, Home Assistant always tries the Unix socket first.

This happens, for example, when the **Unix socket** option of the app is turned off. This is also the default after the app is reinstalled, so turn the option on again after you reinstall the app. If the app no longer offers a Unix socket, Home Assistant creates the repair **The MQTT unix socket is not available**. Open {% my repairs title="**Settings** > **System** > **Repairs**" %} and select **Submit** to make the connection over the network permanent. Submitting the repair replaces the saved hostname, port, username, and password with the values the Mosquitto broker app reports. If you use a custom login or another port, for example a TLS port, do not submit the repair. Reconfigure the network connection instead, as described in [Broker configuration](#broker-configuration). If you turn on the **Unix socket** option again instead, Home Assistant switches back to the Unix socket and removes the repair.

### Setting up client certificate authentication

With client certificate authentication, the MQTT broker only accepts clients that present a certificate signed by a certificate authority (CA) that the broker trusts. Public certificate authorities, like Let's Encrypt, do not issue client certificates. You create your own CA, and use it to sign a certificate for the broker and a certificate for Home Assistant.

The steps below use [OpenSSL](https://www.openssl.org/). You can run the commands on your computer, or on your Home Assistant system using the [Terminal & SSH app](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_ssh).

#### Creating the certificates

1. Create the CA certificate and its private key. The CA certificate is valid for 10 years.

   ```bash
   openssl req -x509 -newkey rsa:4096 -sha256 -days 3650 -nodes \
     -keyout mqtt_ca.key -out mqtt_ca.crt -subj "/CN=MQTT CA"
   ```

   Keep `mqtt_ca.key` in a safe place, and do not copy it to your MQTT broker or to Home Assistant. You need it to sign renewed certificates.

2. Create the certificate for the MQTT broker. The certificate must include the hostname that Home Assistant uses to connect to the broker. When you use the Mosquitto broker app, Home Assistant connects to `core-mosquitto`. Add other hostnames or IP addresses of your broker to `subjectAltName` if other clients connect to the broker using TLS, for example `DNS:homeassistant.local,IP:192.168.1.10`.

   ```bash
   openssl req -newkey rsa:2048 -nodes -keyout mqtt_server.key \
     -out mqtt_server.csr -subj "/CN=core-mosquitto"
   printf "subjectAltName=DNS:core-mosquitto\nextendedKeyUsage=serverAuth\n" > mqtt_server.ext
   openssl x509 -req -in mqtt_server.csr -CA mqtt_ca.crt -CAkey mqtt_ca.key \
     -CAcreateserial -sha256 -days 365 -extfile mqtt_server.ext -out mqtt_server.crt
   ```

3. Create the client certificate for Home Assistant. The private key is not encrypted, so Home Assistant can load it from a file.

   ```bash
   openssl req -newkey rsa:2048 -nodes -keyout mqtt_client.key \
     -out mqtt_client.csr -subj "/CN=homeassistant"
   printf "extendedKeyUsage=clientAuth\n" > mqtt_client.ext
   openssl x509 -req -in mqtt_client.csr -CA mqtt_ca.crt -CAkey mqtt_ca.key \
     -CAcreateserial -sha256 -days 365 -extfile mqtt_client.ext -out mqtt_client.crt
   ```

4. Copy `mqtt_ca.crt`, `mqtt_server.crt`, `mqtt_server.key`, `mqtt_client.crt`, and `mqtt_client.key` to the `ssl` folder of your Home Assistant system, for example using the [Samba share app](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_samba).

#### Setting up the Mosquitto broker app

1. Open the [Mosquitto broker app configuration](https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto) and go to the **Configuration** tab.
2. Set the following options:

   ```yaml
   certfile: mqtt_server.crt
   keyfile: mqtt_server.key
   cafile: mqtt_ca.crt
   require_certificate: true
   ```

3. Save the configuration and restart the app.

With `require_certificate` turned on, clients that connect on the encrypted ports (by default `8883`, and `8884` for WebSockets) must present a client certificate signed by your CA, and must also log in with a username and password. Unencrypted connections on ports `1883` and `1884` are not affected. To stop exposing the unencrypted ports on your network, remove these ports in the **Network** section of the app configuration. Home Assistant and other apps can still connect to the unencrypted ports internally.

#### Setting up a standalone Mosquitto broker

If you run Mosquitto yourself, copy `mqtt_ca.crt`, `mqtt_server.crt`, and `mqtt_server.key` to your broker, for example to `/etc/mosquitto/certs/`, and add a TLS listener to your Mosquitto configuration:

```text
listener 8883
cafile /etc/mosquitto/certs/mqtt_ca.crt
certfile /etc/mosquitto/certs/mqtt_server.crt
keyfile /etc/mosquitto/certs/mqtt_server.key
require_certificate true
use_identity_as_username true
```

With `use_identity_as_username`, Mosquitto uses the common name (CN) of the client certificate, `homeassistant` in this example, as the username, and no password is needed. Make sure the certificate for the broker includes the hostname that Home Assistant uses to connect to the broker. Restart Mosquitto to apply the changes.

#### Setting up Home Assistant

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the MQTT integration.
3. Select {% icon "mdi:dots-vertical" %} **Menu**, select **Reconfigure**, and then select **Over the network (hostname or IP address)**.
4. Set **Port** to `8883`. When you use the Mosquitto broker app, keep `core-mosquitto` as **Broker**, and keep the username and password.
5. Expand **Other settings**, and set the following:
   - **Broker certificate validation**: **Custom**
   - **Custom CA certificate file path**: `/ssl/mqtt_ca.crt`
   - **Use a client certificate**: on
   - **Client certificate file path**: `/ssl/mqtt_client.crt`
   - **Private key file path**: `/ssl/mqtt_client.key`
6. Select **Submit**.

#### Renewing the client certificate

The client certificate in this example is valid for one year. Before it expires, create a renewed client certificate by repeating step 3 of [Creating the certificates](#creating-the-certificates), using the same CA. Then replace `mqtt_client.crt` and `mqtt_client.key` in the `ssl` folder. When the loaded certificate expires within 30 days, Home Assistant detects the renewed certificate, and a [repair issue](#client-certificate-expiry) offers to reload MQTT. You can also reload the MQTT integration yourself to use the renewed certificate right away. The certificate for the broker must be renewed in the same way: repeat step 2, replace `mqtt_server.crt` and `mqtt_server.key` on your broker, and restart the broker.

## Configure MQTT options

To change the options, follow these steps:

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the MQTT integration.
3. Select **Configure**, then **Re-configure MQTT**.
4. To open the MQTT options page, select **Next**.

### Change MQTT discovery options

The MQTT discovery options can be changed by following these steps:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}.
2. Find the MQTT integration and select it.
3. To open the MQTT discovery options page, select the **Configure MQTT Options** button.

### Discovery options

MQTT discovery is enabled by default. Discovery can be turned off. The prefix for the discovery topic (default `homeassistant`) can be changed here as well.
See also [MQTT Discovery section](#mqtt-discovery)

### Birth and last will messages

Home Assistant's MQTT integration supports so-called Birth and Last Will and Testament (LWT) messages. The former is used to send a message after the service has started, and the latter is used to notify other clients about a disconnected client. Note that the LWT message will be sent both in case of a clean disconnect (for example, Home Assistant shutting down) and in case of an unclean disconnect (for example, Home Assistant crashing or losing its network connection).

If a disabled entity is enabled and added after 30 seconds, the MQTT integration will be reloaded and will cause all discovered MQTT entities to be unloaded.
When MQTT starts up, all existing MQTT devices, entities, tags, and device triggers, will be unavailable until a discovery message is received and processed. A device or service that exposes the MQTT discovery should subscribe to the Birth message and use this as a trigger to send the [discovery payload](#discovery-payload). To avoid high IO loads on the MQTT broker, adding some random delay in sending the discovery payload is recommended.

Alternative approaches:

- Retaining the [discovery payload](#discovery-payload): This will store the discovery payload at the MQTT broker, and offer it to the MQTT integration as soon as it subscribes for MQTT discovery. When there are a lot of entities, this can cause high IO loads.
- Periodically resending the discovery payload: This can cause some delay, or a lot of IO if there are a lot of MQTT discovery messages.

By default, Home Assistant sends `online` and `offline` to `homeassistant/status`.

MQTT Birth and Last Will messages can be customized or disabled from the UI. To do this, select **Configure** on the integration page in the UI, then **Re-configure MQTT**, and then **Next**.

## Testing your setup

The `mosquitto` broker package ships command line tools (often as `*-clients` package) to send and receive MQTT messages. For sending test messages to a broker running on `localhost`, you can use [`mosquitto_pub`](https://mosquitto.org/man/mosquitto_pub-1.html), check the example below:

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/switch/1/on -m "Switch is ON"
```

Another way to send MQTT messages manually is to use the **MQTT** integration in the frontend. Select **Settings** on the left menu, select **Devices & services**, and select **Configure** in the **Mosquitto broker** tile. Enter something similar to the example below into the **topic** field under **Publish a packet** and select **Publish**.

1. Go to **{% my integrations title="Settings > Devices & services" %}**.
2. Select the Mosquitto broker integration, then select **Configure**.
3. Enter something similar to the example below into the **topic** field under **Publish a packet**. Select **Publish**.

```bash
   homeassistant/switch/1/power
```

and in the Payload field

```bash
   ON
```

In the **Listen to a topic** field, type `#` to see everything, or `homeassistant/switch/#` to just follow a published topic, then select **Start listening**. The messages should appear similar to the text below:

```bash
Message 23 received on homeassistant/switch/1/power/stat/POWER at 12:16 PM:
ON
QoS: 0 - Retain: false
Message 22 received on homeassistant/switch/1/power/stat/RESULT at 12:16 PM:
{
    "POWER": "ON"
}
QoS: 0 - Retain: false
```

For reading all messages sent on the topic `homeassistant` to a broker running on localhost:

```bash
mosquitto_sub -h 127.0.0.1 -v -t "homeassistant/#"
```

## MQTT map

The MQTT map shows how your MQTT devices and entities are set up, where their configuration comes from, and which topics they use. It helps to find out why an MQTT item does not work as expected, for example, when an entity listens to the wrong topic or was set up by an unexpected source.

To open the map, go to {% my config_mqtt title="**Settings** > **Devices & services** > **MQTT** > **Configure**" %} and select **Show map** in the **My network** card.

The broker is at the root of the map. Below the broker are the sources that set up MQTT items:

- **YAML**: items from your YAML configuration.
- **Added in the UI**: devices added as an MQTT subentry in the UI.
- **Other discovered**: discovered items without [origin](#discovery-messages) information.
- One node for each discovery origin, for example, a bridge that sends the discovery messages for its devices.

Each source links to its devices. Child devices and devices that set `via_device` are shown below their parent device. A device links to its entities, device triggers, and tags, and these link to the topics they subscribe or publish to. Entities and tag scanners without a device are grouped under **No linked device**.

### Using the map

- Select a node to focus on it. Everything that is not linked to it fades.
- Entities, device triggers, and tags are hidden in the legend by default. When you focus on a device, its entities, device triggers, and tags are shown. When you focus on an entity, device trigger, or tag, only that item is shown with its topics.
- Use the bar under the focused node to show its configuration with **Show configuration**, the more info dialog of an entity with **Show more info**, or the page of a device with **Go to device**.
- Use the search field to find nodes, **Filters** next to it to show only some sources, and the legend to show or hide types of nodes.
- Use **Tree view** to switch between the graph and a tree from left to right.

### Configuration of an item

The configuration panel shows the configuration of the selected item for each source that sets it up. What it shows depends on the item:

- An entity from [single component discovery](#single-component-discovery-payload) shows its discovery payload as JSON, with the discovery topic and the origin. You can switch it to YAML.
- An entity from YAML, a subentry, or device discovery shows its configuration as YAML, under the `mqtt` key and its platform key. An entity from YAML can only be matched to its configuration when it has a `unique_id`.
- A discovered device trigger or tag shows its discovery payload, with the discovery topic and the origin.
- A device from [device discovery](#device-discovery-payload) shows its device discovery payload with the discovery topic. The payload is built again from all its components, so it can differ from the payload the device sent: abbreviations and `~` are expanded, and the shared options are part of each component.
- A device that was discovered with its entities shows the device part of their configuration as YAML.
- For a device from YAML, the panel refers to the YAML configuration of its entities. For a device from a subentry, select **Reconfigure device** to change it in the UI.

### Messages of a topic

Select a topic to see its messages. The panel first shows the last 10 messages that Home Assistant kept for the topic, then new messages while it is open. You can format a JSON payload and see which values changed since the previous message.

A device trigger only receives messages while an automation uses it.

{% important %}
The configuration and payloads are shown as they are, without redaction. They can contain sensitive information, such as passwords or tokens. Be careful when you share a screenshot or a copied configuration or payload.
{% endimportant %}

## Naming of MQTT Entities

For every configured MQTT entity Home Assistant automatically assigns a unique `entity_id`. If the `unique_id` option is configured, you can change the `entity_id` after creation, and the changes are stored in the Entity Registry. The `entity_id` is generated when an item is loaded the first time.

If the `default_entity_id` option is set, then this will be used to generate the `entity_id`.
If, for example, we have configured a `sensor`, and we have set `default_entity_id` to `sensor.test`, then Home Assistant will try to assign `sensor.test` as `entity_id`. If `sensor.test` already exists, Home Assistant will append a suffix to make it unique, for example, `sensor.test_2`.

This means any MQTT entity which is part of a device will [automatically have its `friendly_name` attribute prefixed with the device name](https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name)

Unnamed `binary_sensor`, `button`, `number`, and `sensor` entities will now be named by their device class instead of being named "MQTT binary sensor" and similar.
It's allowed to set an MQTT entity's name to `None` (use `null` in YAML) to mark it as the main feature of a device.

Note that on each MQTT entity, the `has_entity_name` attribute will be set to `True`. More details [can be found here](https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name).

## MQTT device configuration

MQTT entities, device triggers, and tags can be linked to a device in the [device registry](https://contributors.home-assistant.io/core/integrations/device-registry/). With YAML and MQTT discovery, the device information is set with the `device` mapping, which can be abbreviated as `dev` in discovery messages. With subentries, the device information is set in the UI.

- At least one of `identifiers` or `connections` must be set to identify the device.
- For entities, the device information is only used when the entity has a `unique_id`.
- Entities, device triggers, and tags that use the same `identifiers` or `connections` are linked to the same device. When a device is shared, it is enough to set the shared `identifiers` or `connections` for the other items. It is recommended to always include the device `name`.
- When the device information of an entity changes to another device, for example with a discovery update or a changed YAML configuration, the entity is moved to the new device. The previous device is removed when no other entities, device triggers, or tags use it. A child device can't be moved to another parent device, see [child devices](#child-devices).

How the device information is set depends on the configuration method.

### Child devices

A physical device can be split into child devices, for example, the outlets of a power strip, or the channels of a multi-channel switch. A child device is a part of its parent device, and has its own name and entities. A child device uses the area of its parent device, unless another area is assigned to it, and is removed together with its parent device.

With YAML and single component discovery, a child device is set with the `child_device` mapping, which can be abbreviated as `cdev` in discovery messages. The `device` mapping then describes the parent device. With device discovery, child devices are listed in `child_devices` (`cdevs`), together with their components, see [device configuration with device discovery](#device-configuration-with-device-discovery).

- Only `identifiers` and `name` can be set for a child device. The `identifiers` are required. Other device information, like the `manufacturer`, belongs to the parent device.
- A child device requires the entity to have a `unique_id`.
- Child devices are not supported for device triggers, tags, and subentries.
- A child device can't be used as the `via_device` of another device.

When the `child_device` of an entity is added, changed, or removed, the entity is moved to the new device in the same way, and a child device that is no longer used is removed. When discovered items are removed, a parent device is kept as long as it has child devices, and is removed after its last child device when no other items use it.

When the `identifiers` of an existing MQTT device are used for a child device, the existing device is converted into a child device. It keeps its device ID, so automations that use the device keep working. If the existing device is still in use as a regular device, the conversion fails. An entity with that child device is then not added, and an error is logged. With a discovery update, the update is canceled, the entity keeps its current configuration and device, and a warning is logged. In that case, update the configuration of all items that use the device, and reload the MQTT integration.

A child device can't be moved to another parent device. When a child device's parent changes, the same thing happens as when a conversion fails. To move a child device to another parent device, remove the child device in Home Assistant, and reload the MQTT integration. The child device is then added again with its new parent device and keeps its device ID. With device discovery, removing the child device keeps the device discovery payload that has the new parent device, even if that payload has other components. With single component discovery, removing the child device can also clear the discovery payloads of its entities. The publisher then has to send them again.

### Device configuration in YAML

Add a `device` mapping to the configuration of each entity that is part of the device. In the example below, both sensors are linked to the same device:

```yaml
mqtt:
  - sensor:
      name: "Temperature"
      unique_id: "bedroom_temperature"
      state_topic: "home/bedroom/temperature"
      device:
        identifiers: "bedroom01"
        name: "Bedroom"
        manufacturer: "Bla electronics"
        model: "xya"
  - sensor:
      name: "Humidity"
      unique_id: "bedroom_humidity"
      state_topic: "home/bedroom/humidity"
      device:
        identifiers: "bedroom01"
        name: "Bedroom"
```

To link an entity to a [child device](#child-devices), add a `child_device` mapping to the `device` mapping. In the example below, the switch is linked to the child device `Outlet 1`, which is a part of the power strip. The power sensor is linked to the power strip itself:

```yaml
mqtt:
  - switch:
      name: "Switch"
      unique_id: "power_strip_outlet_1_switch"
      command_topic: "power_strip/outlet_1/set"
      device:
        identifiers: "power_strip"
        name: "Power strip"
        manufacturer: "Bla electronics"
        child_device:
          identifiers: "power_strip_outlet_1"
          name: "Outlet 1"
  - sensor:
      name: "Power"
      unique_id: "power_strip_power"
      state_topic: "power_strip/power"
      device_class: power
      unit_of_measurement: "W"
      device:
        identifiers: "power_strip"
        name: "Power strip"
```

### Device configuration with device discovery

With [device discovery](#device-discovery-payload), the `device` (`dev`) mapping is required and is set once, at the root of the discovery payload. It applies to all components in the payload and can't be overridden per component. Entity components must have a `unique_id`.

[Child devices](#child-devices) are listed in `child_devices`, which can be abbreviated as `cdevs`. Each child device has `identifiers`, an optional `name`, and its own `components` (`cmps`), which link to the child device. The device's components are listed in `components` at the root of the discovery payload, which is optional when child devices are listed. A `child_device` mapping is not allowed in the `device` mapping at the root of the discovery payload.

- Only entity components can be part of a child device, device triggers and tags can't.
- The component IDs must be unique across the device and its child devices, as they identify each component.
- The `identifiers` of a child device must be unique, and must differ from the `identifiers` of the device.
- The shared options at the root of the discovery payload, like `origin` and the `availability` options, also apply to the components of the child devices.

In the example below, each switch is linked to a child device of the power strip, and the power sensor is linked to the power strip itself:

```json
{
  "dev": {
    "ids": "power_strip",
    "name": "Power strip",
    "mf": "Bla electronics"
  },
  "o": {
    "name": "bla2mqtt"
  },
  "cdevs": [
    {
      "ids": "power_strip_outlet_1",
      "name": "Outlet 1",
      "cmps": {
        "outlet_1": {
          "p": "switch",
          "name": "Switch",
          "uniq_id": "power_strip_outlet_1_switch",
          "cmd_t": "power_strip/outlet_1/set"
        }
      }
    },
    {
      "ids": "power_strip_outlet_2",
      "name": "Outlet 2",
      "cmps": {
        "outlet_2": {
          "p": "switch",
          "name": "Switch",
          "uniq_id": "power_strip_outlet_2_switch",
          "cmd_t": "power_strip/outlet_2/set"
        }
      }
    }
  ],
  "cmps": {
    "power": {
      "p": "sensor",
      "name": "Power",
      "uniq_id": "power_strip_power",
      "stat_t": "power_strip/power",
      "dev_cla": "power",
      "unit_of_meas": "W"
    }
  }
}
```

A component can be moved between the device and its child devices, or between child devices, by moving it to another `components` mapping with the same component ID. To remove a component of a child device, omit it from the device discovery payload, as for the other components. To remove a child device, omit it from `child_devices`. Its components are removed with it, unless they were moved to another device in the same payload. See [removing components with device discovery](#removing-components-with-device-discovery).

### Device configuration with single component discovery

With [single component discovery](#single-component-discovery-payload), the `device` (`dev`) mapping is added to the discovery payload of each component that is part of the device. For device triggers, the `device` mapping is required. Device triggers and tags don't need a `unique_id`.

To link an entity to a [child device](#child-devices), add a `child_device` (`cdev`) mapping to the `device` mapping, the same way as in YAML. In the example below, the switch is linked to the child device `Outlet 1`, which is a part of the power strip.

Discovery topic: `homeassistant/switch/power_strip_outlet_1/config`

```json
{
  "name": "Switch",
  "uniq_id": "power_strip_outlet_1_switch",
  "cmd_t": "power_strip/outlet_1/set",
  "dev": {
    "ids": "power_strip",
    "name": "Power strip",
    "mf": "Bla electronics",
    "cdev": {
      "ids": "power_strip_outlet_1",
      "name": "Outlet 1"
    }
  },
  "o": {
    "name": "bla2mqtt"
  }
}
```

The power sensor is linked to the power strip itself, as its `device` mapping has no `child_device` mapping.

Discovery topic: `homeassistant/sensor/power_strip_power/config`

```json
{
  "name": "Power",
  "uniq_id": "power_strip_power",
  "stat_t": "power_strip/power",
  "dev_cla": "power",
  "unit_of_meas": "W",
  "dev": {
    "ids": "power_strip",
    "name": "Power strip"
  },
  "o": {
    "name": "bla2mqtt"
  }
}
```

The options in the `device` mapping can be abbreviated, see [supported abbreviations for device registry configuration](#supported-abbreviations-in-mqtt-discovery-messages).

### Device configuration with subentries

Each [subentry](#configuration-via-subentries) holds one MQTT device. The device details are set in the UI when the subentry is added or reconfigured. Child devices are not supported for subentries.

### Device configuration options

{% configuration mqtt.device %}
device:
  description: Information about the device to tie an MQTT entity, device trigger, or tag into the [device registry](https://contributors.home-assistant.io/core/integrations/device-registry/). At least one of `identifiers` or `connections` must be set to identify the device.
  required: false
  type: map
  keys:
    configuration_url:
      description: A link to the webpage that can manage the configuration of this device. Can be either an `http://`, `https://`, or an internal `homeassistant://` URL.
      required: false
      type: string
    connections:
      description: 'A list of connections of the device to the outside world as a list of tuples `[connection_type, connection_identifier]`. For example, the MAC address of a network interface: `"connections": [["mac", "02:5b:26:a8:dc:12"]]`.'
      required: false
      type: list
    hw_version:
      description: The hardware version of the device.
      required: false
      type: string
    identifiers:
      description: A list of IDs that uniquely identify the device. For example, a serial number.
      required: false
      type: [string, list]
    manufacturer:
      description: The manufacturer of the device.
      required: false
      type: string
    model:
      description: The model of the device.
      required: false
      type: string
    model_id:
      description: The model identifier of the device.
      required: false
      type: string
    name:
      description: The name of the device.
      required: false
      type: string
    serial_number:
      description: The serial number of the device.
      required: false
      type: string
    child_device:
      description: The [child device](#child-devices) of the device the entity is linked to. Requires a `unique_id`. Not supported for device triggers and tags. With device discovery, child devices are listed in `child_devices` instead, see [device configuration with device discovery](#device-configuration-with-device-discovery).
      required: false
      type: map
      keys:
        identifiers:
          description: A list of IDs that uniquely identify the child device.
          required: true
          type: [string, list]
        name:
          description: The name of the child device.
          required: false
          type: string
    suggested_area:
      description: Suggest an area if the device isn't in one yet.
      required: false
      type: string
    sw_version:
      description: The firmware version of the device.
      required: false
      type: string
    via_device:
      description: Identifier of a device that routes messages between this device and Home Assistant, like a hub or a bridge. This is used to show the device topology in Home Assistant. Use a [child device](#child-devices) for a part of a physical device instead. A child device can't be used as `via_device`.
      required: false
      type: string
{% endconfiguration %}

## Grouping entities

If the MQTT entity represents a group of other entities, the member entities can be made visible in the UI by setting the list of unique IDs of the member entities in the `group` configuration option of the entity group:

{% configuration_basic %}
group:
  description: A list of unique IDs of the member entities. Set this if the entity represents a group entity. Note that the member entities must be already configured before the member entities will become visible in the UI at the moment a group entity is loaded.
{% endconfiguration_basic %}

## MQTT Discovery

The discovery of MQTT devices will enable one to use MQTT devices with only minimal configuration effort on the side of Home Assistant. The configuration is done on the device itself and the topic used by the device. Similar to the [HTTP binary sensor](/integrations/http/#binary-sensor) and the [HTTP sensor](/integrations/http/#sensor). To prevent multiple identical entries if a device reconnects, a unique identifier is necessary. Two parts are required on the device side: The configuration topic, and the device configuration as payload.

MQTT discovery is enabled by default and the subscriptions to perform the discovery are done at Quality of Service level 0 by default. The default prefix for the discovery topic is `homeassistant`.
To disable discovery, or change the discovery QoS or prefix, see the [MQTT Options sections](#configure-mqtt-options).

{% note %}
Documentation on the MQTT components that support MQTT discovery [can be found here](/integrations/mqtt/#configuration-via-mqtt-discovery).
{% endnote %}

### Discovery messages

MQTT discovery supports two types of discovery messages:

- [Device discovery](/integrations/mqtt/#device-discovery-payload), which allows you to include several components in a single discovery message
- [Single component discovery](/integrations/mqtt/#single-component-discovery-payload), where you publish a separate discovery message for each component

If you use a device with multiple components, it is recommended to use MQTT device discovery. It reduces the number of messages sent, and allows you to send the device information only once.

#### Discovery topic

The discovery topic needs to follow a specific format:

```text
<discovery_prefix>/<component>/[<node_id>/]<object_id>/config
```

- `<discovery_prefix>`: The Discovery Prefix defaults to `homeassistant` and this prefix can be [changed](#discovery-options).
- `<component>`: One of the supported MQTT integrations, for example, `binary_sensor`, or `device` in case of device discovery.
- `<node_id>`: (*Optional*):  ID of the node providing the topic, this is not used by Home Assistant but may be used to structure the MQTT topic. The ID of the node must only consist of characters from the character class `[a-zA-Z0-9_-]` (alphanumerics, underscore and hyphen).
- `<object_id>`: The ID of the device. This allows for separate topics for each device. The ID of the device must only consist of characters from the character class `[a-zA-Z0-9_-]` (alphanumerics, underscore and hyphen).

> **Note:** The `<object_id>` in the topic does not influence the resulting `entity_id`; use `default_entity_id` if you need to control the `entity_id`.
The `<node_id>` is optional, and can be used by clients to subscribe to their own (command) topics by using one wildcard topic like `<discovery_prefix>/+/<node_id>/+/set`.

Best practice for entities with a `unique_id` is to set `<object_id>` to the `unique_id` and omit the `<node_id>`.

#### Device discovery payload

A device can send a discovery payload to expose all components for a device.
The `<component>` part in the discovery topic must be set to `device`.

As an alternative, it is also possible for a device [to send a discovery payload for each component](/integrations/mqtt/#single-component-discovery-payload) it wants to set up.

The shared options at the root level of the JSON message must include:

- `device` mapping (abbreviated as `dev`), see [MQTT device configuration](#device-configuration-with-device-discovery)
- `origin` mapping (abbreviated as `o`)

These mappings are mandatory and cannot be overridden at the entity/component level.

The components are listed in the `components` mapping (abbreviated as `cmps`). Components of [child devices](#child-devices) are listed in the `child_devices` list (abbreviated as `cdevs`), see [device configuration with device discovery](#device-configuration-with-device-discovery). At least one of them must be set.

Supported shared options are:

- The `availability` [options](/integrations/mqtt/#using-availability-topics).
- The `origin` (required) [options](/integrations/mqtt/#adding-information-about-the-origin-of-a-discovery-message)
- `command_topic`
- `state_topic`
- `qos`
- `encoding`

The component specific options are placed as mappings under the `components` key (abbreviated as `cmps`) like:

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "cmps": {
    "some_unique_component_id1": {
      "p": "sensor",
      "device_class":"temperature",
      "unit_of_measurement":"°C",
      "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
      "unique_id":"temp01ae_t"
    },
    "some_unique_id2": {
      "p": "sensor",
      "device_class":"humidity",
      "unit_of_measurement":"%",
      "value_template":"{% raw %}{{ value_json.humidity}}{% endraw %}",
      "unique_id":"temp01ae_h"
    }
  },
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

{% note %}
To see what each abbreviation stands for, refer to the [list of supported abbreviations in MQTT discovery messages](/integrations/mqtt/#supported-abbreviations-in-mqtt-discovery-messages).
{% endnote %}

The component IDs under the `components` (`cmps`) key, including those of the child devices, are used as part of the discovery identification and must be unique within the payload. A `platform` (`p`) config option is required for each component config that is added to identify the component platform. Also required is a `unique_id` for entity-based components.

<div class='note warning'>

A component config part in a device discovery payload must have the `platform` (`p`) option set with the name of the `component` and also must have at least one component specific config option. Entity components must have set the `unique_id` option and have a `device` context. The component IDs must be unique across the device and its child devices.

</div>

##### Removing components with device discovery

To remove the components, publish an empty (retained) string payload to the discovery topic. This will remove all components of the device, including disabled entities, and clear the published discovery payload. It will also remove the device entry if there are no further references to it. Removing the device in Home Assistant also clears all device discovery payloads that describe the device. A device that also has entities from YAML or from an MQTT device configured in the UI is kept. Only its components from device discovery are removed, and an error names the entities that keep the device.

A device discovery payload describes the desired state of the device. When an update omits a component or a child device that was discovered before, Home Assistant removes it, including disabled entities. The device, and the child devices that are still in the payload, keep their device ID. To remove the humidity sensor from the example above, publish the payload without it:

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "cmps": {
    "some_unique_component_id1": {
      "p": "sensor",
      "device_class":"temperature",
      "unit_of_measurement":"°C",
      "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
      "unique_id":"temp01ae_t"
    }
  },
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

{% warning %}
Components omitted from a device discovery payload are removed by comparing the payload with the configuration Home Assistant already knows. If a payload with omitted components is published while Home Assistant is stopped or restarting, the removed components are not cleaned up and their entities remain in the entity registry. Remove them manually.
{% endwarning %}

A child device is removed when it is omitted from `child_devices`, or listed without components. When a payload has no components left, the device is removed as well, if there are no further references to it.

To remove a single component that was discovered through device discovery, use its device discovery topic. An empty payload published to its old single component discovery topic, for example after a [migration to device discovery](#migration-from-single-component-to-device-discovery), does not remove it.

When an entity that was discovered through device discovery is removed from Home Assistant, the device discovery payload is not cleared, as that would remove all components of the device. The entity will be added again when a device discovery payload is received that still contains the component. To prevent this, disable the entity instead, or remove the component from the device discovery payload as described above.

Removing a child device in Home Assistant removes the child device and its entities, and the parent device when it has no other components or child devices left. The device discovery payloads that describe only that child device are cleared, so it is not added again unless the application publishes it again. When a device discovery payload that describes the child device also has other components, the child device is not removed. Home Assistant then shows an error with the topic and the application that publishes it. In that case, configure the application to remove the child device from the device discovery payload.

##### Migration from single component to device discovery

To allow a smooth migration from single component discovery to device discovery:

1. Ensure all entities have a `unique_id` and a `device` context.
2. Move the `object_id` inside the discovery payload, if that is available, or use a unique ID or the component.
3. Consider using the previous `node_id` as the new `object_id` of the device discovery topic.
4. Ensure the `unique_id` matches and the `device` context has the correct identifiers.
5. Send the following payload to all existing single component discovery topics: `{"migrate_discovery": true }`. This will unload the discovered item, but its settings will be retained.
6. Switch the discovery topic to the device discovery topic and include all the component configurations.
7. Clean up the single component discovery messages with an empty payload. This clears the retained messages at the broker, but does not remove the migrated components.

During the migration steps, INFO messages will be logged to inform you about the progress of the migration.

{% important %}
Consider testing the migration process in a non-production environment before applying it to a live system.
{% endimportant %}

#### Discovery migration example with a device automation and a sensor

**Step 1: Original single component discovery configurations:**

Discovery topic single: `homeassistant/device_automation/0AFFD2/bla1/config`
Discovery id: `0AFFD2 bla1` *(both `0AFFD2` and `bla1` from the discovery topic)*
Discovery payload single:

```json
{
  "device": {
    "identifiers": ["0AFFD2"],
    "name": "Test device"
  },
  "o": {
    "name": "foobar"
  },
  "automation_type": "trigger",
  "payload": "short_press",
  "topic": "foobar/triggers/button1",
  "type": "button_short_press",
  "subtype": "button_1"
}
```

Discovery topic single: `homeassistant/sensor/0AFFD2/bla2/config`
Discovery id: `0AFFD2 bla2` *(both `0AFFD2` and `bla2` from the discovery topic)*
Discovery payload single:

```json
{
  "device": {
    "identifiers": ["0AFFD2"],
    "name": "Test device"
  },
  "o": {
    "name": "foobar"
  },
  "state_topic": "foobar/sensor/sensor1",
  "unique_id": "bla_sensor001"
}
```

**Step 2: Initiate migration by publishing to both discovery topics:**

When these single component discovery payloads are processed, and we want to initiate migration to device discovery, we need to publish ...

```json
{"migrate_discovery": true }
```

... to both discovery topics ...

- `homeassistant/device_automation/0AFFD2/bla1/config`
- `homeassistant/sensor/0AFFD2/bla2/config`

{% important %}
Check the logs to ensure this step is executed correctly.
{% endimportant %}

**Step 3: Publish the new device discovery configuration:**

Discovery topic device: `homeassistant/device/0AFFD2/config`
Discovery id: `0AFFD2 bla` *(`0AFFD2`from discovery topic, `bla`: The key under `cmps` in the discovery payload)*
Discovery payload device:

```json
{
  "device": {
    "identifiers": [
      "0AFFD2"
    ]
  },
  "o": {
    "name": "foobar"
  },
  "cmps": {
    "bla1": {
      "p": "device_automation",
      "automation_type": "trigger",
      "payload": "short_press",
      "topic": "foobar/triggers/button1",
      "type": "button_short_press",
      "subtype": "button_1"
    },
    "bla2": {
      "p": "sensor",
      "state_topic": "foobar/sensor/sensor1",
      "unique_id": "bla_sensor001"
    }
  }
}
```

{% important %}
Check the logs to ensure the migration was successful.
{% endimportant %}

**Step 4: Clean up after successful migration:**

After the logs show a successful migration, the single component discovery topics can be cleaned up safely by publishing an empty payload to them. This does not remove the migrated components.
The logs should indicate if the discovery migration was successful.

**Optional: Rolling back the migration:**

To rollback publish ...

```json
{"migrate_discovery": true }
```

To the device discovery topic(s).
After that, re-publish the single component discovery payloads.
At last, clean up the device discovery payloads by publishing an empty payload.

Check the logs for every step.

#### Single component discovery payload

When using single component discovery messages, the `<component>` part in the discovery topic must be one of the supported MQTT platforms.

The options in the payload are only used to set up one specific component. If a device contains multiple components, it is recommended to use [device discovery](/integrations/mqtt/#device-discovery-payload) instead.

MQTT entities can share device configuration, meaning one entity can include the full device configuration and other entities can link to that device by only setting the shared `identifiers` or `connections`. It is recommended to also include the device `name`. See [MQTT device configuration](#device-configuration-with-single-component-discovery).

Example discovery payload:

```json
{
  "dev": {
    "ids": "ea334450945afc",
    "name": "Kitchen",
    "mf": "Bla electronics",
    "mdl": "xya",
    "sw": "1.0",
    "sn": "ea334450945afc",
    "hw": "1.0rev2"
  },
  "o": {
    "name":"bla2mqtt",
    "sw": "2.1",
    "url": "https://bla2mqtt.example.com/support"
  },
  "device_class":"temperature",
  "unit_of_measurement":"°C",
  "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
  "unique_id":"temp01ae_t",
  "state_topic":"sensorBedroom/state",
  "qos": 2
}
```

To remove the component, publish an empty string to the discovery topic. This will remove the component and clear the published discovery payload. It will also remove the device entry if there are no further references to it.

For more examples [see](/integrations/mqtt/#discovery-examples-with-component-discovery).

#### Discovery payload

The payload must be a serialized JSON dictionary and will be checked like an entry in your {% term "`configuration.yaml`" %} file if a new device is added, with the exception that unknown configuration keys are allowed but ignored. This means that missing variables will be filled with the integration's default values. All configuration variables which are *required* must be present in the payload. The reason for allowing unknown documentation keys is allow some backwards compatibility, software generating MQTT discovery messages can then be used with older Home Assistant versions which will simply ignore new features.

A discovery payload can be sent with a retain flag set. In that case, the discovery message will be stored at the MQTT broker and processed automatically when the MQTT integrations start. This method removes the need for it to be resent. A better approach, though, is for the software generating MQTT discovery messages to send discovery payload(s) when the MQTT integration sends the [Birth message](#birth-and-last-will-messages).

Subsequent messages on a topic where a valid payload has been received will be handled as a configuration update, and a configuration update with an empty payload will cause a previously discovered device to be deleted.

A base topic `~` may be defined in the payload to conserve memory when the same topic base is used multiple times.
In the value of configuration variables ending with `_topic`, `~` will be replaced with the base topic, if the `~` occurs at the beginning or end of the value.

Configuration variable names in the discovery payload may be abbreviated to conserve memory when sending a discovery message from memory constrained devices.

It is recommended to add information about the origin of MQTT entities by including the `origin` option (abbreviated as `o`) in the discovery payload. For device discovery, this information is required. The origin details will be logged in the core event log when an item is discovered or updated. Adding origin information helps with troubleshooting and provides valuable context about the source of MQTT messages in your Home Assistant setup.

Note: These options also support abbreviations, as shown in the table below.

{% configuration_basic %}
name:
  description: The name of the application that is the origin of the discovered MQTT item. (Required)
sw_version:
  description: Software version of the application that supplies the discovered MQTT item.
support_url:
  description: Support URL of the application that supplies the discovered MQTT item.
{% endconfiguration_basic %}

#### Supported abbreviations in MQTT discovery messages

{% details "Supported abbreviations" %}

```txt
    'act_t':               'action_topic',
    'act_tpl':             'action_template',
    'atype':               'automation_type',
    'aux_cmd_t':           'aux_command_topic',
    'aux_stat_t':          'aux_state_topic',
    'aux_stat_tpl':        'aux_state_template',
    'av_tones':            'available_tones',
    'avty':                'availability',
    'avty_mode':           'availability_mode',
    'avty_t':              'availability_topic',
    'avty_tpl':            'availability_template',
    'away_mode_cmd_t':     'away_mode_command_topic',
    'away_mode_stat_t':    'away_mode_state_topic',
    'away_mode_stat_tpl':  'away_mode_state_template',
    'b_tpl':               'blue_template',
    'bri_cmd_t':           'brightness_command_topic',
    'bri_cmd_tpl':         'brightness_command_template',
    'bri_scl':             'brightness_scale',
    'bri_stat_t':          'brightness_state_topic',
    'bri_tpl':             'brightness_template',
    'bri_val_tpl':         'brightness_value_template',
    'cdevs':               'child_devices',
    'clsd_tilt_pos':       'closed_tilt_positions',
    'clr_temp_cmd_tpl':    'color_temp_command_template',
    'clr_temp_cmd_t':      'color_temp_command_topic',
    'clr_temp_k':           'color_temp_kelvin',
    'clr_temp_stat_t':     'color_temp_state_topic',
    'clr_temp_tpl':        'color_temp_template',
    'clr_temp_val_tpl':    'color_temp_value_template',
    'clrm_stat_t':         'color_mode_state_topic',
    'clrm_val_tpl':        'color_mode_value_template',
    'cmd_off_tpl':         'command_off_template',
    'cmd_on_tpl':          'command_on_template',
    'cmd_t':               'command_topic',
    'cmd_tpl':             'command_template',
    'cmps':                'components',
    'cod_arm_req':         'code_arm_required',
    'cod_dis_req':         'code_disarm_required',
    'cod_trig_req':        'code_trigger_required',
    'cont_type':           'content_type',
    'curr_temp_t':         'current_temperature_topic',
    'curr_temp_tpl':       'current_temperature_template',
    'def_ent_id':          'default_entity_id',
    'dev':                 'device',
    'dev_cla':             'device_class',
    'dir_cmd_t':           'direction_command_topic',
    'dir_cmd_tpl':         'direction_command_template',
    'dir_stat_t':          'direction_state_topic',
    'dir_val_tpl':         'direction_value_template',
    'dsp_prc':             'display_precision',
    'e':                   'encoding',
    'en':                  'enabled_by_default',
    'ent_cat':             'entity_category',
    'ent_pic':             'entity_picture',
    'evt_typ':             'event_types',
    'exp_aft':             'expire_after',
    'fanspd_lst':          'fan_speed_list',
    'flsh':                'flash',
    'flsh_tlng':           'flash_time_long',
    'flsh_tsht':           'flash_time_short',
    'fx_cmd_t':            'effect_command_topic',
    'fx_cmd_tpl':          'effect_command_template',
    'fx_list':             'effect_list',
    'fx_stat_t':           'effect_state_topic',
    'fx_tpl':              'effect_template',
    'fx_val_tpl':          'effect_value_template',
    'fan_mode_cmd_t':      'fan_mode_command_topic',
    'fan_mode_cmd_tpl':    'fan_mode_command_template',
    'fan_mode_stat_t':     'fan_mode_state_topic',
    'fan_mode_stat_tpl':   'fan_mode_state_template',
    'frc_upd':             'force_update',
    'g_tpl':               'green_template',
    'grp':                 'group',
    'hs_cmd_t':            'hs_command_topic',
    'hs_cmd_tpl':          'hs_command_template',
    'hs_stat_t':           'hs_state_topic',
    'hs_val_tpl':          'hs_value_template',
    'ic':                  'icon',
    'img_e':               'image_encoding',
    'img_t':               'image_topic',
    'init':                'initial',
    'hum_cmd_t':           'target_humidity_command_topic',
    'hum_cmd_tpl':         'target_humidity_command_template',
    'hum_stat_t':          'target_humidity_state_topic',
    'hum_state_tpl':       'target_humidity_state_template',
    'json_attr':           'json_attributes',
    'json_attr_t':         'json_attributes_topic',
    'json_attr_tpl':       'json_attributes_template',
    'l_ver_t':             'latest_version_topic',
    'l_ver_tpl':           'latest_version_template',
    'lrst_t':              'last_reset_topic',
    'lrst_val_tpl':        'last_reset_value_template',
    'max':                 'max',
    'max_hum':             'max_humidity',
    'max_k':               'max_kelvin',
    'max_mirs':            'max_mireds',
    'max_temp':            'max_temp',
    'migr_discvry':        'migrate_discovery',
    'min':                 'min',
    'min_hum':             'min_humidity',
    'min_k':               'min_kelvin',
    'min_mirs':            'min_mireds',
    'min_temp':            'min_temp',
    'mode':                'mode',
    'mode_cmd_t':          'mode_command_topic',
    'mode_cmd_tpl':        'mode_command_template',
    'mode_stat_t':         'mode_state_topic',
    'mode_stat_tpl':       'mode_state_template',
    'modes':               'modes',
    'msg_exp_int':         'message_expiry_interval',
    'name':                'name',
    'o':                   'origin',
    'off_dly':             'off_delay',
    'on_cmd_type':         'on_command_type',
    'open_tilt_pos':       'open_tilt_position',
    'ops':                 'options',
    'opt':                 'optimistic',
    'osc_cmd_t':           'oscillation_command_topic',
    'osc_cmd_tpl':         'oscillation_command_template',
    'osc_stat_t':          'oscillation_state_topic',
    'osc_val_tpl':         'oscillation_value_template',
    'p':                   'platform',
    'pct_cmd_t':           'percentage_command_topic',
    'pct_cmd_tpl':         'percentage_command_template',
    'pct_stat_t':          'percentage_state_topic',
    'pct_val_tpl':         'percentage_value_template',
    'pl':                  'payload',
    'pl_arm_away':         'payload_arm_away',
    'pl_arm_custom_b':     'payload_arm_custom_bypass',
    'pl_arm_home':         'payload_arm_home',
    'pl_arm_nite':         'payload_arm_night',
    'pl_arm_vacation':     'payload_arm_vacation',
    'pl_avail':            'payload_available',
    'pl_cln_sp':           'payload_clean_spot',
    'pl_cls':              'payload_close',
    'pl_dir_fwd':          'payload_direction_forward',
    'pl_dir_rev':          'payload_direction_reverse',
    'pl_disarm':           'payload_disarm',
    'pl_home':             'payload_home',
    'pl_inst':             'payload_install',
    'pl_loc':              'payload_locate',
    'pl_lock':             'payload_lock',
    'pl_not_avail':        'payload_not_available',
    'pl_not_home':         'payload_not_home',
    'pl_off':              'payload_off',
    'pl_on':               'payload_on',
    'pl_open':             'payload_open',
    'pl_osc_off':          'payload_oscillation_off',
    'pl_osc_on':           'payload_oscillation_on',
    'pl_paus':             'payload_pause',
    'pl_prs':              'payload_press',
    'pl_ret':              'payload_return_to_base',
    'pl_rst':              'payload_reset',
    'pl_rst_hum':          'payload_reset_humidity',
    'pl_rst_mode':         'payload_reset_mode',
    'pl_rst_pct':          'payload_reset_percentage',
    'pl_rst_pr_mode':      'payload_reset_preset_mode',
    'pl_stop':             'payload_stop',
    'pl_stop_tilt':        'payload_stop_tilt',
    'pl_stpa':             'payload_start_pause',
    'pl_strt':             'payload_start',
    'pl_toff':             'payload_turn_off',
    'pl_ton':              'payload_turn_on',
    'pl_trig':             'payload_trigger',
    'pl_unlk':             'payload_unlock',
    'pos':                 'reports_position',
    'pos_clsd':            'position_closed',
    'pos_open':            'position_open',
    'pr_mode_cmd_t':       'preset_mode_command_topic',
    'pr_mode_cmd_tpl':     'preset_mode_command_template',
    'pr_mode_stat_t':      'preset_mode_state_topic',
    'pr_mode_val_tpl':     'preset_mode_value_template',
    'pr_modes':            'preset_modes',
    'ptrn':                'pattern',
    'r_tpl':               'red_template',
    'rel_s':               'release_summary',
    'rel_u':               'release_url',
    'ret':                 'retain',
    'rgb_cmd_t':           'rgb_command_topic',
    'rgb_cmd_tpl':         'rgb_command_template',
    'rgb_stat_t':          'rgb_state_topic',
    'rgb_val_tpl':         'rgb_value_template',
    'rgbw_cmd_t':          'rgbw_command_topic',
    'rgbw_cmd_tpl':        'rgbw_command_template',
    'rgbw_stat_t':         'rgbw_state_topic',
    'rgbw_val_tpl':        'rgbw_value_template',
    'rgbww_cmd_t':         'rgbww_command_topic',
    'rgbww_cmd_tpl':       'rgbww_command_template',
    'rgbww_stat_t':        'rgbww_state_topic',
    'rgbww_val_tpl':       'rgbww_value_template',
    'send_cmd_t':          'send_command_topic',
    'send_if_off':         'send_if_off',
    'set_fan_spd_t':       'set_fan_speed_topic',
    'set_pos_t':           'set_position_topic',
    'set_pos_tpl':         'set_position_template',
    'pos_t':               'position_topic',
    'pos_tpl':             'position_template',
    'spd_rng_min':         'speed_range_min',
    'spd_rng_max':         'speed_range_max',
    'src_type':            'source_type',
    'stat_cla':            'state_class',
    'stat_closing':        'state_closing',
    'stat_clsd':           'state_closed',
    'stat_jam':            'state_jammed',
    'stat_locked':         'state_locked',
    'stat_locking':        'state_locking',
    'stat_off':            'state_off',
    'stat_on':             'state_on',
    'stat_open':           'state_open',
    'stat_opening':        'state_opening',
    'stat_stopped':        'state_stopped',
    'stat_unlocked':       'state_unlocked',
    'stat_unlocking':      'state_unlocking',
    'stat_t':              'state_topic',
    'stat_tpl':            'state_template',
    'stat_val_tpl':        'state_value_template',
    'step':                'step',
    'stop_cmd_t':          'stop_command_topic',
    'stop_cmd_tpl':        'stop_command_template',
    'stype':               'subtype',
    'sug_dsp_prc':         'suggested_display_precision',
    'sup_clrm':            'supported_color_modes',
    'sup_dur':             'support_duration',
    'sup_vol':             'support_volume_set',
    'sup_feat':            'supported_features',
    'swing_mode_cmd_t':    'swing_mode_command_topic',
    'swing_mode_cmd_tpl':  'swing_mode_command_template',
    'swing_mode_stat_t':   'swing_mode_state_topic',
    'swing_mode_stat_tpl': 'swing_mode_state_template',
    't':                   'topic',
    'temp_cmd_t':          'temperature_command_topic',
    'temp_cmd_tpl':        'temperature_command_template',
    'temp_hi_cmd_t':       'temperature_high_command_topic',
    'temp_hi_cmd_tpl':     'temperature_high_command_template',
    'temp_hi_stat_t':      'temperature_high_state_topic',
    'temp_hi_stat_tpl':    'temperature_high_state_template',
    'temp_lo_cmd_t':       'temperature_low_command_topic',
    'temp_lo_cmd_tpl':     'temperature_low_command_template',
    'temp_lo_stat_t':      'temperature_low_state_topic',
    'temp_lo_stat_tpl':    'temperature_low_state_template',
    'temp_stat_t':         'temperature_state_topic',
    'temp_stat_tpl':       'temperature_state_template',
    'temp_unit':           'temperature_unit',
    'tilt_cmd_t':          'tilt_command_topic',
    'tilt_cmd_tpl':        'tilt_command_template',
    'tilt_end_ang':        'tilt_end_angle',
    'tilt_max':            'tilt_max',
    'tilt_min':            'tilt_min',
    'tilt_opt':            'tilt_optimistic',
    'tilt_status_t':       'tilt_status_topic',
    'tilt_status_tpl':     'tilt_status_template',
    'tilt_strt_ang':       'tilt_start_angle',
    'tit':                 'title',
    'trns':                'transition',
    'tz':                  'timezone',
    'uniq_id':             'unique_id',
    'unit_of_meas':        'unit_of_measurement',
    'url_t':               'url_topic',
    'url_tpl':             'url_template',
    'val_tpl':             'value_template',
    'vis':                 'visible_by_default',
    'whit_cmd_t':          'white_command_topic',
    'whit_scl':            'white_scale',
    'xy_cmd_t':            'xy_command_topic',
    'xy_cmd_tpl':          'xy_command_template',
    'xy_stat_t':           'xy_state_topic',
    'xy_val_tpl':          'xy_value_template',
```

{% enddetails %}
{% details "Supported abbreviations for device registry configuration" %}

```txt
    'cu':                  'configuration_url',
    'cns':                 'connections',
    'ids':                 'identifiers',
    'name':                'name',
    'mf':                  'manufacturer',
    'mdl':                 'model',
    'mdl_id':              'model_id',
    'hw':                  'hw_version',
    'sw':                  'sw_version',
    'sa':                  'suggested_area',
    'sn':                  'serial_number',
    'cdev':                'child_device',
```

{% enddetails %}

{% details "Supported abbreviations for origin info" %}

```txt
    'name':                'name',
    'sw':                  'sw_version',
    'url':                 'support_url',
```

{% enddetails %}

### Discovery messages and availability

When MQTT discovery is set up, and a device or service sends a discovery message,
an MQTT entity, tag, or device automation will be set up directly after receiving the message.
When Home Assistant is restarting, discovered MQTT items with a unique ID will be unavailable until a new
discovery message is received. MQTT items without a unique ID will not be added at startup.
So a device or service using MQTT discovery must make sure a configuration message is offered
after the **MQTT** integration has been (re)started. There are two common approaches to make sure the
discovered items are set up at startup:

1. Using Birth and Will messages to trigger setup
2. Using retained messages

Finally, it is a best practice to publish your device or service availability status.

#### Use the Birth and Will messages to trigger discovery

When the **MQTT** integration starts, a birth message is published at `homeassistant/status` by default.
A device or service connected to the shared `mqtt` broker can subscribe to this topic and use an `online` message
to trigger discovery messages. See also the [birth and last will messages](/integrations/mqtt/#birth-and-last-will-messages)
section. After the configs have been published, the state topics will need an update, so they need to be republished.

#### Using retained config messages

An alternative method for a device or service is to publish discovery messages with a `retain` flag. This will make sure
discovery messages are replayed when the **MQTT** integration connects to the broker.
After the configs have been published, the state topics will need an update.

#### Using retained state messages

State updates also need to be re-published after a config as been processed.
This can also be done by publishing "retained" messages. As soon as a config is received (or replayed from a retained message),
the setup will subscribe any state topics. If a retained message is available at a state topic,
 this message will be replayed so that the state can be restored for this topic.

{% warning %}
A disadvantage of using retained messages is that these messages retain at the broker,
even when the device or service stops working. They are retained even after the system or broker has been restarted.
Retained messages can create ghost entities that keep coming back.
<br><br>
Especially when you have many entities, (unneeded) discovery messages can cause excessive system load. For this reason, use discovery messages with caution.
{% endwarning %}

#### Using the Message Expiry Interval option

To prevent "retained" messages being kept forever, the publisher can set the Message Expiry Interval option. This will tell the broker to keep messages for a limited time. Home Assistant can set the Message Expiry Interval for an MQTT device via the `message_expiry_interval` configuration option. This will set the Message Expiry Interval for command payloads published to control the device.

### Using Availability topics

A device or service can announce its availability by publishing a Birth message and set a Will message at the broker.
When the device or service loses connection to the broker, the broker will publish the Will message.
This allows the **MQTT** integration to make an entity unavailable.

Platform specific availability settings are available for `mqtt` entity platforms only.

{% details "Platform specific availability settings" %}

{% configuration %}
availability:
  description: A list of MQTT topics subscribed to receive availability (online/offline) updates. Must not be used together with `availability_topic`.
  required: false
  type: list
  keys:
    payload_available:
      description: The payload that represents the available state.
      required: false
      type: string
      default: online
    payload_not_available:
      description: The payload that represents the unavailable state.
      required: false
      type: string
      default: offline
    topic:
      description: An MQTT topic subscribed to receive availability (online/offline) updates.
      required: true
      type: string
    value_template:
      description: "Defines a [template](/docs/templating/where-to-use/#mqtt) to extract a device's availability from the `topic`. To determine the device's availability, the result of this template will be compared to `payload_available` and `payload_not_available`."
      required: false
      type: template
availability_topic:
  description: The MQTT topic subscribed to receive availability (online/offline) updates. Must not be used together with `availability`.
  required: false
  type: string
availability_mode:
   description: When `availability` is configured, this controls the conditions needed to set the entity to `available`. Valid entries are `all`, `any`, and `latest`. If set to `all`, `payload_available` must be received on all configured availability topics before the entity is marked as online. If set to `any`, `payload_available` must be received on at least one configured availability topic before the entity is marked as online. If set to `latest`, the last `payload_available` or `payload_not_available` received on any configured availability topic controls the availability.
   required: false
   type: string
   default: latest
availability_template:
  description: "Defines a [template](/docs/templating/where-to-use/#mqtt) to extract device's availability from the `availability_topic`. To determine the devices's availability result of this template will be compared to `payload_available` and `payload_not_available`."
  required: false
  type: template
payload_available:
  description: The payload that represents the available state.
  required: false
  type: string
  default: online
payload_not_available:
  description: The payload that represents the unavailable state.
  required: false
  type: string
  default: offline
{% endconfiguration %}

{% enddetails %}

### Discovery examples with component discovery

#### Motion detection (binary sensor)

A motion detection device which can be represented by a [binary sensor](/integrations/binary_sensor.mqtt/) for your garden would send its configuration as JSON payload to the Configuration topic. After the first message to `config`, then the MQTT messages sent to the state topic will update the state in Home Assistant.

- Configuration topic: `homeassistant/binary_sensor/garden/config`
- State topic: `homeassistant/binary_sensor/garden/state`
- Configuration payload with derived device name:

```json
{
   "name":null,
   "device_class":"motion",
   "state_topic":"homeassistant/binary_sensor/garden/state",
   "unique_id":"motion01ad",
   "device":{
      "identifiers":[
         "01ad"
      ],
      "name":"Garden"
   }
}
```

- Retain: The -r switch is added to retain the configuration topic in the broker. Without this, the sensor will not be available after Home Assistant restarts.

It is also a good idea to add a `unique_id` to allow changes to the entity and a `device` mapping so we can group all sensors of a device together. We can set "name" to `null` if we want to inherit the device name for the entity. If we set an entity name, the `friendly_name` will be a combination of the device and entity name. If `name` is left away and a `device_class` is set, the entity name part will be derived from the `device_class`.

- Example configuration payload with no name set and derived `device_class` name:

```json
{
   "name":null,
   "device_class":"motion",
   "state_topic":"homeassistant/binary_sensor/garden/state",
   "unique_id":"motion01ad",
   "device":{
      "identifiers":[
         "01ad"
      ],
      "name":"Garden"
   }
}
```

If no name is set, a default name will be set by MQTT ([see the MQTT platform documentation](#mqtt-discovery)).

To create a new sensor manually and with the name set to `null` to derive the device name "Garden":

```bash
mosquitto_pub -r -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/config" -m '{"name": null, "device_class": "motion", "state_topic": "homeassistant/binary_sensor/garden/state", "unique_id": "motion01ad", "device": {"identifiers": ["01ad"], "name": "Garden" }}'
```

Update the state:

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/state" -m ON
```

Delete the sensor by sending an empty message.

 ```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/binary_sensor/garden/config" -m ''
```

For more details, refer to the [MQTT testing section](/integrations/mqtt/#testing-your-setup).

#### Sensors

Setting up a sensor with multiple measurement values requires multiple consecutive configuration topic submissions.

- Configuration topic no1: `homeassistant/sensor/sensorBedroomT/config`
- Configuration payload no1:

```json
{
   "device_class":"temperature",
   "state_topic":"homeassistant/sensor/sensorBedroom/state",
   "unit_of_measurement":"°C",
   "value_template":"{% raw %}{{ value_json.temperature}}{% endraw %}",
   "unique_id":"temp01ae",
   "device":{
      "identifiers":[
          "bedroom01ae"
      ],
      "name":"Bedroom",
      "manufacturer": "Example sensors Ltd.",
      "model": "Example Sensor",
      "model_id": "K9",
      "serial_number": "12AE3010545",
      "hw_version": "1.01a",
      "sw_version": "2024.1.0",
      "configuration_url": "https://example.com/sensor_portal/config"
   }
}

```

- Configuration topic no2: `homeassistant/sensor/sensorBedroomH/config`
- Configuration payload no2:

```json
{
   "device_class":"humidity",
   "state_topic":"homeassistant/sensor/sensorBedroom/state",
   "unit_of_measurement":"%",
   "value_template":"{% raw %}{{ value_json.humidity}}{% endraw %}",
   "unique_id":"hum01ae",
   "device":{
      "identifiers":[
         "bedroom01ae"
      ]
   }
}
```

The [`identifiers` or `connections`](#mqtt-device-configuration) device option allows you to set up multiple entities that share the same device.

{% note %}
If a device configuration is shared, then it is not needed to add all device details to the other entity configs. It is enough to add shared identifiers or connections to the device mapping for the other entity config payloads.
{% endnote %}

A common state payload that can be parsed with the `value_template` in the sensor configs:

```json
{
   "temperature":23.20,
   "humidity":43.70
}
```

#### Entities with command topics

Setting up a light or switch is similar but requires a `command_topic` as mentioned in the [MQTT switch documentation](/integrations/switch.mqtt/).

- Configuration topic: `homeassistant/switch/irrigation/config`
- State topic: `homeassistant/switch/irrigation/state`
- Command topic: `homeassistant/switch/irrigation/set`
- Payload:

```json
{
   "name":"Irrigation",
   "command_topic":"homeassistant/switch/irrigation/set",
   "state_topic":"homeassistant/switch/irrigation/state",
   "unique_id":"irr01ad",
   "device":{
      "identifiers":[
         "garden01ad"
      ],
      "name":"Garden"
   }
}
```

- Retain: The -r switch is added to retain the configuration topic in the broker. Without this, the sensor will not be available after Home Assistant restarts.

```bash
mosquitto_pub -r -h 127.0.0.1 -p 1883 -t "homeassistant/switch/irrigation/config" \
  -m '{"name": "Irrigation", "command_topic": "homeassistant/switch/irrigation/set", "state_topic": "homeassistant/switch/irrigation/state", "unique_id": "irr01ad", "device": {"identifiers": ["garden01ad"], "name": "Garden" }}'
```

Set the state:

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -t "homeassistant/switch/irrigation/set" -m ON
```

#### Using abbreviations and base topic

Setting up a switch using topic prefix and abbreviated configuration variable names to reduce payload length.

- Configuration topic: `homeassistant/switch/irrigation/config`
- Command topic: `homeassistant/switch/irrigation/set`
- State topic: `homeassistant/switch/irrigation/state`
- Configuration payload:

```json
{
   "~":"homeassistant/switch/irrigation",
   "name":"garden",
   "cmd_t":"~/set",
   "stat_t":"~/state"
}
```

{% note %}
To see what each abbreviation stands for, refer to the [list of supported abbreviations in MQTT discovery messages](/integrations/mqtt/#supported-abbreviations-in-mqtt-discovery-messages).
{% endnote %}

#### Another example using abbreviations topic name and base topic

Setting up a [light that takes JSON payloads](/integrations/light.mqtt/#json-schema), with abbreviated configuration variable names:

- Configuration topic: `homeassistant/light/kitchen/config`
- Command topic: `homeassistant/light/kitchen/set`
- State topic: `homeassistant/light/kitchen/state`
- Example state payload: `{"state": "ON", "brightness": 255}`
- Configuration payload:

  ```json
  {
    "~": "homeassistant/light/kitchen",
    "name": "Kitchen",
    "uniq_id": "kitchen_light",
    "cmd_t": "~/set",
    "stat_t": "~/state",
    "schema": "json",
    "brightness": true
  }
  ```

#### Example with using abbreviated Device and Origin info in discovery messages

  ```json
  {
    "~": "homeassistant/light/kitchen",
    "name": null,
    "uniq_id": "kitchen_light",
    "cmd_t": "~/set",
    "stat_t": "~/state",
    "schema": "json",
    "dev": {
      "ids": "ea334450945afc",
      "name": "Kitchen",
      "mf": "Bla electronics",
      "mdl": "xya",
      "mdl_id": "ABC123",
      "sw": "1.0",
      "sn": "ea334450945afc",
      "hw": "1.0rev2"
    },
    "o": {
      "name":"bla2mqtt",
      "sw": "2.1",
      "url": "https://bla2mqtt.example.com/support"
    }
  }
  ```

### Support by third-party tools

The following software has built-in support for MQTT discovery:

- [anpr2mqtt](https://anpr2mqtt.rhizomatics.org.uk)
- [ArduinoHA](https://github.com/dawidchyrzynski/arduino-home-assistant)
- [Arilux AL-LC0X LED controllers](https://github.com/smrtnt/Arilux_AL-LC0X)
- [ble2mqtt](https://github.com/devbis/ble2mqtt)
- [diematic_server](https://github.com/IgnacioHR/diematic_server)
- [digitalstrom-mqtt](https://github.com/gaetancollaud/digitalstrom-mqtt)
- [ebusd](https://github.com/john30/ebusd)
- [ecowitt2mqtt](https://github.com/bachya/ecowitt2mqtt)
- [EMS-ESP32 (and EMS-ESP)](https://github.com/emsesp/EMS-ESP32)
- [ESPHome](https://esphome.io)
- [ESPurna](https://github.com/xoseperez/espurna)
- [go-iotdevice](https://github.com/koestler/go-iotdevice)
- [HASS.Agent](https://github.com/LAB02-Research/HASS.Agent)
- [IOTLink](https://iotlink.gitlab.io) (starting with 2.0.0)
- [MiFlora MQTT Daemon](https://github.com/ThomDietrich/miflora-mqtt-daemon)
- [MyElectricalData](https://github.com/MyElectricalData/myelectricaldata_import#english)
- [MqDockerUp](https://github.com/MichelFR/MqDockerUp)
- [Nuki Hub](https://github.com/technyon/nuki_hub)
- [Nuki Smart Lock 3.0 Pro](https://support.nuki.io/hc/articles/12947926779409-MQTT-support), [more info](https://developer.nuki.io/t/mqtt-api-specification-v1-3/17626)
- [OpenMQTTGateway](https://github.com/1technophile/OpenMQTTGateway)
- [OTGateway](https://github.com/Laxilef/OTGateway)
- [rethink](https://github.com/anszom/rethink)
- [room-assistant](https://github.com/mKeRix/room-assistant) (starting with 1.1.0)
- [SmartHome](https://github.com/roncoa/SmartHome)
- [SpeedTest-CLI MQTT](https://github.com/adorobis/speedtest-CLI2mqtt)
- [SwitchBot-MQTT-BLE-ESP32](https://github.com/devWaves/SwitchBot-MQTT-BLE-ESP32)
- [Tasmota](https://github.com/arendst/Tasmota) (starting with 5.11.1e, development halted)
- [TeddyCloud](https://github.com/toniebox-reverse-engineering/teddycloud)
- [Teleinfo MQTT](https://fmartinou.github.io/teleinfo2mqtt) (starting with 3.0.0)
- [Tydom2MQTT](https://tydom2mqtt.github.io/tydom2mqtt/)
- [Updates2MQTT](https://updates2mqtt.rhizomatics.org.uk)
- [What's up Docker?](https://getwud.app/) (starting with 3.5.0)
- [WyzeSense2MQTT](https://github.com/raetha/wyzesense2mqtt)
- [Xiaomi DaFang Hacks](https://github.com/EliasKotlyar/Xiaomi-Dafang-Hacks)
- [Zehnder Comfoair RS232 MQTT](https://github.com/adorobis/hacomfoairmqtt)
- [Zigbee2MQTT](https://github.com/koenkk/zigbee2mqtt)

The following software also supports consuming MQTT discovery information that is intended for Home Assistant.
Compatibility and features will vary, and not all devices may work.

- [Domoticz](https://wiki.domoticz.com/MQTT#Add_hardware_.22MQTT_Auto_Discovery_Client_Gateway.22)
- [openHAB](https://www.openhab.org/addons/bindings/mqtt.homeassistant/)

## Manual configured MQTT items

Support to allow [adding manual items as a subentry via a config flow](#configuration), is work in progress. Not all entity platforms are supported yet.

For most integrations, it is also possible to manually set up MQTT items in {% term "`configuration.yaml`" %}. Read more [about configuration in YAML](/docs/configuration/yaml).

MQTT supports two styles for configuring items in YAML. All configuration items are placed directly under the `mqtt` integration key. Note that you cannot mix these styles. Use the *YAML configuration listed per item* style when in doubt.

### YAML configuration listed per item

This method expects all items to be in a YAML list. Each item has a `{domain}` key and the item config is placed directly under the domain key. This method is considered as best practice. In all the examples we use this format.

```yaml
mqtt:
  - {domain}:
      name: ""
      ...
  - {domain}:
      name: ""
      ...
```

### YAML configuration keyed and bundled by `{domain}`

All items are grouped per `{domain}` and where all configs are listed.

```yaml
mqtt:
  {domain}:
    - name: ""
      ...
    - name: ""
      ...
```

If you have many manually configured items, you might want to consider [splitting up the configuration](/docs/configuration/splitting_configuration/).

{% note %}
Documentation on the MQTT components that support YAML [can be found here](/integrations/mqtt/#configuration-via-yaml).
{% endnote %}

## Entity state updates

Entities receive state updates via MQTT subscriptions. The payloads received on the state topics are processed to determine whether there is a significant change. If a change is detected, the entity will be updated.

Note that MQTT device payloads often contain information for updating multiple entities that subscribe to the same topics. For example, a light status update might include information about link quality. This data can update a link quality sensor but is not used to update the light itself. MQTT filters out entity state updates when there are no changes.

### The last reported state attribute

Because MQTT state updates are often repeated frequently, even when no actual changes exist, it is up to the MQTT subscriber to determine whether a status update was received. If the latest update is missed, it might take some time before the next one arrives. If a retained payload exists at the broker, that value will be replayed first, but it will be an update of a previous last state.

MQTT devices often continuously generate numerous state updates. MQTT does not update `last_reported` to avoid impacting system stability unless `force_update` is set. Alternatively, an MQTT sensor can be created to measure the last update.

{% include integrations/triggers.md %}

## Using Templates

The MQTT integration supports templating. Read more [about using templates with the MQTT integration](/docs/templating/where-to-use/#mqtt).

### Examples

#### REST API

Using the [REST API](https://contributors.home-assistant.io/core/internals/rest-api/) to send a message to a given topic.

```bash
$ curl -X POST \
    -H "Authorization: Bearer ABCDEFGH" \
    -H "Content-Type: application/json" \
    -d '{"payload": "Test message from HA", "topic": "home/notification"}' \
    http://IP_ADDRESS:8123/api/services/mqtt/publish
```

#### Automations

Use as [`script`](/integrations/script/) in automations.

```yaml
script:
  notify_mqtt:
    sequence:
      - action: mqtt.publish
        data:
          payload: "{{ message }}"
          topic: "home/{{ target }}"
          retain: true
```

{% include integrations/actions.md %}

## MQTT automation examples

Use the MQTT actions to publish messages from your automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Sending a message when you get home

Run the [`notify_mqtt` script](#automations) when you get home, and pass it the topic and message to publish. Create the script first: the automation fails without it. Because the script gets these values as variables, the automation editor cannot show them as separate steps. Paste the YAML example to create this automation.

{% details "YAML example for sending a message when you get home" %}

Replace `device_tracker.me` with your device tracker, and the values of `target` and `message` with the topic (after `home/`) and the message you want to publish.

{% example %}
automation: |
  alias: "Send me a message when I get home"
  triggers:
    - trigger: state
      entity_id: device_tracker.me
      to: "home"
  actions:
    - action: script.notify_mqtt
      data:
        target: "me"
        message: "I'm home"
{% endexample %}

{% enddetails %}

## Logging

The [logger](/integrations/logger/) integration allows the logging of received MQTT messages.

```yaml
# Example configuration.yaml entry
logger:
  default: warning
  logs:
    homeassistant.components.mqtt: debug
```

## Event `event_mqtt_reloaded`

Event `event_mqtt_reloaded` is fired when Manually configured MQTT entities have been reloaded and entities thus might have changed.

This event has no additional data.

## Removing the integration

{% include integrations/remove_device_service_steps.md %}

Note: This action does not remove the [MQTT broker](#setting-up-a-broker) or its data. If you want to completely remove MQTT:

1. Check your {% term "`configuration.yaml`" %} and other YAML files for MQTT-related configurations and remove them
2. Review your automations and scripts for any MQTT dependencies
3. Consider backing up your configuration before making these changes
