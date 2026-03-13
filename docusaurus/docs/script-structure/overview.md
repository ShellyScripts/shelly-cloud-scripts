---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script Structure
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

:::warning
**init()** should be safe to run multiple times.

Running it multiple times must not create duplicate timers or listeners.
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
There is no need to re-check the trigger conditions inside the **when()** block. The trigger has already fired. The only exception is when multiple triggers are used and you need additional logic to determine which one activated the automation.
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

:::tip
Action blocks should be safe to run multiple times

Whenever possible to avoid unintended repeated effects.
:::

---

## Runtime flow

- `init()` runs once at script start or after edits.
- Triggers fire based on events, timers, or schedules.
- `when()` evaluates the current conditions.
- `doBlock()` runs if `when()` returns **true**.
- `elseBlock()` runs if defined and `when()` returns **false**.

This flow ensures stable and maintainable automation behavior.

---

## Example

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

function init() {
  button.setTriggerOnce("o1PressedTwice");
}

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

This Script sends a phone alert notification when certain security-related events happen.

#### Devices

- **dwSensor** - Door/window sensor (checks if it is open).
- **motionSensor** - Motion sensor (checks if there is motion).
- **button** - A button device (detects o1PressedTwice).

#### Initialization

- **button.setTriggerOnce("o1PressedTwice")** - Registers the trigger event. The script will be evaluated when the button is double-pressed.

#### Condition evaluation

- Returns true if either:
  - door is open AND motion is detected, OR
  - the button was double-pressed.

#### Actions

- Sends a standard phone notification with text/key: "alert".

---

This structured approach ensures that Scene Scripts are both flexible and reliable. By clearly separating configuration, initialization, condition checking, and action execution, the system provides a solid framework for building complex automations while keeping the logic easy to follow and extend.
