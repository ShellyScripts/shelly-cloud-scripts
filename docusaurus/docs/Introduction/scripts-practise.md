---
sidebar_position: 4
id: scripts-practise
title: Scripts - structure and components
sidebar_label: Scripts structure
---

Scene Scripts follow a straightforward structure designed to make automations predictable, maintainable, and easy to understand. This structure ensures that every script behaves consistently and remains easy to extend as your automation needs grow.

#### Variables and parameters

Each script begins with a set of variables or parameters that define its configuration. These values may include temperature limits, device identifiers, threshold levels, or custom state variables required for the script to operate correctly. Centralizing configuration at the top makes the script easier to adjust, reuse, and maintain without modifying its core logic.

#### Initialization phase

After defining the configuration, the script enters its initialization phase. This part runs once when the script starts and prepares the environment in which the automation will operate. During initialization, the script sets up triggers, timers, and active periods, ensuring that it reacts only under the intended conditions. It also initializes internal variables so that the script begins execution in a stable and predictable state.

#### Condition evaluation

Once initialized, the script continuously evaluates its conditions. This evaluation determines whether the automation logic should run at a given moment. The condition function returns either true or false based on the current state of sensors, devices, or other inputs. This allows the script to react dynamically - either by monitoring conditions in real time or responding to specific events as they occur.

#### Action execution

When the condition evaluation returns true, the script proceeds to the action execution phase. This is where the defined automation behavior takes place. The script performs the required actions, such as turning devices on or off, adjusting brightness levels, or switching modes. By keeping actions separate from conditions and initialization, the script remains clean, modular, and easy to maintain.

#### Summary

This structured approach ensures that Scene Scripts are both flexible and reliable. By clearly separating configuration, initialization, condition checking, and action execution, the system provides a solid framework for building complex automations while keeping the logic easy to follow and extend.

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

## Device Scripts

Device Scripts run directly on a specific Shelly device. Unlike cloud‑based Scene Scripts, Device Scripts execute locally, ensuring fast response times and uninterrupted operation even when the internet connection is unavailable. Because they run on the device itself, they have access only to the local device's sensors, inputs, and outputs, making them ideal for creating precise, device‑centric logic.

A Device Script is best suited for scenarios where automation must react instantly to local events - such as button presses, relay changes, motion detection, or sensor readings. Since the script operates entirely on the device, it can continue functioning reliably during network outages, router restarts, or cloud connectivity issues.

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
