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

## Example

In this script, the alarm will be enabled when motion is detected in the dark. The motion sensor is configured to trigger only once when it detects motion, then its light level is checked. If the illuminance is below 5, the alarm enables.

```js title="motion-alarm-in-darkness.js" file=../scripts/motion-alarm-in-darkness.js

```

## More examples

- **[Enable alarm when door is closed](https://docs.sp.infn.dev/examples/alarms/door-closed-alarm)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#alarms)**.

<!-- <img src="/img/script-editor/script-page-add-alarm.png" alt="Script page add alarm" width="600" /> -->
