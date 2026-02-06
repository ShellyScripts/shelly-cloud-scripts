---
sidebar_position: 4
---

# How Scene Scripts work

Scene scripts follow a simple structure:

**variables / params**

Store configuration values such as:

- Temperature limits
- Device IDs
- Thresholds
- Custom state variables

**init()**

- Runs once when the script starts
- Sets up triggers, timers, and active periods
- Initializes variables

**when()**

- Evaluates whether the rule should run
- Returns true or false
- Used to check conditions continuously or on events

**doBlock()**

- Executes the actions if when() returns true
- Examples: turn on/off, set brightness, change mode

## Functional distinction between trigger and condition

- Trigger (set in init()) is what wakes the automation up. It defines the event(s) that cause the system to re-check your logic. In this script, only the button double-press is registered as a trigger.

- when() is the decision rule. It is evaluated when a trigger fires; only if it returns _true_ doBlock() will execute.

## Example

```javascript
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

function init() {
  button.setTriggerOnce("o1PressedTwice");
}

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

### Summary

This script sends a phone alert notification when certain security-related events happen.

### How the code works

**Devices**

- dwSensor: door/window sensor (checks if it is open)
- motionSensor: motion sensor (checks if there is motion)
- button: a button device (detects o1PressedTwice)

**init()**

- button.setTriggerOnce("o1PressedTwice") - registers the trigger event. The script will be evaluated when the button is double-pressed.

**when()**

- Returns true if either:
  1. Door is open AND motion is detected, OR
  2. the button was double-pressed.

**doBlock()**

- Sends a standard phone notification with text/key: "alert".
