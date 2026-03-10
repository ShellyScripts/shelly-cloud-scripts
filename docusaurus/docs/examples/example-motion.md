---
sidebar_position: 6
id: example-motion
title: Motion in darkness with timer
sidebar_label: Motion in darkness
---

```js
var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor
var device = deviceFactory.getDevice("y"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
  global.timer = 2; // global variable
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}

function doBlock() {
  device.on = {
    value: true,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: global.timer, unit: "minutes" },
  };
}
```

## Summary

When the motion sensor detects movement and the measured illuminance is below 5 lux, the script issues a command to turn the **Coffee device** ON.

The command is executed with:

- a 1‑second delay before activation.
- a 2‑minute timeout, after which the device automatically turns OFF unless re‑triggered.

A global variable called - **timer**, defines the timeout duration, allowing easy adjustment.

## How it works

### 1. Initialization

The initialization prepares the automation logic:

- The motion sensor is configured to fire its trigger once whenever motion is detected.
- A global variable is set to 2, representing the timeout duration in minutes.

```js
function init() {
  motionSensor.setTriggerOnce("motion");
  global.timer = 2; // global variable
}
```

This ensures consistent behavior and centralizes the timeout configuration.

### 2. Condition Evaluation

The **when()** function determines whether the action should run.
It returns true only when both conditions are satisfied:

```js
function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}
```

- `motionSensor.motion` -> motion is currently detected.
- `motionSensor.illuminance < 5.0` -> the environment is very dark.

This prevents unnecessary activation during daylight or bright conditions.

### 3. Action Execution

If the conditions evaluate to true, the script sends an ON command to the **Coffee device** with the following parameters:

```js
function doBlock() {
  device.on = {
    value: true,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: global.timer, unit: "minutes" },
  };
}
```

- `value: true` -> turns the device ON.

```js
delay: { wait: 1, unit: "seconds" }
```

- Waits 1 second before executing the command.

```js
timeout: { wait: global.timer, unit: "minutes" }
```

- Automatically turns the device OFF after 2 minutes.

This ensures the device activates smoothly and does not remain ON indefinitely.
