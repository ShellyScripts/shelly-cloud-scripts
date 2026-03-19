---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script structure
---

A typical automation script consists of three main functional blocks:

- `init()` - One-time initialization and trigger registration.
- `when()` - Condition evaluator that returns **true** or **false**.
- `doBlock()` - Actions executed when `when()` returns **true**.

Optionally, you may include:

- `elseBlock()` - Actions executed when `when()` returns **false**.
- Helper or utility functions for modular logic.

This structure ensures that configuration and actions remain cleanly separated.

---

## Configuration and Variables

Scripts usually begin with a set of parameters, such as:

- Device identifiers.
- Threshold values.
- Time windows.
- Custom state variables.

Centralizing configuration at the top makes scripts easier to adjust and reuse without modifying core logic.

---

### Initialization

The initialization phase prepares the script environment so that logic runs consistently after startup or code changes.

**Typical responsibilities:**

- Load and validate parameters (IDs, thresholds, schedules).
- Set initial state (flags, counters, timestamps).
- Register triggers for sensors, buttons, timers, or schedules.
- Start timers or intervals for periodic checks.
- Perform initial reads to ensure the script starts in a known state.

:::important
**init()** must not create duplicates.
:::

### Condition evaluation

The `when()` function determines whether the automation should run at a given moment. It is evaluated whenever a trigger fires.

**Guidelines:**

- Return true when the required conditions are met.
- Use it only to read state and compute a boolean result.

**Common checks include:**

- Sensor values and thresholds.
- Time-of-day or day-of-week windows.
- Cooldown logic.
- Device states or flags.

:::info
You don’t need to check the trigger conditions again inside **when()**.

The trigger(s) already fired.
:::

### Action execution

When `when()` returns **true**, the script enters the action phase.

**doBlock() typically:**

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

---

See the different types of syntax for the script structure **[here](https://docs.sp.infn.dev/appendix/script-structure-syntax)**.
