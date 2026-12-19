---
title: Bayrol
description: Connect and control your Bayrol pool controllers using the NeoPool integration
ha_domain: bayrol_neopool
ha_integration_type: virtual
ha_supporting_domain: neopool
ha_supporting_integration: NeoPool
ha_release: 2026.12
ha_codeowners:
  - '@svasek'
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - light
  - number
  - select
  - sensor
  - switch
  - time
ha_iot_class: Local Polling
---

Before you start, check your Bayrol controller's manual. The controller must use the NeoPool / Sugar Valley platform and expose the standard NeoPool Modbus registers.

{% include integrations/supported_brand.md %}
