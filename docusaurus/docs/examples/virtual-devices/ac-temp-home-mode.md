---
sidebar_position: 3
id: ac-temp-home-mode
title: Automatically control AC
sidebar_label: Automatically control AC
---

Automatically controls AC based on room temperature when Home/Away mode is active.

<!-- prettier-ignore-start -->

```js title="ac-temp-home-mode.script.js" file=../.../../scripts/ac-temp-home-mode.script.js

```

<!-- prettier-ignore-end -->

---

The script continuously monitors the Home/Away virtual switch and the room temperature. Depending on these inputs, it automatically turns the AC on or off to maintain a comfortable temperature range.

### Initialization

- `setActiveTime()` - Enables the automation all day, every day.
- `setTriggerOnAnyChange(homeaway, "on")` - Reacts immediately when Home/Away mode changes.
- `setRepeatedTrigger(tempSensor, ("temperature <" + params.minTemp))` - Repeatedly checks for temperatures below the minimum threshold.
- `setRepeatedTrigger(tempSensor, (temperature >" + params.maxTemp))` - Repeatedly checks for temperatures above the maximum threshold.

### Condition evaluation

The script evaluates several state variables:

- Whether Home/Away mode is on or off.
- Whether the temperature is too low, too high, or within range.

These checks are combined into a single condition. The automation activates when Home/Away is off, or when Home/Away is on and the temperature is outside the allowed range.

### AC control logic

When the condition is met:

- If Home/Away is off, the AC is turned off.
- If the temperature is below the minimum, the AC is turned on.
- If the temperature is above the maximum, the AC is turned off.

This ensures the AC operates only when needed and depends on the Home/Away mode, maintaining a stable and efficient temperature control pattern.
