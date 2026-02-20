---
sidebar_position: 2
---

# Template Scene

A Template Scene is a pre-built automation script generated from a ready-made template, so you don't start from scratch:

- You choose a template (e.g., Air condition heating, Motion light, Auto power saver)
- The UI generates a script structure with **init()**, **when()**, and **doBlock()** already filled in.
- It also generates a params section (e.g., minTemp, maxTemp, illuminanceValue) that you can easily adjust without deep JavaScript knowledge
- You can add more devices in the script

Template Scenes are useful because they provide fast setup, reduce mistakes, and give you a clear starting point that you can later extend with additional conditions such as **active time** or **notifications**.

<img src="/img/script-creation/open-template-scene-modal.png" alt="Open template scene modal" width="600" />

<!-- ![Open template scene modal](images/open-template-scene-modal.png) -->

First, you choose a template which sets the name of the scene.

<img src="/img/script-creation/add-template-scene.png" alt="Add template scene modal" width="600" />

<!-- ![Add template scene modal](images/add-template-scene.png) -->

Examples:

- Air condition heating
- Auto power save
- Smart curtain controller
- Motion Light

and many others

Every template has a short description about the processes it executes.

Scene parts:

<img src="/img/script-creation/template-scene-parts.png" alt="Template scene parts" width="600" />

<!-- ![Template scene parts](images/template-scene-parts.png) -->

| Part       | Description                                                            |
| ---------- | ---------------------------------------------------------------------- |
| Rooms      | Organize your scripts                                                  |
| Devices    | Any of your Shelly products that can be used for that particular scene |
| Parameters | Input values used to run with chosen settings (depends on template)    |

Scenes are allowed to be executed in specific intervals:

<img src="/img/script-creation/time-interval.png" alt="Time interval" width="600" />

<!-- ![Time interval](images/time-interval.png) -->

- `Day(s) of the week` (Monday - Sunday)
- `Time interval`
  - Start time - (00:00 - 23:59)
  - End time - (00:00 - 23:59)

<div style={{ width: '100%', marginTop: '20px' }}>

> ⚠️ CAUTION
> At least 1 day must be selected.
> Time interval must be at least 1 minute long.

<div style={{ width: '100%', marginBottom: '20px' }}>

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
