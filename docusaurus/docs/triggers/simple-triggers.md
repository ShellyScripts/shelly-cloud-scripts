---
sidebar_position: 7
---

# Simple triggers

A **Simple trigger** is a script where you do not declare any **device trigger** inside `init()`. The automation evaluates only the `when()` condition, and when that condition becomes **true** (according to the selected condition type), it executes `doBlock()`.

**Best for:**
_Straightforward rules (time-based, basic device state/threshold checks) that do not require advanced trigger behavior such as repeat intervals, hold‑off logic, or edge‑based device triggers._

In a **Simple trigger**, the `init()` function may still contain configuration logic - such as setting active time, defining parameters, or preparing references to devices. None of these count as **device triggers**.

Configuring the scene in `init()` with setting active - does not create a trigger and does not change the script type.
This is why the example below remains a **Simple trigger**, even though `init()` contains configuration code.

## Example

```js
// Turn AC OFF when room gets hot

const params = {
  maxTemp: 25,
};

var ac = deviceFactory.getDevice("x");
var temp = deviceFactory.getDevice("y");

function init() {
  // This sets the active time window, but it is NOT a device trigger.
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return temp.temperature > params.maxTemp;
}

function doBlock() {
  ac.on = false;
}
```

### Summary

This script is a **Simple trigger** automation that turns the AC OFF when the room gets too hot.

- `params.maxTemp` sets the threshold (25°C).
- In `init()`, the scene is set to be active all day, every day (00:00 for 1439 minutes, days 1–7). No device triggers are declared here.
- `when()` is continuously evaluated; it becomes **true** when `temp.temperature > 25`.
- When **true**, `doBlock()` runs and executes `ac.on = false`.
