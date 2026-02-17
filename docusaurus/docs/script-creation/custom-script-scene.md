---
sidebar_position: 3
---

# Custom Script Scene

<img src="/img/script-creation/open-template-scene-modal.png" alt="Open custom scene modal" width="600" />

<!-- ![Open custom scene modal](images/open-template-scene-modal.png) -->

In the text input you write a name for the scene.

<img src="/img/script-creation/custom-scene-modal.png" alt="Custom scene modal" width="600" />

<!-- ![Custom scene modal](images/custom-scene-modal.png) -->

After you press the _Add_ button you are taken to the script editor page. The functions are empty and you have to implement your own logic.

<img src="/img/script-creation/custom-scene-script-editor.png" alt="Custom scene script editor" width="600" />

```js
// Automatically turns AC on/off based on room temperature.
// Generated Parameters
const params = {
  maxTemp: 25.0,
  minTemp: 22.0,
};

var ac = deviceFactory.getDevice("x"); // Light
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
  return (
    tempSensor.temperature < params.minTemp ||
    tempSensor.temperature > params.maxTemp
  );
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

### Summary

This script is a temperature-threshold controller that switches the device **ON** or **OFF** when the room temperature goes outside a defined range.

#### What it does

- Runs 24/7 (Active time all day, all week).
- If temperature < 22°C -> turns the device ON.
- If temperature > 25°C -> turns the device OFF.

#### How it works

- **params** - holds the thresholds (minTemp, maxTemp) so you can change them in one place.
- **init()** - sets active time and adds repeated triggers for crossing below/above the thresholds, so the script re-evaluates automatically.
- **when()** - true only when temperature is outside the range.
- **doBlock()** applies the matching command (below min -> ON, above max -> OFF).

<!-- ![Custom scene script editor](images/custom-scene-script-editor.png) -->
