---
description: Instructions on how to integrate OpenWrt devices into Home Assistant.
ha_release: 0.7.6
ha_domain: ubus
related:
  - docs: /docs/configuration/
    title: Configuration file
---

This is a presence detection scanner for [OpenWrt](https://openwrt.org/) using [ubus](https://openwrt.org/docs/techref/ubus). It scans for changes in `hostapd.*`, which will detect and report changes in client devices connected to the access point on the OpenWrt device.

{% important %}
The integration should be configured on OpenWrt devices providing wireless access points, not on devices acting only as routers.
{% endimportant %}

Before this scanner can be used, you have to install the ubus RPC packages on OpenWrt (versions older than 18.06.x do not require the `uhttpd-mod-ubus` package):

```bash
apk update
apk add rpcd-mod-file uhttpd-mod-ubus
```

Add a new system user `hass` (or do it in any other way that you prefer):

- Add line to `/etc/passwd`: `hass:x:10001:10001:hass:/var:/bin/false`
- Add line to `/etc/shadow`: `hass:x:0:0:99999:7:::`

Then set a password for the `hass` user:

```bash
passwd hass
```

Edit the `/etc/config/rpcd` and add the following lines:

```yaml
config login
        option username 'hass'
        option password '$p$hass'
        list read hass
        list read unauthenticated
        list write hass
```

Then, create an ACL file at `/usr/share/rpcd/acl.d/hass.json` for the user `hass`:

```json
{
  "hass": {
    "description": "Access role for OpenWrt ubus integration",
    "read": {
      "ubus": {
        "hostapd.*": ["get_clients"],
        "uci": ["get"],
        "dhcp": ["ipv4leases"],
        "file": ["read"]
      },
      "uci": ["dhcp"],
      "file": {
        "/tmp/dhcp.leases": ["read"]
      }
    },
    "write": {}
  }
}
```

_Check your lease file path:_ The entry `/tmp/dhcp.leases` is the OpenWrt default for dnsmasq. If you have a custom configuration, run `uci get dhcp.@dnsmasq[0].leasefile` on your device. Should it return a different path, then you must update the `hass.json` file above to match it, or client device names will not be correctly resolved. This step can be ignored if dnsmasq is disabled on your device.

Restart the services.

```bash
# /etc/init.d/rpcd restart && /etc/init.d/uhttpd restart
```

Check if the `file` namespace is registered with the RPC server.

```bash
# ubus list | grep file
file
```

{% tip %}
If not already done, add the ACL file path to `/etc/sysupgrade.conf` so that the file remains after updating/upgrading your OpenWrt firmware.

```bash
# echo "/usr/share/rpcd/acl.d/hass.json" >> /etc/sysupgrade.conf
```
{% endtip %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: The IP address of your OpenWrt device, for example, `192.168.1.1`.
Username:
  description: The username for the account you created on your OpenWrt device. Use the dedicated `hass` user rather than `root` to follow the principle of least privilege.
Password:
  description: The password for the user above.
Uses an SSL certificate:
  description: Connects to your OpenWrt device over HTTPS instead of HTTP. By default, off.
Verify SSL certificate:
  description: Checks the SSL certificate of your OpenWrt device when you connect over HTTPS. OpenWrt uses a self-signed certificate by default, so you might need to turn this off. By default, on.
DHCP software:
  description: "The DHCP software used in your OpenWrt device: `dnsmasq`, `odhcpd`, or `none`. Use `none` if neither service is used on the device, for example, if it's a bridged access point."
{% endconfiguration_basic %}

If you configured multiple OpenWrt devices, add the integration once for each device.

If you set up this integration in YAML before, Home Assistant imports that configuration automatically. You can then remove the `ubus` entries from your {% term "`configuration.yaml`" %} file.

## Tracking people

The integration creates a device tracker entity for each client device it sees on your OpenWrt device. These entities are disabled by default.

To track a person with one of these devices:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **OpenWrt (ubus)**.
2. Select the device you want to track, then [enable](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) its device tracker entity.
3. Go to {% my people title="**Settings** > **People**" %}, select the person, and add the device tracker entity with **Pick device to track**.
4. Select **Save**.

## Troubleshooting

If you find that this never creates `known_devices.yaml`, or if you need more information on the communication chain between Home Assistant and OpenWrt, follow these steps to grab the packet stream and gain insight into what's happening.

### Increase log level

1. On your Home Assistant device, stop Home Assistant
2. Adjust {% term "`configuration.yaml`" %} to log more detail for the `device_tracker` integration.

    ```yaml
    logger:
      default: warn
      logs:
        homeassistant.components.device_tracker: debug
    ```

3. In another window, observe the logs.

    - If using a {% term "Home Assistant Supervisor" %} based installation, such as the
    {% term "Home Assistant Operating System" %}, log in through the [SSH add-on](/common-tasks/os/#installing-and-using-the-ssh-app) and run the following command:

      ```bash
      ha core logs --follow | grep device_tracker
      ```

    - If not using the {% term "Home Assistant Supervisor" %} tail the log file in the configuration directory:

      ```bash
      tail -f home-assistant.log  | grep device_tracker
      ```

4. If you see a Python stack trace like the following, check your configuration for correct username/password.

    ```txt
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker from homeassistant.components.device_tracker
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker.ubus from homeassistant.components.device_tracker.ubus
    17-04-28 10:43:30 INFO (MainThread) [homeassistant.setup] Setting up device_tracker
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.components.device_tracker] Setting up device_tracker.ubus
    17-04-28 10:43:31 ERROR (MainThread) [homeassistant.components.device_tracker] Error setting up platform ubus
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/__init__.py", line 152, in async_setup_platform
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 36, in get_scanner
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 58, in __init__
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 156, in _get_session_id
      File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 147, in _req_json_rpc
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event service_registered[L]: domain=device_tracker, service=see>
    17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event component_loaded[L]: component=device_tracker>
    ```

5. If you see lines like the following repeated at intervals that correspond to the check interval from the configuration (12 seconds by default), then Home Assistant is correctly polling the router, and you'll need to look at what the router is sending back.

    ```txt
    17-04-28 10:50:34 INFO (Thread-7) [homeassistant.components.device_tracker.ubus] Checking ARP
    ```

### Inspect packets with TCPDump

_These steps require that `tcpdump` is installed on your Home Assistant device, and that you have a utility such as [Wireshark](https://www.wireshark.org) for viewing the packets. It also assumes that Home Assistant is communicating with your router over HTTP and not HTTPS._

1. On your Home Assistant device, stop Home Assistant
2. In another shell on your Home Assistant device, start tcpdump

    ```bash
    sudo tcpdump -nnvXSs 0 -w /var/tmp/dt.out 'host <router_ip> and port 80'
    ```

     - In this example we are only looking for traffic to or from port 80, and we are writing the packet stream out to `/var/tmp/dt.out`

3. Start Home Assistant
4. After a few seconds you should see a line like `Got xx` where `xx` is an incrementing number. This indicates that it has captured packets that match our filter. After you see this number increment a few times (>20), you can hit `Ctrl-C` to cancel the capture.
5. Transfer `/var/tmp/dt.out` to the machine where you're running Wireshark and either drag/drop it onto the Wireshark window or use File/Open to open the capture file.
6. In the window that opens, look for the first line that reads `POST /ubus`. Right click on this line, choose Follow and then HTTP Stream to view just the HTTP stream for this connection.
7. The first `POST` will show Home Assistant logging into ubus and receiving a session identifier back. It will look something like this:

    ```txt
    POST /ubus HTTP/1.1
    Host: 10.68.0.1
    Accept: */*
    User-Agent: python-requests/2.13.0
    Connection: keep-alive
    Accept-Encoding: gzip, deflate
    Content-Length: 161

    {"jsonrpc": "2.0", "params": ["00000000000000000000000000000000", "session", "login", {"password": "<password>", "username": "root"}], "method": "call", "id": 1}

    HTTP/1.1 200 OK
    Content-Type: application/json
    Transfer-Encoding: chunked
    Connection: keep-alive

    {"jsonrpc":"2.0","id":1,"result":[0,{"ubus_rpc_session":"8b4e1632389fcfd09e96a792e01c332c","timeout":300,"expires":300,"acls":{"access-group":{"unauthenticated":["read"],"user":["read"]},"ubus":{"*":["*"],"session":["access","login"]},"uci":{"*":["read"]}},"data":{"username":"root"}}]}
    ```

8. In the response above, the portion that reads `"result":[0,` indicates that ubus accepted the login without issue. If this is not `0`, search online for what ubus status corresponds to the number you're receiving and address any issues that it brings to light.
9. Otherwise, back in the main Wireshark window click the `x` in the right side of the filter bar where it reads `tcp.stream eq 0`. Scroll down until you find the next `POST /ubus` line and view the HTTP stream again. This request is Home Assistant actually requesting information and will look something like the following:

    ```txt
    POST /ubus HTTP/1.1
    Host: 10.68.0.1
    Accept: */*
    User-Agent: python-requests/2.13.0
    Connection: keep-alive
    Accept-Encoding: gzip, deflate
    Content-Length: 114

    {"jsonrpc": "2.0", "params": ["8b4e1632389fcfd09e96a792e01c332c", "hostapd.*", "", {}], "method": "list", "id": 1}

    HTTP/1.1 200 OK
    Content-Type: application/json
    Transfer-Encoding: chunked
    Connection: keep-alive

    {"jsonrpc":"2.0","id":1,"result":{}}
    ```

10. In this case we are actually receiving a valid response with no data. The request says that we are looking for ARP information from `hostapd.*`, which is the access point on the router. In my environment I don't use the AP on the router, and so it was correctly returning no data. Armed with this information, I know that I cannot use this integration for device tracking or presence.

### Cleanup

When you're done troubleshooting, remember to reset your logging configuration and delete any capture files that contain sensitive information.

## Removing the integration

This integration follows standard integration removal.

{% include integrations/remove_device_service.md %}

### Removing the account from your OpenWrt device

After you delete the integration, you can also remove the `hass` user and its permissions from your OpenWrt device.
Skip these steps if something else, such as another Home Assistant installation, still uses this account.

1. Connect to your OpenWrt device over SSH as `root`.
2. Remove the ACL file, and its line in `/etc/sysupgrade.conf`:

   ```bash
   rm /usr/share/rpcd/acl.d/hass.json
   sed -i '\|^/usr/share/rpcd/acl.d/hass.json$|d' /etc/sysupgrade.conf
   ```

3. Remove the login from `/etc/config/rpcd`:

   ```bash
   login=$(uci show rpcd | sed -n "s/\.username='hass'$//p" | head -n 1)
   [ -n "$login" ] && uci delete "$login" && uci commit rpcd
   ```

4. Remove the `hass` user:

   ```bash
   sed -i '/^hass:/d' /etc/passwd /etc/shadow
   ```

5. Restart the service. This also ends all open sessions, so you might need to log in to the OpenWrt web interface again.

   ```bash
   /etc/init.d/rpcd restart
   ```

If you have multiple OpenWrt devices, repeat these steps on each of them.
Keep the packages you installed for this integration, because the OpenWrt web interface uses some of them too.
