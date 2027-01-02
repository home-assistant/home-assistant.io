---
title: "Home Assistant Container with Docker Compose"
description: "Install Home Assistant Container on a Linux system with Docker Compose and connect to Home Assistant for the first time."
---

Use Docker Compose to run {% term "Home Assistant Container" %} alongside other software on your Linux system.
The steps are the same on a Raspberry Pi, an ODROID, a mini PC, or another computer running Linux.

You manage the host system and update the container yourself.
If you want to use {% term apps %}, choose {% term "Home Assistant Operating System" %} instead.
For a comparison, refer to [Installation types](/installation/how-home-assistant-runs/#installation-types).

## Prerequisites

- A Linux system with Docker Engine 23.0.0 or later. Docker Desktop isn't supported.
- The [Docker Compose plugin](https://docs.docker.com/compose/install/linux/). To check that it's installed, run `docker compose version`.

If you use the container manager on a [Synology NAS](#synology-nas) or a [QNAP NAS](#qnap-nas), follow the steps for your NAS instead.

## Install Home Assistant Container

### Docker Compose

Create a folder for your Home Assistant configuration.
In a separate folder, create a file named `compose.yaml` with the following contents.

{% include installation/container/compose.md %}

1. Customize the file for your system.
   - Replace `/PATH_TO_YOUR_CONFIG` with the absolute path to the configuration folder. Keep `:/config` at the end.
   - Replace `Europe/Amsterdam` with your [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).
   - Keep the `/run/dbus` mapping if you use [Bluetooth](/integrations/bluetooth/). Otherwise, you can remove it.
2. In the folder containing `compose.yaml`, run the following command.

   ```bash
   docker compose up -d
   ```

3. Open `http://<host>:8123` in your browser.
   Replace `<host>` with the hostname or IP address of your Linux system.

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

### Docker CLI

If you prefer to use `docker run`, replace `/PATH_TO_YOUR_CONFIG` with your configuration folder and `MY_TIME_ZONE` with your time zone.
After starting the container, open `http://<host>:8123` and follow the [onboarding steps](/getting-started/onboarding/).

{% include installation/container/cli.md %}

## Managing the container

### Restart Home Assistant

If a configuration change requires a restart, choose one of the following options.

1. Go to {% my system_dashboard title="**Settings** > **System**" %}. In the top-right corner, select the power {% icon "mdi:power" %} icon, select **Restart Home Assistant**, and then select **Restart**.
2. Go to {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}, select the **Restart Home Assistant** action (`homeassistant.restart`), and then select **Perform action**.
3. Restart it from a terminal. For Docker Compose, run the command in the folder containing `compose.yaml`.

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker restart homeassistant
    ```

- title: Docker Compose
  content: |

    ```bash
    docker compose restart
    ```

{% endtabbed_block %}

For other ways to apply changes, such as a quick reload without a restart, refer to [Reloading, restarting, rebooting, and shutting down](/common-tasks/general/restarting/#which-option-to-use).

### Allow time for a clean shutdown

When the container is stopped or restarted, Docker sends `SIGTERM` and then forcibly stops the container after a timeout, which is 10 seconds by default. Home Assistant can need longer than that to close its database. If it is stopped before it has finished, the next start logs warnings such as:

```txt
Ended unfinished session
The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly
```

To give the shutdown more time, increase the timeout:

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... --stop-timeout 60 ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
        # Keep your existing settings.
        stop_grace_period: 60s
    ```

{% endtabbed_block %}

The timeout is an upper limit, not a delay: Docker continues as soon as Home Assistant has exited.

{% note %}
This setting is applied when the container is created, so restarting an existing container keeps the timeout it was created with. After changing the value in `compose.yaml`, `docker compose up -d` recreates the container, because its configuration has changed. If the container is not recreated, use `docker compose up -d --force-recreate`. With the Docker CLI, remove the container and run it again with the new option.
{% endnote %}

### Exposing devices

In order to use Zigbee or other integrations that require access to devices, you need to map the appropriate device into the container. Ensure the user that is running the container has the correct privileges to access the `/dev/tty*` file, then add the device mapping to your container instructions:

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... --device /dev/ttyUSB0:/dev/ttyUSB0 ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
        # Keep your existing settings.
        devices:
          - /dev/ttyUSB0:/dev/ttyUSB0
    ```

{% endtabbed_block %}

### Optimizations

Home Assistant Container uses [jemalloc](https://jemalloc.net/) to manage memory.

On some ARM64 systems with a memory page size larger than 4 KB, you might see `<jemalloc>: Unsupported system page size`.
To disable jemalloc, set the `DISABLE_JEMALLOC` environment variable.

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... -e "DISABLE_JEMALLOC=true" ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
        # Keep your existing settings.
        environment:
          DISABLE_JEMALLOC: "true"
    ```

{% endtabbed_block %}

## Installing on a NAS

{% include installation/container/alternative.md %}
