---
description: Instructions on how to integrate REST commands into Home Assistant.
ha_release: 0.36
ha_domain: rest_command
---

This {% term integration %} can expose regular REST commands as actions. Actions can be called from a [script] or in [automation].

[script]: /integrations/script/
[automation]: /getting-started/automation/

To use this {% term integration %}, add the following lines to your {% term "`configuration.yaml`" %} file.
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
rest_command:
  example_request:
    url: "http://example.com/"
```

{% configuration %}
service_name:
  description: The name used to expose the action. E.g., in the above example, it would be 'rest_command.example_request'.
  required: true
  type: map
  keys:
    url:
      description: The URL (supports template) for sending request.
      required: true
      type: template
    method:
      description: HTTP method to use (get, patch, post, put, or delete).
      required: false
      default: get
      type: string
    headers:
      description: The headers for the requests.
      required: false
      type: map
    payload:
      description: A string/template to send with request.
      required: false
      type: template
    authentication:
      description: Type of HTTP authentication. Either `basic` or `digest`.
      required: false
      type: string
      default: basic
    username:
      description: The username for HTTP authentication.
      required: false
      type: string
    password:
      description: The password for HTTP authentication.
      required: false
      type: string
    timeout:
      description: Timeout for requests in seconds.
      required: false
      type: string
      default: 10
    content_type:
      description: Content type for the request.
      required: false
      type: string
    verify_ssl:
      description: Verify the SSL certificate of the endpoint.
      required: false
      type: boolean
      default: true
    insecure_cipher:
      description: Allow insecure ciphers for the request. This is useful for older servers/devices that do not support modern ciphers.
      required: false
      type: boolean
      default: false
    skip_url_encoding:
      description: Skip internal URL canonicalization, which would have encoded the _host_ part by [IDNA](https://docs.aiohttp.org/en/stable/glossary.html#term-IDNA) codec and applied [requoting](https://docs.aiohttp.org/en/stable/glossary.html#term-requoting) to the _path_ and _query_ parts.
      required: false
      type: boolean
      default: false
{% endconfiguration %}

{% include integrations/actions.md %}

## Creating REST commands

### Basic example which uses PUT method and payload encoded as form data

This example implements 2 REST commands to add actions for the missing shuffle functionality of the iTunes integration.

```yaml
rest_command:
  shuffle_on: 
    url: "http://YOUR_ITUNES-API_SERVER_IP:8181/shuffle"
    method: put
    content_type: "application/x-www-form-urlencoded"
    payload: "mode=songs"
  shuffle_off: 
    url: "http://YOUR_ITUNES-API_SERVER_IP:8181/shuffle"
    method: put
    content_type: "application/x-www-form-urlencoded"
    payload: "mode=off"
```

### Using digest authentication

This example shows how to use digest authentication with a REST command:

```yaml
rest_command:
  secured_command:
    url: "http://example.com/api/secure-endpoint"
    method: post
    authentication: digest
    username: "your_username"
    password: "your_password"
    payload: '{"data": "example"}'
    content_type: "application/json"
```

### Using REST command Response in automations

REST commands provide an action response in a dictionary containing `status` (containing the HTTP response code), `content` containing the response body as text or JSON and `headers` containing the response headers.
This response can be accessed in automations using [`response_variable`](/docs/automation/action/#action-response-data).

The following example shows how the REST command response may be used in automations. In this case, checking the [Traefik API](https://doc.traefik.io/traefik/operations/api/) for errors.

```yaml
# Create a ToDo notification based on file contents
automation:
  - alias: "Check API response"
    triggers:
      - ...
    actions:
      - action: rest_command.traefik_get_rawdata
        response_variable: traefik_response
      - if: "{{ traefik_response['status'] == 200 }}"
        then:
          - alias: "Parse data"
            variables:
              routers: "{{ traefik_response['content']['routers'] }}"
              router_errors: >
                {%- for router in routers -%}
                  {%- if 'error' in routers[router] -%}
                    {{router}}: {{ routers[router]['error'] }}
                  {% endif -%}
                {%- endfor -%}
              got_errors: "{{ router_errors|length > 0 }}"
          - if: "{{ got_errors }}"
            then:
              - action: notify.send_message
                target:
                  entity_id: notify.my_device
                data:
                  title: "Traefik errors"
                  message: "{{ router_errors }}"
        else:
          - action: notify.send_message
            target:
              entity_id: notify.my_device
            data:
              title: "Could not reach Traefik"
              message: "HTTP code: {{ traefik_response['returncode'] }}"

rest_command:
  traefik_get_rawdata:
    url: http://127.0.0.1:8080/api/rawdata
    method: GET
```

### Using templates to change the payload based on entities

The commands can be dynamic, using templates to insert values of other entities. Actions support variables for doing things with templates.

This example uses [templates](/docs/templating/) for dynamic parameters.

```yaml
# Example configuration.yaml entry
rest_command:
  my_request:
    url: https://slack.com/api/users.profile.set
    method: POST
    headers:
      authorization: !secret rest_headers_secret
      accept: "application/json, text/html"
      user-agent: 'Mozilla/5.0 {{ useragent }}'
    payload: '{"profile":{"status_text": "{{ status }}","status_emoji": "{{ emoji }}"}}'
    content_type:  'application/json; charset=utf-8'
    verify_ssl: true
```

### How to test your new REST command

Call the new action from [Tools](/docs/tools/dev-tools/) in the sidebar with some `data` like:

```json
{
  "status":"My Status Goes Here",
  "emoji":":plex:"
}
```

## RESTful Command automation examples

Use your REST commands as actions in automations. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Setting your Slack status when you arrive at work

Set your Slack status with the `my_request` command from [Using templates to change the payload based on entities](#using-templates-to-change-the-payload-based-on-entities) when you arrive at work.
The command gets the `status` and `emoji` values as variables, which you can only set in YAML mode.

- **Trigger**: Zone entered
  - **Target**: My device (`device_tracker.my_device`)
  - **Zone**: Work (`zone.work`)
- **Action**: my_request

{% details "YAML example for setting your Slack status when you arrive at work" %}

Replace the entity IDs with the ones of your device tracker and work zone, and `rest_command.my_request` with your REST command.

{% example %}
automation: |
  alias: "Arrive at work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: device_tracker.my_device
      options:
        zone: zone.work
  actions:
    - action: rest_command.my_request
      data:
        status: "At work"
        emoji: ":calendar:"
{% endexample %}

{% enddetails %}
