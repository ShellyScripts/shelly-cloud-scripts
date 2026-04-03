---
sidebar_position: 1
id: scheduled-coffee-start
title: Scheduled coffee start
sidebar_label: Scheduled coffee start
---

This script **turns ON** the coffee machine at the scheduled time and sends a phone notification when it starts. After switching it ON, the script also schedules the output to **turn OFF** after 90 seconds.

The example uses two different assignments because the two properties expect different types of values:

- `coffee.on = true` - Sets the state immediately, so it uses only a boolean value.
- `coffee.o1On = { value: false, delay: "90s" }` - Schedules a delayed action, so it uses an object that includes both the value and the delay.

```js title="scheduled-coffee-start.script.js" file=../../../scripts/scheduled-coffee-start.script.js

```
