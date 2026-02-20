---
sidebar_position: 3
---

# Understanding Scene Scripts

A Script (Shelly Script) is a custom automation program that executes logic defined by the user. Scripts enable advanced, stateful, and highly flexible automations that go far beyond what can be achieved through the standard UI or Scenes. They allow you to implement complex logic, maintain internal state, and react to events in ways that Scenes alone cannot support.

Scene Scripts are a separate type of automation script that run in the cloud, not on a specific device. They provide a global automation layer across the entire user profile.
Scene Scripts are designed for scenarios where automation must involve multiple devices, global data, or cloud‑based information.

## What Scene Scripts are used for

- Automations that depend on multiple devices
- Logic that requires global awareness (sunset, weather, location)
- Coordinated actions across rooms or groups
- Scenarios where device scripts are too limited or too isolated
- Sharing data between automations
- Cloud‑level logic that must run even when devices are offline or rebooting
- Automations that require mathematical expressions based on selected values or sensor readings

Scene Scripts can evaluate complex mathematical formulas using values chosen by the user or retrieved from any device. This allows implementing advanced conditions such as calculated thresholds, dynamic limits, proportional logic, or multi‑sensor computations that are not possible with standard Scenes.

## How Scene Scripts differ from Scenes

### 1. Execution environment

- Scene Scripts run in the cloud, not on a device
- They do not consume device resources
- They continue to operate even if individual devices reboot or temporarily disconnect

### 2. Access to all devices

- They can react to events coming from any device in the user’s profile
- They can read information from all devices (sensors, states, power readings, etc.)
- They can send commands to any device, not only one

### 3. Group control

- Scene Scripts can send group commands
- Useful for synchronized actions (e.g., turn off all lights in a group)

### 4. Global context awareness

Scene Scripts have access to cloud‑based contextual information, including:

**Sunrise and sunset times** - Automatically adjusted for the user’s location

**Weather information** - Temperature, humidity, conditions

**User's profile data** - Device states, room assignments, groups, and more

### 5. Global variables

- Scene Scripts can share information between scripts
- Global variables allow scripts to communicate, synchronize, or maintain shared state
- Enables multi‑script automation ecosystems

### 6. Cross‑device event handling

Scene Scripts can react to:

- Events from any device
- Combined events from multiple devices
- Complex multi‑device conditions. This makes them ideal for whole‑home logic.

## How Scene Scripts work

Scene scripts follow a simple structure:

### Variables / Params

Store configuration values such as:

- Temperature limits
- Device IDs
- Thresholds
- Custom state variables

### Initialization

- Runs once when the script starts
- Sets up triggers, timers, and active periods
- Initializes variables

### Condition evaluation

- Evaluates whether the rule should run
- Returns true or false
- Used to check conditions continuously or on events

### Action execution

- Executes the actions if when() returns true
- Examples: turn on/off, set brightness, change mode

### Functional distinction between trigger and condition

- Trigger (set in init()) is what wakes the automation up. It defines the event(s) that cause the system to re-check your logic. In this script, only the button double-press is registered as a trigger.

- when() is the decision rule. It is evaluated when a trigger fires; only if it returns _true_ doBlock() will execute.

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

- dwSensor: door/window sensor (checks if it is open)
- motionSensor: motion sensor (checks if there is motion)
- button: a button device (detects o1PressedTwice)

**init()**

- button.setTriggerOnce("o1PressedTwice") - registers the trigger event. The script will be evaluated when the button is double-pressed.

**when()**

- Returns true if either:
  - door is open AND motion is detected, OR
  - the button was double-pressed.

**doBlock()**

- Sends a standard phone notification with text/key: "alert".

## Comparison between Device Script and Scene Script

| Feature            | Device Scripts              | Scene Scripts                   |
| ------------------ | --------------------------- | ------------------------------- |
| Execution location | On the device               | In the cloud                    |
| Access to devices  | Only the local device       | All devices in the user profile |
| Reaction to events | Local device events         | Events from any device          |
| Commands           | Only to the local device    | To any device or group          |
| Weather data       | Not available               | Available                       |
| Sunrise/sunset     | Not available               | Available                       |
| Global variables   | Not available               | Available                       |
| Offline operation  | Works without internet      | Required cloud connectivity     |
| Best for           | Fast, device-specific logic | Whole home, multi-device logic  |
