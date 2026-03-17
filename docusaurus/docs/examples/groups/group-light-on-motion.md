---
sidebar_position: 5
id: group-light-on-motion
title: Group light on motion
sidebar_label: Group light on motion
---

<!-- prettier-ignore-start -->

```js
const params = {
  illuminanceValue: 50.0,
};

var relays = deviceFactory.getGroup(1);
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < params.illuminanceValue;
}

function doBlock() {
  if (relays.off) {
    relays.on = true;
  } else if (motionSensor.noMotion) {
    relays.off = true;
  }
}
```

<!-- prettier-ignore-end -->

This script is a group motion-light automation. It controls a group based on motion and low light.

- If motion is detected AND it is dark (illuminance < 50) -> turns the relays **ON**.
- When the motion sensor reports **noMotion** -> turns the relays **OFF** (if they were on).

- `params.illuminanceValue` - The darkness threshold.
- `init()` - Sets triggers on motion changes and repeats evaluation while it stays dark.
- `when()` - Condition check -> (motion + dark).
- `doBlock()` - Sends the actual commands to the group.
