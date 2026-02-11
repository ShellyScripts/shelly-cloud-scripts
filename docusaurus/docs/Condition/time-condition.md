---
sidebar_position: 6
---

# Time condition

<img src="/img/conditions/script-page-add-time-condition.png" alt="Script page add time condition" width="600" />

<!-- ![Script page add time condition](images/script-page-add-time-condition.png) -->

A Time condition is a built-in check that becomes true only when the current date/time matches the rule you set (time, date, weekdays, etc.). Possible time conditions are:

| Time condition                | Definition                                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Check DateTime (dateTime)     | Returns true when the current moment matches a date/time rule (can be a time window, weekdays, and can support advanced scheduling concepts) |
| Check Schedule (time, days)   | Returns true when the current time matches the given HH:MM and today is in the selected days list (e.g., weekdays)                           |
| Check SolarCondition (params) | Returns true when a configured solar/PV condition is met (used for PV surplus/self-consumption automations)                                  |
| Check Timer (minutes)         | Returns true after the specified minutes have elapsed (useful for delays/cooldowns)                                                          |

```js
function when() {
  return sceneUtils.checkDateTime(dateTime);
}
```
