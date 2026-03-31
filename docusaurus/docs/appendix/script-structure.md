---
sidebar_position: 4
id: script-structure
title: Script structure with functions
sidebar_label: Script structure
---

Script structure consists of three main functional blocks:

- `init()` - One-time initialization and trigger registration.
- `when()` - Condition evaluator that returns **true** or **false**.
- `doBlock()` - Actions executed when `when()` returns **true**.

Optionally, you may include:

- `elseBlock()` - Actions executed when `when()` returns **false**.
- Helper or utility functions for modular logic.

This structure ensures that configuration and actions remain cleanly separated.

---

### Initialization

The initialization phase prepares the script environment so that logic runs consistently after startup or code changes. Duplicate values ​​should not be created.

### Condition evaluation

The `when()` function determines whether the automation should run at a given moment. It is evaluated whenever a trigger fires.

**Guidelines:**

- Return true when the required conditions are met.
- Use it only to read state and compute a boolean result.

:::info
You don’t need to check the trigger conditions again inside `if()` or `else()` blocks. The trigger has already fired, so the condition is guaranteed to be true. This applies both inside handlers and inside `when()` in the older syntax - there is no need to repeat the same checks.
:::

### Action execution

When `when()` returns **true**, the script enters the action phase.

**doBlock():**

- Sends commands to devices.
- Starts delayed actions or timers.
- Updates persistent state (counters, timestamps).
- Sends notifications or logs events.

**elseBlock() is optional and may:**

- Revert temporary states.
- Perform cleanup.
- Log inactivity or failures.

:::important
**Actions** should not cause repeated effects.

If something is already done, don’t do it again.
:::

---

## Runtime flow

- `init()` runs once at script start or after edits.
- Triggers fire based on events, timers, or schedules.
- `when()` evaluates the current conditions.
- `doBlock()` runs if `when()` returns **true**.
- `elseBlock()` runs if defined and `when()` returns **false**.

This flow ensures stable and maintainable automation behavior.

```js
// init devices

function init() {
  // ...
}
function when() {
  // ...
}
function doBlock() {
  // ...
}
function elseBlock() {
  // ...
}

// main
if (when()) {
  doBlock();
} else {
  elseBlock();
}
```
