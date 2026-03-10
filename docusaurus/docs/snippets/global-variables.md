---
sidebar_position: 10
---

# Global Variables

Global variables are named, persistent values that Scripts use to store state and reuse information. They allow automation logic to remember data across Script runs which makes them essential for maintaining context, tracking history, and implementing logic that depends on previous states.

---

## How global variables work

Global variables support two fundamental operations:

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

Global variables are typically used to initialize values or update state as events occur.

In the dialog for adding a global variable, you can choose how the variable will be used.

- When set to **Get**, the dialog allows you to retrieve the current value of the global variable inside the selected block.
- Switching to **Set** lets you assign a new value to that global variable.
- The **Init** option restricts the variable to the `init()` block, where it can be used for initialization logic before the Script begins execution.

_Once a global variable has been created, it can be freely used in the Script. You can retrieve its current value, or assign a new value. Initialization occurs only once - during the `init()` phase, and cannot be repeated during Script execution._

<img src="/img/script-editor/global-variable-get.png" alt="Get the global variable" width="600" />

---

## Initialization behavior

When a global variable is first created, it is usually initialized inside the `init()` block. This ensures the Script starts with a predictable and safe default state.
A common best practice is to check whether the variable is undefined and assign a default value:

- `global.armed = false`.
- `global.lastRun = 0`.

This prevents unexpected behavior caused by empty or uninitialized values and ensures consistent logic execution.
Global variables are shared across all Scripts, allowing different automations to access and modify the same state.

---

## When to use global variables

Global variables are useful in a wide range of automation scenarios, including:

### State and memory tracking

- armed/unarmed mode.
- Last motion timestamp.
- Already executed flag.
- Last known temperature.

### Counters and statistics

- Number of activations.
- Daily usage counters.

### Configuration values

- Thresholds.
- Delays.

### Cooldown Logic

Used to prevent rapid or repeated actions.

**Example:**

- Ensuring an AC cannot be toggled again for 10 minutes.

### Summary

A global variable:

- Stores persistent state across Script runs and device restarts.
- Can be read or updated at any time.
- Works across all Script blocks (`init()`, `when()`, `doBlock()`, `elseBlock()`).
- Enables reliable, stateful automations that depend on previous events.
