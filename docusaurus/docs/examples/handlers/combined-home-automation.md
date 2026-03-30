---
sidebar_position: 1
id: combined-home-automation
title: Combined home automation with handlers
sidebar_label: Combined home automation
---

This example demonstrates how several different automations can be combined into a single script using event handlers, schedules, and time‑checking methods. Each automation is separated into its own handler function, making the script easy to read, maintain, and extend.

<!-- prettier-ignore-start -->

```js title="combined-home-automation.script.js" file=../../scripts/combined-home-automation.script.js

```

<!-- prettier-ignore-end -->

The script includes:

- A morning routine at 07:00 on weekdays.
- A night mode at 22:00 every day.
- Motion‑based lighting that works only during the night.
- AC temperature control that works at any time.
- A door security alert that triggers only at night and includes a cooldown.
- Shared schedules using `when()` and `doBlock()`.
- Real‑time time checks using `checkActiveTime()` and `checkSchedule()` inside handlers.

---

## Motion handler

The motion trigger fires on every motion change, but the handler uses `Shelly.checkActiveTime()` to ensure the lights are controlled only during the night window (22:00 - 06:00).

- If motion is detected, the lights turn on;
- If motion stops, the lights turn off.

---

## Temperature handler

This handler runs at any time, without time restrictions.
Whenever the temperature rises above 27°C, the AC turns on. Otherwise, it turns off.

---

## Door handler

The door trigger uses a 30‑second hold‑off to prevent repeated alerts.
Inside the handler, `Shelly.checkActiveTime()` ensures that alerts are sent only during the night.
If the door opens at night, the lights turn on and a phone alert is sent.

---

## Morning and night schedules

Time‑based routines are handled through `when()` and `doBlock()`, because `checkSchedule()` is the correct way to define scheduled triggers.

- At 07:00 on weekdays, the script activates the morning routine.
- At 22:00 every day, the script activates night mode.

The variable **activeSchedule** stores which schedule fired so that `doBlock()` knows which routine to run.

---

## Time‑checking methods

- `checkSchedule()` - This method behaves differently depending on where it is called:
  - Inside **when()** - it registers a schedule with the backend.
  - Inside a **handler** - it performs a real‑time check and returns true or false.

This allows schedules to be used both for automation triggers and for conditional checks inside handlers.

- `checkActiveTime()` - The method performs a real‑time check against a time window:

```js
Shelly.checkActiveTime({ start, duration, days });
```

It checks:

- Tthe current day of the week.
- The current time.
- Whether the time falls inside the defined window.

It works anywhere in the script - inside **handlers**, **when()**, or **doBlock()**. In this example, it is used to restrict motion lighting and door alerts to night hours.
