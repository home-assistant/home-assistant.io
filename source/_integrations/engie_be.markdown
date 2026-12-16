---
description: Instructions on how to integrate ENGIE Belgium energy prices, capacity tariff peaks, and Smart Charge into Home Assistant.
ha_release: 2026.11
ha_domain: engie_be
---

The **ENGIE Belgium** {% term integration %} integrates the [ENGIE Belgium](https://www.engie.be) API with Home Assistant.

The integration makes it possible to retrieve the electricity and gas prices from your ENGIE Belgium contracts, to gain insight into your rate and to adjust your consumption accordingly. It creates one set of price sensors per address (business agreement) on your account, plus sensors for the capacity tariff peaks of each address. An address on a dynamic tariff gets sensors for the Belgian EPEX day-ahead wholesale prices. For your electric vehicles that use ENGIE Smart Charge, it also lets you see and change the departure time of the current charging session.

Use case: Follow the current electricity and gas prices for each meter on a dashboard and see them change whenever your tariff is revised. Use the price sensors in automations that estimate the cost of running appliances. On a dynamic tariff, run flexible appliances, such as a dishwasher or a tumble dryer, during the cheap hours of the EPEX day-ahead prices. Compare the offtake and injection prices to decide when it pays to use your solar production yourself instead of sending it back to the grid. Change the departure time of your electric vehicle from a dashboard or an automation, for example to give it more time to charge when the prices are low.

## Prerequisites

- An ENGIE Belgium account (engie.be). New accounts have two-factor authentication enabled by default.
- Access to the phone number or email address that receives the code, since signing in asks for a one-time verification code.

{% important %}
Use a dedicated ENGIE user for Home Assistant rather than your everyday login. Signing in to the same account from engie.be or the ENGIE Smart App revokes the integration's session and stops its sensors from updating. You can create a separate user on the [ENGIE user management page](https://www.engie.be/nl/energiedesk/usermanagement/manage-access/).
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email address:
  description: The email address of your dedicated ENGIE Belgium account.
Password:
  description: The password of your ENGIE Belgium account. It is only used to sign in, and is never stored.
Two-factor authentication method:
  description: How you want to receive the one-time verification code, by SMS or email.
Verification code:
  description: The six-digit code ENGIE sends you while signing in.
{% endconfiguration_basic %}

Once you are signed in, the integration finds every active business agreement (address) on the account. Each address becomes a device, and the meters (EANs) on that address get their price sensors.

## Supported functionality

The **ENGIE Belgium** integration provides the following entities.

### Sensors

The integration looks at the contract on each meter and creates the price sensors that fit it. Every address also gets sensors for the capacity tariff peaks.

#### Fixed and variable tariff prices

Prices are in EUR/kWh, shown with six decimals. The gas price per m³ is in EUR/m³.

These sensors show the supplier energy price only. They do not include network and distribution costs, energy taxes and levies, green energy contributions, or other charges on your bill, so your total cost per kWh is higher than the value shown. The default sensors include VAT, and each one has an excluding-VAT version that is turned off by default. You can turn it on from the entity settings if you need the price before VAT.

Entity IDs are derived from the device name, which is the full address, so a meter at an address like Main Street 1, 1000 Brussels ends up with IDs like `sensor.main_street_1_1000_brussels_electricity_offtake_price`. When an address has two meters of the same energy type, the last four digits of the meter's EAN are added so the two stay apart.

Gas is always billed at a single rate:

- **Gas offtake price**: energy price per kWh of gas
- **Gas offtake price per m³**: energy price per m³ of gas

The integration calculates the price per m³ with the gas conversion factor ENGIE lists for your meter. This sensor only appears when ENGIE provides that factor.

A meter on a single electricity rate gets an offtake price, and an injection price when the contract supports it:

- **Electricity offtake price**: energy price per kWh you consume
- **Electricity injection price**: compensation per kWh you inject

On a dual-rate contract, a peak and an off-peak sensor take the place of the single-rate ones for that meter:

- **Electricity peak offtake price**: offtake price during peak hours
- **Electricity off-peak offtake price**: offtake price during off-peak hours
- **Electricity peak injection price**: injection price during peak hours
- **Electricity off-peak injection price**: injection price during off-peak hours

A tri-rate contract adds a super off-peak sensor on top of the peak and off-peak ones:

- **Electricity super off-peak offtake price**: offtake price during super off-peak hours
- **Electricity super off-peak injection price**: injection price during super off-peak hours

Injection sensors only appear when your contract includes injection, for example when you have solar panels.

#### Dynamic tariff (EPEX) prices

A dynamic tariff has no fixed or variable electricity prices: the EPEX day-ahead auction sets the price of every hour and quarter hour of the coming day. A dynamic address gets the sensors below instead of the prices above. Meters on a fixed or variable rate, like gas, keep their price sensors.

The integration always creates both the hourly and the quarter-hourly sensors, regardless of the interval your contract bills you in. They sit on the same address device and follow the same entity ID pattern.

- **EPEX current hour price**: price of the hour you are in
- **EPEX next hour price**: price of the next hour
- **EPEX lowest hour price today**: today's cheapest hour
- **EPEX highest hour price today**: today's most expensive hour
- **EPEX current quarter-hourly price**: price of the quarter hour you are in
- **EPEX next quarter-hourly price**: price of the next quarter hour
- **EPEX lowest quarter-hourly price today**: today's cheapest quarter hour
- **EPEX highest quarter-hourly price today**: today's most expensive quarter hour

All EPEX prices are in EUR/kWh, shown with four decimals. They are the raw wholesale market prices, without VAT, taxes and levies, or network costs, so the price you pay per kWh is higher. Wholesale prices can be negative: when supply exceeds demand, the raw price drops below zero.

Tomorrow's prices are published in the early afternoon, Brussels time. Until they are in, the next price sensors have no value whenever the next hour or quarter hour falls on the unpublished day.

To follow the cost of your consumption, go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %} and set up grid consumption with the **Use an entity with current price** option. Select **EPEX current hour price** when your contract bills you per hour, or **EPEX current quarter-hourly price** when it bills you per quarter hour. The Energy dashboard then shows a wholesale-only estimate, which is lower than your actual ENGIE bill.

