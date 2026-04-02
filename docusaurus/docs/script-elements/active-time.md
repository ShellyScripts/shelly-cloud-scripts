---
sidebar_position: 9
---

# Active time

Sets a time window when an action is allowed to run. Outside the window, the action wont't execute.

**You set an interval in which an action can be performed:**

- First, select a day(s) of the week using a checkbox (at least 1 day must be selected).
- Then a start and end time interval is selected (at least 1 minute).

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

- Runs from monday to friday. It starts at 17:00 and the duration is 180 minutes.
- When the sensor's battery value changes, it checks if battery is < 20%.
- If yes, it sends an email notification: **"Low battery!"**.

#### Initialization

- `setTriggerOnAnyChange(motionSensor, "battery")` makes the script re-evaluate whenever the battery property updates.
- `setActiveTime` ensures it is allowed to run all day, every day.

#### Condition evaluation

- Checks the condition (battery below 20%).

#### Actions

- Sends the email only if the condition returns true.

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

<!-- <img src="/img/script-creation/time-interval.png" alt="Active time" width="600" /> -->
