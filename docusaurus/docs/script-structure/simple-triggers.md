---
sidebar_position: 5
---

# Simple triggers

Simple Trigger is a script where you don’t declare any DeviceTrigger in **init()**. The engine evaluates only the **when()** condition, and when it becomes true (based on the chosen condition type), it runs **doBlock()**.

**Best for:** straightforward rules (time-based, basic device state/threshold) without advanced trigger behavior (repeat/hold-off).

## Example

```javascript
// Turn AC OFF when room gets hot

const params = {
  maxTemp: 25,
};

var ac = deviceFactory.getDevice("x");
var temp = deviceFactory.getDevice("y");

function init() {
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

This script is a Simple Trigger automation that turns the AC OFF when the room gets too hot.

- params.maxTemp sets the threshold (25°C).
- In init(), the scene is set to be active all day, every day (00:00 for 1439 minutes, days 1–7). No device triggers are declared here.
- when() is continuously evaluated; it becomes true when temp.temperature > 25.
- When true, doBlock() runs and executes ac.on = false.
