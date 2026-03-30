---
sidebar_position: 3
id: kitchen-lights-hourly-off
title: Kitchen lights hourly off at evening
sidebar_label: Kitchen lights hourly off
---

Turns off the kitchen lights every hour between 19:00 and 23:00.

```js title="kitchen-lights-hourly-off.script.js" file=../.../../scripts/kitchen-lights-hourly-off.script.js

```

---

The script runs in the evening, between 19:00 and 23:00, and turns off the kitchen lights once every hour. It checks the timer every 60 minutes and switches the light OFF only if it is currently ON.

### Initialization

- `setActiveTime()` - Enables the script from 19:00 to 23:00, Monday-Sunday.
- `checkTimer(60)` - Triggers the script every 60 minutes within the active time window.

### Condition evaluation

Each time the timer triggers:

- If the kitchen light is ON, the script turns it OFF.
- If the light is already OFF, nothing happens.

This ensures the kitchen lights are automatically turned off once per hour during the evening period.
