---
sidebar_position: 4
id: time-triggers
title: Time Triggers
sidebar_label: Time Triggers
---

Time‑based triggers allow scenes to run automatically at specific moments or intervals. They make it possible to schedule actions, create repeating timers, execute one‑time events or react to sunrise and sunset conditions. This section explains the different types of time triggers and shows simple examples of how to use them in your automation scripts.

### Timer Trigger

`setTimerTrigger(minutes, handler)` - Repeats the action every N minutes.

This script sets a repeating timer that runs every 60 minutes. Each time the timer triggers, it turns the kitchen light off by setting its power state to false.

<!-- prettier-ignore-start -->

```js title="timer-trigger.js" file=../scripts/timer-trigger.js

```

<!-- prettier-ignore-end -->

### Schedule Trigger

`setScheduleTrigger(time, days, handler)` - Weekly schedule based on time and selected weekdays.

Turns on the coffee machine at 7 AM. The script is active from Monday to Friday.

<!-- prettier-ignore-start -->

```js title="schedule-trigger.js" file=../scripts/schedule-trigger.js

```

<!-- prettier-ignore-end -->

### DateTime Trigger

`setDateTimeTrigger(date, time, handler)` - One‑time trigger at a specific date and time. Where date is in format: "YYYY-MM-DD".

Here are used parameters for the date and the time. The trigger executes the actions only on this specific date. The TV and computer turn off and the user receives a notification that the devices are turned off.

<!-- prettier-ignore-start -->

```js title="turn-off-devices-specific-day.js" file=../scripts/turn-off-devices-specific-day.js

```

<!-- prettier-ignore-end -->

### Solar Trigger

`setSolarTrigger(event, direction, time, handler)` - Triggers based on sunrise or sunset conditions. Where the event is **sunrise** or **sunset** and the direction is **before** or **after**.

At 06:35 before sunrise, the handler activates and opens the blind by setting its state to **open = true**.

<!-- prettier-ignore-start -->

```js title="solar-trigger.js" file=../scripts/solar-trigger.js

```

<!-- prettier-ignore-end -->
