---
sidebar_position: 7
id: example-button-press
title: Button press increments counter
sidebar_label: Press to increment
---

```js
var button = deviceFactory.getDevice("x"); // Button
var coffee = deviceFactory.getDevice("y"); // Coffee
var light = deviceFactory.getDevice("z"); // Light

function init() {
  global.counter = 0; // global variable
  button.setTriggerOnce("pressedOnce");
}
function when() {
  button.pressedOnce;
}
function doBlock() {
  global.counter++;
  if (global.counter == 2) {
    coffee.on = true;
  } else if (global.counter == 1) {
    light.on = true;
  } else {
    global.counter = 0;
  }
}
```

## Summary

This script implements a control mechanism using a button press counter. Each button press increments a counter and triggers a different action depending on its value. On the first press the script turns on a light, on the second press it turns on a coffee device, and on any further press the counter resets to zero so the sequence can start again.

## How it works

### 1. Initialization

The script retrieves three devices using `deviceFactory.getDevice()`:

- **button** - The input trigger device.
- **light** - A controllable light.
- **coffee** - A controllable coffee machine.

In the **init()** function:

```js
function init() {
  global.counter = 0; // global variable
  button.setTriggerOnce("pressedOnce");
}
```

- A global counter is initialized.

```js
global.counter = 0;
```

- A trigger is registered, which ensures the script runs whenever the button is pressed once:

```js
button.setTriggerOnce("pressedOnce");
```

### 2. Condition Evaluation

- The **when()** function evaluates the condition.

```js
button.pressedOnce;
```

- This condition determines when the action block (**doBlock()**) should execute.

### 3. Action Execution

- The **doBlock()** function performs the logic for each button press:

```js
function doBlock() {
  global.counter++; // value is incremented
  if (global.counter == 2) {
    coffee.on = true;
  } else if (global.counter == 1) {
    light.on = true;
  } else {
    global.counter = 0;
  }
}
```

- The counter is incremented.

```js
global.counter++;
```

Based on the counter value:

| **Counter value** | **Action**         |
| ----------------- | ------------------ |
| 1                 | light.on = true    |
| 2                 | coffee.on = true   |
| other             | global.counter = 0 |

This creates a repeating cycle:
**Press 1 -> Light ON -> Press 2 -> Coffee ON -> Press 3 -> Reset**

> ✏️ We use **++** to increase the value of a variable by 1

```js
function init() {
  global.counter = 0; // global variable
}

function doBlock() {
  // ...
  global.counter++; // 0 -> 1
}
```

> ✏️ We use **--** to decrease the value of a variable by 1

```js
function init() {
  global.counter = 3; // global variable
}

function doBlock() {
  // ...
  global.counter--; // 3 -> 2
}
```
