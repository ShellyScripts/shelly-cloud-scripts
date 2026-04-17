---
sidebar_position: 2
---

# Time Condition

A Time Condition is a built-in check that becomes true only when the current date/time matches the rule you set (time, date, weekdays, etc.). Possible Time Conditions are:

| **Time Condition**                | **Definition**                                                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **_Check DateTime (dateTime)_**   | Returns true when the current moment matches a date/time rule (can be a time window, weekdays and can support advanced scheduling concepts) |
| **_Check Schedule (time, days)_** | Returns true when the current time matches the given HH:MM and today is in the selected days list (e.g., weekdays)                          |
| **_Check Timer (minutes)_**       | Returns true after the specified minutes have elapsed (useful for delays/cooldowns)                                                         |

## Usage

**Check DateTime**

```js
var condition = Shelly.checkDateTime("2026-02-13 10:30");
```

**Check Schedule**

```js
var condition = Shelly.checkSchedule("10:00", [6, 7]);
```

**Check Timer**

```js
var condition = Shelly.checkTimer(15);
```

## Example

This Script automatically **turns ON** the coffee machine at a scheduled time and sends a phone notification when it starts. After powering ON, the script also schedules the output to **turn OFF** after 90 seconds, ensuring the coffee machine does not stay ON longer than intended.

```js title="weekend-morning-coffee.js" file=../../scripts/weekend-morning-coffee.js

```

## More examples

- **[Turn on the kitchen light and coffee machine](https://docs.sp.infn.dev/examples/combined-automations/turn-on-kitchen-light-coffee)**
- **[Scheduled light activation](https://docs.sp.infn.dev/examples/time-conditions/scheduled-light-activation)**
- **[Blinds staggered close](https://docs.sp.infn.dev/examples/time-conditions/blinds-staggered-close)**
- **[Kitchen lights hourly on at evening](https://docs.sp.infn.dev/examples/active-time/kitchen-lights-hourly-on-evening)**
- **[Lights staggered on](https://docs.sp.infn.dev/examples/time-conditions/lights-staggered-on)**
- **[Full home daily automation](https://docs.sp.infn.dev/examples/multiple-triggers/full-home-daily-automation)**
- **[Turn off devices on a specific day](https://docs.sp.infn.dev/examples/time-conditions/turn-off-devices-specific-day)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#time-conditions)**.

<!-- <img src="/img/conditions/script-page-add-time-condition.png" alt="Script page add time condition" width="600" /> -->
