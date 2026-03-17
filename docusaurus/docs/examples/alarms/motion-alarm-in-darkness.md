---
sidebar_position: 1
id: motion-alarm-in-darkness
title: Motion alarm in darkness
sidebar_label: Motion alarm in darkness
---

```js
var motionAlarm = sceneFactory.getAlarm("x");
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnce("motion");
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}

function doBlock() {
  motionAlarm.enable();
}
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
