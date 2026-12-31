---
description: Keep your No-IP hostname in sync with your public IP address.
ha_release: 0.57
ha_domain: no_ip
---

The **No-IP.com** {% term integration %} keeps your [No-IP](https://www.noip.com) hostname in sync with your current public IP address.

## Prerequisites

To set up the integration, you need:

- A [No-IP](https://www.noip.com) account with the hostname you want to update.
- The username and password of your account, or the ones generated for a No-IP DDNS key.

{% include integrations/config_flow.md %}

To update more than one hostname, add the integration again for each hostname.

### Configuration parameters

{% configuration_basic %}
Hostname:
  description: The full No-IP hostname to update, for example `myhome.ddns.net`.
Username:
  description: The username or email address of your No-IP account, or the username of your DDNS key.
Password:
  description: The password of your No-IP account or DDNS key.
{% endconfiguration_basic %}

## Data updates

The integration contacts No-IP every 5 minutes to update your hostname to your current public IP address.

## Known limitations

- The integration does not confirm your hostname, which No-IP requires periodically for free hostnames. You still need to do that manually.
- To change the hostname, username, or password, remove the hostname from the integration and add it again.

## Removing the integration

This integration can be removed by following these steps:

{% include integrations/remove_device_service.md %}
