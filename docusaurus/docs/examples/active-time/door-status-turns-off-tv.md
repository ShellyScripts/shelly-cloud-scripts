---
sidebar_position: 3
id: door-status-turns-off-tv
title: Door opening turns off the TV
sidebar_label: Turn off TV
---

This script monitors a door device and checks whether it is opened during a specific time window. When the door opens between 22:00 and 06:00 (a duration of 480 minutes), the script automatically turns the TV off. The trigger reacts to any change in the door’s state, and if the condition is met, the `handleDoorStatus()` function turns off the TV.

<!-- prettier-ignore-start -->

```js title="door-status-turns-off-tv.js" file=../../scripts/door-status-turns-off-tv.js

```

<!-- prettier-ignore-end -->
