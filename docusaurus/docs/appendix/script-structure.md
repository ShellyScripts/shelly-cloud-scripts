---
sidebar_position: 4
id: script-structure
title: Script structure
sidebar_label: Script structure
---

Shelly scripts follow a clear and modular structure that keeps configuration, logic, and triggers well separated. A typical script consists of four main parts:

- Device declarations;
- Global variables, virtual devices and optional active time ranges;
- Handler functions;
- Triggers that execute the handlers;

This structure ensures predictable behavior and easy maintenance.

## Device declarations

At the top of the script are defined references for the devices that will be used. These declarations allow the script to interact with relays, sensors, lights, and other components. To access a device, its ID must be written as an argument to the `getDevice()`. Scripts sometimes include generated parameters. These parameters are used to configure thresholds, limits, or other values that the script will use during execution.

```js
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

```js
var light = Shelly.getDevice("x"); // Light
var tempSensor = Shelly.getDevice("y"); // Temperature sensor
```

## Global variables, virtual devices and active time

Global variables store state that must persist during script execution, such as counters, timestamps, or flags.

```js
global.counter = 1;
global.isEnabled = true;
```

A virtual device is a software‑based device that lives inside a physical Shelly device. It behaves like a normal device, but all of its states and controls exist only in software. Its definition differs from that of physical devices by using **Virtual** instead of **Shelly**.

```js
var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device
```

If the automation should run only during specific hours, an active time range is used inside **if()** or **else()** block.

<!-- prettier-ignore-start -->

```js
if (Shelly.checkActiveTime({ start: "17:00", duration: "180", days: [1, 2, 3, 4, 5]})){
  // ..
}
```

<!-- prettier-ignore-end -->

## Handler functions

Handler functions contain the logic that should run when a trigger fires. They are defined before the triggers. Use a named handler when the logic is longer. For short logic, an anonymous function can be used directly inside the trigger.

**Handler functions may include:**

- Additional condition checks (if, else).
- Device commands.
- Timers.
- Logging or state updates.

## Triggers

Triggers are placed after all handler functions. They define when the script should run and can call either:

- Named handler function.
- Anonymous inline function for short actions.

**Handler**

<!-- prettier-ignore-start -->

```js
var light = Shelly.getDevice("x");

function turnOnLightOnMotion() {
  if (!Shelly.checkActiveTime({start: "22:00", duration: "480", days: [1, 2, 3, 4, 5, 6, 7]})) {
    return;
  }

  light.on = true;
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnLightOnMotion);
```

<!-- prettier-ignore-end -->

**Anonymous function**

<!-- prettier-ignore-start -->

```js
var motionSensor = Shelly.getDevice("x"); // Living room motion sensor
var light = Shelly.getDevice("y"); // Living room light

Shelly.setTriggerOnce(motionSensor, "motion", () => light.on = true);
```

<!-- prettier-ignore-end -->
