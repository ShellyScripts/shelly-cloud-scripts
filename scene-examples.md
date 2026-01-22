# Scene examples

Here are some examples of scenes created using templates. Templates are easy to use and they give a working starting point.

## First example

Automatically turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

```js
// Generated Parameters
const params = {};

var kitchenLight = deviceFactory.getDevice("use_id_here"); // Light
var coffeeMachine = deviceFactory.getDevice("use_id_here"); // Coffee

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return sceneUtils.checkSchedule("07:00", [1, 2, 3, 4, 5]);
}

function doBlock() {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
```

### Summary

Every Monday–Friday at 07:00 AM, it turns Kitchen Light = ON and Coffee Machine = ON.

### How it works

- **deviceFactory.getDevice()** - creates references to your two target devices (you must replace with real IDs).
- **init()** - sets the automation _Active time_ to the whole day - 1439 minutes (00:00 - 23:59) and all days (Monday - Sunday).
- **when()** - returns _true_ when the schedule matches 07:00 AM on workdays (Monday-Friday).
- **doBlock()** - runs if _when()_ is true; turns ON both devices.

## Second example

Automatically turns the light on when motion is detected in low light conditions and turns it off when no motion is detected.

```js
// Generated Parameters
const params = {
  illuminanceValue: 50,
};

var light = deviceFactory.getDevice("use_id_here"); // Color Light
var motionSensor = deviceFactory.getDevice("use_id_here"); // Motion Sensor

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
  return (
    motionSensor.motion && motionSensor.illuminance < params.illuminanceValue
  );
}

function doBlock() {
  if (light.off) {
    light.on = true;
  } else if (motionSensor.noMotion) {
    light.off = true;
  }
}
```

### Summary

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 → turns the light ON. When the sensor reports noMotion → turns the light OFF.

### How it works

- **params.illuminanceValue** sets the darkness threshold (50).
- **init()**:
  - _setTriggerOnAnyChange("motion")_ reacts to motion state changes
  - _setRepeatedTrigger("illuminance < 50")_ keeps triggering while it’s dark
  - _setActiveTime_ limits execution to 18:00–06:00 daily
- **when()** - returns the result from:
  - motion == true AND illuminance < 50
- **doBlock()** - turns ON if currently off; otherwise, if noMotion, turns OFF.

## Third example

Turns off house lights and AC automatically when the main door is closed.

```js
// Generated Parameters
const params = {};

var mainDoor = deviceFactory.getDevice("use_id_here"); // Stove
var houseLights = deviceFactory.getDevice("use_id_here"); // Color Light
var ac = deviceFactory.getDevice("use_id_here"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return houseLights.on || ac.on;
}

function doBlock() {
  houseLights.off = true;
  ac.off = true;
}
```

### Summary

A trigger is set when the door is closed. This turns OFF the house lights and the ac. The script is active from 00:00 to 23:59, Monday-Sunday

### How it works

- **init()**:
  - _setTriggerOnce("closed")_ - runs the automation once each time the door reports “closed”
  - _setActiveTime_ - enables it 00:00–23:59 (1439 minutes), Monday-Sunday
- _when()_ - only proceeds if either lights or ac are currently ON (avoids pointless actions).
- _doBlock()_ - forces both devices to OFF.

## Fourth example

Automatically turns AC on/off based on room temperature.

```js
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("use_id_here"); // Air conditioner
var tempSensor = deviceFactory.getDevice("use_id_here"); //Livingroom Temperature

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

Works from 00:00 to 23:59, all days.

- If room temperature < 22°C → sets AC ON.
- If room temperature > 25°C → sets AC OFF.

### How it works

- **params** - defines thresholds:
  - minTemp=22
  - maxTemp=25
- **init()** - enables _Active time_ and sets repeated triggers whenever temperature goes below/above the limits, so the automation re-evaluates automatically.
- **when()** - returns true if temp is outside the limits (below min OR above max).
- **doBlock()** - applies the action depending on which limit was crossed.
