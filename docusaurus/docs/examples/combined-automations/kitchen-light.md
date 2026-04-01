---
sidebar_position: 1
id: kitchen-light
title: Turn on the kitchen light and coffee machine
sidebar_label: Turn on lights & coffee machine
---

Automatically turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

```js title="kitchen-light.script.js" file=../../scripts/kitchen-light.script.js

```

---

Every Monday-Friday at 07:00 AM, it turns Kitchen Light = ON and Coffee Machine = ON.

- **Shelly.getDevice()** - Creates references to your two target devices (you must replace with real IDs).
- **Initialization** - Sets the automation **active time** to the whole day - 1439 minutes (00:00 - 23:59) and all days (Monday - Sunday).
- **if() block** - If the result matches the schedule, it turns ON both devices.

**Active time** defines when the automation is allowed to run. If the current time is outside this range, the script will not execute. In this example, active time is set to the full day so the schedule can always be applied.
**checkSchedule** is the actual time‑based trigger that checks whether the current moment matches the specified schedule (07:00 on weekdays).
