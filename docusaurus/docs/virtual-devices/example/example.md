---
sidebar_position: 7
---

# Automatically control AC

```js
// Automatically controls AC based on room temperature when Home/Away mode is active.

// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Light
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature
var homeaway = deviceFactory.getDevice("z_200"); // homeAway - virtual variable

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  homeaway.setTriggerOnAnyChange("on");
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    !homeaway.on ||
    (homeaway.on &&
      (tempSensor.temperature < params.minTemp ||
        tempSensor.temperature > params.maxTemp))
  );
}

function doBlock() {
  if (!homeaway.on) {
    ac.off = true;
    return;
  }
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```
