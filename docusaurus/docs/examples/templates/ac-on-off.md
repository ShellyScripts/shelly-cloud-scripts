---
sidebar_position: 4
id: ac-on-off
title: Turn on/off AC
sidebar_label: Toggle AC
---

Automatically turns AC on/off based on room temperature.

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
         btempSensor.temperature > params.maxTemp;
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

Works from 00:00 to 23:59, all days.

- If room temperature < 22°C -> sets AC ON.
- If room temperature > 25°C -> sets AC OFF.

- `params` - Defines thresholds:
  - minTemp = 22.
  - maxTemp = 25.
- `init()` - Enables _Active time_ and sets repeated triggers whenever temperature goes below/above the limits, so the automation re-evaluates automatically.
- `when()` - Returns true if temp is outside the limits (below min OR above max).
- `doBlock()` - Applies the action depending on which limit was crossed.
