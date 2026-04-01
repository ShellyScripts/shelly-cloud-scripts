---
sidebar_position: 9
---

# Active time

Sets a time window when an action is allowed to run. Outside the window, the action wont't execute.

**You set an interval in which an action can be performed:**

- First, select a day(s) of the week using a checkbox (at least 1 day must be selected).
- Then a start and end time interval is selected (at least 1 minute).

Active time is initialized in the `init()` function. `init()` is part of the older scripting syntax. With the new script syntax, initialization works differently. For reference, here is the link to the older syntax **[documentation](https://docs.sp.infn.dev/appendix/script-structure-syntax#3-inline-condition-syntax)**

:::important
You should specify a time interval; otherwise, the default one will be used: (00:00 - 23:59), (Monday - Sunday).
:::

---

## Example

```js title="low-batery-active-time.script.js" file=../scripts/low-batery-active-time.script.js

```

:::warning
You should not include an Active Time check in **if() blocks**.
:::

This Script is a low-battery email alert for your motion sensor.

- Runs every day (active 00:00 - 23:59, all weekdays).
- When the sensor's battery value changes, it checks if battery is < 20%.
- If yes, it sends an email notification: **"Low battery!"**.

#### Initialization

- `setTriggerOnAnyChange(motionSensor, "battery")` makes the script re-evaluate whenever the battery property updates.
- `setActiveTime` ensures it is allowed to run all day, every day.

#### Condition evaluation

- Checks the condition (battery below 20%).

#### Actions

- Sends the email only if the condition returns true.

---

You can use four scheduling helper methods to control when a script should run:

- `checkTimer(minutes)` - Repeats the action every N minutes.
- `checkSchedule("08:00", [1, 2, 3, 4, 5])` - Weekly schedule based on time and selected weekdays.
- `checkDateTime("2026-12-31", "23:59")` - One‑time trigger at a specific date and time.
- `checkSolarCondition({ event: "sunset", direction: "after",  time: "00:05" })` - Triggers based on sunrise or sunset conditions.
- `checkActiveTime({ start: "22:00", duration: "480", days: [1, 2 , 3, 4, 5, 6, 7] })` - It does a real check of the current time against the given window - the day of the week and the time interval. It works anywhere in the script.

---

## More examples

- **[Turn on light and coffee](https://docs.sp.infn.dev/examples/combined-automations/kitchen-light)**
- **[Turn off light and AC](https://docs.sp.infn.dev/examples/active-time/turn-off-lights)**
- **[Turn on light when motion is detected](https://docs.sp.infn.dev/examples/active-time/motion-detected)**
- **[Motion and illuminance](https://docs.sp.infn.dev/examples/active-time/example-stove)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/active-time/washing-machine-monitor)**
- **[Sequential relay toggle](https://docs.sp.infn.dev/examples/active-time/sequential-relay-toggle)**
- **[Kitchen lights hourly off](https://docs.sp.infn.dev/examples/active-time/kitchen-lights-hourly-off)**

## Creation through the UI

You select **Snippets**, after than **Active Time**. In the dialog you select specific weekdays and define a start and end time during which a script is permitted to run. All days are enabled, and the time range spans the full day, with options to adjust hours and minutes before saving the interval.

<img src="/img/script-creation/time-interval.png" alt="Active time" width="600" />
