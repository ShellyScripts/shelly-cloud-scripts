---
sidebar_position: 6
id: sequential-relay-toggle
title: Sequential relay toggle with interval
sidebar_label: Relay toggle
---

Turns on all relays one by one with a 1 second interval, then turns them off in the same order and interval.

```js title="sequential-relay-toggle.script.js" file=../.../../scripts/sequential-relay-toggle.script.js

```

---

At 08:00, Monday - Friday, the script turns ON four devices one after another, each with a 1‑second delay. After all devices are activated, they are turned OFF again in the same sequence, also with delays. The script is active only in the morning window 05:00 - 09:00.

### Initialization

- `setActiveTime()` - Enables the script between 05:00 and 09:00 (240 minutes), Monday - Friday.
- `checkSchedule("08:00")` - Runs the automation exactly at 08:00 on weekdays.

### Condition evaluation

When the scheduled time is reached. Each relay turns ON one after another, with a short delay between them:

- **Relay 1** - immediately;
- **Relay 2** - after 1 second;
- **Relay 3** - after 2 seconds;
- **Relay 4** - after 3 seconds;

Then each relay is turned OFF in the same order, again with delays:

- **Relay 1** - after 4 seconds;
- **Relay 2** - after 5 seconds;
- **Relay 3** - after 6 seconds;
- **Relay 4** - after 7 seconds;

This creates a controlled, timed sequence of activations and deactivations for all four devices.
