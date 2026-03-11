---
sidebar_position: 2
---

# Simple Triggers

A Simple trigger is an automation script in which all triggers are declared inside `init()`, and the script does not use a `when()` function.

> ✏️ **This is what makes it simple**
>
> The automation reacts directly to trigger events, without continuous condition evaluation.

_Simple triggers are ideal for straightforward event‑based automations where you only need to react when a device emits a specific event (e.g., smoke detected, motion detected, button pressed)._

---

## How Simple Triggers work

- The `init()` function is responsible for declaring all device triggers. Any call such as

```js
device.setTriggerOnce("event");
```

defines the trigger that activates the automation.

Because triggers are event‑based, there is no `when()` function.
The script does not continuously evaluate conditions. Instead, it waits for the declared trigger to occur. When the trigger fires, `doBlock()` is executed immediately.

- `init()` function may also contain configuration logic (e.g., setting active time windows). Using this configuration does not change the script type.

---

## Example

```js
var smokeSensor = deviceFactory.getDevice("x"); // Smoke Kitchen
var emeter = deviceFactory.getDevice("y"); // Kitchen

function init() {
  smokeSensor.setTriggerOnce("smoke");
}

function doBlock() {
  emeter.off = true;
  sceneUtils.sendPhoneStandardNotification({
    message: "Smoke detect, kitchen appliances are switched off",
    delay: 0,
    unit: "seconds",
  });
  sceneUtils.sendEmailNotification({
    message: "Smoke detected, kitchen appliances are switched off!",
    delay: 0,
    unit: "seconds",
  });
}
```

---

### How it works

- `smokeSensor.setTriggerOnce("smoke")` registers a single‑fire trigger.

When the smoke sensor reports a **smoke** event, the automation activates.

- When the trigger fires, `doBlock()` executes:
  - The kitchen energy meter is switched off.
  - A phone notification is sent.
  - An email alert is sent.

---

### Summary

**A Simple trigger automation:**

- Declares all triggers inside `init()`.
- Does not use a `when()` function.
- Executes `doBlock()` immediately when the trigger event occurs.
- Is best suited for direct, event‑driven automations such as:
  - **Smoke alerts**.
  - **Button presses**.
  - **Motion detection**.
