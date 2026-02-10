---
title: "Welcome"
sidebar_position: 1
slug: /
---

# Welcome

This documentation is here to guide you through the main parts of the Shelly Control scripts in a simple and approachable way.

We will start by looking at the different ways scenes can be created, giving you a clear picture of the templates and deviced that are used.

Then we will walk you through the scripts - how they are structured, what they do, and how you can create your own.

You will also find an overview of the devices used in the system and how each one fits into the bigger workflow. To make your work easier, we have included the templates that support the project and help keep everything consistent.

Throughout the documentation, you will see screenshots that show how the features look in action, along with code examples that demonstrate how to use them in practice. The goal is to make everything as understandable as possible, so you can quickly get comfortable and start building your own scripts.

## Simple Example

```c# // js formats the return in the wrong way
// Automatically turns the light on when motion is detected in low light
// conditions and turns it off when no motion is detected.

// Generated Parameters
const params = {
  illuminanceValue: 50.0,
};

var light = deviceFactory.getDevice("x"); // Color Light
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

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
  return motionSensor.motion &&
         motionSensor.illuminance < params.illuminanceValue;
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

This script is a night-time motion light that only turns on when it is dark enough, and turns off after motion stops.

### What it does

- Only active daily 18:00 -> 06:00 (720 minutes).
- If motion is detected and **illuminance** < **50** -> turns the light ON.
- When the sensor reports **noMotion** -> turns the light OFF (if it was on).

### How it works

- **params.illuminanceValue** sets the darkness threshold (50 lux).

- `init()` registers triggers:
  - **setTriggerOnAnyChange("motion")** re-evaluates the script on motion state changes.
  - **setRepeatedTrigger("illuminance < 50")** allows re-evaluation while it stays dark.
  - **setActiveTime** limits operation to evening/night hours.

- `when()`
  - it must be motion = true AND dark to run actions.

- `doBlock()`
  - if the light is currently off, it turns it on.
  - when noMotion is true, it turns it off.
