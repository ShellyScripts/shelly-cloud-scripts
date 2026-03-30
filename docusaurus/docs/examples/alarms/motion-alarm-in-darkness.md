---
sidebar_position: 1
id: motion-alarm-in-darkness
title: Motion alarm in darkness
sidebar_label: Motion alarm in darkness
---

```js title="motion-alarm-in-darkness.script.js" file=../.../../scripts/motion-alarm-in-darkness.script.js

```

This automation sets up a motion‑triggered alarm based on a motion sensor's state.

- **Initialization**
  - The motion sensor is configured to trigger only once when it detects motion.
- **Condition check** - The condition is **true** only if the 2 things are fulfilled:
  - Motion is detected `motionSensor.motion`.
  - The ambient light level is very low `motionSensor.illuminance < 5.0`.
- **Action**
  - When both conditions are met, the alarm is enabled.
- **Notification behavior**
  - When the alarm is enabled, it sends a message:
    **"Motion detected in bedroom!"**
