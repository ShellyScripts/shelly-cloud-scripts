---
sidebar_position: 4
id: scripts-practise
title: Scripts - structure and scene components
sidebar_label: Scene Scripts Structure
---

The **Scene Scripts** follow a clear, consistent structure that makes automations predictable, maintainable, and easy to understand. This design ensures that scripts behave consistently and can be easily extended as your automation needs evolve.

## Scene components and their definition in scripts

When scripting a scene in Shelly Control, each component of the automation - triggers, conditions, and actions - is represented in the code.

### Variables and parameters

Each script begins with a set of variables or parameters that define its **configuration**. These values may include temperature limits, device identifiers, threshold levels, or custom state variables required for the script to operate correctly. Centralizing configuration at the top makes the script easier to adjust, reuse, and maintain without modifying its core logic.

### Initialization phase

After defining the configuration, the script enters its initialization phase. This part runs once when the script starts and prepares the environment in which the automation will operate. During initialization, the script sets up **triggers, timers, and active periods**, ensuring that it reacts only under the intended conditions. It also initializes internal variables so that the script begins execution in a stable and predictable state.

### Condition evaluation

Once initialized, the script continuously evaluates its **conditions**. This evaluation determines whether the automation logic should run at a given moment. The condition function returns either true or false based on the current state of sensors, devices, or other inputs. This allows the script to react dynamically - either by monitoring conditions in real time or responding to specific events as they occur.

### Action execution

When the condition evaluation returns true, the script proceeds to the **action** execution phase. This is where the defined automation behavior takes place. The script performs the required actions, such as turning devices on or off, adjusting brightness levels, or switching modes. By keeping actions separate from conditions and initialization, the script remains clean, modular, and easy to maintain.

## Basic scene script structure

- **Trigger** (set in **`init()`**) defines the event(s) that activate the automation. When a trigger occurs, the system evaluates your scene logic. In the [example script](#example) below, only a button double-press is registered as a trigger.

- **`when()`** is the decision rule. It is evaluated when a trigger fires.

- The actions defined in **`doBlock()`** will execute only if **`when()`** returns **_true_**.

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

### How the code works

This script sends a phone alert notification when certain security-related events happen.

#### Devices

- **dwSensor** - Door/window sensor (checks if it is open).
- **motionSensor** - Motion sensor (checks if there is motion).
- **button** - A button device (detects o1PressedTwice).

#### init()

- **button.setTriggerOnce("o1PressedTwice")** - Registers the trigger event. The script will be evaluated when the button is double-pressed.

#### when()

- Returns true if either:
  - door is open AND motion is detected, OR
  - the button was double-pressed.

#### doBlock()

- Sends a standard phone notification with text/key: "alert".

#### Summary

This structured approach ensures that Scene Scripts are both flexible and reliable. By clearly separating configuration, initialization, condition checking, and action execution, the system provides a solid framework for building complex automations while keeping the logic easy to follow and extend.
