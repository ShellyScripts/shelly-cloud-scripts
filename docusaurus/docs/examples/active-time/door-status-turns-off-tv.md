---
sidebar_position: 3
id: door-status-turns-off-tv
title: Door opening turns on the TV
sidebar_label: Turn on TV
---

This script monitors a door device and checks whether it is opened during a specific time window. When the door opens between 22:00 and 06:00 (a duration of 480 minutes), the script automatically turns the TV on. The trigger reacts to any change in the door’s state, and if the condition is met, the `doorStatus()` function turns on the TV.

<!-- prettier-ignore-start -->

```js title="movie-night.js" file=../../scripts/movie-night.js

```

<!-- prettier-ignore-end -->
