---
sidebar_position: 6
id: lights-staggered-on
title: Lights staggered on
sidebar_label: Lights staggered on
---

Turns on lights at staggered intervals to simulate presence.

```js title="lights-staggered-on.script.js" file=../.../../scripts/lights-staggered-on.script.js

```

---

Every day at 19:00, the script turns on three lights with different delays. Each light activates a bit later than the previous one, creating a natural appearance instead of all lights switching on at the same moment.

### Initialization

`checkSchedule("19:00")` - Runs the automation exactly at 19:00, Monday-Sunday.
Parameters define the delay for each light, allowing flexible timing.

### Condition evaluation

When the scheduled time is reached each light turns ON after its configured delay:

- Light 1 turns on first.
- Light 2 follows after a longer delay.
- Light 3 turns on last, with the longest delay.

This staggered activation pattern helps simulate presence in the home.
