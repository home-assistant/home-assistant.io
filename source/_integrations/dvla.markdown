---
title: DVLA
description: Instructions on how to integrate the DVLA Vehicle Enquiry Service with Home Assistant.
ha_categories:
  - vehicles_transport.cars_evs
ha_release: 2027.1
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jampez77'
ha_domain: dvla
ha_platforms:
  - sensor
ha_integration_type: service
ha_quality_scale: bronze
---

The **DVLA** {% term integration %} retrieves vehicle information from the UK Driver and Vehicle Licensing Agency (DVLA) [Vehicle Enquiry Service](https://www.gov.uk/get-vehicle-information-from-dvla).

You can use this integration to monitor UK vehicle details in Home Assistant, such as tax status, MOT status, tax due date, fuel type, color, engine capacity, CO2 emissions, and other fields returned by DVLA.

## Prerequisites

You need the UK vehicle registration number for each vehicle you want to add.

No DVLA account or individual API key is required.

{% include integrations/config_flow.md %}

{% configuration_basic %}
Vehicle registration number:
    description: The UK vehicle registration number for the vehicle to add.
{% endconfiguration_basic %}

## Supported functionality

The available sensors depend on the vehicle. For example, a fully electric vehicle may not have an engine capacity sensor. Some sensors may show as unknown when DVLA does not return a value.

Common sensor entities include:

- Tax status
- Tax due date
- Additional rate of tax end date
- MOT status
- MOT expiry date
- Year of manufacture
- Engine capacity
- CO2 emissions
- Fuel type
- Color
- Wheelplan
- Revenue weight
- Euro status
- Date of last V5C issued
- First registration month
- Type approval

## Data updates

Home Assistant refreshes data for each configured vehicle once a week. To refresh it sooner, use the [Update entity](/actions/homeassistant.update_entity/) action and select any enabled DVLA sensor for that vehicle.

## Removing the integration

This integration follows the standard integration removal process.

{% include integrations/remove_device_service.md %}
