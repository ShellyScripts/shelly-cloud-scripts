---
sidebar_position: 2
id: combined-sensor-alert
title: Combined sensor alert
sidebar_label: Combined sensor alert
---

```js title="combined-sensor-alert.script.js" file=../.../../scripts/combined-sensor-alert.script.js

```

This Script sends a phone alert notification when certain security-related events happen.

#### Devices

- **dwSensor** - Door/window sensor (checks if it is open).
- **motionSensor** - Motion sensor (checks if there is motion).
- **button** - A button device (detects o1PressedTwice).

#### Initialization

- **Shelly.setTriggerOnce(button, "o1PressedTwice")** - Registers the trigger event. The script will be evaluated when the button is double-pressed.

#### Condition evaluation

- Returns true if either:
  - door is open AND motion is detected, OR
  - the button was double-pressed.

#### Actions

- Sends a standard phone notification with text: "alert".
