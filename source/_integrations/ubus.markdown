---
description: Instructions on how to integrate OpenWrt devices into Home Assistant.
ha_release: 0.7.6
ha_domain: ubus
related:
  - docs: /docs/configuration/
    title: Configuration file
---

The **OpenWrt (ubus)** {% term integration %} detects which devices are connected to your [OpenWrt](https://openwrt.org/) router or access point, so you can tell who is home.
It can track all devices on your network, or only the devices on the Wi-Fi of the OpenWrt device itself.
It reads them through [ubus](https://openwrt.org/docs/techref/ubus), the OpenWrt system bus.

## Prerequisites

These instructions are for OpenWrt 25.12 and newer.
Before you add the integration, install the ubus RPC packages on your OpenWrt device:

```bash
apk update
apk add rpcd-mod-file rpcd-mod-iwinfo rpcd-mod-luci uhttpd-mod-ubus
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
        "iwinfo": ["assoclist"],
        "luci-rpc": [
          "getHostHints",
          "getDHCPLeases",
          "getNetworkDevices",
          "getBoardJSON"
        ],
        "uci": ["get"],
        "dhcp": ["ipv4leases"],
        "file": ["read", "exec"]
      },
      "uci": ["dhcp", "firewall"],
      "file": {
        "/tmp/dhcp.leases": ["read"],
        "/sbin/ip -4 neigh show": ["exec"],
        "/sbin/ip -6 neigh show": ["exec"],
        "/usr/libexec/aioubus-arp-scan": ["exec"]
      }
    },
    "write": {}
  }
}
```

If you created this file from an earlier version of these instructions, your setup keeps working for devices on the Wi-Fi of the OpenWrt device.
To track all devices on your network and to find names for more of them, install the packages listed above, replace the content of the file, and restart the services.

Restart the services.

```bash
# /etc/init.d/rpcd restart && /etc/init.d/uhttpd restart
```

Check if the `file`, `iwinfo`, and `luci-rpc` namespaces are registered with the RPC server.

```bash
# ubus list | grep -xE "file|iwinfo|luci-rpc"
file
iwinfo
luci-rpc
```

{% tip %}
If not already done, add the ACL file path to `/etc/sysupgrade.conf` so that the file remains after updating/upgrading your OpenWrt firmware.

```bash
# echo "/usr/share/rpcd/acl.d/hass.json" >> /etc/sysupgrade.conf
```
{% endtip %}

### Setting up arp-scan on your main router

This step is optional, but recommended if you track all devices on your network.
`arp-scan` lets the router ask each device whether it is there.
Tracking also works without it, but many idle devices are then reported as **Away** while they are home.
You don't need it on an access point where you only track the devices on its Wi-Fi.

1. Install the package on your OpenWrt device. It needs about 220 KB of storage.

   ```bash
   apk add arp-scan
   ```

2. Create the script that Home Assistant uses to run `arp-scan`. Copy the commands from **Commands to create the script** below these steps, and run them on your OpenWrt device. The script only accepts the options needed to find devices, so the `hass` user can't use `arp-scan` for anything else.

3. Keep the script when you upgrade your OpenWrt firmware:

   ```bash
   echo "/usr/libexec/aioubus-arp-scan" >> /etc/sysupgrade.conf
   ```

A firmware upgrade can remove the `arp-scan` package.
If it does, install the package again.

{% details "Commands to create the script" %}

```bash
cat > /usr/libexec/aioubus-arp-scan <<'WRAPPER'
#!/bin/sh
# arp-scan for the rpcd ACL group "hass", which may run this script but
# not arp-scan itself: arp-scan options such as -W write files as root.
# Accepts only what Home Assistant sends: "--version", or
# "-I <interface> -q -x --retry=<0-10> <IPv4 address>...".

refuse() {
  echo "aioubus-arp-scan: $1" >&2
  exit 2
}

ipv4() {
  rest="$1."
  n=0
  while [ -n "$rest" ]; do
    case "${rest%%.*}" in
      [0-9] | [1-9][0-9] | 1[0-9][0-9] | 2[0-4][0-9] | 25[0-5]) ;;
      *) return 1 ;;
    esac
    rest="${rest#*.}"
    n=$((n + 1))
  done
  [ "$n" -eq 4 ]
}

[ -x /usr/bin/arp-scan ] || {
  echo "aioubus-arp-scan: /usr/bin/arp-scan is not installed" >&2
  exit 127
}

if [ "$#" -eq 1 ] && [ "$1" = --version ]; then
  exec /usr/bin/arp-scan --version
fi

[ "$#" -ge 6 ] && [ "$1" = -I ] && [ "$3" = -q ] && [ "$4" = -x ] ||
  refuse "unsupported arguments"
iface="$2"
case "$iface" in
  [A-Za-z0-9_]*) ;;
  *) refuse "invalid interface" ;;
esac
case "$iface" in
  *[!A-Za-z0-9_.:@-]*) refuse "invalid interface" ;;
esac
[ "${#iface}" -le 15 ] || refuse "invalid interface"
case "$5" in
  --retry=[0-9] | --retry=10) retry="${5#--retry=}" ;;
  *) refuse "invalid retry" ;;
esac
shift 5
for ip in "$@"; do
  ipv4 "$ip" || refuse "invalid address"
done

exec /usr/bin/arp-scan -I "$iface" -q -x "--retry=$retry" "$@"
WRAPPER
chmod 755 /usr/libexec/aioubus-arp-scan
```

{% enddetails %}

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
Devices to track:
  description: "Which devices this OpenWrt device reports. Select **All devices on the network** for your main router, or **Only devices connected to this device's Wi-Fi** for an access point. For details, see [Network-wide and Wi-Fi-only tracking](#network-wide-and-wi-fi-only-tracking)."
{% endconfiguration_basic %}

If you have multiple OpenWrt devices, add the integration once for each device.
Your phone or other device then keeps a single device tracker while it moves between their access points.

If you set up this integration in YAML before, Home Assistant imports that configuration automatically. You can then remove the `ubus` entries from your {% term "`configuration.yaml`" %} file.

## Network-wide and Wi-Fi-only tracking

When you add an OpenWrt device, you choose which devices it reports:

- **All devices on the network**: Reports the devices on the Wi-Fi of the OpenWrt device, and all other devices on its network. This includes devices connected by cable or through other access points of any brand, as long as they are in the same network. Use this for your main router.
- **Only devices connected to this device's Wi-Fi**: Reports only the devices on the Wi-Fi of the OpenWrt device. Use this for an access point.

OpenWrt devices that you added before this choice was available, or that were imported from YAML, only report the devices on their own Wi-Fi.
To change what an OpenWrt device reports, delete its entry from the integration and add it again.
Deleting the entry can remove its device trackers from the people you assigned them to.
Afterward, check the people you track, and [add the device trackers again](#tracking-people) if they are missing.

## Tracking people

The integration creates a device tracker entity for each client device it sees on your OpenWrt device. These entities are disabled by default.

To track a person with one of these devices:

1. Go to {% my integrations title="**Settings** > **Devices & services**" %} and select **OpenWrt (ubus)**.
2. Select the device you want to track, then [enable](/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity) its device tracker entity.
3. Go to {% my people title="**Settings** > **People**" %}, select the person, and add the device tracker entity with **Pick device to track**.
4. Select **Save**.

## Multiple OpenWrt devices

Home Assistant treats all OpenWrt devices you add as one location:

- A tracked device is **Home** while at least one of your OpenWrt devices sees it.
- A tracked device is **Away** when none of them sees it.
- A tracked device is **Unavailable** when none of them sees it, but Home Assistant can't reach at least one of them. The device could still be connected there.

If you have OpenWrt devices in different places, such as your home and a vacation home, a device connected at either place is reported as **Home**.
To use the integration for presence detection, only keep the OpenWrt devices of one location enabled.

## Known limitations

- Devices that only use IPv6 and aren't on the Wi-Fi of an OpenWrt device you added are reported as **Away** when they are idle. `arp-scan` only finds devices that use IPv4.
- A device with a fixed IP address that the router has never seen is only found once it exchanges data with the router.
- Devices behind a second router with its own network are not found.

## Troubleshooting

{% details "Not allowed to read the clients on its network" %}

### Symptom: "The account used for the router is not allowed to read the clients on its network"

You see this message when you select **All devices on the network**.

#### Description

The `hass` user doesn't have all the permissions needed to track the whole network. This happens if you created the ACL file from an earlier version of these instructions.

#### Resolution

1. Replace the content of `/usr/share/rpcd/acl.d/hass.json` with the version in [Prerequisites](#prerequisites).
2. Restart the services.
3. In Home Assistant, select **Submit** again.

{% enddetails %}

{% details "Devices are away while they are home" %}

### Symptom: A device is reported as away while it is home

The device is on your network, but its device tracker changes to **Away** when you don't use the device.

#### Description

Phones and tablets save power by not answering the router while they are idle. This only affects devices that aren't on the Wi-Fi of an OpenWrt device you added. An OpenWrt access point knows which devices are connected to it, even when they are idle.

#### Resolution

1. Make sure `arp-scan` works on your main router. The following command should show its version:

   ```bash
   /usr/libexec/aioubus-arp-scan --version
   ```

   If it doesn't, follow [Setting up arp-scan on your main router](#setting-up-arp-scan-on-your-main-router). Home Assistant starts using `arp-scan` within about 10 minutes.
2. If you have other access points that run OpenWrt, add the integration for each of them and select **Only devices connected to this device's Wi-Fi**.

{% enddetails %}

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

10. In this case we are actually receiving a valid response with no data. The request says that we are looking for ARP information from `hostapd.*`, which is the access point on the router. In my environment I don't use the AP on the router, and so it was correctly returning no data. Armed with this information, I know that I cannot use **Only devices connected to this device's Wi-Fi** with this router. **All devices on the network** also works without Wi-Fi on the router.

### Cleanup

When you're done troubleshooting, remember to reset your logging configuration and delete any capture files that contain sensitive information.
