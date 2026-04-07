---
sidebar_position: 2
---

# Simple Triggers

A Simple trigger is an automation script which does not use a condition.

:::note
This works because the automation reacts only when a trigger happens, without constantly checking conditions.
:::

_Simple triggers are ideal for straightforward event‑based automations where you only need to react when a device emits a specific event (e.g., smoke detected, motion detected, button pressed)._

## How Simple Triggers work

This code defines the trigger that activates the automation.

```js
Shelly.setTriggerOnce(device, "event", handler);
```

Because triggers are event‑based, there is no condition.
The script does not continuously evaluate conditions. Instead, it waits for the declared trigger to occur. When the trigger fires, actions are executed immediately.

- Using configuration logic (e.g., setting active time windows) does not change the script type.

## Example

When the smoke sensor reports a **smoke** event, the automation activates. The trigger fires and the following actions execute:

- The kitchen energy meter is switched off.
- A phone notification is sent.
- An email alert is sent.

```js title="kitchen-smoke-alert.js" file=../scripts/kitchen-smoke-alert.js

```
