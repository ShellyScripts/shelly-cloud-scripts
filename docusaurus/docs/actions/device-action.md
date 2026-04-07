---
sidebar_position: 2
---

# Device Actions

Device Actions are automation rules that execute one or more operations when a specific event or condition occurs on a device. They allow you to build flexible automation logic by combining triggers, conditions, and actions.
Device actions can control individual devices, device groups, scenes, alarms, or notifications. Each action type has its own behavior and parameters.

---

## Examples

<<<<<<< HEAD
```js title="scheduled-light-activation.js" file=../scripts/scheduled-light-activation.js
=======
This script will turn on the Color light every dat ay 7:30 p.m.

```js title="scheduled-light-activation.script.js" file=../scripts/scheduled-light-activation.script.js
>>>>>>> 6db97d8fc6d78e5770d40437f8c630ce18f94830

```


---

```js title="coffee-door-sensor.js" file=../scripts/coffee-door-sensor.js

```

This script assigns the devices to variables at the beginning. When the door sensor detects an **open** event, the action is triggered, turning on the coffee machine.

- `coffee.o1On = { … }` sets the ON state as a structured object (not an immediate boolean):
  - `value: true` -> Target state is ON.
  - `timeout: 30 seconds` -> The time before the device returns to its previous state.
  - `delay: 3 seconds` -> Wait 3s before executing.

---

```js title="low-light-motion-coffee.js" file=../scripts/low-light-motion-coffee.js

```

This script initializes the devices and sets a one‑time trigger that activates when motion is detected. It is used an additional condition, requiring both motion to be present and the illuminance to be below 5.0. When these requirements are met, the coffee device turns on with a 1‑second delay and automatically switches it off after 2 minutes.

**Delay** and **Timeout** serve different purposes. The delay is handled in the cloud and waits before the action is sent to the device. In contrast, the timeout runs directly on the device itself. Once triggered, the device executes the timeout action independently and only needs power to complete it.

:::tip
**Only relay devices support timeout.**

Lights, sensors, and other device types ignore this field.
:::

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#device-action)**.
