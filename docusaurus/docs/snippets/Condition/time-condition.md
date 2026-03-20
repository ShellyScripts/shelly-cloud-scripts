---
sidebar_position: 2
---

# Time Condition

A Time Condition is a built-in check that becomes true only when the current date/time matches the rule you set (time, date, weekdays, etc.). Possible Time Conditions are:

| **Time Condition**                  | **Definition**                                                                                                                               |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **_Check DateTime (dateTime)_**     | Returns true when the current moment matches a date/time rule (can be a time window, weekdays, and can support advanced scheduling concepts) |
| **_Check Schedule (time, days)_**   | Returns true when the current time matches the given HH:MM and today is in the selected days list (e.g., weekdays)                           |
| **_Check SolarCondition (params)_** | Returns true when a configured solar/PV condition is met (used for PV surplus/self-consumption automations)                                  |
| **_Check Timer (minutes)_**         | Returns true after the specified minutes have elapsed (useful for delays/cooldowns)                                                          |

---

## Usage

**Check DateTime**

```js
function when() {
  return sceneUtils.checkDateTime("2026-02-13 10:30");
}
```

**Check Schedule**

```js
function when() {
  return sceneUtils.checkSchedule("10:00", 6, 7);
}
```

**Check SolarCondition**

```js
function when() {
  return sceneUtils.checkSolarCondition({ wattsAbove: 500 });
}
```

**Check Timer**

```js
function when() {
  return sceneUtils.checkTimer(15);
}
```

---

## Example

```js
var device = deviceFactory.getDevice("x"); // Coffee

function when() {
  return sceneUtils.checkSchedule("10:00", 6, 7);
}

function doBlock() {
  device.on = true;
  sceneUtils.sendPhoneStandardNotification("Coffee machine is ON");
  device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
}
```

This Script automatically **turns ON** the coffee machine at a scheduled time and sends a phone notification when it starts. After powering ON, the script also schedules the output to **turn OFF** after 90 seconds, ensuring the coffee machine does not stay ON longer than intended.

#### Device

- This variable references the **Coffee machine device** obtained through.

```js
var device = deviceFactory.getDevice("x");
```

- It provides access to the device's main power (ON) and its output (o1On), allowing the script to control the machine and schedule delayed actions.

#### Condition evaluation

```js
function when() {
  return sceneUtils.checkSchedule("10:00", 6, 7);
}
```

- Defines the condition under which the scene should run.
- Uses `sceneUtils.checkSchedule("10:00", 6, 7)` to trigger the scene at 10:00 AM on Saturday (6) and Sunday (7).
- When the schedule matches, the scene proceeds to execute `doBlock()`.

#### Actions

```js
function doBlock() {
  device.on = true;
  sceneUtils.sendPhoneStandardNotification("Coffee machine is ON");
  device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
}
```

- Turns the coffee machine ON by setting `device.on = true`.
- Sends an immediate phone notification - "Coffee machine is ON".
- Schedules the machine to turn OFF after 90 seconds using.

```js
device.o1On = { value: false, delay: { wait: 90, unit: "seconds" } };
```

---

See all of the examples with time conditions **[here](https://docs.sp.infn.dev/category/time-conditions)**.

---

You select **Snippets**, then **Condition**. When the dialog appers you select the **Time** tab and a dropdown menu displays the available condition types:

- Check DateTime.
- Check Schedule.
- Check SolarCondition.
- Check Timer.

These options allow to define when an automation should trigger based on time‑related rules.

<img src="/img/conditions/script-page-add-time-condition.png" alt="Script page add time condition" width="600" />
