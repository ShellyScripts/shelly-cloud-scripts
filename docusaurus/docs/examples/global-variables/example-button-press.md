---
sidebar_position: 8
id: example-button-press
title: Button press increments counter
sidebar_label: Press to increment
---

```js title="example-button-press.script.js" file=../.../../scripts/example-button-press.script.js

```

---

This script implements a control mechanism using a button press counter. Each button press increments a counter and triggers a different action depending on its value. On the first press the script turns on a light, on the second press it turns on a coffee device, and on any further press the counter resets to zero so the sequence can start again.

### 1. Initialization

The script retrieves three devices using `Shelly.getDevice()`:

- **button** - The input trigger device.
- **light** - A controllable light.
- **coffee** - A controllable coffee machine.

```js
global.counter = 0; // global variable
Shelly.setTriggerOnce(button, "pressedOnce");
```

- A global counter is initialized.

```js
global.counter = 0;
```

- A trigger is registered, which ensures the script runs whenever the button is pressed once:

```js
Shelly.setTriggerOnce(button, "pressedOnce");
```

### 2. Condition evaluation and execution

- The **if()** performs the logic for each button press:

```js
if (button.pressedOnce) {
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

:::note
We use **++** to increase the value of a variable by 1.
:::

```js
global.counter = 0; // global variable

// ...
global.counter++; // 0 -> 1
```

:::note
We use **--** to decrease the value of a variable by 1.
:::

```js
global.counter = 3; // global variable

// ...
global.counter--; // 3 -> 2
```
