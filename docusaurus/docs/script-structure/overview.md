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

## Using different syntax

Scripts can be written in several styles, depending on what feels clearer or easier to maintain. All examples below follow the same standard structure, but show different ways to express the logic.

You can review the classic structure here: **[Script Structure overview](https://docs.sp.infn.dev/examples/notifications/combined-sensor-alert)**

### Alternative syntax variants

Here are a few common ways to write the same script logic. Choose the style that fits your preference or the complexity of your automation.

#### 1. Basic Condition - Action syntax

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

A simple style where the script uses only the required parts - a trigger and the main logic blocks.
The trigger is set directly at the top of the script instead of inside an `init()` function, which keeps the structure short and easy to read.
This style works well for small automations where only one or two triggers are needed and no additional setup is required.

---

#### 2. Inline Condition syntax

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

function init() {
  button.setTriggerOnce("o1PressedTwice");
}

if ((dwSensor.open && motionSensor.motion) || button.o1PressedTwice) {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

A style where the trigger is registered inside `init()`, but the condition and action are written directly in the main script flow instead of using `when()` and `doBlock()`.
This keeps the script short and easy to follow, especially when the logic is simple and does not require separate blocks.

---

#### 3. Check Condition in Action syntax

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

if (when()) {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

A mixed style where the condition is defined inside `when()`, but the action is executed directly in the main script using an **if** statement.
This keeps the condition reusable while avoiding a separate `doBlock()` function, which makes the script shorter and easier to read when only one action is needed.

---

#### 4. Manual flow syntax

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("alert");
}

if (when()) {
  doBlock();
}
```

A style where the script defines the usual `when()` and `doBlock()` functions, but the execution is handled manually with an `if (when())` call at the bottom.
This keeps the logic blocks separate and readable, while giving full control over when and how the condition is evaluated.

---

#### 5. Pre‑evaluated Condition syntax

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

var condition = (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;

if (condition) {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

A minimal style where the condition is calculated once and stored in a variable, and the action is executed directly based on that value.
The trigger is still registered at the top, but the script avoids separate logic functions, making it very compact and easy to read when the automation is simple.
