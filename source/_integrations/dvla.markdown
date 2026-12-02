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

The **DVLA** integration provides the following entities.

### Sensors

Some sensors may show as unknown when DVLA does not return a value.

- **Tax status**
  - **Description**: The tax status of the vehicle.
  - **Values**: Not taxed for on-road use, SORN, Taxed, Untaxed.
- **Tax due date**
  - **Description**: The date the vehicle tax is due.
- **Additional rate of tax end date**
  - **Description**: The date the additional rate of vehicle tax ends.
- **MOT status**
  - **Description**: The MOT status of the vehicle.
  - **Values**: No details held by DVLA, No results returned, Not valid, Valid.
- **MOT expiry date**
  - **Description**: The date the MOT expires.
- **Year of manufacture**
  - **Description**: The year the vehicle was manufactured.
- **Engine capacity**
  - **Description**: The engine capacity, in mL.
  - **Remarks**: Not created for fully electric vehicles that report no engine capacity.
- **CO2 emissions**
  - **Description**: The CO2 emissions, in g/km.
- **Fuel type**
  - **Description**: The fuel type.
- **Color**
  - **Description**: The color of the vehicle.
- **Wheelplan**
  - **Description**: The wheel plan of the vehicle.
- **Revenue weight**
  - **Description**: The revenue weight, in kg.
- **Euro status**
  - **Description**: The Euro emissions standard of the vehicle.
- **Date of last V5C issued**
  - **Description**: The date the last V5C registration certificate was issued.
- **First registration month**
  - **Description**: The month and year the vehicle was first registered, in `YYYY-MM` format.
- **Type approval**
  - **Description**: The type approval category of the vehicle.

## Data updates

Home Assistant refreshes data for each configured vehicle once a week. To refresh it sooner, use the [Update entity](/actions/homeassistant.update_entity/) action and select any enabled DVLA sensor for that vehicle.

## Removing the integration

This integration follows the standard integration removal process.

{% include integrations/remove_device_service.md %}
