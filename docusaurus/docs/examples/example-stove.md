---
sidebar_position: 9
id: example-stove
title: Activation triggered by motion and illuminance
sidebar_label: Stove activation
---

<!-- prettier-ignore-start -->

```js
var motionSensorStoveActivation = sceneFactory.getScene("x");
var motionSensor = deviceFactory.getDevice("y");

const params = {
  illuminanceValue: 50.0,
};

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
  motionSensorStoveActivation.runDo();
}
```

<!-- prettier-ignore-end -->

This automation acts as a night‑time motion trigger that activates another scene when both motion is detected and the ambient light is below a defined threshold. It operates only during a configured time window and, when the conditions are met, it executes the `runDo()` actions of the linked scene `motionSensorStoveActivation`.

During initialization, the script sets two triggers on the motion sensor: one that reacts to any change in the motion state, and another that repeatedly evaluates the illuminance condition while the value remains below the configured threshold. It also defines an active period ensuring the automation runs only during the evening and night.

The `when()` function checks whether motion is currently detected and whether the illuminance is below the specified value **50 lx**. If both conditions are **true** and the script is within the active time window, the `doBlock()` function is executed.
Inside `doBlock()`, the script calls `motionSensorStoveActivation.runDo()`, which triggers the actions of the referenced scene without duplicating its logic. This allows the script to reuse existing automation behavior in a modular and efficient way.
