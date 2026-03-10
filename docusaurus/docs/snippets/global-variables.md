---
sidebar_position: 10
---

# Global Variables

Global variables are named, persistent values that scripts use to store state and reuse information. They allow automation logic to remember data across script runs which makes them essential for maintaining context, tracking history, and implementing logic that depends on previous states.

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

---

## Initialization behavior

When a global variable is first created, it is usually initialized inside the `init()` block. This ensures the script starts with a predictable and safe default state.
A common best practice is to check whether the variable is undefined and assign a default value:

- `global.armed = false`.
- `global.lastRun = 0`.

This prevents unexpected behavior caused by empty or uninitialized values and ensures consistent logic execution.
Global variables are shared across all scripts, allowing different automations to access and modify the same state.

---

## When to use global variables

Global variables are useful in a wide range of automation scenarios, including:

### State and memory tracking

- armed/unarmed mode.
- Last motion timestamp.
- **Already executed** flag.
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

- Stores persistent state across script runs and device restarts.
- Can be read or updated at any time.
- Works across all script blocks (`init()`, `when()`, `doBlock()`, `elseBlock()`).
- Enables reliable, stateful automations that depend on previous events.
