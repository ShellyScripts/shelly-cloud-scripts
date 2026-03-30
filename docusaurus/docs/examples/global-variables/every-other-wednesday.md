---
sidebar_position: 5
id: every-other-wednesday
title: Turn on a device every other wednesday
sidebar_label: Every other wednesday
---

Turns on a device every other wednesday at 13:40 using a global toggle to track even and odd weeks.

```js title="every-other-wednesday.script.js" file=../.../../scripts/every-other-wednesday.script.js

```

---

The script uses a global counter to track whether the current week is **even** or **odd**. The device is turned ON only every second time the schedule is triggered.

### Initialization

`checkSchedule("13:40", [3])` - Runs the automation every wednesday at 13:40.

A global variable (`global.everyOtherToggle`) is created if it doesn’t exist. The variable keeps track of how many times the schedule has run and its initial value is 0.

### Condition evaluation

Each time the scheduled time is reached the global counter increases by 1. When the counter reaches 2, the device turns ON. After activation, the counter resets to 0, ensuring the device only turns on every other wednesday.
