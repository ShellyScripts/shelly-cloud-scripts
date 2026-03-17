---
sidebar_position: 3
id: door-status
title: Door status alert
sidebar_label: Door status alert
---

```js
var doorSensor = deviceFactory.getDevice("x"); // Door Sensor

function init() {
  doorSensor.setTriggerOnAnyChange("open");
}

function when() {
  return doorSensor.open == true || doorSensor.tilt != 60;
}

function doBlock() {
  if (doorSensor.open == true) {
    sceneUtils.sendPhoneStandardNotification("Door opened!");
  } else {
    sceneUtils.sendPhoneStandardNotification(
      "Tilt changed: current value is " + doorSensor.tilt,
    );
  }
}
```

<!-- prettier-ignore-end -->

The script monitors two independent states of the door sensor: whether the door is **opened** and whether the **tilt angle** deviates from its expected value. During initialization, it sets up a trigger that reacts to any change in the open property and also binds a condition to the tilt value. This allows the automation to respond instantly to both physical door openings and unusual tilt changes. When either condition becomes **true**, the script sends a phone notification - alerting the user that the door has been **opened** or that the tilt angle has **shifted**, depending on which event occurred. This creates a reliable dual‑purpose alert mechanism for door monitoring.
