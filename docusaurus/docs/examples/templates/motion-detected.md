---
sidebar_position: 3
id: motion-detected
title: Turn the light on when motion is detected
sidebar_label: Motion‑activated light
---

Automatically turns the light on when motion is detected in low light conditions and turns it off when no motion is detected.

<!-- prettier-ignore-start -->

```js
// Generated Parameters
const params = {
  illuminanceValue: 50,
};

var light = deviceFactory.getDevice("x"); // Color Light
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
  sceneUtils.setActiveTime({
    start: "18:00",
    duration: "720",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < params.illuminanceValue;
}

function doBlock() {
  if (light.off) {
    light.on = true;
  } else if (motionSensor.noMotion) {
    light.off = true;
  }
}
```

<!-- prettier-ignore-end -->

---

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 -> turns the light ON. When the sensor reports noMotion -> turns the light OFF.

- `params.illuminanceValue` - Sets the darkness threshold (50).
- `init()`:
  - **setTriggerOnAnyChange("motion")** - Reacts to motion state changes.
  - **setRepeatedTrigger("illuminance < 50")** - Keeps triggering while it is dark.
  - **setActiveTime** - Limits execution to 18:00-06:00 daily.
- `when()` - Returns the result from:
  - motion == true AND illuminance < 50.
- `doBlock()` - Turns ON if currently off; otherwise, if noMotion, turns OFF.
