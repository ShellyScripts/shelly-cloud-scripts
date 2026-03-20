---
sidebar_position: 4
id: alarm
title: What are Alarms?
sidebar_label: Alarms
---

An alarm is a security automation that monitors one or more sensors in an Alarm zone and, when the zone is armed, triggers alerts when a specified event happens (e.g., motion detected or door/window opened).

## Key parts

- **Zone** - the set of sensors being monitored.
- **Armed/Disarmed** - whether monitoring is active.
- **Trigger event** - what activates the alarm (motion/open).
- **Actions** - typically push notifications and activity log.

To use an alarm in the editor, you must have created it.

---

## Example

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

---

See all of the examples with alarms **[here](https://docs.sp.infn.dev/category/alarms)**.

---

In the **Snippets** menu you select the **Alarm** option. A dialog appears and you choose the alarm you want to use.

<img src="/img/script-editor/script-page-add-alarm.png" alt="Script page add alarm" width="600" />
