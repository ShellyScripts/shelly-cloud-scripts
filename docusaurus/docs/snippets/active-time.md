---
sidebar_position: 9
---

# Active time

Sets a time window when an action is allowed to run. Outside the window, the action wont't execute.

**You set an interval in which an action can be performed:**

- First, select a day(s) of the week using a checkbox (at least 1 day must be selected).
- Then a start and end time interval is selected (at least 1 minute).

Active time is initialized in the `init()` function.

> ⚠️ **If you do not specify a time interval**
>
> The default one is used, which is (00:00 - 23:59), (Monday - Sunday).

---

## Example

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("battery");
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return motionSensor.battery < 20.0;
}

function doBlock() {
  sceneUtils.sendEmailNotification({
    message: "Low battery!",
    delay: 0,
    unit: "seconds",
  });
}
```

> **✏️ No Active time check is performed in if() blocks.**

### What it does

This Script is a low-battery email alert for your motion sensor.

- Runs every day (active 00:00 – 23:59, all weekdays).
- When the sensor's battery value changes, it checks if battery is < 20%.
- If yes, it sends an email notification: **"Low battery!"**.

### How it works

#### Initialization

- `setTriggerOnAnyChange("battery")` makes the Script re-evaluate whenever the battery property updates.
- `setActiveTime` ensures it is allowed to run all day, every day.

#### Condition evaluation

- Checks the condition (battery below 20%).

#### Actions

- Sends the email only if `when()` returns true.

---

<img src="/img/script-editor/active-time.png" alt="Active time" width="600" />
