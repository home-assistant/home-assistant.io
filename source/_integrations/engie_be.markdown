---
description: Instructions on how to integrate ENGIE Belgium energy prices, capacity tariff peaks, and Happy Hours into Home Assistant.
ha_release: 2026.11
ha_domain: engie_be
---

The **ENGIE Belgium** {% term integration %} integrates the [ENGIE Belgium](https://www.engie.be) API with Home Assistant.

The integration makes it possible to retrieve the electricity and gas prices from your ENGIE Belgium contracts, to gain insight into your rate and to adjust your consumption accordingly. It creates one set of price sensors per address (business agreement) on your account, plus sensors for the capacity tariff peaks of each address. An address on a dynamic tariff gets sensors for the Belgian EPEX day-ahead wholesale prices. Addresses with the Happy Hours service enabled get sensors for the free electricity windows.

Use case: Follow the current electricity and gas prices for each meter on a dashboard and see them change whenever your tariff is revised. Use the price sensors in automations that estimate the cost of running appliances. On a dynamic tariff, run flexible appliances, such as a dishwasher or a tumble dryer, during the cheap hours of the EPEX day-ahead prices. Compare the offtake and injection prices to decide when it pays to use your solar production yourself instead of sending it back to the grid.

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

The integration looks at the contract on each meter and creates matching price sensors, plus slot sensors for the supplier and network schedules when they have more than one rate period. Every address also gets sensors for the capacity tariff peaks, and addresses with the Happy Hours service enabled get Happy Hours sensors.

#### Fixed and variable tariff prices

Prices are in EUR/kWh, shown with six decimals. The gas price per m³ is in EUR/m³.

These sensors show the supplier energy price only. They do not include network and distribution costs, energy taxes and levies, green energy contributions, or other charges on your bill, so your total cost per kWh is higher than the value shown. The default sensors include VAT, and each one has an excluding-VAT version that is turned off by default. You can turn it on from the entity settings if you need the price before VAT.

Each meter gets its own device under the address device, named after the energy type and the last four digits of the meter's EAN, like **Electricity (EAN …0002)**. The price and slot sensors of a meter are on that device, so you can tell the meters apart.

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

#### Supplier time-of-use slots

On a fixed or variable tariff with more than one rate period, each electricity meter gets a **Supplier offtake slot** sensor. The sensor shows the rate period that is active now: Day, Exclusive night, Off-peak, Peak, Super off-peak, or Total hours. The value switches exactly when the rate period changes, so automations can trigger on the switch.

When the meter has an injection schedule with more than one rate period, it also gets a **Supplier injection slot** sensor.

Each meter gets its own device under the address device, named after the energy type and the last four digits of the meter's EAN, like `Electricity (EAN …0002)`. The meter's slot sensors sit on that device, so you can tell the meters apart. Addresses on a dynamic tariff get no slot sensors.

#### Network time-of-use slots

Next to the supplier schedule, ENGIE also publishes the schedule of your regional network operator, like Fluvius in Flanders, Sibelga in Brussels, or ORES in Wallonia. When the network offtake schedule has more than one rate period, the meter gets a **Network offtake slot** sensor. When the network injection schedule has more than one rate period, it also gets a **Network injection slot** sensor. These sensors work the same way as the supplier slot sensors.

A network schedule with a single rate period gets no slot sensor, and addresses on a dynamic tariff get none either. If no slot covers the current time or ENGIE returns an unknown slot code, the sensor reports `unknown`.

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

#### Happy Hours

[Happy Hours](https://www.engie.be/nl/happyhours/) are windows during which ENGIE offers free renewable electricity because of a surplus of solar or wind energy. During these windows, you pay only network costs, taxes, and levies. ENGIE announces Happy Hours a day in advance by email and in the ENGIE Smart App. They have no fixed schedule and usually fall between March and September.

When the Happy Hours service is enabled for an address, that address device gets the following diagnostic timestamp sensors:

- **Happy Hours next start**: Start of the current or next upcoming Happy Hours window
- **Happy Hours next end**: End of the current or next upcoming Happy Hours window

Both sensors have no value when no window is scheduled.

### Binary sensors

Addresses on a dynamic tariff get the **EPEX tomorrow prices available** binary sensor. It turns on once the hourly and the quarter-hourly prices for tomorrow are both published.

Addresses with the Happy Hours service enabled get the **Happy Hours active** binary sensor on the address device. The sensor turns on at the exact moment a Happy Hours window starts and turns off when the window ends.

## ENGIE Belgium automation examples

Use the ENGIE Belgium binary sensors to act on new prices. Create an automation in {% my automations title="**Settings** > **Automations & scenes**" %} using the following example.

{% include docs/paste_yaml_tip.md %}

### Automation: Notify when tomorrow's EPEX prices are available

Send a notification as soon as the **EPEX tomorrow prices available** binary sensor of a dynamic address turns on.

- **Trigger**: State changed
  - **Entity**: Example Street 1 EPEX tomorrow prices available (`binary_sensor.example_street_1_epex_tomorrow_prices_available`)
  - **To**: On
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)
  - **Title**: `Tomorrow's EPEX prices are available`
  - **Message**: `Tomorrow's day-ahead electricity prices are now available.`

{% details "YAML example for an EPEX tomorrow prices notification" %}

Replace the entity IDs with the ones of your EPEX tomorrow prices available binary sensor and notification device.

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
        entity_id: notify.my_device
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

The supplier slot schedules are fetched once an hour as well. The slot sensors switch at the exact rate period boundary, so a change never waits for the next fetch.

The Happy Hours enrollment and windows are fetched once an hour as well. The **Happy Hours active** binary sensor switches at the exact window boundary. Happy Hours entities appear and disappear automatically when the service is enabled or disabled for an address on your ENGIE account.

If the session is revoked, the integration can no longer reach the API and its sensors become unavailable. The usual cause is signing in to the same ENGIE account somewhere else, so a dedicated user (see [Prerequisites](#prerequisites)) avoids it. Home Assistant will ask you to sign in again.

Your password is only used to sign in, and it is never stored. The integration keeps only the tokens ENGIE hands back, and refreshes them when needed.

## Known limitations

- Price sensors appear only while a price period covers the current day. During a gap between contract periods, they become unavailable until a new price period starts.
- If Home Assistant restarts at the exact moment the sign-in tokens are being renewed, the integration can lose the session and its sensors stay unavailable until you sign in again.

## Troubleshooting

{% details "Signing in fails with a captcha error" %}

### Symptom: Signing in fails with a captcha error

Setting up, reconfiguring or signing in again fails with an error that ENGIE Belgium asked for a captcha.

#### Description

ENGIE Belgium asks for a captcha when it flags the IP address you sign in from, for example because you use a VPN. Home Assistant cannot solve the captcha, so the sign-in stops.

#### Resolution

Disable the VPN used by Home Assistant, or connect Home Assistant to a different network with a different public IP. Then sign in again.

{% enddetails %}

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

## Removing the integration

This integration follows standard integration removal steps.

{% include integrations/remove_device_service.md %}

If you no longer need the dedicated user, you can remove it from the ENGIE user management page.
