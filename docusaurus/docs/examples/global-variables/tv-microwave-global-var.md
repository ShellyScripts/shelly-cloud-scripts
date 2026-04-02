---
sidebar_position: 6
id: tv-microwave-global-var
title: TV and microwave activation
sidebar_label: TV and microwave activation
---

```js title="tv-microwave-global-var.script.js" file=../../scripts/tv-microwave-global-var.script.js

```

---

A trigger is set to monitor when the TV turns on. The first time this event occurs, the script activates the microwave and increments a global counter. Because the trigger runs only once and the counter increases, the action will not repeat again.

## Initialization

- **Global variable (global.counter)** - Stores how many times the action has been executed.
- **setTriggerOnce(tv, "o1On")** - Runs the handler only the first time the TV reports o1On.
- **Handler logic** - Checks whether `global.counter` equals 1 before activating the microwave.

## Condition evaluation

The script checks the global counter each time the trigger fires.

- If global.counter == 1, the microwave turns ON and the counter increments.
- After the counter changes, the condition becomes false, ensuring the action cannot run again.
- This guarantees the microwave is activated only on the first TV power‑on event.
