---
sidebar_position: 2
---

# Turn off lights and AC when the door is closed

Turns off house lights and AC automatically when the main door is closed.

```js
// Generated Parameters
const params = {};

var mainDoor = deviceFactory.getDevice("x"); // Stove
var houseLights = deviceFactory.getDevice("y"); // Color Light
var ac = deviceFactory.getDevice("z"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return houseLights.on || ac.on;
}

function doBlock() {
  houseLights.off = true;
  ac.off = true;
}
```

## Summary

A trigger is set when the door is closed. This turns OFF the house lights and the ac. The script is active from 00:00 to 23:59, Monday-Sunday

## How it works

- **init()**:
  - _setTriggerOnce("closed")_ - runs the automation once each time the door reports “closed”
  - _setActiveTime_ - enables it 00:00–23:59 (1439 minutes), Monday-Sunday
- _when()_ - only proceeds if either lights or ac are currently ON (avoids pointless actions).
- _doBlock()_ - forces both devices to OFF.
