---
sidebar_position: 2
---

# Simple Triggers

A Simple trigger is an automation script which does not use a condition.

:::note
This works because the automation reacts only when a trigger happens, without constantly checking conditions.
:::

_Simple triggers are ideal for straightforward event‑based automations where you only need to react when a device emits a specific event (e.g., smoke detected, motion detected, button pressed)._

---

## How Simple Triggers work

This code defines the trigger that activates the automation.

```js
Shelly.setTriggerOnce(device, "event");
```

Because triggers are event‑based, there is no condition.
The script does not continuously evaluate conditions. Instead, it waits for the declared trigger to occur. When the trigger fires, actions are executed immediately.

- Using configuration logic (e.g., setting active time windows) does not change the script type.

---

## Example

```js title="kitchen-smoke-alert.script.js" file=../../scripts/kitchen-smoke-alert.script.js

```

`setTriggerOnce(smokeSensor, "smoke")` registers a single‑fire trigger.

When the smoke sensor reports a **smoke** event, the automation activates.
When the trigger fires, actions execute:

- The kitchen energy meter is switched off.
- A phone notification is sent.
- An email alert is sent.

---

## Summary

A **Simple trigger** automation does not use a condition, and runs the actions immediately when the trigger event occurs. This type of automation is best suited for direct, event‑driven scenarios such as smoke alerts, button presses, or motion detection.
