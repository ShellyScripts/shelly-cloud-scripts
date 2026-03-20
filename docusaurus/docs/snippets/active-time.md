---
sidebar_position: 9
---

# Active time

Sets a time window when an action is allowed to run. Outside the window, the action wont't execute.

**You set an interval in which an action can be performed:**

- First, select a day(s) of the week using a checkbox (at least 1 day must be selected).
- Then a start and end time interval is selected (at least 1 minute).

Active time is initialized in the `init()` function.

:::important
You should specify a time interval; otherwise, the default one will be used: (00:00 - 23:59), (Monday - Sunday).
:::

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
  sceneUtils.sendEmailNotification("Low battery!");
}
```

:::warning
You should not include an Active Time check in **if() blocks**.
:::

This Script is a low-battery email alert for your motion sensor.

- Runs every day (active 00:00 - 23:59, all weekdays).
- When the sensor's battery value changes, it checks if battery is < 20%.
- If yes, it sends an email notification: **"Low battery!"**.

#### Initialization

- `setTriggerOnAnyChange("battery")` makes the Script re-evaluate whenever the battery property updates.
- `setActiveTime` ensures it is allowed to run all day, every day.

#### Condition evaluation

- Checks the condition (battery below 20%).

#### Actions

- Sends the email only if `when()` returns true.

---

See all of the examples with active time **[here](https://docs.sp.infn.dev/category/active-time)**.

---

You can use four scheduling helper methods to control when a script should run:

- `checkTimer(minutes)` - Repeats the action every N minutes.
- `checkSchedule("08:00", 1, 2, 3, 4, 5)` - Weekly schedule based on time and selected weekdays.
- `checkDateTime("2026-12-31", "23:59")` - One‑time trigger at a specific date and time.
- `checkSolarCondition({...})` - Triggers based on sunrise or sunset conditions.

---

You select **Snippets**, after than **Active Time**. In the dialog you select specific weekdays and define a start and end time during which a script is permitted to run. All days are enabled, and the time range spans the full day, with options to adjust hours and minutes before saving the interval.

<img src="/img/script-editor/active-time.png" alt="Active time" width="600" />
