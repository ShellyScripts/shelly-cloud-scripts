---
sidebar_position: 4
id: air-condition
title: Air condition heating
sidebar_label: Air condition heating
---

<!-- prettier-ignore-start -->

```js
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Air conditioner
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return tempSensor.temperature < params.minTemp ||
         tempSensor.temperature > params.maxTemp;
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

<!-- prettier-ignore-end -->

---

- Upon initialization, a Template Script natively structures core JavaScript execution (`params`, `init()`, `when()`, `doBlock()`). Users may alter behavior directly inside the code subsequent to UI deployment.
- **Parameters Initialization** - Registers bounding constraints (`maxTemp` and `minTemp`) directly from the user UI declaration.
- **Devices** - `ac` is the air conditioner, and `tempSensor` measures the living room temperature.
- **Initialization (**`init`**)** - Implements strict functional interval execution (`sceneUtils.setActiveTime`) with the active time for the scene and registers repeated triggers for temperature exceeding the min or max thresholds.
- **Condition evaluation (**`when`**)** - Continually validates the boolean statement determining out-of-bounds occurrences.
- **Action (**`doBlock`**)** - Actions executed when `the Condition evaluation` returns **true** (On < Minimum; Off > Maximum).
