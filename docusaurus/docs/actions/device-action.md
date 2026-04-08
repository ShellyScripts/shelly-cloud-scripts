---
sidebar_position: 2
---

# Device Actions

Device Actions are automation rules that execute one or more operations when a specific event or condition occurs on a device. They allow you to build flexible automation logic by combining triggers and actions.
Device actions can control individual devices, device groups, scenes, alarms, or notifications. Each action type has its own behavior and parameters.

---

## Examples

```js title="scheduled-light-activation.js" file=../scripts/scheduled-light-activation.js

```

```js title="coffee-door-sensor.js" file=../scripts/coffee-door-sensor.js

```

This script assigns the devices to variables at the beginning. When the door sensor detects an **open** event, the action is triggered, turning on the coffee machine.

- `coffee.o1On = { … }` sets the ON state as a structured object (not an immediate boolean):
  - `value: true` -> Target state is ON.
  - `timeout: 30 seconds` -> The time before the device returns to its previous state.
  - `delay: 3 seconds` -> Wait 3s before executing.

---

:::tip
**Only relay devices support timeout.**

Lights, sensors, and other device types ignore this field.
:::

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#device-action)**.
