---
title: Chargeprices.dk
description: Track electric vehicle charging prices in Denmark using the Fuelprices.dk integration.
ha_release: 2027.1
ha_domain: chargeprices_dk
ha_integration_type: virtual
ha_config_flow: true
ha_iot_class: Cloud Polling
ha_platforms:
  - sensor
ha_codeowners:
  - '@MTrab'
ha_supporting_domain: fuelprices_dk
ha_supporting_integration: Fuelprices.dk
---

[Chargeprices.dk](https://chargeprices.dk) lists electric vehicle charging prices in Denmark. Home Assistant retrieves these prices through the [Fuelprices.dk](/integrations/fuelprices_dk/) {% term integration %}.

## Configuration

If you already use Fuelprices.dk in Home Assistant, add a charging station to your existing integration entry:

1. Go to **{% my integrations icon title="Settings > Devices & services" %}** and select **Fuelprices.dk**.
2. Select **Add charging station**. If prompted, select the entry you want to add the station to.
3. In **Select company**, choose your charging provider and select **Submit**. In **Select station**, choose your charging station and select **Submit**.

For a new setup, go to **{% my integrations icon title="Settings > Devices & services" %}**, select **Add integration**, and search for **Chargeprices.dk**. Confirm that you want to use **Fuelprices.dk**. In the setup flow, set **Price type** to **Charging prices**, enter your [Fuelprices.dk API key](/integrations/fuelprices_dk/#prerequisites), and select a charging provider and station.

After setup, your charging stations appear under **Fuelprices.dk** in **Devices & services**.
