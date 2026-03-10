---
sidebar_position: 5
id: example-light
title: Turn on RGB light
sidebar_label: RBG light
---

```js
var device = deviceFactory.getDevice("x"); // Light
var rgbLight = deviceFactory.getDevice("y"); // Color Light

function init() {
  device.setTriggerOnce("on");
  global.counter = 1;
}

function doBlock() {
  if (global.counter == 1) {
    rgbLight.on = true;
  }
  global.counter = 2;
}
```

## Summary

This script ensures that a color light (RGB light) **turns ON** only the first time the main light device is **switched ON**. It uses a global counter to detect the first activation and prevents repeated triggering on subsequent ON events.

## How it works

### 1. Initialization

```js
function init() {
  device.setTriggerOnce("on");
  global.counter = 1;
}
```

- Registers a one‑time trigger for the light device's ON event using.

```js
device.setTriggerOnce("on");
```

- Initializes `global.counter` to 1, marking that the next trigger will be treated as the first activation.

```js
global.counter = 1;
```

### 2. Condition Evaluation

- The script does not use a **when() function** because the trigger is registered directly inside **init()** using.

```js
device.setTriggerOnce("on");
```

- setTriggerOnce("on") automatically binds the ON event to the **doBlock() function**.
- This means the script does not need a separate when() block to declare the condition; the trigger itself defines when the script should run.

As a result, the code stays simpler: **init()** sets the trigger, and **doBlock()** executes when that trigger fires.

### 3. Action Execution

```js
function doBlock() {
  if (global.counter == 1) {
    rgbLight.on = true;
  }
  global.counter = 2;
}
```

- Checks whether `global.counter` equals 1.
- If it is the first activation, the script turns the **color light ON** by setting.

```js
if (global.counter == 1) {
  rgbLight.on = true;
}
```

- Updates `global.counter` to 2 so that future **ON** events will not trigger the **color light** again.

```js
global.counter = 2;
```
