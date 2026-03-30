---
sidebar_position: 4
id: handlers
title: What is a Handler?
sidebar_label: Trigger Handlers
---

Handlers are named JavaScript functions that define what should happen when a trigger activates. They allow writing reusable logic that reacts to device events without placing all code inside `when()` or `doBlock()` structures. Handlers are an optional parameter in the trigger.

:::note
Handlers make scripts easier to read, maintain, and reuse.
:::

---

## How Handlers work

**Handlers follow a few simple rules:**

- They must be named functions.
- Anonymous functions are not supported.
- They do not accept arguments.
- Handlers access devices and variables directly from the script’s scope.
- They fully replace `when()` and `doBlock()`.

---

## Why use Handlers?

**Handlers help with:**

- Keep trigger logic clean and readable.
- Reuse the same handler for multiple triggers.
- Separate device logic from trigger configuration.
- Maintain consistent structure across scripts.

---

## Examples

**1. Trigger on any change**

```js
function handleMotion() {
  if (motionSensor.motion == true) {
    light.turnOn();
  }
}

function init() {
  Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleMotion);
}
```

---

**2. Trigger once**

```js
function handleDoorClosed() {
  alarmSystem.enable();
}

function init() {
  Shelly.setTriggerOnce(mainDoor, "closed == true", handleDoorClosed);
}
```

**3. Trigger with hold‑off**

<!-- prettier-ignore-start -->

```js
function handleHighTemp() {
  ac.turnOn();
}

function init() {
  Shelly.setTriggerWithHoldOff(tempSensor, "temperature > 25", 300, handleHighTemp);
}
```

<!-- prettier-ignore-end -->

---

**4. Repeated trigger**

```js
function handleHighPower() {
  sendPhoneAlertNotification("Power overload detected");
}

function init() {
  Shelly.setRepeatedTrigger(device, "powerConsumption > 3000", handleHighPower);
}
```

---

## Best practices

- Use descriptive handler names (e.g., handleDoorClosed, handleHighTemp).
- Keep handler logic short.
- Avoid complex conditions inside handlers.
- Use handlers consistently across all scripts.
