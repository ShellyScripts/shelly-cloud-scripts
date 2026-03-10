---
sidebar_position: 1
id: kitchen-light
title: Turn on the kitchen light and coffee machine
sidebar_label: Turn on lights & coffee machine
---

Automatically turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

```js
// Generated Parameters
const params = {};

var kitchenLight = deviceFactory.getDevice("x"); // Light
var coffeeMachine = deviceFactory.getDevice("y"); // Coffee

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return sceneUtils.checkSchedule("07:00", [1, 2, 3, 4, 5]);
}

function doBlock() {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
```

## Summary

Every Monday-Friday at 07:00 AM, it turns Kitchen Light = ON and Coffee Machine = ON.

## How it works

- `deviceFactory.getDevice()` - Creates references to your two target devices (you must replace with real IDs).
- `init()` - Sets the automation _Active time_ to the whole day - 1439 minutes (00:00 - 23:59) and all days (Monday - Sunday).
- `when()` - Returns _true_ when the schedule matches 07:00 AM on workdays (Monday-Friday).
- `doBlock()` - Runs if _when()_ is true; turns ON both devices.
