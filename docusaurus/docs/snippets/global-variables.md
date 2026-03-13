---
sidebar_position: 10
---

# Global Variables

Global Variables are named, persistent values that Scripts use to store state and reuse information. They allow automation logic to remember data across Script runs which makes them essential for maintaining context, tracking history, and implementing logic that depends on previous states.

:::info
A Global Variable is first initialized inside **init()**, and once created, it becomes available to all script blocks. Global Variables are shared across all **Scripts**, allowing different automations to read and update the same state throughout execution.
:::

---

## Example

```js
var microwave = deviceFactory.getDevice("x"); // Microwave
var tv = deviceFactory.getDevice("y"); // TV

function init() {
  tv.setTriggerOnce("o1On");
  global.counter = 3; // global variable
}

function doBlock() {
  if (global.counter == 3) {
    microwave.o1On = true;
  }
  global.counter = 4;
}
```

#### Initialization

During initialization, two devices are retrieved. The script then configures the TV to trigger once on the **o1On** event and sets a `global.counter` to 3.

#### Condition Evaluation

Inside `doBlock()`, the script checks whether `global.counter` is equal to 3. This condition determines whether the microwave should be activated.

#### Actions

If the condition is met, the script turns on the microwave - `microwave.o1On = true`.
After executing the action, the `global.counter` is updated to 4, preventing the same action from running again under the same condition.

---

## How Global Variables work

Global Variables support two fundamental operations:

### Reading (Get)

Retrieves the stored value so it can be used in script logic.

**Available in:**

- `when()`.
- `doBlock()`.
- `elseBlock()` (optional).

### Writing (Set)

Creates, updates, or clears the stored value.

**Available in:**

- `init()`
- `when()`
- `doBlock()`.
- `elseBlock()` (optional).

```js
function init() {
  global.test = 17; // set a value
}
```

```js
function when() {
  return global.test <= 17; // read the value
}
```

Global Variables are typically used to initialize values or update state as events occur.

In the dialog for adding a global variable, you can choose how the variable will be used.

- When set to **Get**, the dialog allows you to retrieve the current value of the global variable inside the selected block.
- Switching to **Set** lets you assign a new value to that global variable.
- The **Init** option restricts the variable to the `init()` block, where it can be used for initialization logic before the Script begins execution.

_Once a global variable has been created, it can be freely used in the Script. You can retrieve its current value, or assign a new value. Initialization occurs only once - during the `init()` phase, and cannot be repeated during Script execution._

---

:::note
**Global Variables** are not accessed through `deviceFactory.getDevice()` like regular devices.  
They are always referenced directly via the `global` object (e.g., `global.counter`).

Unlike devices or local variables, Global Variables are **not declared using the `var` keyword**.  
They are created simply by assigning a value to `global.<name>` and can then be used anywhere in the script.
:::

---

## Initialization behavior

When a global variable is first created, it is usually initialized inside the `init()` block. This ensures the Script starts with a predictable and safe default state.
A common best practice is to check whether the variable is undefined and assign a default value:

- `global.armed = false`.
- `global.lastRun = 0`.

---

## When to use Global Variables

Global Variables are useful in a wide range of automation scenarios, including:

#### State and memory tracking

- armed/unarmed mode.
- Last motion timestamp.
- Already executed flag.
- Last known temperature.

#### Counters and statistics

- Number of activations.
- Daily usage counters.

#### Configuration values

- Thresholds.
- Delays.

#### Cooldown Logic

Used to prevent rapid or repeated actions, for example:

- Ensuring an AC cannot be toggled again for 10 minutes.

---

## Summary

A Global Variable stores persistent state across script runs and device restarts, can be accessed or updated at any point in the script, and remains available across all blocks such as (`init()`, `when()`, `doBlock()`, and `elseBlock()`). This makes it possible to build reliable, stateful automations that depend on information from previous events.

---

<img src="/img/script-editor/global-variable-get.png" alt="Get the global variable" width="600" />
