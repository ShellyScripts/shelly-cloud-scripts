---
sidebar_position: 3
id: nested-scene
title: What are Nested Scenes?
sidebar_label: Nested Scenes
---

A Nested Scene is a Scene that is called/controlled from a Script, instead of being triggered only by its own triggers. It lets you build automations in layers:

- **parent** - one automation that decides when something should happen.
- **child** - automation that runs and provides reusable actions.

<!-- ![Script page add nested scene](images/script-page-add-nested-scene.png) -->

This allows you to use scenes in the code. A variable for the scene is created.

```js
var weekendCoffeeRoutine = sceneFactory.getScene("x");
```

---

### Example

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

---

This automation acts as a night‑time motion trigger that activates another scene when both motion is detected and the ambient light is below a defined threshold. It operates only during a configured time window and, when the conditions are met, it executes the `runDo()` actions of the linked scene `motionSensorStoveActivation`.

During initialization, the script sets two triggers on the motion sensor: one that reacts to any change in the motion state, and another that repeatedly evaluates the illuminance condition while the value remains below the configured threshold. It also defines an active period ensuring the automation runs only during the evening and night.

The `when()` function checks whether motion is currently detected and whether the illuminance is below the specified value **50 lx**. If both conditions are **true** and the script is within the active time window, the `doBlock()` function is executed.
Inside `doBlock()`, the script calls `motionSensorStoveActivation.runDo()`, which triggers the actions of the referenced scene without duplicating its logic. This allows the script to reuse existing automation behavior in a modular and efficient way.

---

<img src="/img/script-editor/script-page-add-nested-scene.png" alt="Script page add nested scene" width="600" />
