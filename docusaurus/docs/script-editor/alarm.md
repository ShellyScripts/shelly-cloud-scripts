---
sidebar_position: 3
---

# Alarm

An alarm is a security automation that monitors one or more sensors in an Alarm zone and, when the zone is armed, triggers alerts when a specified event happens (e.g., motion detected or door/window opened).

## Key parts

- **Zone** - the set of sensors being monitored.
- **Armed/Disarmed** - whether monitoring is active.
- **Trigger event** - what activates the alarm (motion/open).
- **Actions** - typically push notifications and activity log.

<img src="/img/script-editor/script-page-add-alarm.png" alt="Script page add alarm" width="600" />

<!-- ![Script page add alarm](images/script-page-add-alarm.png) -->

To use an alarm in the editor, you must have created it.

```js
var alarm = sceneFactory.getAlarm("x");

function when() {
  return alarm.armed;
}
```
