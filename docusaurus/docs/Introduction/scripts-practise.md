---
sidebar_position: 4
---

# Scripts - structure and components

Scene scripts follow a simple structure:

### Variables / Params

Store configuration values such as:

- Temperature limits.
- Device IDs.
- Thresholds.
- Custom state variables.

### Initialization

- Runs once when the script starts.
- Sets up triggers, timers, and active periods.
- Initializes variables.

### Condition evaluation

- Evaluates whether the rule should run.
- Returns true or false.
- Used to check conditions continuously or on events.

### Action execution

- Executes the actions if **when()** returns true.
- Examples: turn on/off, set brightness, change mode.

### Functional distinction between trigger and condition

- **Trigger (set in init())** is what wakes the automation up. It defines the event(s) that cause the system to re-check your logic. In this script, only the button double-press is registered as a trigger.

- **when()** is the decision rule. It is evaluated when a trigger fires; only if it returns _true_ **doBlock()** will execute.

### Example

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

#### Summary

This script sends a phone alert notification when certain security-related events happen.

#### How the code works

**Devices**

- dwSensor: door/window sensor (checks if it is open).
- motionSensor: motion sensor (checks if there is motion).
- button: a button device (detects o1PressedTwice).

**init()**

- button.setTriggerOnce("o1PressedTwice") - registers the trigger event. The script will be evaluated when the button is double-pressed.

**when()**

- Returns true if either:
  - door is open AND motion is detected, OR
  - the button was double-pressed.

**doBlock()**

- Sends a standard phone notification with text/key: "alert".

## Comparison between Device Script and Scene Script

| Feature            | Device Scripts              | Scene Scripts                          |
| ------------------ | --------------------------- | -------------------------------------- |
| Execution location | On the device               | In the cloud                           |
| Access to devices  | Only the local device       | All active devices in the user profile |
| Reaction to events | Local device events         | Events from any device                 |
| Commands           | Only to the local device    | To any device or group                 |
| Weather data       | Not available               | Available                              |
| Sunrise/sunset     | Not available               | Available                              |
| Global variables   | Not available               | Available                              |
| Offline operation  | Works without internet      | Required cloud connectivity            |
| Best for           | Fast, device-specific logic | Whole home, multi-device logic         |
