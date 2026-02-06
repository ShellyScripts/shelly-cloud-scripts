---
sidebar_position: 2
---

## Template Scene

![Open template scene modal](images/open-template-scene-modal.png)

First, you choose a template which sets the name of the scene.

![Add template scene modal](images/add-template-scene.png)

Examples:

- Air condition heating
- Auto power save
- Smart curtain controller
- Motion Light

and many others

Every template has a short description about the processes it executes.

Scene parts:

![Template scene parts](images/template-scene-parts.png)

| Part       | Description                                                            |
| ---------- | ---------------------------------------------------------------------- |
| Rooms      | Organize your scripts                                                  |
| Devices    | Any of your Shelly products that can be used for that particular scene |
| Parameters | Input values used to run with chosen settings (depends on template)    |

Scenes are allowed to be executed in specific intervals:

![Time interval](images/time-interval.png)

- `Day(s) of the week` (Monday - Sunday)
- `Time interval`
  - Start time - (00:00 - 23:59)
  - End time - (00:00 - 23:59)

> ⚠️ CAUTION
> At least 1 day must be selected.
> Time interval must be at least 1 minute long.

If all of the previos steps are completed, script is generated.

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

Scene

- **Trigger** - time/schedule, sunrise/sunset, device state change (motion, door, power, temp).
- **Conditions** - time window (Active time), weekdays, thresholds, device state.
- **Actions** - turn ON/OFF, toggle, set dim level, run scene.

#### Functions

`init()` - Initialization of the scene. Happens once.

`when()` - Defines the condition under which the automation should run.

`doBlock()` - Triggers the action if `when()` is _true_.
