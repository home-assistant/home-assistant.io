---
title: "Unsupported software"
description: "More information on why running unsupported software marks the installation as unsupported."
---

## The issue

As stated in [ADR-0014](https://github.com/home-assistant/architecture/blob/master/adr/0014-home-assistant-supervised.md), no additional software, outside of the Home Assistant ecosystem, is installed. This includes but are not limited to standalone containers running on the same host.

If your system is also marked as unhealthy, search the Supervisor logs for `Found image in unhealthy image list` to find the container that conflicts with the Supervisor.

## Finding the software

To see which software Home Assistant found, check the Supervisor logs:

1. Go to {% my logs title="**Settings** > **System** > **Logs**" provider="supervisor" search="Found unsupported images" %}. The link opens the Supervisor logs, filtered to this warning.
2. Look for a warning like the following. It lists the container images that Home Assistant doesn't recognize.

   ```text
   Found unsupported images: {'nginx'} (more-info: https://www.home-assistant.io/more-info/unsupported/software)
   ```

The Supervisor logs this warning only once, when it first finds the software. If you don't see it, restart the Supervisor and check the logs again.

## The solution

Remove any additional software (including standalone containers) you have installed on your host and restart the Supervisor.
