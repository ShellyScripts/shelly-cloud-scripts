---
sidebar_position: 1
id: coffee-on-motion-temp
title: Coffee on motion & temp
sidebar_label: Coffee on motion & temp
---

```js
var livingroomTemperature = deviceFactory.getDevice("x"); // Livingroom Temperature
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var device = deviceFactory.getDevice("z"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
  livingroomTemperature.setTriggerOnce("temperature == 25");
}

function when() {
  return;
  motionSensor.motion &&
    motionSensor.illuminance < 5.0 &&
    livingroomTemperature.temperature == 25;
}

function doBlock() {
  device.off = {
    value: false,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: 2, unit: "minutes" },
  };
}
```

<!-- prettier-ignore-end -->

When motion is detected, and it is very dark (illuminance < 5), and the living room temperature is exactly 25°C, it turns the Coffee device ON after 1 second. It also sets a timeout of 2 minutes for that delayed command (if it can’t be applied in time, it is dropped).

- `init()` - Sets one-time triggers for motion and for “temperature == 25”.
- `when()` - Requires all 3 conditions to be true at once.
- `doBlock()` - Uses device.off = false (so effectively ON) with delay/timeout.
