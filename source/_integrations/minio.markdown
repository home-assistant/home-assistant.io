---
description: Integration for interacting with Minio object storage.
ha_release: 0.98
ha_domain: minio
---

This {% term integration %} adds interaction with [Minio](https://min.io).
It also enables listening for bucket notifications: [see documentation](https://docs.min.io/docs/minio-client-complete-guide.html#watch)

To download or upload files, folders must be added to [allowlist_external_dirs](/integrations/homeassistant/#allowlist_external_dirs).

## Configuration

To enable the Minio integration in your installation, add the following to your {% term "`configuration.yaml`" %} file:

```yaml
minio:
  host: localhost
  port: 9000
  access_key: ACCESS_KEY
  secret_key: SECRET_KEY
  secure: false
```

{% configuration %}
host:
  description: Minio server host
  required: true
  type: string
port:
  description: Minio server port
  required: true
  type: integer
access_key:
  description: Minio server access key
  required: true
  type: string
secret_key:
  description: Minio server secret key
  required: true
  type: string
secure:
  description: Whether to use HTTP or HTTPS connection
  required: true
  type: boolean
  default: false
listen:
  description: List of configurations to listen for events to
  required: false
  default: []
  type: list
  keys:
    bucket:
      description: Bucket to use
      required: true
      type: string
    prefix:
      description: What prefix to use to filter file events
      required: false
      type: string
      default: ""
    suffix:
      description: What file suffix to use to filter file events
      required: false
      type: string
      default: ".*"
    events:
      description: What file
      required: false
      type: string
      default: "s3:ObjectCreated:*"
{% endconfiguration %}

{% include integrations/actions.md %}

## Minio automation examples

Use the Minio actions and bucket notifications to move files between Home Assistant and your Minio server. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using one of the following examples.

{% include docs/paste_yaml_tip.md %}

### Automation: Uploading new local files

Upload new files from a folder watched by the [Folder watcher](/integrations/folder_watcher/) integration to a Minio bucket, sorted by date, and remove the local file afterwards. The `shell_command.remove_file` action is a [shell command](/integrations/shell_command/) you define yourself. It gets the path of the new file as `file`, which you can only set in YAML mode.

- **Trigger**: Manual event received
  - **Event type**: `folder_watcher`
  - **Event data**: `event_type: created`
- **Action**: Wait for time to pass (delay)
  - **Duration**: 1 second
- **Action**: Put
  - **Bucket**: `camera-image-object-detection`
  - **File path** and **Key**: The templates from the YAML example
- **Action**: Wait for time to pass (delay)
  - **Duration**: 1 second
- **Action**: remove_file

{% details "YAML example for uploading new local files" %}

Replace `camera-image-object-detection` with the name of your bucket, and `shell_command.remove_file` with the shell command that removes a file on your system.

{% example %}
automation: |
  alias: "Upload camera snapshot"
  triggers:
    - trigger: event
      event_type: folder_watcher
      event_data:
        event_type: created
  actions:
    - delay:
        seconds: 1
    - action: minio.put
      data:
        file_path: "{{ trigger.event.data.path }}"
        bucket: "camera-image-object-detection"
        key: >
          input/{{ now().strftime('%Y/%m/%d') }}/{{ trigger.event.data.file }}
    - delay:
        seconds: 1
    - action: shell_command.remove_file
      data:
        file: "{{ trigger.event.data.path }}"
{% endexample %}

{% enddetails %}

### Automation: Downloading new Minio files

Download new files from Minio to the `/tmp` folder when the integration receives a bucket notification.

- **Trigger**: Manual event received
  - **Event type**: `minio`
- **Action**: Get
  - **Bucket**, **Key**, and **File path**: The templates from the YAML example

{% details "YAML example for downloading new Minio files" %}

{% example %}
automation: |
  alias: "Download new Minio file"
  triggers:
    - trigger: event
      event_type: minio
  actions:
    - action: minio.get
      data:
        bucket: "{{ trigger.event.data.bucket }}"
        key: "{{ trigger.event.data.key }}"
        file_path: "/tmp/{{ trigger.event.data.file_name }}"
{% endexample %}

{% enddetails %}