#### Capacity tariff peak sensors

In Flanders, part of your electricity network costs is billed as a [capacity tariff](https://www.fluvius.be/thema/factuur-en-tarieven/capaciteitstarief) based on your monthly peak. With a digital meter, the network operator measures your consumption every 15 minutes, and the tariff uses the highest 15-minute average of the month, expressed in kilowatts (kW). Unless you have the social tariff, you pay at least a minimum contribution, so spreading heavy appliances, such as an electric car or a heat pump, over time lowers what you pay. See the [Vlaamse Nutsregulator](https://www.vlaamsenutsregulator.be/elektriciteit-en-aardgas/nettarieven/capaciteitstarief) for how the tariff is calculated and the current rates.

Every address gets the following peak sensors:

- **Capacity tariff monthly power peak**: highest 15-minute average power of the month, in kW
- **Capacity tariff monthly energy peak**: energy you consumed during that 15-minute peak window, in kWh
- **Capacity tariff monthly peak start**: when the monthly peak window started
- **Capacity tariff monthly peak end**: when the monthly peak window ended
- **Capacity tariff daily power peak**: power of the most recent daily peak, in kW

The peak start and peak end sensors are diagnostic sensors. Power and energy values are shown with two decimals.

Early in the month, ENGIE has not published a peak for the current month yet. The monthly sensors then show the peak of the previous month instead. When neither month has a peak, for example on a new address, the monthly sensors have no value yet.

The **Capacity tariff daily power peak** sensor does not fall back to the previous month, so it has no value until the first daily peak of the month is published.

ENGIE publishes peaks after the fact, so these sensors tell you that a peak has been set rather than warning you while one is forming.

### Binary sensors

Addresses on a dynamic tariff get the **EPEX tomorrow prices available** binary sensor. It turns on once the hourly and the quarter-hourly prices for tomorrow are both published.

### Date and time

Each active electric vehicle listed in the ENGIE Smart App gets its own device. Vehicles that support ENGIE Smart Charge get a **Smart Charge departure time** entity on that device. The entity shows the departure time of the current Smart Charge session. You can change it on a dashboard or in an automation, like you would in the ENGIE Smart App. The target battery level and the direct charging setting of the session stay as they are.

ENGIE only accepts a departure time up to 7 days ahead. If you set a later time, Home Assistant shows an error and sends nothing to ENGIE.

The **Smart Charge departure time** entity is unavailable while the vehicle has no active Smart Charge session, including as soon as the vehicle reports being unplugged. It becomes available again when a new session starts.

When ENGIE no longer lists a vehicle, Home Assistant removes its device on the next check. You can also remove the device yourself once ENGIE no longer lists the vehicle. While the vehicle is still listed, or while the vehicles cannot be checked, Home Assistant refuses the removal.

## ENGIE Belgium automation examples

Here are a few ideas to get you started.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when tomorrow's EPEX prices are available

This example sends a notification to your phone as soon as the **EPEX tomorrow prices available** binary sensor of a dynamic address turns on.

- **Trigger**: State, with the **EPEX tomorrow prices available** binary sensor of a dynamic address set to `on`
- **Action**: Send a notification message
  - **Target**: My phone (`notify.my_phone`)

{% details "YAML example for an EPEX tomorrow prices notification" %}

Replace the entity ID and the notify target with your own.

{% example %}
automation: |
  alias: "Notify when tomorrow's EPEX prices are available"
  triggers:
    - trigger: state
      entity_id: binary_sensor.example_street_1_epex_tomorrow_prices_available
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Tomorrow's EPEX prices are available"
        message: "Tomorrow's day-ahead electricity prices are now available."
{% endexample %}

{% enddetails %}

## Multiple households

A single ENGIE login can cover more than one address or meter. The integration adds every active business agreement on the account as its own device, named after the address, and groups that address's price sensors under it. An address that has an agreement but no priced meters still shows up as a device, so you can tell it was found.

## Data updates

The integration polls the ENGIE API once an hour. Contracted prices only change when your tariff is revised, so there is nothing to gain from polling more often. The sign-in tokens it uses are refreshed on their own, so it keeps working without you signing in again. The gas conversion factor is updated once a day.

For an address on a dynamic tariff, the integration also fetches the EPEX day-ahead prices once an hour. The EPEX sensors refresh on every quarter-hour boundary, so the current and next prices switch on time. If the prices cannot be fetched during startup, the sensors stay unavailable and come back once a retry succeeds.

The capacity tariff peak sensors are polled once an hour as well, so they pick up a newly published peak on the next poll.

The integration checks your vehicles and the settings of their current session every 15 minutes. When you change a departure time in Home Assistant, the entity updates right away.

If the session is revoked, the integration can no longer reach the API and its sensors become unavailable. The usual cause is signing in to the same ENGIE account somewhere else, so a dedicated user (see [Prerequisites](#prerequisites)) avoids it. Home Assistant will ask you to sign in again.

Your password is only used to sign in, and it is never stored. The integration keeps only the tokens ENGIE hands back, and refreshes them when needed.

## Known limitations

- Price sensors appear only while a price period covers the current day. During a gap between contract periods, they become unavailable until a new price period starts.
- If Home Assistant restarts at the exact moment the sign-in tokens are being renewed, the integration can lose the session and its sensors stay unavailable until you sign in again.
- The departure time can be set up to 7 days ahead.
- The **Smart Charge departure time** entity is only created for vehicles that support Smart Charge, and it is unavailable between sessions and while the vehicle is unplugged.
- You can only change the departure time of the current session. To change the target battery level or the weekly charging schedule, use the ENGIE Smart App.

## Troubleshooting

{% details "Sensors stopped updating" %}

### Symptom: The sensors become unavailable and stop updating

The sensors of the integration become unavailable and stop updating.

#### Description

The session of the integration was revoked because the same ENGIE account was used to sign in somewhere else, for example on engie.be or in the ENGIE Smart App.

#### Resolution

Set up a dedicated ENGIE user (see the warning in [Prerequisites](#prerequisites)) to avoid this, then sign in again when prompted.

{% enddetails %}

{% details "The EPEX price sensors are unavailable" %}

### Symptom: The EPEX price sensors are unavailable

The EPEX price sensors show as unavailable.

#### Description

The integration could not fetch the EPEX day-ahead prices, for example because the ENGIE API was unreachable during startup.

#### Resolution

The integration retries automatically, so the sensors come back once a fetch succeeds. To try again right away, call the [Update entity](/actions/homeassistant.update_entity/) action on one of the EPEX sensors.

{% enddetails %}

{% details "The EPEX price sensors did not appear" %}

### Symptom: A dynamic address does not have its EPEX price sensors

The EPEX price sensors of an address on a dynamic tariff are missing.

#### Description

The integration could not look up your tariff while it was starting, for example because the ENGIE API was unreachable.

#### Resolution

The integration retries the lookup in the background, so the sensors of a dynamic address appear once it succeeds.

{% enddetails %}

{% details "The capacity tariff peak sensors show an old peak" %}

### Symptom: The capacity tariff peak sensors show the peak of the previous month

The capacity tariff monthly peak sensors show the peak of the previous month.

#### Description

Early in the month, ENGIE has not yet published a peak for the current month, so the monthly sensors show the previous month's peak until the new one is published.

#### Resolution

Nothing needs fixing. The sensors switch to the new peak on their own once ENGIE publishes it. To check which peak you are seeing, look at the **Capacity tariff monthly peak start** sensor, which shows when that peak started.

{% enddetails %}

{% details "The Smart Charge departure time entity is missing or unavailable" %}

### Symptom: The Smart Charge departure time entity is missing or unavailable

A vehicle has no **Smart Charge departure time** entity, or the entity is unavailable.

#### Description

The entity is only created for vehicles that support ENGIE Smart Charge. It is unavailable while the vehicle has no active Smart Charge session. ENGIE keeps the settings of a finished session after you unplug, so the entity also becomes unavailable as soon as the vehicle reports being unplugged.

#### Resolution

Check in the ENGIE Smart App that the vehicle supports Smart Charge. Plug in the vehicle and start a Smart Charge session. The entity becomes available again within 15 minutes.

{% enddetails %}

{% details "Changing the departure time fails" %}

### Symptom: Changing the departure time fails

Home Assistant shows an error when you change the departure time of a vehicle.

#### Description

ENGIE only accepts a departure time up to 7 days ahead. The change also fails when ENGIE is unreachable, when the Smart Charge session has ended, or when the sign-in has expired.

#### Resolution

Make sure the time is no more than 7 days from now. If it is, check the Home Assistant logs, and sign in again when Home Assistant asks you to.

{% enddetails %}

## Removing the integration

This integration follows standard integration removal steps.

{% include integrations/remove_device_service.md %}

If you no longer need the dedicated user, you can remove it from the ENGIE user management page.
