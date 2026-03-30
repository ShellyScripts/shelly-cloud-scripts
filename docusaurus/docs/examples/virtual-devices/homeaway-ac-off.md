---
sidebar_position: 1
id: homeaway-ac-off
title: Homeaway AC off
sidebar_label: Homeaway AC off
---

Turns the AC off whenever Home/Away mode is disabled.

```js title="homeaway-ac-off.script.js" file=../.../../scripts/homeaway-ac-off.script.js

```

The script listens for changes in the Home/Away virtual device. Whenever the mode switches to Away (i.e., the value becomes off), the AC is immediately turned off to prevent unnecessary energy usage.

### Initialization

- `setTriggerOnAnyChange(homeaway, "on")` - Executes the automation every time the Home/Away state changes.

### Condition evaluation

When Home/Away becomes off, the script turns the AC off immediately. This makes sure the AC never runs when no one is home.
